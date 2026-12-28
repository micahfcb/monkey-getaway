/** Plays whole rounds without a picture. */
import type { GameEvent, GameState, Level } from '../types.ts'
import { createGame, step } from '../index.ts'
import { STEP } from '../tuning.ts'
import { createPlayer, type PlayerName } from './hands.ts'

export type Round = {
  won: boolean; time: number; state: GameState
  /** Longest time without a new vine, and the time of the first grab. */
  longestWait: number; firstGrab: number
  /** Seconds when he came to the boss, and when each stage was won. Empty: never. */
  boss: number[]
}
/** A small child gives up some time. This is about three times as long as a smooth trip. */
export const patience = (level: Level) => 45 + level.vines.filter((v) => v.way === 'main' && !v.small && v.base === undefined).length * 7

/** So long a child tries one time around a boss. */
export const BOSS_PATIENCE = 120

export function playRound(level: Level, name: PlayerName, seed: number, skill = 0, watch?: (s: GameState, events: GameEvent[]) => void, bossStage?: 1 | 2 | 3): Round {
  const state = createGame(level, 'yaya', skill, bossStage), act = createPlayer(name, seed), end = patience(level), boss: number[] = []
  // Nobody starts at the same moment.
  for (let i = 0; i < (seed * 37) % 240; i++) step(state, [])
  const start = state.time
  let last = start, longestWait = 0, firstGrab = 0
  const reached = new Set([0])
  // The boss gets patience of its own, from the moment he is met.
  while (state.phase !== 'won' && state.time - start < (boss.length ? boss[0] + BOSS_PATIENCE : end)) {
    const events = step(state, act(state), STEP)
    watch?.(state, events)
    if (state.phase === 'bossIntro' && !boss.length) boss.push(state.time - start)
    for (const e of events) {
      if (e.type === 'bossHit') boss.push(state.time - start)
      if (e.type === 'grab') {
        firstGrab ||= state.time - start
        if (!reached.has(e.vine)) { reached.add(e.vine); longestWait = Math.max(longestWait, state.time - last); last = state.time }
      }
    }
  }
  return { won: state.phase === 'won', time: state.time - start, state, longestWait, firstGrab, boss }
}
