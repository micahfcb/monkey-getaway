/** Decides when a thumb is shown what it can do: at the first dangers of each kind, and later only to a player who falls at the same thing again. No browser code. */
import type { GameEvent, GameState } from '../sim/types.ts'
import { bendAt } from '../sim/rush/foe.ts'
import { moveFor } from '../sim/rush/check.ts'
import { midOf, zOf } from '../sim/rush/shape.ts'
import type { Run } from '../sim/rush/run.ts'
import { PATHS } from '../sim/rush/tuning.ts'

export type Help = 'left' | 'right' | 'up' | 'down' | /** Only at a boss: what beats him. */ 'key' | /** The way to a boss. */ 'way' | null
type Known = 'sides' | 'up' | 'down'
/** So many times done, and the thumb knows it. */
export const KNOWN = 2
/** Seconds of the way to a boss from which and until which the words stand there. */
const MEET = [0.7, 3.9]
/** Seconds that he waits in a lesson before it is said, too. */
const WAITS = 1.6
/** Seconds before the danger when it is time to press. */
const SOON = { sides: 1.9, move: 0.62, early: 1.6 }

export type Coach = { /** Must it also be said? A lesson only makes the button beat, until he waits for long or has fallen at it. */ words(): boolean; /** The same level again. What he knows, he knows. */ again(): void; event(e: GameEvent): void; frame(state: GameState, dt: number): Help }

export function createCoach(): Coach {
  let wanted: Known | null = null, waits = 0, taught = false; const fell: Record<Known, boolean> = { sides: false, up: false, down: false }; const done: Record<Known, number> = { sides: 0, up: 0, down: 0 }
  const did = (k: Known) => { done[k]++ }
  return {
    again() { wanted = null; waits = 0 },
    words: () => !taught || waits > WAITS || (wanted !== null && fell[wanted]),
    event(e) {
      if (e.type === 'lane') did('sides'); else if (e.type === 'leap') did('up'); else if (e.type === 'slide') did('down')
      // A fall at something that he did not answer brings its help back.
      else if (e.type === 'fall' && wanted) { fell[wanted] = true; done[wanted] = Math.min(done[wanted], KNOWN - 1) }
    },
    frame(s, dt) {
      const { rush: r, level } = s, { course } = level
      if (!r || !course) return null
      if (s.phase !== 'swing' && s.phase !== 'fly') return null
      const { foe } = r
      if (foe) {
        if (bendAt(s as Run).stage === 0) return r.clock > MEET[0] && r.clock < MEET[1] ? 'way' : null
        // His riddle is told only to somebody who gets nowhere for long.
        if (foe.struck >= 0) return null
        if (foe.ride >= 0) return foe.hint > 2 && course.foe?.rules.now(s as Run) ? 'up' : null
        if (foe.hint > 2 && foe.key >= 0) return 'key'
      }
      const { hold } = (s as Run).own, lesson = hold < 0.8; waits = lesson ? waits + dt : 0; taught = course.rows.some((x) => x.lesson)
      const from = Math.max(0, Math.floor((r.z - PATHS.row / 2) / PATHS.row) + 1)
      for (let row = from; row < Math.min(from + 3, course.rows.length); row++) {
        const signs = course.rows[row].signs, sign = signs[r.path], far = ((sign === '-' ? zOf(row) : midOf(row)) - r.z) / r.speed; if (far < 0.1) continue
        const move = moveFor(level, row, r.path), good = course.good[row]
        if (!signs.some((x) => x !== '.' && x !== '#')) {
          // No danger here, but bananas on another path: the first lesson.
          if (done.sides < 1 && row < 5 && good !== r.path && r.clock > 0.5) return good < r.path ? 'left' : 'right'
          continue
        }
        if (move === 'swing') { wanted = null; return null }
        const aside = [r.path - 1, r.path + 1].filter((p) => moveFor(level, row, p) === 'swing').sort((a, b) => Math.abs(a - good) - Math.abs(b - good))[0]
        if (aside !== undefined && (move === null || (done.sides < KNOWN && !(lesson && moveFor(level, row, 0) !== null)))) { wanted = 'sides'; return (lesson || done.sides < KNOWN) && far < SOON.sides ? (aside < r.path ? 'left' : 'right') : null }
        if (move === null) return null
        const kind = move === 'leap' ? 'up' : 'down'; wanted = kind
        return aside === undefined && (lesson || done[kind] < KNOWN) && far < (lesson ? 9 : SOON.move) && r.move !== move ? kind : null
      }
      return null
    },
  }
}
