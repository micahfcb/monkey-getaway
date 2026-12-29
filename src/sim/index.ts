/**
 * The rules of Monkey Getaway. No browser code here: the same commands always give the same run.
 * createGame() makes a state, step() moves it by one fixed step and says what happened. The rules themselves: rush/run.ts.
 */
import { createRun, stepRun, type Run } from './rush/run.ts'
import type { Command, GameEvent, GameState, Level, MonkeyId } from './types.ts'

export { copyInto, copyOf } from './copy.ts'
export { anchorAt } from './drift.ts'
/** Seconds of one step. */
export const STEP = 1 / 60

/** He goes by himself: nothing waits for a first touch. `known`: a boss begins right at his first round, without the way to him. */
export const createGame = (level: Level, monkey: MonkeyId = 'yaya', known = false): GameState => createRun(level, monkey, true, known)
export const step = (state: GameState, commands: readonly Command[], dt = STEP): GameEvent[] => stepRun(state as Run, commands, dt)
