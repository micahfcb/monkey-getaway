/** The physics of one hop as pure functions: how far a pull carries, the way through the swing, and the takeoff. */
import { mix } from './math.ts'
import { FLIGHT, HAND, STEP, SWING } from './tuning.ts'

export const pullAngle = (pull: number) => SWING.pullAngle * pull
export const offAngle = (pull: number) => SWING.pullAngle * pull * SWING.offShare
export const launchAngle = (off: number) => off + SWING.lift

/** Distance from vine to vine that a pull reaches, before the arm stretches. */
export function reachOf(pull: number, pumps: number, stretch: number): number {
  const t = (pull - SWING.leastPull) / (1 - SWING.leastPull)
  return mix(FLIGHT.reachLeast, FLIGHT.reachFull, t) * (1 + FLIGHT.pump * pumps) * stretch
}

/**
 * Speed at takeoff that carries the body `far` along the ground, to a height `up` above its hanging height.
 */
export function takeoffSpeed(length: number, off: number, far: number, up: number): number {
  const arm = length + HAND, launch = launchAngle(off)
  const x = Math.max(0.6, far - arm * Math.sin(off)), drop = arm * (1 - Math.cos(off)) - up
  const fall = Math.max(0.15, x * Math.tan(launch) + drop)
  return (x / Math.cos(launch)) * Math.sqrt(FLIGHT.gravity / (2 * fall))
}

/**
 * Speed of the body at `angle` on the way from -`back` to `off`, ending exactly at `end`.
 * A pendulum with a kick at the start. If it carries more than the takeoff needs, the vine takes the rest on the way up.
 */
export function swingSpeed(length: number, back: number, off: number, end: number, angle: number): number {
  const arm = length + HAND, start = SWING.kick ** 2
  const at = (a: number, g: number) => start + 2 * g * arm * (Math.cos(a) - Math.cos(back))
  const needed = (end * end - start) / (2 * arm * (Math.cos(off) - Math.cos(back)))
  const g = Math.max(SWING.gravity, needed)
  const spare = at(off, g) - end * end
  const rise = Math.max(0, angle) / off
  return Math.sqrt(Math.max(1, at(angle, g) - spare * rise * rise))
}

/** Steps from letting go at `angle` until the takeoff. `pace`: how fast this monkey swings. */
export function swingSteps(length: number, back: number, off: number, end: number, angle: number, pace: number): number {
  const arm = length + HAND, dt = STEP * pace
  let steps = 0
  for (let a = angle; steps < 300; ) {
    a += (swingSpeed(length, back, off, end, a) / arm) * dt
    steps++
    if (a >= off) break
  }
  return steps
}
