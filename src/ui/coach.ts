/** What the player is shown right now: the move that helps, the sewn hand that shows it, and which words stand there. No browser code. */
import type { GameState, Move } from '../sim/types.ts'
import { bendAt } from '../sim/rush/foe.ts'
import type { Run } from '../sim/rush/run.ts'

export type Words = Move | /** Only at a boss: what beats him. */ 'key' | 'hole' | /** The same at the giant poop. */ 'string' | /** The way to a boss. */ 'way' | null
export type Tip = { glow: Move | null; /** The way waits, and the hand shows this press. */ hand: Move | null; words: Words }
/** Seconds of the way to a boss from which and until which the words stand there. */
const MEET = [0.7, 3.9]
/** So long he waits in a lesson before it is said: soon when the move is new, later when he has done it once. */
const SAY = { first: 0.35, later: 1.5 }
const nothing = (): Tip => ({ glow: null, hand: null, words: null })

export function tipOf(s: GameState): Tip {
  const { rush: r, level } = s
  if (!r || (s.phase !== 'swing' && s.phase !== 'fly')) return nothing()
  const { glow, lesson, foe } = r, tip: Tip = { glow, hand: null, words: null }
  if (foe) {
    if (bendAt(s as Run).stage === 0) { if (r.clock > MEET[0] && r.clock < MEET[1]) tip.words = 'way' }
    // His riddle is told only to somebody who gets nowhere for long.
    else if (foe.struck < 0 && foe.hint > 2) tip.words = foe.ride >= 0 ? glow : foe.key < 0 ? null : foe.strings ? 'string' : level.boss === 'loop' ? 'hole' : 'key'
  }
  if (lesson?.waiting) { tip.hand = lesson.wants; if (lesson.waits > (lesson.got ? SAY.later : SAY.first)) tip.words = lesson.wants }
  return tip
}
