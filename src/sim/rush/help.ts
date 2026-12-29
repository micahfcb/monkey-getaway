/**
 * What the shell keeps for a level between two tries, and hands to the next run. It is plain data, so it can lie in the save. The game gets easier with it, and nobody is told.
 */
import type { GameState, Move } from '../types.ts'
import type { Run } from './run.ts'
import { ADAPT, FOE, PLAYS, QUEENS } from './tuning.ts'

export type Help = { /** Tries that ended with the last queen gone. */ lost: number; /** Rows of the way where he fell. */ falls: number[] }
export const NO_HELP: Help = { lost: 0, falls: [] }
/** Has he really played in this run? A few swipes, and at least one to the side. Without that nothing makes the game easier, no new flag counts, and no hit on a boss stays. */
export const plays = ({ own }: Run): boolean => own.swipes >= PLAYS.swipes && own.asides >= PLAYS.asides
/** After a run has ended, however it ended. A win makes the next try a normal one again. */
export function helpAfter(help: Help, state: GameState): Help {
  if (state.phase === 'won' || state.phase === 'arrive') return NO_HELP
  if (!plays(state as Run)) return help
  return { lost: help.lost + (state.stats.resets > 0 ? 1 : 0), falls: [...new Set([...help.falls, ...(state as Run).own.fell])].slice(-ADAPT.places) }
}
/** Queens at the start: three, after two lost tries four, then five. */
export const queensFor = ({ lost }: Help): number => QUEENS + Math.min(2, Math.max(0, lost - 1))

/** The last flag that he has passed, and what he had there. At a boss: the hearts that are left. */
export type Flag = { flag: number; bananas: number; caught: number; misses: number; hearts: number }
/** From here the next run goes on, or null: from the start. Ask when a run is lost. */
export function flagOf(state: GameState): Flag | null {
  const { at, had } = (state as Run).own, foe = state.rush!.foe
  if (foe) { const hearts = plays(state as Run) ? foe.hearts : had; return hearts < FOE.hearts && hearts > 0 ? { flag: -1, bananas: state.bananas, caught: 0, misses: state.stats.misses, hearts } : null }
  return at && { ...at, misses: state.stats.misses }
}
/** How a run starts. `known`: at a boss he begins right at the first round. */
export type Start = { known?: boolean; help?: Help; from?: Flag | null }
export const ALL_MOVES: readonly Move[] = ['left', 'right', 'up', 'down']
