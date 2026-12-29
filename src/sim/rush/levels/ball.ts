/**
 * The soccer ball, boss of the oceans. He bounces backward over the water, big and proud, and small balls jump out from under him where he lands.
 *
 * What beats him: he always comes to the path of the monkey, and once in a round he leaps at him. A goal stands on one path, open to his side (`*`).
 * On the ground he still turns after the monkey. In the air he cannot: whoever hangs before the goal then, and leaves now, sees him fly into the net.
 * Too early: he comes along. Not at all: the monkey bumps into the net, and he bounces off. On another path he only makes a big splash.
 * Seen before: at `~` he shows off, does not look, and falls into a goal by himself. Nobody cheers: it does not count.
 * In the first round the way waits: before the goal until the monkey hangs there, and in the air until it leaves.
 *
 * `mode`, and what the picture shows:
 *   show   at the start, chest out          run    bounces, high and low         crack  a hard landing: small balls fly
 *   aim    he sits down deep, looks, and runs up      gnaw   in the air, at the monkey     wobble  stuck in the net by accident
 *   laugh  it went wrong for the monkey     slip   goal: in the net, he tumbles   dizzy  he hangs there, stars around him   bow   lost
 */
import { along, away, bendAt, bossLevel, follow, hit, leadTo, marksOf, miss, modeTo, type FoeRules } from '../foe.ts'
import type { Mark } from '../course.ts'
import { mix, smooth } from '../../math.ts'
import type { Run } from '../run.ts'
import type { Command, GameEvent, GameState, Level, Move } from '../../types.ts'
import type { RematchCourse } from './encoreBosses.ts'
import { midOf, xOf, zOf } from '../shape.ts'
import { PATHS, THROWN } from '../tuning.ts'

/** `SHOWN`: so far before a goal it is the next thing to go for. Metres that he is ahead: when he is seen first, at a goal, else, where his face can be read, when a round begins or he laughs, before his run-up, when he leaps, when he meets the goal, and after a hit. */
const SHOWN = 27, FAR = 38, LEAD = 17.5, CLOSE = 11.5, FACE = 9, BACK = 20.5, LEAP_AT = 14, TOUCH = 3.6, FLAT = 5.6
/** Seconds before he is at a goal when he starts to run ahead to it, and when he is there. */
const DASH = 2, THERE = 0.45
/** Seconds: he sits down and looks, runs up with one low hop, and flies. */
export const SIT = 0.55, HOP = 0.52, FLY = 0.95
/** Seconds: how long he hangs in the goal by accident, and laughs. */
const STUCK = 1.8, LAUGH = 1.7
/** Metres before the goal where he takes off to jump over it, and before an act from where he goes to its place. */
const OVER = 4.2, NEAR = 12
/** The lesson: this share of his leap is over when the way stands still. */
const ASKS = 0.3
/** So far beside the path of the monkey he bounces, as a share of the way to the next path: on the line itself the vines would hide him. */
const ASIDE = 0.45, REMATCH_REACH = 37

/** `z` is compared with the place LEAD metres before the monkey, so the timing never depends on how close he comes. */
type Act = { z: number; kind: 'throw' | 'stuck'; path: number }
type Plan = { acts: Act[]; /** Where he lands, all the way, counted like `z`. */ lands: number[] }
const plans = new WeakMap<object, Plan>()
const middle = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length
const stageAt = (s: GameState, row: number) => Math.max(1, s.level.course!.foe!.bends.find((b) => row < b.to)?.stage ?? 3) - 1
type Dodge = 'side' | 'double' | 'up' | 'down'
type Timing = { sit: number; hop: number; fly: number }
type Rematch = { approach: number; dodges: readonly [Dodge, Dodge, Dodge]; timings: readonly [Timing, Timing, Timing] }
const rematches = new WeakMap<Level, Rematch>()
const waiting = new WeakMap<NonNullable<Run['rush']['foe']>, number>()
const cleared = new WeakSet<NonNullable<Run['rush']['foe']>>()
const NORMAL = { sit: SIT, hop: HOP, fly: FLY }
const timingAt = (s: GameState, row: number) => rematches.get(s.level)?.timings[stageAt(s, row)] ?? NORMAL
const dodgeOf = (s: Run) => rematches.get(s.level)?.dodges[s.boss!.stage - 1] ?? 'side'
/** The run-up to the goal of this row begins when the monkey is here, and the leap when he is there. */
const paceAt = (s: GameState, row: number) => s.level.course!.foe!.speed![stageAt(s, row)]
const leapZ = (s: GameState, row: number) => midOf(row) - TOUCH - timingAt(s, row).fly * paceAt(s, row)
const aimZ = (s: GameState, row: number) => { const { sit, hop } = timingAt(s, row); return leapZ(s, row) - (sit + hop) * paceAt(s, row) }

