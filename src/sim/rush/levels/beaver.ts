/**
 * The beaver, boss of the ponds. He runs backward on a rolling log, a good way ahead, gnaws off vines, and throws logs down the paths.
 *
 * What beats him: one vine he only gnaws half (`*`). Whoever swings onto it tears it off, and it throws him forward to the log of the beaver.
 * A leap in that flight knocks the beaver over. Without the leap the monkey only bumps against the log, and the beaver laughs.
 * Seen before: at `~` a vine tears by itself beside him, and he nearly falls off his log.
 *
 * `mode`, and what the picture shows:
 *   show    at the start: he pats his belly        run     on his rolling log        gnaw   he bites at the vines beside him
 *   crack   he throws logs                          wobble  a vine has torn beside him: arms like a windmill
 *   laugh   the monkey fell, or bumped at his log   slip    knocked over, on his back   dizzy  he sits there, stars around him   bow   lost
 */
import { bossLevel, along, away, bendAt, follow, hit, leadTo, marksOf, miss, modeTo, type FoeRules } from '../foe.ts'
import { mix, smooth } from '../../math.ts'
import type { Run } from '../run.ts'
import { midOf, xOf, zOf } from '../shape.ts'
import { LEAP, SLIDE, THROWN } from '../tuning.ts'
import type { Command, Level, Move } from '../../types.ts'
import type { RematchCourse } from './encoreBosses.ts'

/** Metres that he is ahead: when he is seen first, at a vine that he gnaws, or else, where his face can be read, when a round begins or he laughs, when the flight ends, and after a hit. */
const FAR = 36, LEAD = 16.5, CLOSE = 14, FACE = 11, TOUCH = 2, FLAT = 5
/** Seconds before a vine when he starts to run ahead to it, and when he is there. */
const DASH = 2.2, THERE = 0.7
/** Seconds of the flight on the torn vine, how high it goes, and from which share of it the picture asks for the leap. A leap before that counts too. */
const RIDE = 1.9, HIGH = 1.3, ASK = 0.12
/** Seconds from one creak of that vine to the next: half a swing of it, see `tremble` in things/vines.ts. */
const CREAK = Math.PI / 4.4
/** So far before a vine he begins to gnaw, metres. Seconds: his arms before a throw, the wobble, the laugh. */
const BITE = 6.5, NEAR = 11, SWING = 0.65, WOBBLE = 1.7, LAUGH = 1.6

type Act = { row: number; z: number; kind: 'cut' | 'half' | 'tear' | 'throw'; paths: number[] }
const plans = new WeakMap<object, Act[]>()
/** What he does on the way, in order. It follows from the notes alone. `z` is compared with the place LEAD metres before the monkey, so the timing never depends on how close he comes. */
function planOf(s: Run): Act[] {
  const { course } = s.level, { bends, speed } = course!.foe!; let plan = plans.get(course!); if (plan) return plan
  plan = course!.rows.flatMap((r, row): Act[] => {
    const at = (f: (path: number) => boolean) => [0, 1, 2, 3, 4].filter(f), marks = r.marks ?? [], tears = at((p) => marks.some((m) => m.path === p && m.sign === '~')), half = at((p) => marks.some((m) => m.path === p && m.sign === '*')), cut = at((p) => r.signs[p] === '-' && !tears.includes(p)), thrown = at((p) => r.signs[p] === 'l' || r.signs[p] === 'L')
    if (half.length) return [{ row, z: zOf(row), kind: 'half', paths: half }]
    if (tears.length) return [{ row, z: zOf(row), kind: 'tear', paths: tears }]
    if (cut.length) return [{ row, z: zOf(row), kind: 'cut', paths: cut }]
    // He throws when the monkey is THROWN.time away from that place.
    return thrown.length ? [{ row, z: midOf(row) - THROWN.time * speed![Math.max(1, bends.find((b) => row < b.to)?.stage ?? 3) - 1] + LEAD, kind: 'throw', paths: thrown }] : []
  })
  plans.set(course!, plan); return plan
}
type Dismount = 'up' | 'down' | 'side'
type Rematch = { time: number; dismounts: readonly [Dismount, Dismount, Dismount] }
const rematches = new WeakMap<Level, Rematch>()
const attempted = new WeakMap<NonNullable<Run['rush']['foe']>, number>()
const dismountOf = (s: Run) => rematches.get(s.level)?.dismounts[s.boss!.stage - 1] ?? 'up'
function dismountCommand(s: Run): Command {
  const move = dismountOf(s)
  return move === 'side' ? { type: 'lane', way: s.rush.path >= 2 ? -1 : 1 } : { type: move }
}

