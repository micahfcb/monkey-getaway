import { bendOf, zOf } from '../../sim/rush/shape.ts'
import type { RushState } from '../../sim/types.ts'
import { carried } from './acts.ts'
import type { Pose } from './pose.ts'

/** Sit forward with the feet braced and hands on opposite grips. */
export function ride(p: Pose, time: number, lean: number, duck: boolean) {
  carried(p, time, 0)
  p.handLx = .24
  p.handRx = -.24
  p.handLy = p.handRy = .02
  p.handLz = p.handRz = .34
  p.curlL = p.curlR = .89
  p.hipsZ = -.12 * lean
  p.headZ = .19 * lean
  p.headX = duck ? -.42 : -.15
  p.chestX = duck ? -.52 : -.21
  p.tailDown = .4
  p.tailAside = -.86
  p.mouth = .48
  p.brow = .68
}

/** The other driver uses the checked shoulder, clear of the five lanes.
 * Position comes from the chase itself, including the dash after a catch. */
export function rivalAt(r: RushState) {
  const z = zOf(r.friend)
  return { x: bendOf(z) + (r.caught % 2 ? -6.66 : 6.66), y: 2.22, z }
}
