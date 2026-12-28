/** From the finger to the flight: which vine does the player mean, how much help does he get, and where will he land. */
import type { Vec3, Vine } from './types.ts'
import { anchorAt } from './drift.ts'
import { bossBlocks } from './bosses/index.ts'
import { DEG, clamp, flat, put, putXYZ, smooth, vec, wrap, yawTo } from './math.ts'
import { bridgeUnder, flyStep, GOAL, grabAt, hitsWall } from './flight.ts'
import { parkedAt } from './hazards.ts'
import { launchAngle, offAngle, pullAngle, reachOf, swingSteps, takeoffSpeed } from './swing.ts'
import { AIM, FLIGHT, HAND, STEP, SWING } from './tuning.ts'
import type { Sim } from './state.ts'

/** Where a vine will hang `ahead` seconds from now, or the friends. */
const spotOf = (s: Sim, id: number, ahead: number, into: Vec3): Vec3 => (id === GOAL ? (put(into, s.level.goal), into) : anchorAt(s.level.vines[id], s.time + ahead, into))
/** From letting go to the next vine, about. Only to choose between vines that drift. */
const HOP = { off: 0.4, grab: 0.95 }
const here = vec(), there = vec(), now = vec()
/** How far the finger is from a vine. While it drifts, all from where it hangs now to where it will hang counts as right. */
function turnOff(yaw: number, seen: number, met: number): number {
  const a = wrap(seen - yaw), b = wrap(met - yaw)
  return a * b < 0 && Math.abs(a - b) < Math.PI ? 0 : Math.min(Math.abs(a), Math.abs(b))
}
/** Height of the hanging body at a vine, or of the standing body beside the friends. */
const bodyAt = (s: Sim, id: number) => (id === GOAL ? s.level.goal.y + 0.5 : s.level.vines[id].anchor.y - s.level.vines[id].length - HAND)

/** Strong in the first level, and it fades with skill. */
export const helpNow = (s: Sim) => s.own.settled * Math.max(AIM.least, AIM.perLevel[Math.min(s.level.number, AIM.perLevel.length) - 1] * (1 - s.own.skill))

/** The vine closest to the direction of the finger. A nearer vine wins over one behind it. */
function choose(s: Sim, yaw: number, pumps: number): number | null {
  const from = s.level.vines[s.monkey.vine!], most = reachOf(1, pumps, s.own.stats.reach) + FLIGHT.grab * s.own.stats.grab
  let best: number | null = null, bestScore = Infinity
  const ahead = from.base ?? 0, x = Math.sin(ahead), z = Math.cos(ahead)
  const pace = s.own.stats.pace, start = anchorAt(from, s.time, now), leave = anchorAt(from, s.time + HOP.off / pace, here)
  const offer = (id: number) => {
    const drifts = !!from.drift || (id !== GOAL && !!s.level.vines[id].drift), spot = spotOf(s, id, drifts ? HOP.grab / pace : 0, there), far = flat(leave, spot)
    if ((spot.x - leave.x) * x + (spot.z - leave.z) * z < -1 || far > most + (id === GOAL ? 1 : 0)) return
    const met = yawTo(leave, spot), seen = drifts ? yawTo(start, spotOf(s, id, 0, there)) : met
    const score = turnOff(yaw, seen, met) + far * DEG - (id === s.aim.targetVine ? AIM.hold : 0)
    if (score < bestScore) { bestScore = score; best = id }
  }
  for (const v of s.level.vines) if (v.id !== from.id && v.anchor.z < from.anchor.z + most + reachOfDrift(v) + reachOfDrift(from) && !s.down?.[v.id] && (!v.small || s.own.stats.small)) offer(v.id)
  if (!from.next.length) offer(GOAL)
  return best
}

const reachOfDrift = (v: Vine) => (v.drift?.axis === 'z' ? v.drift.amplitude : 0)

