/** From a finger movement to pull and aim. The input layer and the scripted players share it. Lengths are shares of a full pull (about 15 mm). */
import { clamp, DEG } from './math.ts'
import { AIM } from './tuning.ts'

/** Sideways: a thumb draws a small arc when it pulls down, so the first bit does not turn. Near the middle the aim is finer. */
const SIDE = { dead: 0.12, turn: 58 * DEG, curve: 1.2 }

/** `across` is positive to the right, `down` toward the player. The line follows the finger: right turns right. */
export function gesture(across: number, down: number): { pull: number; yaw: number } {
  const side = Math.max(0, Math.abs(across) - SIDE.dead)
  return { pull: clamp(down, 0, 1), yaw: clamp(Math.sign(across) * SIDE.turn * side ** SIDE.curve, -AIM.yawMost, AIM.yawMost) }
}
