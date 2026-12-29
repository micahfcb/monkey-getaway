/**
 * The frame of every boss of the rush. A boss is a level that repeats a bend until his three hearts are gone.
 *
 * The notes of all bends lie one behind the other on one way. At the end of a bend leaves close before the lens, and he is set to the start of the
 * next one: the same stage again, or the next stage after a hit. A bend is one round, at most 12 seconds.
 * The frame knows the hearts, the bends, the hints and the end. What a boss does and what beats him is in his own file: `FoeRules`.
 */
import type { BossId, Command, GameEvent, Level, Move, PlaceId } from '../types.ts'
import { mix, smooth } from '../math.ts'
import { buildCourse, type Mark } from './course.ts'
import type { Run } from './run.ts'
import { bendOf, xOf, zOf } from './shape.ts'
import { FOE, PATHS } from './tuning.ts'

export type FoeRules = {
  /** Metres that he is ahead when nothing special happens: about 2 seconds of the way. */
  lead: number
  /** Metres before the monkey where he works on the way, for the checker, if that is not `lead`. */
  reach?: number
  /** Height of his feet over the water. */
  stand: number
  /** A bend begins. */
  begin?(s: Run): void
  /** Every step in which the monkey goes by himself: moves the boss, sets his mode, sees whether the key turns. Call `follow`, `hit` and `miss` from here. */
  step(s: Run, dt: number, events: GameEvent[]): void
  /** A press while the key turns. True: it belongs to the boss, and the monkey does not do what he usually does. */
  takes?(s: Run, c: Command): boolean
  /** Metres that the key lifts the monkey now. */
  lift?(s: Run): number
  /** For the scripted players who know the key: where one has to be, or null while nobody can know it yet, and what to press at this moment. */
  key(s: Run): { row: number; path: number; /** And what he does there, if not only being there. */ move?: 'leap' | 'slide' } | null
  now(s: Run): Command | null
  /** So many seconds after `now` has begun to ask, the way goes on only at this share of its speed until the press comes. So a slow child has 1.8 seconds or more, and a quick one feels nothing. */
  patient?: { after: number; slow: number }
  /** Until the first heart is gone: the press that the way waits for, how many metres before it stands still, and which step of the lesson it is. */
  teach?(s: Run): { wants: Move; far: number; step: number; of: number } | null
  /** For the checker: what is wrong with a bend. Only for a boss whose key is not a place `*`. */
  bad?(level: Level, bend: { from: number; to: number }): string[]
}
/** One round: its rows, from the first to the one after the last. Stage 0 is the short way to him: no key, no leaves at its end. */
export type Bend = { from: number; to: number; stage: number }
export type Foe = { rules: FoeRules; bends: Bend[]; speed?: readonly [number, number, number] }

type Spec = {
  /** Notes of the short way before the first round, on which he shows himself. Free rows with bananas. */
  way?: string
  id: string; boss: BossId; place: PlaceId; number: number; seed: number
  /** Metres per second at each stage. */
  speed: readonly [number, number, number]
  /** Notes for each stage, one or more bends. They take turns. */
  stages: readonly [readonly string[], readonly string[], readonly string[]]
  /** Every bend also comes mirrored, so that nobody learns it by heart. */
  mirror?: boolean
  rules: FoeRules
  /** The jungle around him: src/scene/jungle/plan.ts. The thinnest one, unless it says more: a boss needs the room in each picture. */
  sections?: Level['sections']
}
const linesOf = (notes: string) => notes.trim().split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//'))
const TURNED: Record<string, string> = { j: 'J', J: 'j', o: 'O', O: 'o' }
const mirrored = (line: string) => line.split(/\s+/).map((word, i) => [...word].reverse().map((c) => (i === 0 ? TURNED[c] ?? c : c)).join('')).join(' ')
/** Free rows after the last bend, for the walk after the last heart. */
const AFTER = 6

export function bossLevel({ id, boss, place, number, seed, speed, stages, mirror, way, rules, sections = [{ from: -20, kind: 'clearing' }] }: Spec): Level {
  const all: string[] = [], bends: Bend[] = []
  if (way) { all.push(...linesOf(way)); bends.push({ from: 0, to: all.length, stage: 0 }) }
  stages.forEach((list, stage) => {
    for (const lines of list.map(linesOf).flatMap((l) => (mirror ? [l, l.map(mirrored)] : [l]))) { bends.push({ from: all.length, to: all.length + lines.length, stage: stage + 1 }); all.push(...lines) }
  })
  for (let i = 0; i < AFTER; i++) all.push('.....')
  const level = buildCourse(id, all.join('\n'), seed, { boss, place, number, sections, speed: [speed[0], speed[2]], foe: { rules, bends } })
  level.course!.foe!.speed = speed
  return level
}

