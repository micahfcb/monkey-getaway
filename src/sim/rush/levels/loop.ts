/**
 * Lu the loop, boss of the rivers. A big soft wheel who rolls over the paths, stands in the way, lets the player pass, and comes rolling back past him.
 *
 * In the notes `w` is his rim, and there is no rock. `ww`: he stands there with his curtain shut, a wall of two paths. `w*w`: he stands there open.
 *
 * What beats him: go through his middle (`*`), at the height where it is. While he hops it is high: a leap. While he bathes it is only a low gate: a slide.
 * Then he gets dizzy. At another height the monkey only bounces off, and Lu laughs. His rim hurts like a rock.
 * Seen before: while he waits there, a butterfly flies through his middle, and he staggers with swirls in his eyes.
 *
 * `mode`, and what the picture shows. How high he is, how deep he sits in the water and where the butterfly is: `luAt`.
 *   show    before the start           turn    he rolls sideways over the paths     snap   he stands there, shut       roll   he rolls ahead along the bank
 *   still   he waits, open, only here: he hops, or he bathes      wobble   the butterfly has flown through him
 *   laugh   the monkey bounced off     slip    the monkey flew through, he spins    dizzy  he staggers, stars around him      bow   lost
 */
import type { Command, GameEvent, Level, Vec3 } from '../../types.ts'
import type { RematchCourse } from './encoreBosses.ts'
import { mix, smooth } from '../../math.ts'
import { away, bendAt, bossLevel, hit, marksOf, miss, modeTo, type Bend, type FoeRules } from '../foe.ts'
import type { Run } from '../run.ts'
import { bendOf, midOf, xOf, zOf } from '../shape.ts'
import { LEAP, SLIDE, TOUCH } from '../tuning.ts'

/** His outside and the height of his middle while he stands, and how far he jumps up, and how deep he sinks. */
export const LU = { out: 2.72, middle: 2.72, hop: 2.1, sink: 2.35 }
/** Seconds before the player is there: he comes over the paths, and stands. The butterfly flies through, and until then he staggers. The ride begins. */
const COME = 3.9, STANDS = 2.2, FLY = 2.8, STAGGERS = 1.6, RIDE = 1.1
/** Metres behind him until he follows, seconds that he needs to be ahead again, and how far beside the river's middle he does it. */
const AFTER = 0.8, BACK = 1.9, LANE = 7.6
/** With his middle open he goes on before the player, so near that one sees every detail, until he is where he waits. */
const TEASE = 10
/** On the way to him, in metres: so far ahead he is seen first, and so near he comes to look at the player. */
const FAR = 38, FACE = 7.5
/** One hop, in seconds. The last one is at its top when the player is there. */
const HOP = 1
/** Modes in which his curtain is open. */
const OPEN = new Set(['still', 'wobble', 'slip', 'dizzy', 'bow'])
/** What gets him through, for each bend, mirrored ones too: up while he hops, down while he bathes. */
const HOW = ['up', 'up', 'down', 'down', 'up', 'up', 'down', 'down'] as const