export type Launch = { yaw: number; speed: number }
/** The help: turns the aim toward the meant vine, and never throws him past it. */
export function launchFor(s: Sim, pull: number, rawYaw: number, pumps: number, angle: number): Launch {
  const from = s.level.vines[s.monkey.vine!], off = offAngle(pull), stats = s.own.stats
  const id = choose(s, rawYaw, pumps)
  let yaw = rawYaw
  const strongest = takeoffSpeed(from.length, off, reachOf(pull, pumps, stats.reach), 0)
  if (id === null) return { yaw, speed: strongest }
  const up = bodyAt(s, id) - (from.anchor.y - from.length - HAND), drifts = !!from.drift || (id !== GOAL && !!s.level.vines[id].drift)
  spotOf(s, from.id, 0, here); spotOf(s, id, 0, there)
  const seen = yawTo(here, there)
  // Both vines move while he swings and flies. So he aims from where he will leave to where he will arrive. Three rounds are exact to a few cm.
  if (drifts) for (let i = 0, speed = strongest; i < 3; i++) {
    const leave = (swingSteps(from.length, pullAngle(pull), off, speed, angle, stats.pace) * STEP), far = flat(here, there)
    const air = Math.max(0.1, far - (from.length + HAND) * Math.sin(off)) / (speed * Math.cos(launchAngle(off))) / stats.pace
    spotOf(s, from.id, leave, here); spotOf(s, id, leave + air, there)
    speed = Math.min(strongest, takeoffSpeed(from.length, off, flat(here, there), up))
  }
  const far = flat(here, there), met = yawTo(here, there), turn = wrap(met - rawYaw)
  yaw += turn * helpNow(s) * smooth(AIM.far, AIM.near, turnOff(rawYaw, seen, met))
  const miss = far * Math.sin(Math.abs(wrap(met - yaw)))
  if (miss > (id === GOAL ? FLIGHT.goal : FLIGHT.grab * stats.grab)) return { yaw, speed: strongest }
  return { yaw, speed: Math.min(strongest, takeoffSpeed(from.length, off, far, up)) }
}

const pos = vec(), vel = vec(), root = vec()
/** Points of the aim line on the way through the swing. */
const LINE_START = 9
export function takeoffAt(s: Sim, vine: number, pull: number, launch: Launch, at: Vec3, speed: Vec3, ahead = 0): void {
  const v = s.level.vines[vine], anchor = anchorAt(v, s.time + ahead, root), off = offAngle(pull), arm = v.length + HAND, x = Math.sin(launch.yaw), z = Math.cos(launch.yaw)
  at.x = anchor.x + arm * Math.sin(off) * x; at.y = anchor.y - arm * Math.cos(off); at.z = anchor.z + arm * Math.sin(off) * z
  const up = launchAngle(off)
  speed.x = launch.speed * Math.cos(up) * x; speed.y = launch.speed * Math.sin(up); speed.z = launch.speed * Math.cos(up) * z
}

/**
 * Fills `state.aim`: what the player sees is exactly what a release does, also when the vines drift: the line runs ahead in time.
 * `angle`: where the swing begins. While he still aims, that is the full way back.
 */
export function updateAim(s: Sim, pull: number, rawYaw: number, angle = -pullAngle(pull)): Launch {
  const { aim, own } = s
  aim.pull = pull
  aim.ready = pull >= SWING.leastPull
  if (!aim.ready) {
    // The turn is shown early, so a child sees the answer to left and right before the full pull.
    aim.yaw = rawYaw; clearLanding(s)
    return { yaw: rawYaw, speed: 0 }
  }
  const launch = launchFor(s, pull, rawYaw, aim.pumps, angle), from = s.level.vines[s.monkey.vine!]
  // Only what moves needs the time.
  const steps = swingSteps(from.length, pullAngle(pull), offAngle(pull), launch.speed, angle, own.stats.pace)
  aim.yaw = launch.yaw
  takeoffAt(s, from.id, pull, launch, pos, vel, steps * STEP)
  // The line begins under the vine, not in the air where he lets go. So it starts at him.
  const anchor = anchorAt(from, s.time, root), arm = from.length + HAND
  let n = 0, found: number | null = null, ahead = steps * STEP, stopped = false
  for (; n < LINE_START && !stopped; n++) {
    const a = (offAngle(pull) * n) / LINE_START
    putXYZ((aim.path[n] ??= vec()), anchor.x + arm * Math.sin(a) * Math.sin(launch.yaw), anchor.y - arm * Math.cos(a), anchor.z + arm * Math.sin(a) * Math.cos(launch.yaw))
    stopped = parkedAt(s, aim.path[n], ahead)
  }
  for (let i = 0; i < 150 && !stopped && pos.y > 0 && found === null && !parkedAt(s, pos, ahead) && !hitsWall(s.level, pos, own.stats) && !bridgeUnder(s.level, pos) && !bossBlocks(s, pos, ahead); i++) {
    if (i % 2 === 0) put((aim.path[n++] ??= vec()), pos)
    flyStep(pos, vel, STEP * own.stats.pace)
    ahead += STEP
    found = grabAt(s, from.id, pos, vel, s.time + ahead)
  }
  aim.path.length = n
  aim.targetVine = found === GOAL ? null : found
  if (found === null) aim.landing = null
  else {
    // The ring lies where the vine will be when he gets there.
    const to = spotOf(s, found, ahead, (aim.landing ??= vec()))
    if (found !== GOAL) to.y -= s.level.vines[found].length
  }
  return launch
}
export function clearLanding(s: Sim): void { s.aim.targetVine = null; s.aim.landing = null; s.aim.path.length = 0 }
export const clampYaw = (yaw: number) => clamp(yaw, -AIM.yawMost, AIM.yawMost)