const foeOf = (s: Run) => s.level.course!.foe!
/** Metres per second in this stage. */
export const paceOf = (s: Run) => foeOf(s).speed![s.boss!.stage - 1]
export const marksOf = (s: Run): Mark[] => s.level.course!.marks
export const bendAt = (s: Run, z = s.rush.z): Bend => { const { bends } = foeOf(s), row = z / PATHS.row; return bends.find((b) => row < b.to) ?? bends[bends.length - 1] }

/** Metres where the first round begins, for whoever tries again and has seen the way to him. */
export const roundAt = (level: Level, stage = 1): number => zOf(level.course!.foe!.bends.find((b) => b.stage === stage)!.from)
/** At the start of a run. `hearts`: those that are left from the try before. */
export function meet(s: Run, hearts = FOE.hearts): void {
  const { rules } = foeOf(s)
  s.down = s.level.vines.map(() => false)
  s.rush.foe = { hearts, round: 0, veil: 0, z: 0, lead: rules.lead, side: 0, look: 0, ready: marksOf(s).map(() => false), ride: -1, right: false, struck: -1, idle: 0, hint: 0, key: -1 }
  s.boss = { id: s.level.boss!, stage: Math.min(3, FOE.hearts - hearts + 1) as 1 | 2 | 3, mode: 'show', modeTime: 0, pos: { x: 0, y: rules.stand, z: 0 }, yaw: Math.PI, dizzy: 0, parts: [{ id: 'friend', pos: { x: 0, y: 0, z: 0 }, on: true }] }
  start(s)
}
/** The boss and everything on the bend as it is at its beginning. */
function start(s: Run): void {
  const foe = s.rush.foe!, { rules } = foeOf(s)
  s.down!.fill(false); foe.ready.fill(false); foe.lead = rules.lead; foe.z = s.rush.z + rules.lead; foe.ride = foe.struck = foe.key = -1; foe.right = false; foe.look = 0; s.hint = null; s.boss!.dizzy = 0
  rules.begin?.(s); stand(s, 1 / 60)
}
export function modeTo(s: Run, mode: string, events: GameEvent[]): void { const b = s.boss!; if (b.mode === mode) return; b.mode = mode; b.modeTime = 0; events.push({ type: 'bossMode', mode }) }
/** He goes to a path, in about `time` seconds. */
export function follow(s: Run, path: number, time: number, dt: number): void { const foe = s.rush.foe!; foe.side += (xOf(path) - foe.side) * (1 - Math.exp((-3 * dt) / time)) }
/** So far ahead he wants to be, and how fast he gets there, as a share per second. */
export function leadTo(s: Run, metres: number, rate: number, dt: number): void { const foe = s.rush.foe!; foe.lead += (metres - foe.lead) * (1 - Math.exp(-rate * dt)) }
/** The key has turned: a heart is gone. */
export function hit(s: Run, events: GameEvent[]): void {
  const foe = s.rush.foe!, b = s.boss!; if (foe.hearts <= 0) return
  s.rush.glow = null; s.rush.lesson = null
  foe.hearts--; foe.idle = 0; foe.hint = 0; foe.struck = 0; foe.ride = -1; foe.key = -1; s.hint = null; s.monkey.safe = 9; s.rush.clean = Math.min(1, s.rush.clean + 0.3)
  events.push({ type: 'bossHit', stage: b.stage }); b.dizzy = 1
}
/** He tried the key and it did not turn. It costs nothing but the round. */
export function miss(s: Run, events: GameEvent[]): void {
  const foe = s.rush.foe!
  s.rush.glow = null; s.rush.lesson = null
  foe.ride = -1; foe.key = -1
  events.push({ type: 'bossNo', pos: { ...s.boss!.pos } })
}

