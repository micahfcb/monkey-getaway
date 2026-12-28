/** The state with the private memory of the rules, and how to copy it for the picture. */
import type { BossState, GameState, Level, MonkeyId, Vec3 } from './types.ts'
import { anchorAt } from './drift.ts'
import { put, vec } from './math.ts'
import { queenAt } from './sight.ts'
import { MONKEYS, SWING, type MonkeyStats } from './tuning.ts'

/** What a fall behind the queen's back returns to: the state of play when the flag was reached. */
export type Checkpoint = { vine: number; bananas: number; peels: number; taken: boolean[]; eaten: Set<number> }

export type Own = {
  stats: MonkeyStats
  skill: number
  /** Hanging: lean of the vine along x and z in radians, its speed, and the length of the vine now. */
  lean: { x: number; z: number }; leanSpeed: { x: number; z: number }
  length: number; lengthSpeed: number
  /** The finger, also while he flies. `gesture` is off after a release, until a new pull begins. */
  finger: { down: boolean; pull: number; yaw: number }
  /** From 0 to 1: how calm the finger is. The aim help needs it. */
  settled: number
  /** The last moments of the pull, newest last. */
  trail: { pull: number; yaw: number }[]
  /** Let go, but the body is not back far enough yet. */
  commit: { pull: number; yaw: number; left: number } | null
  /** A release in the air shortly before a grab. */
  early: { pull: number; yaw: number; time: number } | null
  /** When the last pull ended. */
  lastPull: number
  /** This pull stands alone, so it is no blind fiddling. */
  meant: boolean
  wasBack: boolean; wasFront: boolean
  /** The hop that runs now. */
  hop: { back: number; off: number; speed: number; yaw: number }
  from: number
  /** Per vine: misses since he last got away from it. */
  misses: number[]
  /** Has he flown a wide turn yet? */
  diagonal: boolean
  sinceProgress: number
  farthest: Set<number>
  /** Vines whose bunch has been counted. */
  eaten: Set<number>
  checkpoint: Checkpoint
  /** Vines grabbed on the hidden way since the last open one. */
  hiddenRun: number
  fallFrom: Vec3; fallSpeed: Vec3; queenFrom: Vec3
  /** Hit in the air: he cannot grab any more. `sank`: this fall is already counted. */
  fell: boolean; sank: boolean
  peelId: number
  /** Around a boss: the memory of his file, the vine that he works on, seconds since each bunch was eaten, and whether he has lost. */
  boss: object | null; shaky: number | null; grow: number[]; won: boolean
  /** Per hazard: does it wait on the far bank now? */
  turned: boolean[]
  /** Per hazard with a hole: on which side of him the player is while he rolls by, how far over his bridge he was when a peel met him, and who has given his bananas after which flag. `restarts`: the restarts that the gifts know about. */
  guestSide: number[]; reelFrom: number[]; gifts: Map<number, Checkpoint>; restarts: number
  /** Hazards that a bump woke from their nap. They do not come back. */
  woken: Set<number>
  /** Per hazard: how often it has hit him in this round. */
  bumped: number[]
}
export type Sim = GameState & { own: Own }

export function newState(level: Level, id: MonkeyId, skill: number): Sim {
  const first = level.vines[0], hand = anchorAt(first, 0)
  hand.y -= first.length
  const taken = level.vines.map(() => false)
  return {
    level, time: 0, phase: 'ready', phaseTime: 0,
    monkey: { id, pos: hand, vel: vec(), vine: 0, swing: 0, heading: 0, eating: 0, safe: 0, bounces: 0 },
    aim: { pull: 0, yaw: 0, pumps: 0, ready: false, base: 0, targetVine: null, landing: null, path: [] },
    bananas: 0, peels: 0, taken,
    hazards: level.hazards.map((h) => ({ id: h.id, kind: h.kind, phase: 'away', phaseTime: 0, pos: { ...h.from }, vel: vec() })),
    flying: [],
    queen: { pos: queenAt(level.queenPath, first.anchor.z, vec()), sees: first.seen, catching: false },
    lastFlag: 0, hint: null, hiddenFalls: 0,
    stats: { hops: 0, misses: 0, bumps: 0, catches: 0, resets: 0 },
    boss: null, goals: { friends: false, bananas: false, hiddenWay: false },
    own: {
      stats: MONKEYS[id], skill, lean: { x: 0, z: 0 }, leanSpeed: { x: 0, z: 0 }, length: first.length, lengthSpeed: 0,
      finger: { down: false, pull: 0, yaw: 0 }, settled: 0, trail: [], commit: null, early: null, lastPull: -9, meant: true, wasBack: false, wasFront: false,
      hop: { back: 0, off: 0, speed: 0, yaw: 0 }, from: 0, misses: level.vines.map(() => 0), diagonal: false, sinceProgress: 0, farthest: new Set([0]), eaten: new Set(),
      checkpoint: { vine: 0, bananas: 0, peels: 0, taken: [...taken], eaten: new Set() },
      hiddenRun: 0, fallFrom: vec(), fallSpeed: vec(), queenFrom: vec(), fell: false, sank: false, peelId: 0, boss: null, shaky: null, grow: [], won: false, turned: level.hazards.map(() => false), guestSide: [], reelFrom: [], gifts: new Map(), restarts: 0, woken: new Set(), bumped: level.hazards.map(() => 0),
    },
  }
}

