/** Small shared math. Yaw follows the contract: 0 looks along +z (toward the friends), positive turns right (+x). */
import type { Vec3 } from './types.ts'

export const DEG = Math.PI / 180
export const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** 0 at `from`, 1 at `to`, soft at both ends. `from` may be larger than `to`. */
export function smooth(from: number, to: number, v: number): number {
  const t = clamp((v - from) / (to - from), 0, 1)
  return t * t * (3 - 2 * t)
}
export const vec = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z })
export function put(into: Vec3, from: Vec3): void { into.x = from.x; into.y = from.y; into.z = from.z }
/** Distance on the ground plane. */
export const flat = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.sqrt((a.x - b.x) ** 2 + (a.z - b.z) ** 2)
/** The same turn between -180 and 180 degrees. */
export const wrap = (a: number) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI))

/** Is a point inside a closed outline on the ground? */
export function inside(outline: { x: number; z: number }[], x: number, z: number): boolean {
  let within = false
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const a = outline[i], b = outline[j]
    if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) within = !within
  }
  return within
}
