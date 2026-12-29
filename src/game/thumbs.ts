/**
 * What the thumbs mean. One swipe is one move: any finger, anywhere on the glass, and it counts while the finger is still on its way.
 * Every move counts at once, in the order in which it came. No browser code, so it can be tested.
 */
import type { Command, Move } from '../sim/types.ts'

export type { Move }
export const COMMAND: Record<Move, Command> = { left: { type: 'lane', way: -1 }, right: { type: 'lane', way: 1 }, up: { type: 'up' }, down: { type: 'down' } }
/**
 * Made for small thumbs: short, slow, slanted and curved swipes. Lengths are shares of `far`, the pixels until a swipe counts.
 * `clear`: at `far` it must be so much longer than wide, and at `sure` the longer side simply wins. `turn` and `steep`: so long, and so much longer than wide, is a corner that counts without a stop. A thumb draws an arc, and that is no corner.
 * `still`: after so many milliseconds without a move the same swipe can come again. `back`: the way back of a hand is no swipe, unless it waited so long before. `home`: so far back, and it is on its way back.
 * `trembles`: a shorter way is no way, in pixels.
 */
export const SWIPE = { far: 18, clear: 1.2, sure: 1.8, turn: 2.4, steep: 2.5, still: 120, back: 260, home: 0.7, trembles: 5 }
const AGAINST: Record<Move, Move> = { left: 'right', right: 'left', up: 'down', down: 'up' }
const moveOf = (dx: number, dy: number): Move => (Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down')

/** One finger, from where it came down. It gives a move as soon as one is clear. */
export function createSwipe(x: number, y: number, time: number, far = SWIPE.far) {
  // Where the way began that is measured now, and the last place that was more than a tremble away.
  let x0 = x, y0 = y, px = x, py = y, at = time
  /** The move that has counted. `on`: the finger is still on the way of that move. */
  let last: Move | null = null, on = false
  return (x: number, y: number, time: number): Move | null => {
    const sx = x - px, sy = y - py; if (Math.hypot(sx, sy) < SWIPE.trembles) return null
    const rest = time - at, step = moveOf(sx, sy)
    if (last && rest > SWIPE.still) { on = false; x0 = px; y0 = py; if (rest > SWIPE.back) last = null }
    px = x; py = y; at = time
    // On the same way the start comes along. So a corner is measured from where it begins, and an arc never becomes one.
    if (on && step === last) { x0 = x; y0 = y; return null }
    // The hand goes back to where it came from. Then the same swipe can come again.
    if (last && step === AGAINST[last]) { if (on && Math.hypot(x - x0, y - y0) < far * SWIPE.home) return null; on = false; x0 = x; y0 = y; return null }
    const dx = x - x0, dy = y - y0, ax = Math.abs(dx), ay = Math.abs(dy), long = Math.max(ax, ay), wide = Math.min(ax, ay)
    if (on ? long < far * SWIPE.turn || long < wide * SWIPE.steep : long < far || (long < wide * SWIPE.clear && long < far * SWIPE.sure)) return null
    const move = moveOf(dx, dy); if (last && move === AGAINST[last]) { x0 = x; y0 = y; return null }
    last = move; on = true; x0 = x; y0 = y; return move
  }
}
