/**
 * What the thumbs mean. Every press counts at once, in the order in which it came. A flick needs no button: any finger, anywhere, and it counts
 * while the finger is still on the glass, as soon as the way is clear. No browser code, so it can be tested.
 */
import type { Command } from '../sim/types.ts'

export type Move = 'left' | 'right' | 'up' | 'down'
export const COMMAND: Record<Move, Command> = { left: { type: 'lane', way: -1 }, right: { type: 'lane', way: 1 }, up: { type: 'up' }, down: { type: 'down' } }
/**
 * `far`: pixels until a swipe counts, and `clear`: how much longer than wide it must be. `turn`: pixels until a new direction counts while the finger stays down,
 * so the way back of a hand is not a move. `still`: a finger that rested so many milliseconds begins a new swipe. `chunk`: shorter ways than this only tremble.
 */
export const FLICK = { far: 24, clear: 1.1, turn: 60, still: 180, chunk: 5 }

/** One finger. It gives a move as soon as it has gone far enough, and one more after a rest or a clear turn. A thumb swipes in an arc: that is still one move. */
export function createFlick(x: number, y: number, time: number) {
  let x0 = x, y0 = y, last: Move | null = null, lastX = x, lastY = y, moved = time
  return (x: number, y: number, time: number): Move | null => {
    if (time - moved > FLICK.still) { x0 = lastX; y0 = lastY; last = null; moved = time }
    const sx = x - lastX, sy = y - lastY
    if (Math.hypot(sx, sy) >= FLICK.chunk) {
      moved = time; lastX = x; lastY = y
      // While it goes on in the direction that has counted, the start comes along, so a new direction is measured from the turning point.
      const on = last === 'left' ? -sx : last === 'right' ? sx : last === 'up' ? -sy : last === 'down' ? sy : 0, across = last === 'left' || last === 'right' ? Math.abs(sy) : Math.abs(sx)
      if (last && on > 0 && on >= across) { x0 = x; y0 = y }
    }
    const dx = x - x0, dy = y - y0, ax = Math.abs(dx), ay = Math.abs(dy); if (Math.max(ax, ay) < (last ? FLICK.turn : FLICK.far)) return null
    const move: Move | null = ax > ay * FLICK.clear ? (dx < 0 ? 'left' : 'right') : ay > ax * FLICK.clear ? (dy < 0 ? 'up' : 'down') : null
    if (!move || move === last) return null
    x0 = lastX = x; y0 = lastY = y; moved = time; last = move; return move
  }
}
