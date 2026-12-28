/** The air: one step of flight, and what he can grab there. The aim line and the real flight share this code, so they always agree. */
import type { Bridge, GameState, Level, Vec3 } from './types.ts'
import { anchorAt } from './drift.ts'
import { flat, vec } from './math.ts'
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

/** Height of the top of a bridge over this place, or null beside it. */
export function deckAt({ from, to, height, width }: Bridge, x: number, z: number): number | null {
  const dx = to.x - from.x, dz = to.z - from.z, long = dx * dx + dz * dz, u = ((x - from.x) * dx + (z - from.z) * dz) / long
  const aside = Math.abs((x - from.x) * dz - (z - from.z) * dx) / Math.sqrt(long)
  return u <= 0 || u >= 1 || aside > width / 2 + SIDE ? null : 4 * height * u * (1 - u)
}
/** The bridge that he touches with his feet now. */
export function bridgeUnder(level: Level, pos: Vec3): Bridge | null {
  for (const b of level.bridges ?? []) {
    const deck = deckAt(b, pos.x, pos.z)
    if (deck !== null && pos.y - BODY_RADIUS < deck && pos.y > deck - BODY_RADIUS) return b
  }
  return null
}

const spot = vec()
/** The vine that he takes hold of at this moment, or GOAL, or null. He waits until he is as close as he gets. */
export function grabAt({ level, down, own: { stats } }: GameState & { own: { stats: MonkeyStats } }, from: number, pos: Vec3, vel: Vec3, time: number): number | null {
  const reach = FLIGHT.grab * stats.grab, hand = pos.y + HAND
  for (const v of level.vines) {
    const at = v.drift ? anchorAt(v, time, spot) : v.anchor, dz = at.z - pos.z
    if (v.id === from || down?.[v.id] || dz > reach || dz < -reach) continue
    const dx = at.x - pos.x, ring = v.anchor.y - v.length
    if (dx * dx + dz * dz > reach * reach || hand > v.anchor.y - FLIGHT.top || hand < ring - 2 * FLIGHT.below) continue
    const closer = dx * vel.x + dz * vel.z > 0, soonTooLow = vel.y < 0 && hand + vel.y * STEP < ring - FLIGHT.below
    if (closer && !soonTooLow) continue
    return v.id
  }
  if (!level.vines[from].next.length && vel.y < 0 && pos.y < level.goal.y + 0.9 && flat(pos, level.goal) < FLIGHT.goal) return GOAL
  return null
}