type Height = 'up' | 'down'
type Rematch = { heights: readonly (readonly Height[])[]; preview: readonly boolean[]; ride: number }
const rematches = new WeakMap<Level, Rematch>()
type Act = { row: number; z: number; path: number; key: boolean; how: Height }
const plans = new WeakMap<object, Act[]>()
/** Where he stands on the whole way, in order. It follows from the notes alone. */
function planOf(s: Run): Act[] {
  const course = s.level.course!, { bends } = course.foe!; let plan = plans.get(course); if (plan) return plan
  const rematch = rematches.get(s.level), rounds = bends.filter((b) => b.stage > 0)
  plan = course.rows.flatMap((r, row): Act[] => {
    const rim = r.signs.flatMap((x, p) => (x === 'w' ? [p] : [])), mark = r.marks?.find((m) => m.sign === '*'); if (!rim.length) return []
    const index = rounds.findIndex((b) => row < b.to)
    const stage = rounds[index]?.stage ?? 1
    const variation = Math.floor((index - rounds.findIndex((b) => b.stage === stage)) / 2)
    const how = rematch?.heights[stage - 1]?.[variation] ?? HOW[index] ?? 'up'
    return [{ row, z: midOf(row), path: mark?.path ?? (rim[0] + rim[rim.length - 1]) / 2, key: !!mark, how }]
  })
  plans.set(course, plan); return plan
}
/** The place where he was last on this bend, and the one that comes. */
function actsAt(s: Run): { was: Act | null; next: Act | null } {
  const { from, to } = bendAt(s), mine = planOf(s).filter((a) => a.row >= from && a.row < to), { z } = s.rush
  return { was: mine.filter((a) => a.z + AFTER <= z).pop() ?? null, next: mine.find((a) => a.z + AFTER > z) ?? null }
}
const sideOf = (a: Act) => (xOf(a.path) < 0 ? -1 : 1)
/** Where he wants to be now, and what he does there. `left`: seconds until the player is there. */
function wants(s: Run): { z: number; side: number; mode: string; next: Act | null; left: number } {
  const here = bendAt(s), { rush: r } = s; if (here.stage === 0) return near(s, here)
  const { was, next } = actsAt(s), left = next ? (next.z - r.z) / r.speed : 9
  const to = next ? { z: next.key ? Math.min(next.z, r.z + TEASE) : next.z, side: xOf(next.path) } : { z: was!.z + 26, side: 0 }
  if (was) {
    // Fast, or he would be out of sight for too long: along the bank, and in front of the player over to the place where he stands next.
    const k = (r.z - was.z - AFTER) / (BACK * r.speed), way = s.rush.foe!.look || sideOf(was)
    if (k < 1) return { z: mix(was.z, to.z, 1 - (1 - k) ** 2), side: k < 0.6 ? mix(xOf(was.path), way * LANE, smooth(0, 0.2, k)) : mix(way * LANE, to.side, smooth(0.6, 1, k)), mode: 'roll', next, left }
  } else if (left > STANDS) {
    // He comes from the other side: all the way over, a little too far, and back.
    const k = (COME - left) / (COME - STANDS), from = -sideOf(next!) * 5.6
    return { z: to.z, side: k < 0 ? from : mix(from, to.side, 1 - (1 - k) ** 2 * (1 - 1.4 * k)), mode: k < 0 ? 'show' : 'turn', next, left }
  }
  if (!next) return { ...to, mode: 'laugh', next, left }
  return { ...to, mode: !next.key ? 'snap' : shown(s, next) && left < FLY && left > STAGGERS ? 'wobble' : 'still', next, left }
}
/** The short way to him. He comes rolling to and fro, puffs himself up before the player, and rolls ahead to the place where the first round begins. */
function near(s: Run, way: Bend): ReturnType<typeof wants> {
  const { path, z } = s.rush, k = z / zOf(way.to), first = planOf(s)[0], come = smooth(0, 0.5, k), go = smooth(0.78, 1, k), side = away(path) * 4
  return { z: mix(z + mix(FAR, FACE, come), first.z, go), side: mix(side * (1 - (1 - come) * 2 * Math.cos(k * 14)), -sideOf(first) * 5.6, go), mode: k < 0.42 ? 'turn' : k < 0.8 ? 'show' : 'roll', next: null, left: 9 }
}
/** Does the butterfly come on this bend? Only while the height is new to the player. */
const shown = (s: Run, a: Act) => a.key && (rematches.get(s.level)?.preview[s.boss!.stage - 1] ?? s.boss!.stage < 3)
/** From 0 to 1 how much of his trick he does. It fades while he staggers. */
function trick(s: Run, a: Act, left: number): number { return !shown(s, a) ? 1 : left > FLY ? 1 : left < STAGGERS ? 1 - smooth(STAGGERS - 0.4, STAGGERS, left) : smooth(FLY - 0.35, FLY - 0.1, left) }

/** From 0 to 1, `left` seconds before the hop that counts. That one is the highest, and as long as a leap. */
const hopAt = (left: number) => Math.abs(Math.cos((Math.PI * left) / HOP)) * (left < HOP / 2 ? 1 : 0.6)

/** His curtain is open only where it counts: while he waits there with his middle free. Everywhere else it is shut. It also snaps shut before somebody who comes at a wrong height. */
function shut(s: Run, next: Act | null, left: number): boolean {
  const { mode } = s.boss!, foe = s.rush.foe!
  return !OPEN.has(mode) || (mode === 'still' && foe.ride >= 0 && left < 0.14 && !fits(s, next!.how) && !foe.right)
}

