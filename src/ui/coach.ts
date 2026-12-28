/** Decides when the hand helps. It shows each thing once, and comes back only to a player who is stuck. No browser code. */
import type { GameEvent, GameState } from '../sim/types.ts'

export type Help = 'pull' | 'peel' | null
/** Seconds without a try before the hand shows the pull: the first time, and later. */
export const FIRST = 1.4, STUCK = 9
/** The peel hint goes away by itself. */
export const PEEL_TIME = 5

export type Coach = {
  /** What the player just learned, or null. */
  event(e: GameEvent): 'pull' | 'peel' | null
  frame(state: GameState, dt: number): Help
}
/** `teach`: what this player has never done. */
export function createCoach(teach: { pull: boolean; peel: boolean }): Coach {
  let needsPull = teach.pull, needsPeel = teach.peel, idle = 0, peelFor = 0
  return {
    event(e) {
      if (e.type === 'takeoff') { idle = 0; if (needsPull) { needsPull = false; return 'pull' } }
      if (e.type === 'throw' && needsPeel) { needsPeel = false; peelFor = 0; return 'peel' }
      return null
    },
    frame(s, dt) {
      const waits = s.phase === 'ready' || s.phase === 'hang'
      idle = waits ? idle + dt : s.phase === 'pull' ? idle : 0
      if (needsPeel && s.peels > 0 && peelFor === 0 && waits && s.hazards.some((h) => (h.phase === 'sign' || h.phase === 'active') && h.pos.z > s.monkey.pos.z - 1 && h.pos.z < s.monkey.pos.z + 14)) peelFor = PEEL_TIME
      if (peelFor > 0) { peelFor -= dt; if (peelFor <= 0) needsPeel = false; else if (waits) return 'peel' }
      return waits && idle > (needsPull ? FIRST : STUCK) ? 'pull' : null
    },
  }
}
