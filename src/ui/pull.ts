/** Where the finger has to go for the next vine. The helping hand draws exactly this way. No browser code. */
import { gesture } from '../sim/gesture.ts'
import { wrap, yawTo } from '../sim/math.ts'
import type { GameState } from '../sim/types.ts'

/** The farthest that the hand goes to a side, in full pulls. */
const MOST = 1.1
/** Up to this turn, in radians, a straight pull arrives too, and the hand shows the simplest one. */
const STRAIGHT = 0.1
/** How far to the side a full pull must go for this turn: positive is right. It asks the real gesture, so the hand can never show another way than the finger needs. */
export function acrossFor(yaw: number): number {
  if (Math.abs(yaw) < STRAIGHT) return 0
  let best = 0, off = Math.abs(gesture(0, 1).yaw - yaw)
  for (let i = 1; i <= MOST * 100; i++) for (const x of [i / 100, -i / 100]) { const d = Math.abs(gesture(x, 1).yaw - yaw); if (d < off - 1e-9) { off = d; best = x } }
  return best
}
/** The same for the vine of the hint, or else for the next one on the open way. After the last vine: for the friends. */
export function acrossNow({ level, monkey, hint, aim }: GameState): number {
  const from = level.vines.find((v) => v.id === monkey.vine); if (!from) return 0
  const to = level.vines.find((v) => v.id === (hint ?? from.next[0]))
  // The finger counts from `aim.base`. The rules turn it around a boss, and after misses.
  return acrossFor(wrap(yawTo(from.anchor, to?.anchor ?? level.goal) - (aim.base ?? from.base ?? 0)))
}