export type LuPose = { /** His feet over the water, below 0 while he bathes. */ hop: number; /** 0 shut, 1 open. */ open: number; /** The butterfly, or null. */ fly: Vec3 | null; /** The middle of him, in the world. */ middle: Vec3; /** The help glows in him. */ glow: boolean }
/** Everything about him that follows from the way alone. The picture asks for it too. */
export function luAt(s: Run): LuPose {
  const foe = s.rush.foe!, { next, left } = wants(s), waits = !!next?.key && foe.struck < 0 && s.phase !== 'bossWon' && s.phase !== 'won' && (s.boss!.mode === 'still' || s.boss!.mode === 'wobble'), k = waits ? trick(s, next!, left) : 0
  const hop = waits && next!.how === 'up' ? k * LU.hop * hopAt(shown(s, next!) && left > STAGGERS ? left - FLY : left) : waits ? -k * LU.sink : 0
  const middle = { x: foe.side + bendOf(foe.z), y: hop + LU.middle + (hop < 0 ? 0.9 : 0), z: foe.z }
  return { hop, open: shut(s, next, left) ? 0 : 1, fly: waits && shown(s, next!) ? flight(middle, left, next!) : null, middle, glow: foe.hint >= 2 && waits }
}
/** She comes from the side of the player, goes through his middle, and away over him. */
function flight(to: Vec3, left: number, a: Act): Vec3 | null {
  const t = FLY - left; if (t < -1.1 || t > 1.3) return null
  const side = -sideOf(a), k = Math.max(0, -t) / 1.1, on = Math.max(0, t), wave = 0.25 * Math.sin(t * 9)
  return { x: to.x + side * 3.4 * k ** 1.5 + side * 1.2 * on * on, y: to.y + wave * Math.min(1, k * 2 + on) + 1.6 * k * (1 - k) + 2.4 * on * on, z: to.z - 6 * k + 5 * on }
}

/** Is the monkey at the right height for his middle? */
const fits = (s: Run, how: 'up' | 'down') => (how === 'up' ? s.rush.up > TOUCH.over : s.rush.up < -TOUCH.under)
const goTo = (s: Run, z: number, side: number, rate: number, dt: number) => { const foe = s.rush.foe!, k = 1 - Math.exp(-rate * dt), { x } = { x: foe.side }, was = foe.z; foe.z += (z - foe.z) * k; foe.side += (side - foe.side) * k; foe.lead = foe.z - s.rush.z; s.boss!.spin = (s.boss!.spin ?? 0) + Math.hypot(foe.side - x, foe.z - was) / LU.out }

/** An early press counts: whoever does the right thing before him stays up, or down, until he is through. */
function hold(s: Run, how: 'up' | 'down', dt: number): void {
  const { rush: r, own } = s; if (r.move !== (how === 'up' ? 'leap' : 'slide')) return
  if ((how === 'up' ? LEAP : SLIDE).time + own.longer - r.since < 0.17) own.longer += dt
}
/** The caught friend swims far ahead, on the side where Lu does not come rolling along. */
function tow(s: Run, k: number): void {
  const { was, next } = actsAt(s), { pos } = s.boss!.parts[1], z = s.rush.z + 21, a = was ?? next, side = -(s.rush.foe!.look || (a ? sideOf(a) : -1)) * 6.6
  pos.z = z; pos.x += (side + bendOf(z) - pos.x) * k
}
/** The floor of the cage. When Lu has lost, it comes to his side. */
export function cageOfLu(s: Run, into: Vec3): Vec3 {
  const { pos, parts: [, cage] } = s.boss!, k = s.phase === 'won' ? 1 : s.phase === 'bossWon' ? smooth(0, 1, s.phaseTime) : 0
  into.x = mix(cage.pos.x, pos.x + away(s.rush.path) * 4.1, k); into.z = mix(cage.pos.z, pos.z + 1, k); into.y = 0.32 + 0.04 * Math.sin(s.time * 2.3); return into
}

