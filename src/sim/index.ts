/**
 * The rules of Monkey Getaway. No browser code here: the same commands always give the same run.
 * createGame() makes a state, step() moves it by one fixed step and says what happened. The rules themselves: rush/run.ts.
 */
import { createRun, stepRun, type Run } from './rush/run.ts'
import type { Start } from './rush/help.ts'
import type { Command, GameEvent, GameState, Level, MonkeyId } from './types.ts'

export { copyInto, copyOf } from './copy.ts'
export { anchorAt } from './drift.ts'
/** Seconds of one step. */
export const STEP = 1 / 60

export { partyOf } from './rush/party.ts'
export { flagOf, helpAfter, NO_HELP, type Flag, type Help, type Start } from './rush/help.ts'
/** He goes by himself: nothing waits for a first touch. `start`: what the shell knows from the tries before, see rush/help.ts. `true` is short for `{ known: true }`: a boss begins right at his first round. */
export const createGame = (level: Level, monkey: MonkeyId = 'yaya', start: boolean | Start = {}): GameState => createRun(level, monkey, true, typeof start === 'boolean' ? { known: start } : start)
export const step = (state: GameState, commands: readonly Command[], dt = STEP): GameEvent[] => stepRun(state as Run, commands, dt)