/** What he does on the way, in order, and where he touches the water. It follows from the notes alone. */
function planOf(s: GameState): Plan {
  const { course } = s.level, { bends } = course!.foe!; let plan = plans.get(course!); if (plan) return plan
  const acts: Act[] = [], lands: number[] = []
  for (const b of bends) {
    const speed = paceAt(s, b.from), fixed = [zOf(b.from) + LEAD - 2]
    for (let row = b.from; row < b.to; row++) {
      const { signs, marks = [] } = course!.rows[row], thrown = signs.flatMap((x, p) => (x === 'l' || x === 'L' ? [p] : [])), stuck = marks.find((m) => m.sign === '~')
      // He throws when the monkey is THROWN.time away from that place.
      const act: Act | null = stuck ? { z: midOf(row), kind: 'stuck', path: stuck.path } : thrown.length ? { z: midOf(row) - THROWN.time * speed + LEAD, kind: 'throw', path: middle(thrown) } : null
      if (act) { acts.push(act); fixed.push(act.z) }
      if (marks.some((m) => m.sign === '*')) fixed.push(midOf(row) - OVER, aimZ(s, row) + LEAD)
    }
    fixed.sort((x, y) => x - y)
    // Between two landings that must be, he bounces high and low.
    fixed.forEach((z, i) => { lands.push(z); const to = fixed[i + 1]; if (!to) return; const n = Math.max(1, Math.round((to - z) / (speed * 1.05))), parts = Array.from({ length: n }, (_, k): number => (k % 2 ? 0.7 : 1)), sum = parts.reduce((x, y) => x + y); let at = z; for (const k of parts.slice(0, -1)) lands.push((at += ((to - z) * k) / sum)) })
  }
  acts.sort((x, y) => x.z - y.z); lands.sort((x, y) => x - y); plan = { acts, lands }; plans.set(course!, plan); return plan
}

export type Goal = Mark & { i: number; /** A crab holds it shut. */ shut: boolean }
const goals = new WeakMap<object, Goal[]>()
/** All goals. Of two in one row the crab has the one that is nearer to the middle. */
export function goalsOf(s: GameState): Goal[] {
  const { marks } = s.level.course!; let all = goals.get(marks); if (all) return all
  all = marks.map((m, i) => ({ ...m, i, shut: m.sign === '*' && marks.some((o) => o !== m && o.sign === '*' && o.row === m.row && Math.abs(o.path - 2) > Math.abs(m.path - 2)) }))
  goals.set(marks, all); return all
}
/** The next goal that he can fly into. While he flies, it stays the same one until he is there. */
const nextGoal = (s: GameState) => goalsOf(s).find((g) => g.sign === '*' && !g.shut && midOf(g.row) - (s.rush!.foe!.ride >= 0 ? 0 : TOUCH) > s.rush!.z)
const pathOf = (side: number) => Math.round(side / PATHS.wide + 2)
const dodged = (s: Run, from: number) => {
  const move = dodgeOf(s), { path } = s.rush
  const vertical = move === 'up' || move === 'down'
  return (!vertical || cleared.has(s.rush.foe!)) && Math.abs(path - from) >= (move === 'double' ? 2 : 1)
}
function dodgeCommand(s: Run): Command | null {
  const foe = s.rush.foe!, goal = rematches.has(s.level) ? nextGoal(s) : null, from = goal?.path ?? pathOf(foe.side), move = dodgeOf(s)
  if (!foe.right) return null
  if ((move === 'up' || move === 'down') && !cleared.has(foe)) return { type: move }
  if (dodged(s, from)) return null
  return { type: 'lane', way: from >= 2 ? -1 : 1 }
}
const moveOf = (command: Command): Move | null => command.type === 'lane' ? (command.way < 0 ? 'left' : 'right') : command.type === 'up' || command.type === 'down' ? command.type : null