const rules: FoeRules = {
  lead: 16.5, stand: 0.1, patient: { after: 0.35, slow: 0.33 },
  begin(s) { const foe = s.rush.foe!, w = wants(s), b = s.boss!; b.parts[1] ??= { id: 'cage', pos: { x: 0, y: 0, z: 0 }, on: true }; tow(s, 1); foe.z = w.z; foe.side = w.side; foe.lead = foe.z - s.rush.z; s.boss!.open = 1; s.boss!.spin = 0 },
  step(s, dt, events) {
    const { rush: r, own } = s, foe = r.foe!, b = s.boss!
    tow(s, 1 - Math.exp(-2.5 * dt))
    if (foe.struck >= 0) { beaten(s, dt, events); return }
    // Laughing he rolls on beside the player until the bend ends.
    if (b.mode === 'laugh') { b.open = luAt(s).open; goTo(s, r.z + 8, xOf(r.path) + away(r.path) * 4.6, 6, dt); return }
    const w = wants(s), { next } = w, on = !!next?.key && r.path === next.path
    goTo(s, w.z, w.side, 14, dt); if (foe.ride < 0) modeTo(s, w.mode, events); b.open = luAt(s).open
    foe.key = next?.key && w.mode !== 'roll' ? marksOf(s).findIndex((m) => m.row === next.row) : -1
    // He will pass on the side where the player is not.
    if (w.left < 0.4 && w.mode !== 'roll' && foe.side !== r.side) foe.look = foe.side < r.side ? -1 : 1
    const ride = rematches.get(s.level)?.ride ?? RIDE
    if (!on || w.left > ride) { foe.ride = -1; return }
    // Right before him. From here on only the height counts.
    if (foe.ride < 0) foe.right = false
    foe.ride = Math.min(1, Math.max(0, 1 - w.left / ride)); hold(s, next.how, dt); if (fits(s, next.how) && next.z - r.z < TOUCH.deep) foe.right = true
    if (r.z > next.z + 0.35) hit(s, events)
    else if (r.z > next.z - 0.35 && !foe.right) { miss(s, events); own.rest = next.how === 'up' ? -0.7 : 0.9; r.speed *= 0.4; r.clean = 0; modeTo(s, 'laugh', events) }
  },
  /** So near before him no thumb should slip into his rim. */
  takes(s, c) { return s.rush.foe!.ride > 0.55 && c.type === 'lane' },
  /** Through the middle, and on in a high bow. */
  lift(s) { const { struck } = s.rush.foe!; return struck >= 0 && struck < 1.1 ? 1.1 * Math.sin((Math.PI * struck) / 1.1) : 0 },
  key(s) { const { key } = s.rush.foe!, m = marksOf(s)[key]; return m ? { row: m.row, path: m.path } : null },
  now(s): Command | null { const { next } = actsAt(s); return next?.key && s.rush.foe!.ride > 0.03 && !fits(s, next.how) && s.rush.move === 'swing' ? { type: next.how } : null },
}
/** The monkey is through. For a moment all goes slowly, and one sees him in the ring. Then Lu spins past him, staggers, and sinks down. */
function beaten(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r } = s, foe = r.foe!, b = s.boss!, t = foe.struck, slow = 1 - 0.68 * smooth(0, 0.08, t) * (1 - smooth(0.55, 0.85, t))
  r.speed = Math.min(r.speed, 8.4 * slow); b.open = 1; b.dizzy = Math.max(0, 1 - t / 4)
  if (t < 0.5) goTo(s, foe.z, foe.side, 1, dt); else goTo(s, r.z + mix(-1, 5.6, smooth(0.5, 1.15, t)), xOf(r.path) + away(r.path) * mix(4.4, 3.3, smooth(0.9, 1.4, t)), 9, dt)
  modeTo(s, t < 1.1 ? 'slip' : 'dizzy', events)
}

export function loopRematch(course: RematchCourse, rematch: Rematch): Level {
  const built = bossLevel({ ...course, boss: 'loop', place: 'river', rules })
  const level = { ...built, blockers: [], islands: [] }
  rematches.set(level, rematch)
  return level
}

const level = bossLevel({
  id: 'rush-loop', boss: 'loop', place: 'river', number: 6, seed: 34, speed: [5.3, 5.65, 5.8], mirror: true, rules,
  way: `
.....
..... ..o..
.....
..... ..o..
.....
.....
`,
  stages: [[`
.....
.....
.....
..... ...o.
.ww.. ...o.
.....
..... ..o..
.....
..... .ooo.
.....
.w*w.
.....
.....
.....
`], [`
.....
.....
..... .o...
..ww. .o...
.....
..... ..o..
.....
LLL.L ..d..
.....
..... .oo..
.....
.....
w*w..
.....
.....
`], [`
.....
.....
..... ...o.
.ww.. ...o.
.....
..... ..o..
.....
lllll ..u..
.....
..... ..o..
.....
.....
.w*w.
.....
.....
`, `
.....
.....
..... .o...
..ww. .o...
.....
..... ..o..
.....
LLLLL ..d..
.....
..... ..oo.
.....
.....
..w*w
.....
.....
`]],
})
/** His rim is a rock for the rules only. In the picture he stands there himself. */
export const loop = { ...level, blockers: [], islands: [] }
