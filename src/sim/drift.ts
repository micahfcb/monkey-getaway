/** Vines that swim with the current. The only place that knows where a vine hangs at a moment. */
import type { Vec3, Vine } from './types.ts'
import { put, vec } from './math.ts'

export function anchorAt(vine: Pick<Vine, 'anchor' | 'drift'>, time: number, into: Vec3 = vec()): Vec3 {
  put(into, vine.anchor)
  if (vine.drift) into[vine.drift.axis] += vine.drift.amplitude * Math.sin((2 * Math.PI * time) / vine.drift.period + vine.drift.phase)
  return into
}
/** A drift this wide carries him along: a ferry. He has to wait until it comes near. */
export const isFerry = (vine: Pick<Vine, 'drift'>) => !!vine.drift && vine.drift.amplitude > 2