/** A place for one more copy of the state. The picture blends between two of them. */
export const copyOf = (s: GameState): GameState => copyInto(
  { ...s, monkey: { ...s.monkey, pos: vec(), vel: vec() }, aim: { ...s.aim, landing: null, path: [] }, taken: [], ...(s.down && { down: [] }), boss: null, hazards: s.hazards.map((h) => ({ ...h, pos: vec(), vel: vec() })), flying: [], queen: { ...s.queen, pos: vec() }, stats: { ...s.stats }, goals: { ...s.goals } }, s)

/** Copies everything the picture reads. It reuses the objects of `to`, so play makes almost no garbage. */
export function copyInto(to: GameState, from: GameState): GameState {
  to.time = from.time; to.phase = from.phase; to.phaseTime = from.phaseTime
  const { pos, vel } = to.monkey
  put(pos, from.monkey.pos); put(vel, from.monkey.vel)
  Object.assign(to.monkey, from.monkey); to.monkey.pos = pos; to.monkey.vel = vel
  const { path } = to.aim, landing = to.aim.landing ?? vec()
  Object.assign(to.aim, from.aim); to.aim.path = path
  to.aim.landing = from.aim.landing && (put(landing, from.aim.landing), landing)
  putAll(path, from.aim.path)
  to.bananas = from.bananas; to.peels = from.peels
  to.taken.length = from.taken.length
  for (let i = 0; i < from.taken.length; i++) to.taken[i] = from.taken[i]
  from.hazards.forEach((h, i) => {
    const mine = to.hazards[i]
    mine.phase = h.phase; mine.phaseTime = h.phaseTime; put(mine.pos, h.pos); put(mine.vel, h.vel)
    if (h.afloat !== undefined) mine.afloat = h.afloat
    if (h.dizzy !== undefined) mine.dizzy = h.dizzy
  })
  to.flying.length = Math.min(to.flying.length, from.flying.length)
  from.flying.forEach((p, i) => {
    const mine = (to.flying[i] ??= { ...p, pos: vec(), vel: vec() })
    mine.id = p.id; mine.target = p.target; mine.landed = p.landed; put(mine.pos, p.pos); put(mine.vel, p.vel)
  })
  put(to.queen.pos, from.queen.pos); to.queen.sees = from.queen.sees; to.queen.catching = from.queen.catching
  to.lastFlag = from.lastFlag; to.hint = from.hint; to.hiddenFalls = from.hiddenFalls
  Object.assign(to.stats, from.stats); Object.assign(to.goals, from.goals)
  if (from.down) (to.down ??= []).splice(0, Infinity, ...from.down)
  to.boss = from.boss && copyBoss(to.boss, from.boss)
  return to
}
function copyBoss(to: BossState | null, from: BossState): BossState {
  if (!to) return structuredClone(from)
  const { pos, parts } = to
  Object.assign(to, from); to.pos = pos; to.parts = parts
  put(pos, from.pos)
  from.parts.forEach((p, i) => { parts[i].on = p.on; put(parts[i].pos, p.pos) })
  return to
}
function putAll(to: Vec3[], from: Vec3[]): void {
  to.length = Math.min(to.length, from.length)
  for (let i = 0; i < from.length; i++) put((to[i] ??= vec()), from[i])
}

export const restLength = (s: Sim) => (s.monkey.vine === null ? SWING.length : s.level.vines[s.monkey.vine].length)