/** Where he is between two landings. `up`: metres over the water, `q`: 0 to 1, `long`: seconds from one landing to the next, `press`: 1 while the landing squeezes him most. */
export type Bounce = { up: number; q: number; long: number; press: number }
/** A heavy ball stays on the water for a moment, and only then goes up again. */
const GRAVITY = 14, GROUND = 0.16
function arc(q: number, long: number, high = (GRAVITY * (long - GROUND) ** 2) / 8, ground = GROUND): Bounce {
  const t = q * long, k = (t - ground) / (long - ground); return t < ground ? { up: 0, q, long, press: Math.sin((Math.PI * t) / ground) } : { up: 4 * high * k * (1 - k), q, long, press: 0 }
}
const still = (long: number, press = 0): Bounce => ({ up: 0, q: 0, long, press })
export function bounceOf(s: GameState): Bounce {
  const { foe, z, speed } = s.rush!, b = s.boss!, t = b.modeTime
  if (!foe || b.mode === 'bow') return still(1)
  if (foe.struck >= 0) return foe.struck < 0.9 ? arc(0.3 + (0.7 * foe.struck) / 0.9, 0.9, 1.5) : foe.struck < 1.4 ? arc((foe.struck - 0.9) / 0.5, 0.5, 0.45) : still(1)
  if (foe.ride >= 0) { const goal = nextGoal(s); return arc(foe.ride * 0.97, goal ? timingAt(s, goal.row).fly : FLY, 3, 0) }
  if (b.mode === 'wobble') return arc((t / 0.36) % 1, 0.36, 0.3)
  if (b.mode === 'laugh') return t < 1.05 ? arc(t / 1.05, 1.05) : arc(((t - 1.05) / 0.42) % 1, 0.42)
  if (b.mode === 'aim') { const g = nextGoal(s), far = g ? (z - aimZ(s, g.row)) / speed : 0, { sit, hop } = g ? timingAt(s, g.row) : NORMAL; return far < sit ? still(sit, Math.min(1, far / 0.16)) : arc(Math.min(1, (far - sit) / hop), hop, undefined, 0) }
  const { lands } = planOf(s), at = z + LEAD; let i = 0; while (i < lands.length - 1 && lands[i + 1] <= at) i++
  const from = lands[i], to = lands[i + 1] ?? from + 6; return arc(Math.min(1, Math.max(0, (at - from) / (to - from))), Math.min(1.7, (to - from) / speed))
}
/** The last bounce that was seen in this fight, to know when he comes down. */
const before = new WeakMap<object, Bounce>()
function stomp(s: Run, events: GameEvent[]): void {
  const foe = s.rush.foe!, now = bounceOf(s), was = before.get(foe); before.set(foe, now)
  if (was && was.up > 0 && now.up <= was.up && (now.press > 0 || now.up === 0) && was.long > 0.3) events.push({ type: 'stomp', pos: { ...s.boss!.pos, y: 0 }, power: s.boss!.mode === 'laugh' && s.boss!.modeTime < 0.1 ? 1 : Math.min(0.95, was.long / 1.05) })
}

