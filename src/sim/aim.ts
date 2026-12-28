/** From the finger to the flight: which vine does the player mean, how much help does he get, and where will he land. */
import type { Vec3 } from './types.ts'
import { DEG, clamp, flat, put, putXYZ, smooth, vec, wrap, yawTo } from './math.ts'
import { flyStep, GOAL, grabAt, hitsWall } from './flight.ts'
import { launchAngle, offAngle, reachOf, takeoffSpeed } from './swing.ts'
import { AIM, FLIGHT, HAND, STEP, SWING } from './tuning.ts'
import type { Sim } from './state.ts'

const spotOf = (s: Sim, id: number): Vec3 => (id === GOAL ? s.level.goal : s.level.vines[id].anchor)
/** Height of the hanging body at a vine, or of the standing body beside the friends. */
const bodyAt = (s: Sim, id: number) => (id === GOAL ? s.level.goal.y + 0.5 : s.level.vines[id].anchor.y - s.level.vines[id].length - HAND)

/** Strong in the first level, and it fades with skill. */
export const helpNow = (s: Sim) => s.own.settled * Math.max(AIM.least, AIM.perLevel[Math.min(s.level.number, AIM.perLevel.length) - 1] * (1 - s.own.skill))

/** The vine closest to the direction of the finger. A nearer vine wins over one behind it. */
function choose(s: Sim, yaw: number, pumps: number): number | null {
  const from = s.level.vines[s.monkey.vine!], most = reachOf(1, pumps, s.own.stats.reach) + FLIGHT.grab * s.own.stats.grab
  let best: number | null = null, bestScore = Infinity
  const ahead = from.base ?? 0, x = Math.sin(ahead), z = Math.cos(ahead)
  const offer = (id: number) => {
    const spot = spotOf(s, id), far = flat(from.anchor, spot)
    if ((spot.x - from.anchor.x) * x + (spot.z - from.anchor.z) * z < -1 || far > most + (id === GOAL ? 1 : 0)) return
    const score = Math.abs(wrap(yawTo(from.anchor, spot) - yaw)) + far * DEG - (id === s.aim.targetVine ? AIM.hold : 0)
    if (score < bestScore) { bestScore = score; best = id }
  }
  for (const v of s.level.vines) if (v.id !== from.id && v.anchor.z < from.anchor.z + most && !s.down?.[v.id] && (!v.small || s.own.stats.small)) offer(v.id)
  if (!from.next.length) offer(GOAL)
  return best
}

export type Launch = { yaw: number; speed: number }
/** The help: turns the aim toward the meant vine, and never throws him past it. */
export function launchFor(s: Sim, pull: number, rawYaw: number, pumps: number): Launch {
  const from = s.level.vines[s.monkey.vine!], off = offAngle(pull), stats = s.own.stats
  const id = choose(s, rawYaw, pumps)
  let yaw = rawYaw
  const strongest = takeoffSpeed(from.length, off, reachOf(pull, pumps, stats.reach), 0)
  if (id === null) return { yaw, speed: strongest }
  const spot = spotOf(s, id), far = flat(from.anchor, spot), turn = wrap(yawTo(from.anchor, spot) - rawYaw)
  yaw += turn * helpNow(s) * smooth(AIM.far, AIM.near, Math.abs(turn))
  const miss = far * Math.sin(Math.abs(wrap(yawTo(from.anchor, spot) - yaw)))
  if (miss > (id === GOAL ? FLIGHT.goal : FLIGHT.grab * stats.grab)) return { yaw, speed: strongest }
  const up = bodyAt(s, id) - (from.anchor.y - from.length - HAND)
  return { yaw, speed: Math.min(strongest, takeoffSpeed(from.length, off, far, up)) }
}

const pos = vec(), vel = vec()
/** Points of the aim line on the way through the swing. */
const LINE_START = 9
export function takeoffAt(s: Sim, vine: number, pull: number, launch: Launch, at: Vec3, speed: Vec3): void {
  const v = s.level.vines[vine], off = offAngle(pull), arm = v.length + HAND, x = Math.sin(launch.yaw), z = Math.cos(launch.yaw)
  at.x = v.anchor.x + arm * Math.sin(off) * x; at.y = v.anchor.y - arm * Math.cos(off); at.z = v.anchor.z + arm * Math.sin(off) * z
  const up = launchAngle(off)
  speed.x = launch.speed * Math.cos(up) * x; speed.y = launch.speed * Math.sin(up); speed.z = launch.speed * Math.cos(up) * z
}

/** Fills `state.aim`: what the player sees is exactly what a release does. */
export function updateAim(s: Sim, pull: number, rawYaw: number): Launch {
  const { aim, own } = s
  aim.pull = pull
  aim.ready = pull >= SWING.leastPull && (own.meant || own.commit !== null || s.phaseTime >= SWING.hold)
  if (!aim.ready) {
    // The turn is shown early, so a child sees the answer to left and right before the full pull.
    aim.yaw = rawYaw; clearLanding(s)
    return { yaw: rawYaw, speed: 0 }
  }
  const launch = launchFor(s, pull, rawYaw, aim.pumps)
  aim.yaw = launch.yaw
  takeoffAt(s, s.monkey.vine!, pull, launch, pos, vel)
  // The line begins under the vine, not in the air where he lets go. So it starts at him.
  const { anchor, length } = s.level.vines[s.monkey.vine!], arm = length + HAND
  let n = 0, found: number | null = null
  for (; n < LINE_START; n++) {
    const a = (offAngle(pull) * n) / LINE_START
    putXYZ((aim.path[n] ??= vec()), anchor.x + arm * Math.sin(a) * Math.sin(launch.yaw), anchor.y - arm * Math.cos(a), anchor.z + arm * Math.sin(a) * Math.cos(launch.yaw))
  }
  for (let i = 0; i < 150 && pos.y > 0 && found === null && !hitsWall(s.level, pos, own.stats); i++) {
    if (i % 2 === 0) put((aim.path[n++] ??= vec()), pos)
    flyStep(pos, vel, STEP * own.stats.pace)
    found = grabAt(s, s.monkey.vine!, pos, vel)
  }
  aim.path.length = n
  aim.targetVine = found === GOAL ? null : found
  if (found === null) aim.landing = null
  else {
    const to = (aim.landing ??= vec()), spot = spotOf(s, found)
    put(to, spot)
    if (found !== GOAL) to.y -= s.level.vines[found].length
  }
  return launch
}
export function clearLanding(s: Sim): void { s.aim.targetVine = null; s.aim.landing = null; s.aim.path.length = 0 }
export const clampYaw = (yaw: number) => clamp(yaw, -AIM.yawMost, AIM.yawMost)
