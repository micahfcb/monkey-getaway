import { Object3D, type BatchedMesh } from 'three'
import type { Chapter } from '../../../sim/rush/chapters.ts'
import { bendOf, heightAt, midOf, slopeOf } from '../../../sim/rush/shape.ts'
import { rivalAt } from '../../cast/riding.ts'
import type { Frame } from '../../parts.ts'
import type { Kit } from '../../kit.ts'
import { smooth } from '../../random.ts'
import { funnel } from './pads.ts'
import { kart, runner, ship } from './vehicles.ts'

export const rides = { kart, rival: (m: Parameters<typeof kart>[0]) => kart(m, true), runner, ship, funnel }
export type Ride = keyof typeof rides
export function modelsFor(chapter: Chapter): Ride[] {
  switch (chapter) {
    case 'turbo': return ['kart', 'rival']
    case 'dino': return ['runner', 'runner', 'runner']
    case 'pirate': return ['ship']
    case 'storm': return ['funnel']
    default: return []
  }
}

/** Keep the toy under the body as it moves between paths. On a road the
 * suspension, not the rider's height, absorbs the movement of the vines. */
export function createRides(root: BatchedMesh, kit: Kit, chapter: Chapter, ids: number[]) {
  const pose = new Object3D(), motion = kit.reducedMotion ? 0 : 1
  function draw(id: number, x: number, y: number, z: number, turn: number, pitch: number,
    roll: number, scale: number, height = 1) {
    pose.position.set(x, y, -z)
    pose.rotation.set(pitch * motion, turn, roll * motion, 'YXZ')
    pose.scale.set(scale, scale * height, scale)
    pose.updateMatrix()
    root.setMatrixAt(id, pose.matrix)
    kit.shadeUnder({ x, y, z }, scale * 1.13, .78)
  }
  return ({ state: s, time, loot }: Frame) => {
    const r = s.rush!, g = r.gadget, z = r.z, y = heightAt(z) + r.up
    const x = r.side + bendOf(z) + .2, yaw = -Math.atan(slopeOf(z))
    const tilt = Math.max(-.32, Math.min(.32, -.013 * r.slip))
    if (chapter === 'turbo') {
      root.setVisibleAt(ids[0], r.free)
      root.setVisibleAt(ids[1], !!loot)
      if (r.free) draw(ids[0], x, y - .32, z, yaw + tilt, g ? .045 : 0, tilt * .35, .85,
        Math.min(1.24, (y - .32) / 2.13) / .85)
      if (loot) {
        const rival = rivalAt(r)
        draw(ids[1], rival.x, rival.y - .44, rival.z, -Math.atan(slopeOf(rival.z)), 0, 0, .84)
      }
      return
    }
    for (const id of ids) root.setVisibleAt(id, !!g && r.free)
    if (!g || !r.free) return
    const far = midOf(g.target) - z, size = Math.max(.001, smooth(-2, -.65, far))
    switch (chapter) {
      case 'dino': {
        const step = time * 11
        draw(ids[0], x, y - .36, z, yaw + tilt, .06 * Math.sin(step), .07 * Math.cos(step), size,
          Math.min(1.29, (y - .36) / 2.1))
        for (const i of [1, 2]) {
          const side = i === 1 ? -1 : 1, ahead = z + .56 + motion * .26 * Math.sin(step / 3 + i)
          const lane = r.side + 2.7 * side, stride = Math.cos(step + i)
          const growing = smooth(0, 2.5, z - midOf(g.row)) * smooth(7.1, 5.35, Math.abs(lane))
          draw(ids[i], bendOf(ahead) + lane, 1.62 + stride * .088 * motion, ahead, yaw + tilt,
            stride * .13, .11 * Math.sin(step + i), Math.max(.001, .76 * size * growing))
        }
        break
      }
      case 'pirate':
        draw(ids[0], x, y - .42, z, yaw + tilt, .23 * Math.sin((z - midOf(g.row)) * .33), .14 * Math.sin(time * 4) + tilt, size)
        break
      case 'storm':
        draw(ids[0], x, y - 1.05, z, motion * time * 5, 0, tilt, size, 1.39)
    }
  }
}
