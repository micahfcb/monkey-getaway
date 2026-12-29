/** Where he is at each place of the way. The rules, the bananas in the air and the friend ahead all ask here. */
import { BEND, FLING, LEAP, PATHS } from './tuning.ts'

/** Path 2 is the middle one. A narrow river has only some of the five. */
export const xOf = (path: number) => (path - 2) * PATHS.wide
/** The way winds: so far to the side is its middle here. It begins straight. `slopeOf`: how steeply it turns there. */
export function bendOf(z: number): number { const k = Math.min(1, Math.max(0, z - 25) / 60); return k * k * BEND.wide * (Math.sin(z / BEND.long) + 0.6 * Math.sin(z / (BEND.long * 0.61) + 1)) }
export const slopeOf = (z: number) => bendOf(z + 0.5) - bendOf(z - 0.5)
export const zOf = (row: number) => row * PATHS.row
/** Dangers lie in the middle between two vines. */
export const midOf = (row: number) => (row + 0.5) * PATHS.row
/** Hand to the middle of the body. */
export const HAND = 0.75
/** So far before and behind a vine he holds on to it. From there he flies to the next one. */
export const REACH = 2
const ARM = PATHS.vine + HAND, LEAN = Math.asin(REACH / ARM), GAP = PATHS.row - 2 * REACH, HOP = (Math.tan(LEAN) * GAP) / 4
/** How far the vine leans when the middle of his body is `far` metres past it. */
export const leanAt = (far: number) => Math.asin(Math.max(-0.9, Math.min(0.9, far / ARM)))
/** Height of the middle of his body when he neither leaps nor slides: down and up on each vine, and a small hop to the next one. Without any kink. */
export function heightAt(z: number): number {
  const far = z - Math.round(z / PATHS.row) * PATHS.row
  if (Math.abs(far) <= REACH) return PATHS.top - Math.sqrt(ARM * ARM - far * far)
  const q = (Math.abs(far) - REACH) / GAP
  return PATHS.top - ARM * Math.cos(LEAN) + 4 * HOP * q * (1 - q)
}
/** Height of the flight from a lily pad, `q` from 0 to 1. */
export function flingAt(q: number): number {
  if (q < FLING.low) return -FLING.dip * (q / FLING.low) ** 1.5
  const u = (q - FLING.low) / (1 - FLING.low); return FLING.high * (1 - Math.abs(2 * u - 1) ** FLING.flat) - FLING.dip * (1 - u) ** 8
}
/** Where such a flight begins, before the middle of the lily pad. */
export const flingFrom = (row: number) => midOf(row) - FLING.low * FLING.far
/** Height of a leap over that, `q` from 0 to 1: up at once, long at the top, down at once. */
export const leapAt = (q: number) => LEAP.high * (1 - Math.abs(2 * q - 1) ** LEAP.flat)