/** Seconds before the vine from which on a leap counts for it. */
const SOON = 1
/** A leap that would end now lasts longer. */
const stayUp = ({ rush, own }: Run, dt: number): void => { if (LEAP.time + own.longer - rush.since < 0.17) own.longer += dt }
const middle = (a: number[]) => Math.round(a.reduce((x, y) => x + y, 0) / a.length)
/** Where he runs for this act: close beside the vine that he gnaws, on the side away from the monkey, so that nothing hides him, else in the middle of it. Between two paths is allowed. */
const ASIDE = 0.75, FREE = 1.4, vineOf = (a: Act) => (a.kind === 'cut' ? a.paths.reduce((x, y) => (Math.abs(y - 2) < Math.abs(x - 2) ? y : x)) : a.paths[0])
const besides = (vine: number, path: number) => vine + (vine === 4 || (vine > 0 && (vine < path || (vine === path && vine >= 2))) ? -ASIDE : ASIDE)
/** Beside the vine that beats him there is so much room that nobody takes it for a thing before his face. */
const clear = (vine: number) => vine + (vine >= 2 ? -FREE : FREE)
const placeFor = (a: Act, path: number) => (a.kind === 'half' ? clear(vineOf(a)) : a.kind === 'cut' ? besides(vineOf(a), path) : a.kind === 'tear' ? (a.paths[0] > 2 ? a.paths[0] - 1 : a.paths[0] < 2 ? a.paths[0] + 1 : 1) : middle(a.paths))
const vineAt = (s: Run, row: number, path: number) => s.level.course!.vine[row][path]!

const rules: FoeRules = {
  lead: CLOSE, reach: LEAD, stand: 1.1,
  begin(s) { const r = s.rush, foe = r.foe!; foe.lead = bendAt(s).stage === 0 ? FAR : FACE; foe.z = r.z + foe.lead; foe.side = xOf(r.path + away(r.path)) },
  step(s, dt, events) {
    const { rush: r, own } = s, foe = r.foe!, b = s.boss!, plan = planOf(s), marks = marksOf(s), at = r.z + LEAD
    const here = bendAt(s)
    // On the way to him he comes near, and pats his belly.
    if (here.stage === 0) { foe.lead = mix(FAR, FACE, smooth(0, 0.8, r.z / zOf(here.to))); follow(s, r.path + away(r.path), 0.7, dt); modeTo(s, 'show', events); return }
    if (foe.struck >= 0) {
      leadTo(s, FLAT, 3, dt); if (foe.struck > 0.5) follow(s, r.path + away(r.path), 0.7, dt); b.dizzy = Math.max(0, 1 - foe.struck / 3); modeTo(s, foe.struck < 0.75 ? 'slip' : 'dizzy', events); return
    }
    if (foe.ride >= 0) {
      // The vine has him. The beaver looks at what comes, and his log hangs in the torn end.
      foe.ride += dt / (rematches.get(s.level)?.time ?? RIDE); foe.lead = along(Math.min(1, foe.ride), CLOSE, TOUCH); foe.z = r.z + foe.lead; follow(s, r.path, 0.3, dt); modeTo(s, 'wobble', events)
      // A leap from any moment of the flight counts, also one that began just before it: he stays up until he arrives.
      const move = dismountOf(s)
      if (move === 'up' && r.move === 'leap') {
        if (!rematches.has(s.level)) foe.right = true
        if (foe.right && foe.ride < 1) stayUp(s, dt)
      }
      if (move === 'down' && r.move === 'slide' && foe.right) {
        if (foe.ride < 1 && SLIDE.time + own.longer - r.since < 0.17) own.longer += dt
      }
      if (foe.ride >= 1) { if (foe.right) hit(s, events); else { miss(s, events); own.rest = 0.9; r.clean = 0; modeTo(s, 'laugh', events) } }
      return
    }
    const next = plan.find((a) => a.z > at - 0.4), gap = next ? next.z - at : 99
    // To a vine he runs ahead, and then he lets the monkey come closer, but stays behind that vine until it is reached.
    const vines = plan.filter((a) => a.kind !== 'throw'), before = vines.find((a) => a.z > at), after = vines.filter((a) => a.z <= at).pop(), dash = before ? smooth(DASH, THERE, (before.z - at) / r.speed) : 0
    const near = b.mode === 'laugh' && b.modeTime < LAUGH ? FACE : CLOSE, stay = after ? Math.min(LEAD, after.z - r.z + 1.4) : 0
    leadTo(s, Math.max(mix(near, LEAD, dash), stay), dash > 0 || stay > near ? 9 : 1.7, dt)
    // Between two acts he runs where the player sees him, and never right behind the vine of the monkey.
    if (foe.key >= 0 && zOf(marks[foe.key].row) > r.z) follow(s, clear(marks[foe.key].path), 0.5, dt); else if (next && gap < NEAR) follow(s, placeFor(next, r.path), 0.5, dt); else follow(s, r.path > 2 || (r.path === 2 && foe.side < 0) ? 1 : 3, 0.9, dt)
    foe.look = next && gap < BITE && (next.kind === 'cut' || next.kind === 'half') ? Math.sign(xOf(vineOf(next)) - foe.side) : 0
    // Vines that he has reached fall. The half one stays, and shakes.
    for (const c of s.level.course!.cut) if (!s.down![c.vine] && at > zOf(c.row) - 0.3 && at < zOf(c.row) + 30 && zOf(c.row) > r.z - 3) {
      s.down![c.vine] = true; if (marks.some((m) => m.sign === '~' && m.row === c.row && m.path === c.path)) { events.push({ type: 'tear', vine: c.vine }); modeTo(s, 'wobble', events) }
    }
    marks.forEach((m, i) => { if (m.sign === '*' && !foe.ready[i] && at > zOf(m.row) - 0.3 && zOf(m.row) > r.z) foe.ready[i] = true })
    foe.key = marks.findIndex((m, i) => foe.ready[i] && zOf(m.row) > r.z - 2.2)
    s.hint = foe.hint >= 2 && foe.key >= 0 ? vineAt(s, marks[foe.key].row, marks[foe.key].path) : null
    if (foe.key >= 0 && Math.floor(s.time / CREAK) !== Math.floor((s.time - dt) / CREAK)) events.push({ type: 'creak', vine: vineAt(s, marks[foe.key].row, marks[foe.key].path) })
    // He holds it: it tears at the lowest point of the swing.
    if (foe.key >= 0) {
      const { row, path } = marks[foe.key], vine = vineAt(s, row, path)
      if (rematches.has(s.level) && r.path !== path && zOf(row) - r.z < 12) own.brake = Math.min(own.brake, 0.68)
      // Whoever leaps up at it already before it grabs it too, and is still up there when it tears.
      if (r.path === path && r.move === 'leap' && zOf(row) - r.z < SOON * r.speed) stayUp(s, dt)
      if ((s.monkey.vine === vine || r.move === 'leap') && r.path === path && r.z > zOf(row) - 0.7) { foe.ride = 0; foe.right = false; attempted.delete(foe); s.down![vine] = true; events.push({ type: 'tear', vine }); return }
    }
    const throwing = plan.some((a) => a.kind === 'throw' && at > a.z - SWING * r.speed && at < a.z + 0.3 * r.speed), biting = plan.some((a) => (a.kind === 'cut' || a.kind === 'half') && a.z - at < BITE && at < a.z + 0.4)
    if (b.mode === 'wobble' && b.modeTime < WOBBLE) return
    if (b.mode === 'laugh' && b.modeTime < LAUGH && !throwing && !biting) return
    if (b.mode === 'show' && b.modeTime < 1.4) return
    modeTo(s, throwing ? 'crack' : biting ? 'gnaw' : 'run', events)
  },
  takes(s, c) {
    const foe = s.rush.foe!; if (foe.ride < 0) return false
    const wanted = dismountCommand(s), rematch = rematches.has(s.level)
    if (rematch) {
      const previous = attempted.get(foe) ?? s.own.pressed
      attempted.set(foe, s.rush.clock)
      // Let the vine catch before dismounting. The hand gives one clear cue per ride.
      if (foe.ride < ASK || s.rush.clock - previous < 0.6) return true
    }
    if (c.type !== wanted.type || (c.type === 'lane' && wanted.type === 'lane' && c.way !== wanted.way) || foe.right) return true
    if (!rematch && c.type === 'up' && s.rush.move === 'leap') return true
    foe.right = true; return false
  },
  lift(s) { const { ride } = s.rush.foe!; return ride >= 0 && ride < 1 ? 4 * HIGH * ride * (1 - ride) : 0 },
  key(s) { const { key } = s.rush.foe!, m = marksOf(s)[key]; return m ? { row: m.row, path: m.path } : null },
  now(s) { const foe = s.rush.foe!; return foe.ride >= ASK && !foe.right ? dismountCommand(s) : null },
}