function act(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r, own } = s, foe = r.foe!, b = s.boss!, { acts } = planOf(s), marks = marksOf(s), at = r.z + LEAD, here = bendAt(s)
  // On the way to him he comes near, and shows what he can do.
  if (here.stage === 0) { foe.lead = mix(FAR, FACE, smooth(0, 0.8, r.z / zOf(here.to))); follow(s, r.path + 0.7 * away(r.path), 0.7, dt); modeTo(s, 'show', events); return }
  if (foe.struck >= 0) { leadTo(s, FLAT, 3, dt); b.dizzy = Math.max(0, 1 - foe.struck / 3); modeTo(s, foe.struck < 0.9 ? 'slip' : 'dizzy', events); return }
  const goal = nextGoal(s)!, rematch = rematches.get(s.level)
  if (foe.ride >= 0) {
    // In the air he cannot turn. He comes down where the monkey was when he leapt.
    const to = rematch && foe.right && goal ? goal.path : pathOf(foe.side), from = goal ? leapZ(s, goal.row) : 0; follow(s, to, 0.2, dt)
    foe.ride = goal ? Math.min(1, (r.z - from) / (midOf(goal.row) - TOUCH - from)) : 1; foe.lead = LEAP_AT + (TOUCH - LEAP_AT) * foe.ride; foe.z = r.z + foe.lead
    if (foe.ride < 1) return
    if (foe.right && dodged(s, to)) { hit(s, events); return }
    if (rematch) foe.right = false
    // Before a net he bounces off, and off the crab too. Elsewhere it is a big wave.
    const net = goalsOf(s).some((g) => g.sign === '*' && g.path === to && Math.abs(midOf(g.row) - r.z) < 6)
    if (net) miss(s, events); else { foe.ride = -1; foe.key = -1 }
    if (r.path === to) { own.rest = net ? 1.5 : 0.9; if (net) r.clean = 0 }
    modeTo(s, 'laugh', events); return
  }
  marks.forEach((m, i) => { if (!foe.ready[i] && at > midOf(m.row) - 0.3 && midOf(m.row) > r.z) { foe.ready[i] = true; if (m.sign !== '~') return; const vine = s.level.course!.cut.find((c) => c.row === m.row && c.path === m.path)!.vine; s.down![vine] = true; events.push({ type: 'tear', vine }); modeTo(s, 'wobble', events) } })
  if (b.mode === 'wobble' && b.modeTime < STUCK) {
    // The net holds him, and the monkey comes nearer.
    const held = marks.find((m, i) => m.sign === '~' && foe.ready[i] && midOf(m.row) > r.z + 7.5); if (held) { foe.z = midOf(held.row); foe.lead = foe.z - r.z; follow(s, held.path, 0.1, dt); return }
  }
  // To a goal he runs ahead, and stays behind it for his run-up. Else he comes so close that one can read his face.
  const place = Math.min(...marks.map((m) => midOf(m.row)).filter((z) => z > at)), dash = goal && at > midOf(goal.row) - OVER ? 1 : smooth(DASH, THERE, (place - at) / r.speed)
  leadTo(s, goal && at > midOf(goal.row) - OVER ? BACK : mix(b.mode === 'laugh' && b.modeTime < LAUGH ? FACE : CLOSE, LEAD, dash), dash > 0 ? 9 : 1.9, dt)
  foe.key = goal && midOf(goal.row) - r.z < (rematch ? REMATCH_REACH : SHOWN) ? goal.i : -1
  if (rematch && foe.key >= 0 && !foe.right) {
    // He wants the monkey to show himself before he commits to the net.
    const left = midOf(goal.row) - r.z
    if (left < 17.5 && r.z < leapZ(s, goal.row)) own.brake = Math.min(own.brake, rematch.approach / r.speed)
    if (r.path === goal.path) {
      if (r.clock - own.pressed > 0.71) foe.right = true
      else if (r.z > leapZ(s, goal.row) - 0.15) {
        const wait = waiting.get(foe) ?? r.clock
        waiting.set(foe, wait)
        if (r.clock - wait < 1) { r.z = leapZ(s, goal.row) - 0.15; own.brake = 0.12 }
      }
    }
  }
  s.hint = foe.hint >= 2 && foe.key >= 0 ? s.level.course!.vine[goal!.row][goal!.path] : null
  if (goal && r.z > aimZ(s, goal.row) && b.mode !== 'laugh') {
    // He looks at the monkey, runs up, and turns after him until his feet leave the water.
    follow(s, rematch && foe.right ? goal.path : r.path, 0.3, dt); modeTo(s, 'aim', events)
    const { sit, hop } = timingAt(s, goal.row), k = (r.z - aimZ(s, goal.row)) / r.speed - sit; if (k < 0) leadTo(s, BACK, 6, dt); else foe.lead = along(Math.min(1, k / hop), BACK, LEAP_AT)
    foe.z = r.z + foe.lead
    if (r.z > leapZ(s, goal.row)) {
      cleared.delete(foe)
      foe.ride = 0
      if (!rematch) foe.right = pathOf(foe.side) === goal.path
      modeTo(s, 'gnaw', events)
    }
    return
  }
  const next = acts.find((a) => a.z > at - 0.4)
  if (next?.kind === 'stuck' && next.z - at < NEAR) follow(s, next.path, 0.5, dt); else follow(s, r.path + ASIDE * away(r.path), 0.75, dt)
  const throwing = acts.some((a) => a.kind === 'throw' && at > a.z - 0.1 * r.speed && at < a.z + 0.35 * r.speed)
  if (b.mode === 'laugh' && b.modeTime < LAUGH) return
  if (b.mode === 'show' && b.modeTime < 1.4) return
  modeTo(s, throwing ? 'crack' : 'run', events)
}

