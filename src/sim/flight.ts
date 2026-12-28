/** The air: one step of flight, and what he can grab there. The aim line and the real flight share this code, so they always agree. */
import type { GameState, Level, Vec3 } from './types.ts'
import { flat } from './math.ts'
import { BODY_RADIUS, FLIGHT, HAND, STEP, type MonkeyStats } from './tuning.ts'

/** Landing among the friends, in the place of a vine number. */
export const GOAL = -1

export function flyStep(pos: Vec3, vel: Vec3, dt: number): void {
  pos.x += vel.x * dt; pos.z += vel.z * dt
  pos.y += vel.y * dt - 0.5 * FLIGHT.gravity * dt * dt
  vel.y -= FLIGHT.gravity * dt
}

/** Houses, trees and cliffs are solid: he bounces off them. Only a small monkey fits through a hole. */
export function hitsWall(level: Level, pos: Vec3, stats: MonkeyStats): boolean {
  for (const b of level.blockers) {
    const x = pos.x - b.pos.x, z = pos.z - b.pos.z, c = Math.cos(b.yaw), s = Math.sin(b.yaw)
    const across = x * c - z * s, deep = x * s + z * c
    if (pos.y >= b.pos.y + b.size.y || Math.abs(across) >= b.size.x / 2 + SIDE || Math.abs(deep) >= b.size.z / 2 + SIDE) continue
    if (!b.hole || !stats.small || Math.hypot(across, pos.y - b.pos.y - b.hole.y) > b.hole.radius) return true
  }
  return false
}
const SIDE = 0.7 * BODY_RADIUS

/** The vine that he takes hold of at this moment, or GOAL, or null. He waits until he is as close as he gets. */
export function grabAt({ level, down, own: { stats } }: GameState & { own: { stats: MonkeyStats } }, from: number, pos: Vec3, vel: Vec3): number | null {
  const reach = FLIGHT.grab * stats.grab, hand = pos.y + HAND
  for (const v of level.vines) {
    const dz = v.anchor.z - pos.z
    if (v.id === from || down?.[v.id] || dz > reach || dz < -reach) continue
    const dx = v.anchor.x - pos.x, ring = v.anchor.y - v.length
    if (dx * dx + dz * dz > reach * reach || hand > v.anchor.y - FLIGHT.top || hand < ring - 2 * FLIGHT.below) continue
    const closer = dx * vel.x + dz * vel.z > 0, soonTooLow = vel.y < 0 && hand + vel.y * STEP < ring - FLIGHT.below
    if (closer && !soonTooLow) continue
    return v.id
  }
  if (!level.vines[from].next.length && vel.y < 0 && pos.y < level.goal.y + 0.9 && flat(pos, level.goal) < FLIGHT.goal) return GOAL
  return null
}
