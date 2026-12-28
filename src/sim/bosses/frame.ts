/**
 * What all bosses share: the ring of vines, bananas that grow back, vines that drop and come back, stages, and the end.
 * A boss file only decides what its boss does and when a peel works. It keeps its memory in one object of its own.
 */
import type { BossState, GameEvent, Vec3 } from '../types.ts'
import { flat } from '../math.ts'
import { bodyOf, enter, onVine } from '../monkey.ts'
import type { Sim } from '../state.ts'
import { BOSS } from '../tuning.ts'

export type Stage = BossState['stage']
export type BossRules = {
  /** Puts him into the ring at this stage, with a fresh memory. */
  start(s: Sim, stage: Stage): BossState
  /** One step. He moves, and changes his mode with `act`. */
  move(s: Sim, boss: BossState, dt: number, events: GameEvent[]): void
  /** The part that a throw is meant for. `wanted` is the part under the finger, undefined for the button. Null: nothing to throw at now. */
  mark(s: Sim, boss: BossState, wanted: number | undefined): number | null
  /** Where a peel for this part comes down now. Null: the part is gone. */
  spot(s: Sim, boss: BossState, part: number): Vec3 | null
  /** A peel has arrived there. */
  peel(s: Sim, boss: BossState, part: number, events: GameEvent[]): void
  /** Is he in the way of a body at this place, `ahead` seconds from now? The aim line asks for later moments, so he must know his own next moves. */
  blocks?(s: Sim, boss: BossState, pos: Vec3, ahead: number): boolean
  /** Somebody has just flown against him. */
  bumped?(s: Sim, boss: BossState, events: GameEvent[]): void
  /** The player seems lost: show him the next vine. */
  nudges?(s: Sim, boss: BossState): boolean
}

export function act(boss: BossState, mode: string, events: GameEvent[]): void {
  boss.mode = mode; boss.modeTime = 0
  events.push({ type: 'bossMode', mode })
}

/** Vines of the ring: the place in the ring, and back to the id. */
export const ringId = (s: Sim, place: number) => { const { first, count } = s.level.arena!; return first + (((place % count) + count) % count) }
export const placeOf = (s: Sim, vine: number) => vine - s.level.arena!.first

/** The vine comes down. Whoever still hangs there comes down too. A hop that has begun is never spoiled. */
export function dropVine(s: Sim, vine: number): void {
  s.down![vine] = true
  if (s.own.shaky === vine) s.own.shaky = null
}
export function growBack(s: Sim, vine: number): void { s.down![vine] = false }

/** Once per step: whoever hangs on a vine that is down falls, and bananas grow back where he does not hang. */
export function tend(s: Sim, dt: number): void {
  const { vine } = s.monkey, { first, count } = s.level.arena!, { grow } = s.own
  if (vine !== null && s.down![vine] && onVine(s) && !s.own.commit) {
    const body = bodyOf(s)
    s.own.from = vine; s.own.fell = true; s.own.sank = false
    s.monkey.vine = null; s.monkey.swing = 0
    Object.assign(s.monkey.pos, body); s.monkey.vel.x *= 0.3; s.monkey.vel.z *= 0.3; s.monkey.vel.y = 0
    s.aim.path.length = 0; s.aim.landing = s.aim.targetVine = null
    enter(s, 'fly')
  }
  for (let i = 0; i < count; i++) {
    const id = first + i
    if (!s.taken[id] || s.monkey.vine === id) { grow[i] = 0; continue }
    grow[i] = (grow[i] ?? 0) + dt
    if (grow[i] >= BOSS.grow && !s.down![id]) s.taken[id] = false
  }
}

/** The boss has lost a stage. After the third one he is a good sport. */
export function stageWon(boss: BossState, events: GameEvent[]): boolean {
  events.push({ type: 'bossHit', stage: boss.stage })
  if (boss.stage === 3) return true
  boss.stage = (boss.stage + 1) as Stage
  return false
}

/** Moves on the ground toward a spot. True when he is there. */
export function walkTo(boss: BossState, to: Vec3, speed: number, dt: number): boolean {
  const far = flat(boss.pos, to), step = speed * dt
  if (far <= step) { boss.pos.x = to.x; boss.pos.z = to.z; return true }
  const x = (to.x - boss.pos.x) / far, z = (to.z - boss.pos.z) / far
  boss.pos.x += x * step; boss.pos.z += z * step
  boss.yaw = Math.atan2(x, z)
  return false
}
