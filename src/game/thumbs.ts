/**
 * What the thumbs mean. Every press counts at once, in the order in which it came. A flick needs no button: any finger, anywhere, and it counts
 * while the finger is still on the glass, as soon as the way is clear. No browser code, so it can be tested.
 */
import type { Command } from '../sim/types.ts'

export type Move = 'left' | 'right' | 'up' | 'down'
export const COMMAND: Record<Move, Command> = { left: { type: 'lane', way: -1 }, right: { type: 'lane', way: 1 }, up: { type: 'up' }, down: { type: 'down' } }
/** Pixels until a flick counts, and how much longer than wide it must be. `still`: a finger that rested so many milliseconds begins a new flick. */
export const FLICK = { far: 24, clear: 1.15, still: 110 }

/** One finger. It gives a move each time it has gone far enough in a new direction, or in the same one after a rest. */
export function createFlick(x: number, y: number, time: number) {
  let x0 = x, y0 = y, last: Move | null = null, lastX = x, lastY = y, moved = time
  return (x: number, y: number, time: number): Move | null => {
    if (time - moved > FLICK.still) { x0 = lastX; y0 = lastY; last = null }
    if (Math.abs(x - lastX) + Math.abs(y - lastY) > 1.5) moved = time
    lastX = x; lastY = y
    // While it goes on in the direction that has counted, the start comes along: so a turn counts from the turning point.
    if (last === 'left') x0 = Math.min(x0, x); else if (last === 'right') x0 = Math.max(x0, x); else if (last === 'up') y0 = Math.min(y0, y); else if (last === 'down') y0 = Math.max(y0, y)
    const dx = x - x0, dy = y - y0, ax = Math.abs(dx), ay = Math.abs(dy); if (Math.max(ax, ay) < FLICK.far) return null
    const move: Move | null = ax > ay * FLICK.clear ? (dx < 0 ? 'left' : 'right') : ay > ax * FLICK.clear ? (dy < 0 ? 'up' : 'down') : null
    if (!move || move === last) return null
    x0 = x; y0 = y; last = move; return move
  }
}
