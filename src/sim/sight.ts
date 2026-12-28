/** The queen's sight. This is the only place that decides which vines she can see. */
import type { Blocker, Level, Vec3, Vine } from './types.ts'
import { clamp, mix } from './math.ts'
import { HAND, QUEEN } from './tuning.ts'

/** Where she glides while the player is at `z`: on her path, a little ahead. */
export function queenAt(path: Vec3[], z: number, into: Vec3): Vec3 {
  const at = z + QUEEN.lead
  let i = 1
  while (i < path.length - 1 && path[i].z < at) i++
  const a = path[i - 1], b = path[i], t = clamp((at - a.z) / (b.z - a.z), 0, 1)
  into.x = mix(a.x, b.x, t); into.y = mix(a.y, b.y, t); into.z = mix(a.z, b.z, t)
  return into
}

/** Does the straight line from `a` to `b` pass through the box of a blocker? `pos` is the middle of its foot. */
export function blocks(box: Blocker, a: Vec3, b: Vec3): boolean {
  const cos = Math.cos(box.yaw), sin = Math.sin(box.yaw)
  const local = (p: Vec3) => {
    const x = p.x - box.pos.x, z = p.z - box.pos.z
    return [x * cos - z * sin, p.y - box.pos.y - box.size.y / 2, x * sin + z * cos]
  }
  const from = local(a), to = local(b), half = [box.size.x / 2, box.size.y / 2, box.size.z / 2]
  let enter = 0, leave = 1
  for (let i = 0; i < 3; i++) {
    const d = to[i] - from[i]
    if (Math.abs(d) < 1e-9) { if (Math.abs(from[i]) > half[i]) return false; continue }
    const t1 = (-half[i] - from[i]) / d, t2 = (half[i] - from[i]) / d
    enter = Math.max(enter, Math.min(t1, t2)); leave = Math.min(leave, Math.max(t1, t2))
    if (enter > leave) return false
  }
  return true
}

/** She sees a vine when nothing stands between her and the body of a monkey that hangs there. */
export function sees(vine: Pick<Vine, 'anchor' | 'length'>, blockers: Blocker[], path: Level['queenPath']): boolean {
  const queen = queenAt(path, vine.anchor.z, { x: 0, y: 0, z: 0 })
  const body = { x: vine.anchor.x, y: vine.anchor.y - vine.length - HAND, z: vine.anchor.z }
  return !blockers.some((b) => blocks(b, queen, body))
}