export function beaverRematch(course: RematchCourse, rematch: Rematch): Level {
  const practice: FoeRules = {
    ...rules,
    patient: { after: 0.45, slow: 0.52 },
    teach(s) {
      const { rush: r } = s, foe = r.foe!
      if (foe.ride >= ASK && !foe.right) {
        const move = dismountCommand(s)
        const wants: Move = move.type === 'lane' ? (move.way < 0 ? 'left' : 'right') : dismountOf(s) === 'down' ? 'down' : 'up'
        return { wants, far: 0, step: 1, of: 2 }
      }
      const mark = marksOf(s)[foe.key]
      if (!mark || r.path === mark.path || foe.ride >= 0) return null
      return { wants: r.path < mark.path ? 'right' : 'left', far: zOf(mark.row) - r.z - 1.6, step: 0, of: 2 }
    },
  }
  const level = bossLevel({ ...course, boss: 'beaver', place: 'pond', rules: practice })
  rematches.set(level, rematch)
  return level
}

export const beaver = bossLevel({
  id: 'rush-beaver', boss: 'beaver', place: 'pond', number: 3, seed: 21, speed: [5.3, 5.5, 5.7], mirror: true, rules,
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
..... ..o..
.....
..l.. .o...
.....
.~... ...o.
.....
..... ..o..
..-*-
.....
.....
.....
`], [`
.....
.....
..... ..o..
.....
ll.ll ..o..
.....
.....
--.-- ..o..
.....
.....
-*-..
.....
.....
.....
`], [`
.....
..... ..o..
.....
lllll .uuu.
.....
.....
LLLLL .ddd.
.....
..... ..o..
..-*-
.....
.....
.....
`]],
})
