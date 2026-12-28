/** Small shared math. Yaw follows the contract: 0 looks along +z (toward the friends), positive turns right (+x). */
import type { Level, Vec3 } from './types.ts'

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
export function putXYZ(into: Vec3, x: number, y: number, z: number): void { into.x = x; into.y = y; into.z = z }
/** Distance on the ground plane. */
export const flat = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.sqrt((a.x - b.x) ** 2 + (a.z - b.z) ** 2)
export const yawTo = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.atan2(b.x - a.x, b.z - a.z)
/** The same turn between -180 and 180 degrees. */
export const wrap = (a: number) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI))

/** Seeded random numbers (mulberry32). The same seed gives the same run. */
export type Rnd = { (): number; range(lo: number, hi: number): number; bell(spread: number): number }
export function createRnd(seed: number): Rnd {
  let a = Math.imul(seed + 1, 2654435761) >>> 0
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return Object.assign(next, {
    range: (lo: number, hi: number) => lo + (hi - lo) * next(),
    /** Normal distribution around 0. */
    bell: (spread: number) => spread * Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next()),
  })
}

/** Water, or land? */
export const isWater = (l: Pick<Level, 'shore' | 'islands'>, p: { x: number; z: number }) => inside(l.shore, p.x, p.z) && !(l.islands ?? []).some((i) => inside(i, p.x, p.z))

/** Is a point inside a closed outline on the ground? */
export function inside(outline: { x: number; z: number }[], x: number, z: number): boolean {
  let within = false
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const a = outline[i], b = outline[j]
    if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) within = !within
  }
  return within
}