/** The boss stands where the way says. */
function stand(s: Run, dt: number): void {
  const foe = s.rush.foe!, b = s.boss!, { rules } = foeOf(s)
  b.pos.x = foe.side + bendOf(foe.z); b.pos.y = rules.stand; b.pos.z = foe.z; b.yaw = Math.PI; b.modeTime += dt
  Object.assign(b.parts[0].pos, b.pos)
}
/** In the end he comes to this side of the monkey, and the raft lies beyond him. */
export const away = (path: number) => (path >= 2 ? -1 : 1)
/** Is a boss moment on, in which nobody can be hurt? */
export const busy = (s: Run): boolean => !!s.rush.foe && (s.rush.foe.ride >= 0 || s.rush.foe.struck >= 0)

/** Every step of a run with a boss, after the monkey has moved. `free`: he goes by himself. */
export function stepFoe(s: Run, free: boolean, dt: number, events: GameEvent[]): void {
  const { rush: r } = s, foe = r.foe!, { rules, bends } = foeOf(s), here = bendAt(s)
  const gap = r.z + foe.lead - foe.z; foe.z += (free ? r.speed * dt : 0) + (Math.abs(gap) > 40 ? gap : gap * (1 - Math.exp(-6 * dt)))
  if (foe.struck >= 0) foe.struck += dt
  if (s.phase === 'bossWon' || s.phase === 'won') {
    // The bow: beside the monkey, so that nobody hides anybody.
    follow(s, r.path + away(r.path), 0.6, dt); leadTo(s, 5.4, 2, dt); stand(s, dt); return
  }
  if (free) {
    if (foe.struck < 0 && foe.veil === 0 && here.stage > 0) foe.idle += dt
    foe.hint = foe.idle > FOE.hints[2] ? 3 : foe.idle > FOE.hints[1] ? 2 : foe.idle > FOE.hints[0] ? 1 : 0
    rules.step(s, dt, events)
    if (foe.struck > FOE.struck && foe.hearts === 0) { s.phase = 'bossWon'; s.phaseTime = 0; s.rush.move = 'swing'; events.push({ type: 'bossWon' }); modeTo(s, 'bow', events) }
  }
  stand(s, dt)
  // Leaves close at the end of the bend, or a moment after a hit. Behind them he comes to the next one.
  const over = here.stage > 0 && foe.hearts > 0 && (r.z > zOf(here.to) - r.speed * FOE.close || foe.struck > FOE.struck)
  if (s.own.veil < 0 && over && free) s.own.veil = 0
  if (s.own.veil < 0) return
  const was = s.own.veil; s.own.veil += dt
  if (was < FOE.close && s.own.veil >= FOE.close) {
    const stage = Math.min(3, FOE.hearts - foe.hearts + 1) as 1 | 2 | 3, list = bends.filter((b) => b.stage === stage); foe.round++
    if (stage !== s.boss!.stage) s.boss!.stage = stage
    // Whoever has never gone to the side does not find the key on his path by waiting for it.
    const keyOn = (b: Bend) => marksOf(s).some((m) => m.sign === '*' && m.row >= b.from && m.row < b.to && m.path === s.rush.path), at = foe.round % list.length, bend = s.own.asides === 0 && keyOn(list[at]) ? list.find((b) => !keyOn(b)) ?? list[at] : list[at]
    next(s, bend); start(s); modeTo(s, 'run', events); events.push({ type: 'bend' })
  }
  foe.veil = s.own.veil < FOE.close ? smooth(0, FOE.close, s.own.veil) : 1 - smooth(FOE.close, FOE.close + FOE.open, s.own.veil)
  if (s.own.veil >= FOE.close + FOE.open) { s.own.veil = -1; foe.veil = 0 }
}
/** The monkey goes to the start of a bend, on the path where he is. */
function next(s: Run, bend: Bend): void {
  const { rush: r, own } = s, to = zOf(bend.from) + 0.6, by = to - r.z
  r.z = to; own.passed = bend.from - 1; s.monkey.pos.z += by; s.monkey.safe = 0.4; s.queen.pos.z += by; for (const q of r.queens) q.pos.z += by
  // The bananas hang there again. A crown that nobody took comes again too.
  s.level.trail!.forEach((p, i) => { if (p.z >= zOf(bend.from) && p.z < zOf(bend.to)) r.eaten[i] = false })
  if (r.crowns.some((c) => !c.taken)) { for (const c of r.crowns) c.taken = true; own.gift = r.last } // the same crown, still to be taken
}
/** A share of the ride, softly from 0 to 1. */
export const along = (k: number, from: number, to: number) => mix(from, to, k * k * (3 - 2 * k))
