/** Scripted players for the rush. They look at the way as a person does, late and with mistakes, and press only what a thumb can press. */
import type { Command, Level, MonkeyId, Move } from '../types.ts'
import { ALL, badVine, FRIENDS } from './course.ts'
import { moveFor, openOn, openPaths, signAt, type Plan } from './check.ts'
import { nightAt, wayAt, type High } from './ocean.ts'
import { bendOf, midOf, xOf, zOf } from './shape.ts'
import type { Start } from './help.ts'
import { createRun, livesOf, stepRun, type Run } from './run.ts'
import { LEAP, PATHS, QUEENS, SLIDE } from './tuning.ts'
import { downAt } from './volcano.ts'

export type Player = (s: Run, dt: number) => Command[]
/** The same seed gives the same player. */
export function dice(seed: number): () => number {
  let a = seed | 0
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const known = new WeakMap<Level, boolean[][]>()
const openOf = (level: Level) => { let o = known.get(level); if (!o) known.set(level, (o = openPaths(level, 2))); return o }
const above = new WeakMap<High, Map<number, boolean[]>>()
const openUp = (level: Level, h: High) => { let o = above.get(h); if (!o) above.set(h, (o = openOn(level, h, openOf(level), 2))); return o }
/** What the rows of a higher way cost from this path, up there or below: presses, less the bananas. So he can compare the two, as one does who looks ahead. */
function price(level: Level, h: High, from: number, on: High['on'] | null, greedy: number): number {
  const { rows } = level.course!; let now = ALL.map((p) => (p === from ? 0 : Infinity))
  for (let r = h.row + 1; r <= h.last; r++) now = ALL.map((q) => { const move = moveFor(level, r, q, on), fruit = on ? rows[r].above?.[q] : rows[r].fruit[q]; return move === null ? Infinity : Math.min(...ALL.map((p) => now[p] + Math.abs(p - q))) + (move === 'swing' ? 0 : 0.9) - (fruit && fruit !== '.' ? greedy : 0) })
  return Math.min(...now)
}
/** What he sees by night without the lighthouse, in seconds, and how many rows it shows him. */
const NIGHT = { sees: 1.35, rows: 4 }

/**
 * A person. `react`: seconds from the moment when the last danger is behind him, or when the next one is `sees` seconds away, to the first press.
 * `wrong`: share of dangers where he does the wrong thing or nothing. `shaky`: how far his leaps are off, in seconds.
 * `knows`: at a boss he knows the key and goes for it. He makes his mistakes there too.
 * `notices`: share of the wrong presses that he sees one reaction later, and then does the right thing.
 * `far`: he sees the next danger from so many metres on, instead of `sees` seconds. The slower the way, the more time he has. `two`: his reaction when two things come at once. `again`: seconds between two moves to the side.
 */
export function person(react: number, wrong: number, seed: number, { sees = 2.2, shaky = 0.1, greedy = 0.5, notices = 0, knows = false, far: view = 0, two = react, again: rest = 0.16 } = {}): Player {
  const roll = dice(seed), bell = () => (roll() + roll() + roll() - 1.5) / 1.5
  let row = -1, last = 0, asked = 0, press = -1, wait = 0, again: Plan | null = null, look = 0, plan: Plan = { path: 2, move: 'swing' }, off = 0, moved = true, pause = 0, saw = -1
  return (s, dt) => {
    const { rush: r, level } = s, { rows, ocean, volcano: { vents } } = level.course!, on = (row: number) => wayAt(ocean, r.high, row), way = r.high && !r.high.whole ? ocean.highs.find((h) => h.row === r.high!.row) : undefined
    const open = (row: number) => (way && on(row) === way.on ? openUp(level, way).get(row)! : openOf(level)[row]), lifts = (row: number) => ocean.highs.find((h) => h.row === row && !h.whole)
    const danger = (row: number) => key?.row === row || vents.some((v) => v.row === row) || (rows[row] !== undefined && (ALL.some((p) => !['.', '#'].includes(signAt(level, row, p, on(row))!)) || (lifts(row) !== undefined && on(row) !== 'sky')))
    // He wants a crown when a queen is missing, and goes a little out of his way for it.
    const crown = livesOf(r) < QUEENS ? r.crowns.find((c) => !c.taken && c.pos.z > r.z) : undefined, gold = (row: number, p: number) => (key?.row === row && key.path === p) || crown !== undefined && Math.floor(crown.pos.z / PATHS.row) === row && Math.abs(crown.pos.x - bendOf(crown.pos.z) - xOf(p)) < 1
    if (s.phase === 'ready') return s.time > 1 ? [{ type: 'up' }] : []
    if (s.phase !== 'swing' && s.phase !== 'fly') { row = -1; return [] }
    // The next bend of a boss.
    if (r.z < last - 1) row = -1
    last = r.z
    const rules = knows ? level.course!.foe?.rules : undefined, key = rules?.key(s) ?? null
    if (r.foe && r.foe.ride >= 0 && !r.lesson?.waiting) {
      row = -1; const now = rules?.now(s); if (!now) { press = -1; return [] }
      if (press < 0) press = roll() < wrong * 0.6 ? 9 : react * (0.75 + 0.5 * roll())
      return (press -= dt) < 0 ? [now] : []
    }
    // The way waits for him. He finds the button after a while, or a wrong one.
    if (r.lesson?.waiting) {
      row = -1; if ((asked -= dt) > 0) return []
      asked = react * (0.75 + 0.5 * roll()); if (r.lesson.waits < react * 0.7) return []
      return [press4(roll() < wrong ? (['left', 'right', 'up', 'down'] as const)[Math.floor(roll() * 4)] : r.lesson.wants)]
    }
    asked = 0
    // High on warm air he looks where he comes down.
    if (r.warm && r.fling < 0.5) { row = -1; return [] }
    // By night he sees little, and remembers what the light has shown him.
    const { dark, shows } = nightAt(ocean, r.z); if (shows > 0.5) saw = Math.max(saw, Math.floor(r.z / PATHS.row) + NIGHT.rows)
    // The next row that is not free for him.
    let next = row < 0 ? Math.max(0, Math.floor(((r.warm ? downAt(r.z, r.fling) : r.z) + 2.9) / PATHS.row)) : row + 1
    if (row < 0 || r.z > (badVine(signAt(level, row, plan.path, on(row))) ? zOf(row) : midOf(row)) + 0.6) {
      // Bananas and crowns only draw his eye when no danger comes right after them, and never away from what beats a boss.
      while (next < rows.length && !danger(next) && ((key !== null && next < key.row) || danger(next + 1) || (!rows[next].fruit.some((f) => f !== '.') && !ALL.some((p) => gold(next, p))))) next++
      if (next >= rows.length || (dark > 0.5 && next > saw && (midOf(next) - r.z) / r.speed > NIGHT.sees) || (view ? midOf(next) - r.z > view : (midOf(next) - r.z) / r.speed > sees)) return []
      const pair = danger(next + 1) || next === row + 1; row = next; wait = (pair ? two : react) * (0.75 + 0.5 * roll()); off = bell() * shaky; moved = false
      // Which vent swells? Nobody reads that right every time.
      const fooled = vents.some((v) => v.row === row) && roll() < wrong * 0.8, warm = (p: number) => vents.some((v) => v.row === row && v.path === p && v.wakes !== fooled)
      const here = on(row), lift = here !== 'sky' ? lifts(row) : undefined, ways = ALL.filter((p) => moveFor(level, row, p, here) !== null && open(row)?.[p] !== false && !ALL.some((q) => rows[row].signs[q] === '#' && (q - p) * (q - r.path) < 0)).map((p) => ({ path: p, move: key?.row === row && key.path === p && key.move ? key.move : moveFor(level, row, p, here)!, cost: Math.abs(p - r.path) * 1 + (moveFor(level, row, p, here) === 'swing' ? 0 : 0.9) - (rows[row].fruit[p] === '.' ? 0 : greedy) - (warm(p) ? 1.2 + greedy : 0) - (gold(row, p) ? (key?.row === row ? 9 : 3) : 0) + 0.3 * roll() })).sort((a, b) => a.cost - b.cost)
      const best = ways[0] ?? { path: r.path, move: 'swing' as const }; plan = { path: best.path, move: best.move }; again = null
      // A wave or a jellyfish: is it better up there or below? Close calls go either way.
      if (lift) {
        const up = lift.on === 'wave' ? r.path : lift.paths.reduce((a, b) => (Math.abs(b - r.path) < Math.abs(a - r.path) ? b : a)), gain = price(level, lift, r.path, null, greedy) - price(level, lift, up, lift.on, greedy) - Math.abs(up - r.path) - (lift.on === 'wave' ? 0.9 : 0) + 1.6 * (roll() - 0.5)
        if (gain > 0) plan = { path: up, move: lift.on === 'wave' ? 'leap' : 'swing' }
      }
      if (roll() < wrong) { const k = roll(); if (roll() < notices) { again = plan; look = wait + react } plan = k < 0.45 ? { path: r.path, move: 'swing' } : k < 0.7 ? { path: r.path, move: (['swing', 'leap', 'slide'] as const)[Math.floor(roll() * 3)] } : { path: Math.max(0, Math.min(4, r.path + (roll() < 0.5 ? -1 : 1))), move: 'swing' } }
    }
    wait -= dt; pause -= dt
    if (again && (look -= dt) < 0) { plan = again; again = null; moved = false }
    if (wait > 0 || pause > 0) return []
    if (plan.path !== r.path) { pause = rest; const way = plan.path > r.path ? 1 : -1; if (rows[Math.max(0, Math.floor((r.z + 1.5) / PATHS.row))]?.signs[r.path + way] === '#') { plan.path = r.path; return [] } return [{ type: 'lane', way }] }
    if (moved) return []
    if (plan.move === 'swing') { moved = true; return [] }
    // A leap is best when its middle is over the danger.
    const gap = badVine(signAt(level, row, plan.path, on(row))), far = (gap ? zOf(row) : midOf(row)) - r.z, half = (plan.move === 'leap' ? LEAP.time : SLIDE.time) / 2
    if (far / r.speed > half + 0.03 + off) return []
    moved = true; return [{ type: plan.move === 'leap' ? 'up' : 'down' }]
  }
}
const press4 = (m: Move): Command => (m === 'left' || m === 'right' ? { type: 'lane', way: m === 'left' ? -1 : 1 } : { type: m })
/** A small child with a new game, who swipes: slow (1.1 seconds, 1.4 when two things come, and 0.15 for the swipe), 0.4 seconds between two swipes to the side, a third of the presses wrong or missing, and half of the mistakes seen. The table must show this one, and nobody makes this one better. */
export const small = (seed: number, knows = false): Player => person(1.25, 0.35, seed, { two: 1.55, again: 0.4, far: 16, shaky: 0.22, notices: 0.5, greedy: 0.5, knows })
/** Never looks. Presses in a steady beat, or wildly. */
export function blind(kind: 'up' | 'down' | 'up and down' | 'sides' | 'wild' | 'nothing', seed: number): Player {
  const roll = dice(seed); let wait = 0, n = 0
  return (s, dt) => {
    if (s.phase === 'ready') return s.time > 1 ? [{ type: 'up' }] : []
    wait -= dt; if (wait > 0) return []
    n++; wait = kind === 'wild' ? 0.15 + roll() * 0.6 : kind === 'sides' ? 0.7 : 0.78
    const side: Command = { type: 'lane', way: roll() < 0.5 ? -1 : 1 }, up: Command = { type: 'up' }, down: Command = { type: 'down' }
    return kind === 'nothing' ? [] : kind === 'up' ? [up] : kind === 'down' ? [down] : kind === 'up and down' ? [n % 2 ? up : down] : kind === 'sides' ? [side] : [roll() < 0.5 ? side : roll() < 0.6 ? up : down]
  }
}

export type Result = { done: boolean; time: number; falls: number; bananas: number; friends: number; crowns: number; left: number; reached: number; where: string[]; /** At a boss: hearts that he took, and rides without the right end. */ hits: number; missed: number; /** The run as it ended, for the next try. */ end: Run }
/** One run, until the friends or until the last fall. */
export function play(level: Level, player: Player, monkey: MonkeyId = 'yaya', most = 240, start: Start = {}): Result {
  const s = createRun(level, monkey, false, start), dt = 1 / 60, where: string[] = []; let crowns = 0, lost = false, hits = 0, missed = 0
  while (s.phase !== 'won' && !lost && s.time < most) for (const e of stepRun(s, player(s, dt), dt)) {
    if (e.type === 'crown' && e.back) crowns++
    if (e.type === 'lost') lost = true
    if (e.type === 'bossHit') hits++
    if (e.type === 'bossNo') missed++
    if (e.type === 'fall') { const at = Math.floor((s.rush.z + 0.9) / PATHS.row); where.push(`${at}:${level.course!.rows[at]?.signs.join('') ?? 'end'}`) }
  }
  return { done: s.phase === 'won', time: s.rush.clock, falls: s.stats.misses, bananas: s.bananas, friends: s.rush.caught, crowns, left: livesOf(s.rush), reached: Math.floor(s.rush.z / PATHS.row), where, hits, missed, end: s }
}
export { FRIENDS, QUEENS }