const rules: FoeRules = {
  lead: CLOSE, reach: SHOWN, stand: 0, patient: { after: 0.35, slow: 0.3 },
  begin(s) { const r = s.rush, foe = r.foe!; waiting.delete(foe); foe.lead = bendAt(s).stage === 0 ? FAR : FACE; foe.z = r.z + foe.lead; foe.side = xOf(r.path + ASIDE * away(r.path)) },
  step(s, dt, events) { act(s, dt, events); stomp(s, events) },
  takes(s, c) {
    const foe = s.rush.foe!, move = dodgeOf(s)
    if ((move === 'up' || move === 'down') && c.type === move && foe.right && foe.ride >= 0.05 && s.rush.clock - s.own.pressed > 0.56) cleared.add(foe)
    return false
  },
  key(s) { const { key } = s.rush.foe!, m = marksOf(s)[key]; return m ? { row: m.row, path: m.path } : null },
  // First to the path of the goal, before he sits down to leap. Then away from it, while he hangs in the air.
  teach(s) {
    const { rush: r } = s, foe = r.foe!, goal = nextGoal(s); if (!goal || bendAt(s).stage === 0 || s.boss!.mode === 'laugh') return null
    if (foe.ride >= 0) {
      const command = foe.ride > ASKS ? dodgeCommand(s) : null, wants = command ? moveOf(command) : null
      return wants ? { wants, far: 0, step: 1, of: 2 } : null
    }
    const far = aimZ(s, goal.row) - 0.3 - r.z; return r.path !== goal.path && far < NEAR ? { wants: goal.path < r.path ? 'left' : 'right', far, step: 0, of: 2 } : null
  },
  now(s) { return s.rush.foe!.ride >= 0.05 ? dodgeCommand(s) : null },
}

export function ballRematch(course: RematchCourse, rematch: Rematch): Level {
  const level = bossLevel({ ...course, boss: 'soccer', place: 'ocean', rules: { ...rules, reach: REMATCH_REACH, patient: { after: 0.23, slow: 0.23 } } })
  rematches.set(level, rematch)
  return level
}

export const ball = bossLevel({
  id: 'rush-ball', boss: 'soccer', place: 'ocean', number: 9, seed: 33, speed: [5, 5.2, 5.4], mirror: true, rules,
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
.~... ...o.
.....
.....
lll.l ...o.
.....
..... ...o.
.....
...*.
.....
.....
`], [`
.....
.....
.lll. .o...
.....
.....
.LLL. ..d..
.....
.....
.....
.*...
.....
.....
.....
`], [`
.....
.....
.lll. .u...
.....
.....
L.LLL .d...
.....
.....
.....
*..*.
.....
.....
.....
`]],
})
