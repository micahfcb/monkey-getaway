/** Decides when the hand helps. It shows each thing once, and comes back only to a player who is stuck. No browser code. */
import type { GameEvent, GameState } from '../sim/types.ts'

export type Help = 'pull' | 'peel' | 'slippery' | null
/** Seconds without a try before the hand shows the pull: the first time and when the rules name a vine, and later. */
export const FIRST = 1.4, STUCK = 9
/** The peel hint goes away by itself. */
export const PEEL_TIME = 5

export type Coach = {
  /** What the player just learned, or null. */
  event(e: GameEvent): 'pull' | 'peel' | null
  /** `peels`: how many the button shows. A peel that still flies to it does not count yet. */
  frame(state: GameState, dt: number, peels: number): Help
}

/** So many rounds must fail in a row before a word helps. Whoever finds the secret alone is proud of it. */
export const FAILED = 3
/** The beaver walks on a log: the moment for a small hint. It says what peels are like, and never where one belongs. */
const MAYBE = (s: GameState): boolean => s.boss?.id === 'beaver' && s.stats.hops > 0 && s.flying.length === 0 && (s.boss.mode === 'proud' || s.boss.mode === 'run') && s.monkey.vine !== null

/** `teach`: what this player has never done. */
export function createCoach(teach: { pull: boolean; peel: boolean }): Coach {
  let needsPull = teach.pull, needsPeel = teach.peel, idle = 0, peelFor = 0, failed = 0, mode = ''
  return {
    event(e) {
      if (e.type === 'bossHit') failed = 0
      if (e.type === 'takeoff') { idle = 0; if (needsPull) { needsPull = false; return 'pull' } }
      if (e.type === 'throw' && needsPeel) { needsPeel = false; peelFor = 0; return 'peel' }
      return null
    },
    frame(s, dt, peels) {
      // His first laugh ends the round in which he shows it himself.
      if (s.boss && s.boss.mode !== mode) { mode = s.boss.mode; if (mode === 'laugh') failed++ }
      if (failed > FAILED && MAYBE(s) && peels > 0 && s.phase !== 'pull') return 'slippery'
      const waits = s.phase === 'ready' || s.phase === 'hang'
      idle = waits ? idle + dt : s.phase === 'pull' ? idle : 0
      if (needsPeel && peels > 0 && s.peels > 0 && peelFor === 0 && waits && !!s.aim.throws) peelFor = PEEL_TIME
      if (peelFor > 0) { peelFor -= dt; if (peelFor <= 0) needsPeel = false; else if (waits && s.aim.throws) return 'peel' }
      return waits && idle > (needsPull || (s.hint !== null && !s.boss) ? FIRST : STUCK) ? 'pull' : null
    },
  }
}
