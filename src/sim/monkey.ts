/** The monkey: hang, pull, swing, fly, grab. Each phase has one function, called once per step. */
import type { GameEvent, Phase } from './types.ts'
import { clamp, flat, isWater, mix, smooth, vec, wrap, yawTo } from './math.ts'
import { bossBlocks, bossSnap } from './bosses/index.ts'
import { anchorAt } from './drift.ts'
import { clearLanding, takeoffAt, updateAim } from './aim.ts'
import { bridgeUnder, flyStep, GOAL, grabAt, hitsWall } from './flight.ts'
import { restLength, type Sim } from './state.ts'
import { offAngle, pullAngle, swingSpeed } from './swing.ts'
import { AIM, BANANA, FLIGHT, HAND, PEELS, QUEEN, SWING, TEACH } from './tuning.ts'

export function enter(s: Sim, phase: Phase): void { s.phase = phase; s.phaseTime = 0 }
export const onVine = (s: Sim) => s.phase === 'ready' || s.phase === 'hang' || s.phase === 'pull'
/** Middle of the body, whatever `monkey.pos` means now. */
export function bodyOf(s: Sim, into = vec()): typeof into {
  const { pos } = s.monkey, held = s.monkey.vine !== null, angle = Math.hypot(s.own.lean.x, s.own.lean.z)
  const k = held && angle > 1e-6 ? (Math.sin(angle) / angle) * HAND : 0
  into.x = pos.x + s.own.lean.x * k; into.z = pos.z + s.own.lean.z * k; into.y = pos.y - (held ? Math.cos(angle) * HAND : 0)
  return into
}

/** On the bank: he drops onto his feet and hops up to his friends. */
export function arrive(s: Sim, dt: number): void {
  const { pos, vel } = s.monkey, { goal } = s.level, ground = goal.y + 0.5
  vel.y -= FLIGHT.gravity * dt
  pos.y += vel.y * dt
  if (pos.y <= ground) { pos.y = ground; vel.y = vel.y < -3 ? 2.2 : 0 }
  const dx = goal.x - pos.x, dz = goal.z - pos.z, far = Math.hypot(dx, dz), go = Math.max(0, far - 1.1) * (1 - Math.exp(-4 * dt))
  vel.x = far > 0 ? (dx / far) * (go / dt) : 0; vel.z = far > 0 ? (dz / far) * (go / dt) : 0
  pos.x += vel.x * dt; pos.z += vel.z * dt
}

const root = vec()
/** Puts the hand where the vine says. */
function place(s: Sim, dt: number): void {
  const { own, monkey } = s, vine = s.level.vines[monkey.vine!], rest = restLength(s), anchor = anchorAt(vine, s.time, root)
  // The vine is a spring along its length: a grab stretches it, and it settles.
  const w = SWING.stretch
  own.lengthSpeed += (w * w * (rest - own.length) - 2 * SWING.stretchDamping * w * own.lengthSpeed) * dt
  own.length = Math.max(FLIGHT.top, own.length + own.lengthSpeed * dt)
  const angle = Math.hypot(own.lean.x, own.lean.z), k = angle > 1e-6 ? (Math.sin(angle) / angle) * own.length : 0
  const x = anchor.x + own.lean.x * k, y = anchor.y - Math.cos(angle) * own.length, z = anchor.z + own.lean.z * k
  monkey.vel.x = (x - monkey.pos.x) / dt; monkey.vel.y = (y - monkey.pos.y) / dt; monkey.vel.z = (z - monkey.pos.z) / dt
  monkey.pos.x = x; monkey.pos.y = y; monkey.pos.z = z
  monkey.swing = own.lean.x * Math.sin(monkey.heading) + own.lean.z * Math.cos(monkey.heading)
}

/** The spring that brings the body to where the finger wants it. It answers in the same step. */
function lead(s: Sim, x: number, z: number, dt: number): void {
  const { lean, leanSpeed } = s.own, k = SWING.follow
  leanSpeed.x += (k * k * (x - lean.x) - 2 * k * leanSpeed.x) * dt
  leanSpeed.z += (k * k * (z - lean.z) - 2 * k * leanSpeed.z) * dt
  lean.x += leanSpeed.x * dt; lean.z += leanSpeed.z * dt
}

export function hang(s: Sim, dt: number, events: GameEvent[]): void {
  const { lean, leanSpeed, finger } = s.own, pull = SWING.hangGravity / (restLength(s) + HAND)
  leanSpeed.x += (-pull * lean.x - SWING.hangDamping * leanSpeed.x) * dt
  leanSpeed.z += (-pull * lean.z - SWING.hangDamping * leanSpeed.z) * dt
  lean.x += leanSpeed.x * dt; lean.z += leanSpeed.z * dt
  place(s, dt)
  if (finger.down && finger.pull > 0.04) {
    enter(s, 'pull'); events.push({ type: 'pullStart' })
    s.own.trail.length = 0; s.own.settled = 0; s.own.meant = s.time - s.own.lastPull > SWING.rest; s.own.wasBack = s.own.wasFront = false
    // Stroke after stroke gets no turned aim.
    if (!s.own.meant) s.aim.base = s.level.vines[s.monkey.vine!].base ?? 0
  }
}

export function pull(s: Sim, dt: number, events: GameEvent[]): void {
  const { own, aim, monkey } = s, { finger, trail } = own, yaw = (aim.base ?? 0) + finger.yaw
  if (own.commit) {
    const { commit } = own, back = pullAngle(commit.pull)
    lead(s, -back * Math.sin(commit.yaw), -back * Math.cos(commit.yaw), dt)
    place(s, dt)
    commit.left -= dt
    const held = Math.hypot(own.lean.x, own.lean.z)
    if (held > back * 0.95 || commit.left < 0) {
      const power = held > back * 0.95 ? commit.pull : held / SWING.pullAngle
      if (power < SWING.leastPull) { own.commit = null; rest(s); return }
      own.hop = { back: pullAngle(power), off: offAngle(power), speed: updateAim(s, power, commit.yaw, held > 1e-3 ? own.lean.x * Math.sin(aim.yaw) + own.lean.z * Math.cos(aim.yaw) : 0).speed, yaw: aim.yaw }
      monkey.heading = aim.yaw
      own.commit = null
      s.stats.hops++
      enter(s, 'swing'); events.push({ type: 'release', power })
    }
    return
  }
  const before = trail[trail.length - 1]
  const calm = before !== undefined && Math.abs(before.yaw - finger.yaw) < AIM.calm * dt && (own.meant || Math.abs(before.pull - finger.pull) < AIM.calmPull * dt)
  own.settled = clamp(own.settled + (calm ? (own.meant ? dt : dt / 2) : -2 * dt) / AIM.settle, 0, 1)
  trail.push({ pull: finger.pull, yaw: finger.yaw })
  if (trail.length > Math.round(AIM.memory / dt)) trail.shift()
  // Back and forth: each full pump makes the next flight longer.
  if (finger.pull > AIM.pumpBack) {
    if (own.wasBack && own.wasFront && aim.pumps < FLIGHT.mostPumps) events.push({ type: 'pump', count: ++aim.pumps })
    own.wasBack = true; own.wasFront = false
  } else if (own.wasBack && finger.pull < AIM.pumpFront) own.wasFront = true
  updateAim(s, finger.pull, yaw)
  monkey.heading += wrap(aim.yaw - monkey.heading) * Math.min(1, 12 * dt)
  // Forward in a pump he really swings to the front.
  const back = own.wasFront && finger.pull < AIM.pumpFront ? -0.3 * SWING.pullAngle : pullAngle(finger.pull)
  lead(s, -back * Math.sin(aim.yaw), -back * Math.cos(aim.yaw), dt)
  place(s, dt)
}

export function swing(s: Sim, dt: number, events: GameEvent[]): void {
  const { own, monkey } = s, { hop } = own, arm = restLength(s) + HAND
  const x = Math.sin(hop.yaw), z = Math.cos(hop.yaw)
  let along = own.lean.x * x + own.lean.z * z
  const side = (own.lean.x * z - own.lean.z * x) * Math.exp(-9 * dt)
  along += (swingSpeed(restLength(s), hop.back, hop.off, hop.speed, along) / arm) * dt
  if (along >= hop.off) {
    // Exactly the takeoff that the aim line showed.
    takeoffAt(s, monkey.vine!, hop.back / SWING.pullAngle, { yaw: hop.yaw, speed: hop.speed }, monkey.pos, monkey.vel)
    own.from = monkey.vine!; own.fell = own.sank = false
    monkey.vine = null; monkey.swing = 0
    enter(s, 'fly'); events.push({ type: 'takeoff' })
    return
  }
  own.lean.x = along * x + side * z; own.lean.z = along * z - side * x
  own.leanSpeed.x = own.leanSpeed.z = 0
  place(s, dt)
}

export function fly(s: Sim, dt: number, events: GameEvent[]): void {
  const { monkey, own } = s
  flyStep(monkey.pos, monkey.vel, dt)
  const snapped = !own.fell && bossBlocks(s, monkey.pos, 0)
  if (snapped || (!own.fell && hitsWall(s.level, monkey.pos, own.stats))) {
    // Boing: back from the wall, and down.
    own.fell = true
    if (snapped) bossSnap(s, events)
    monkey.vel.x *= -0.45; monkey.vel.z *= -0.45; monkey.vel.y = 2.4
    clearLanding(s); events.push({ type: 'wall', pos: { ...monkey.pos } })
  }
  const bridge = own.fell ? null : bridgeUnder(s.level, monkey.pos)
  if (bridge) {
    // A bridge is as soft as everything. He rolls off its nearer edge.
    const { from, to } = bridge, long = flat(from, to), x = (to.z - from.z) / long, z = (from.x - to.x) / long
    const side = Math.sign((monkey.pos.x - from.x) * x + (monkey.pos.z - from.z) * z) || 1
    own.fell = true
    monkey.vel.x = x * side * 2.6; monkey.vel.z = z * side * 2.6; monkey.vel.y = 3
    clearLanding(s); events.push({ type: 'wall', pos: { ...monkey.pos } })
  }
  const got = own.fell ? null : grabAt(s, own.from, monkey.pos, monkey.vel, s.time)
  if (got === GOAL) {
    s.goals.friends = true; s.goals.bananas = s.bananas >= s.level.bananaGoal
    clearLanding(s); enter(s, 'arrive'); events.push({ type: 'arrive' })
  } else if (got !== null) grab(s, got, events)
  else if (monkey.vel.y < 0 && monkey.pos.y < QUEEN.height && (s.queen.sees || !own.sank)) {
    own.sank = true
    s.stats.misses++; own.misses[own.from]++
    clearLanding(s)
    events.push({ type: 'fall', seen: s.queen.sees })
    if (s.queen.sees) {
      s.queen.catching = true; own.from = homeOf(s, own.from)
      Object.assign(own.fallFrom, monkey.pos); Object.assign(own.fallSpeed, monkey.vel); Object.assign(own.queenFrom, s.queen.pos)
      enter(s, 'caught')
    }
  } else if (monkey.pos.y <= 0.1) {
    monkey.pos.y = 0
    monkey.vel.x = monkey.vel.y = monkey.vel.z = 0
    s.hiddenFalls++
    enter(s, 'splash'); events.push({ type: 'splash', pos: { ...monkey.pos }, water: isWater(s.level, monkey.pos) })
  }
}

function grab(s: Sim, id: number, events: GameEvent[]): void {
  const { monkey, own } = s, vine = s.level.vines[id], v = monkey.vel, anchor = anchorAt(vine, s.time, root)
  const dx = monkey.pos.x - anchor.x, dz = monkey.pos.z - anchor.z, dy = anchor.y - monkey.pos.y - HAND, aside = Math.hypot(dx, dz)
  // The hand takes the vine where it is, and the vine bends to him. Nothing jumps.
  const angle = Math.atan2(aside, dy), k = aside > 1e-6 ? angle / aside : 0
  own.lean.x = dx * k; own.lean.z = dz * k
  own.length = Math.hypot(aside, dy); own.lengthSpeed = clamp(-v.y * 0.5, 0, 4)
  own.leanSpeed.x = v.x / (own.length + HAND); own.leanSpeed.z = v.z / (own.length + HAND)
  monkey.heading = Math.atan2(v.x, v.z)
  monkey.pos.y += HAND
  monkey.vine = id
  const clean = aside < FLIGHT.cleanGrab, was = s.level.vines[own.from]
  own.misses[own.from] = 0
  if (Math.abs(yawTo(was.anchor, vine.anchor)) > TEACH.turn) own.diagonal = true
  if (!own.farthest.has(id)) { own.farthest.add(id); progress(s) }
  enter(s, 'hang'); events.push({ type: 'grab', vine: id, clean })
  clearLanding(s); fresh(s)
  look(s, events)

  own.hiddenRun = vine.way === 'hidden' ? (was.way === 'hidden' ? own.hiddenRun + 1 : 1) : own.hiddenRun
  if (vine.way === 'main') { if (own.hiddenRun >= 3) s.goals.hiddenWay = true; own.hiddenRun = 0 }
  if (vine.banana && !s.taken[id]) {
    const count = vine.bunch ?? 1
    s.taken[id] = true
    // A bunch that grew back gives peels, and never counts twice.
    if (!own.eaten.has(id)) s.bananas += count
    own.eaten.add(id)
    s.peels = Math.min(PEELS.most, s.peels + count); monkey.eating = 1
    events.push({ type: 'eat', bananas: s.bananas, peels: s.peels })
  }
  if (vine.flag && id !== s.lastFlag) {
    s.lastFlag = id
    own.checkpoint = { vine: id, bananas: s.bananas, peels: s.peels, taken: [...s.taken], eaten: new Set(own.eaten) }
    events.push({ type: 'flag', vine: id })
  }
  const { early } = own
  own.early = null
  if (early && s.time - early.time <= AIM.early) letGo(s, early.pull, early.yaw, SWING.windUp)
}

/** The queen's eye follows the flowers of the vine that he holds, or held last. */
export function look(s: Sim, events: GameEvent[]): void {
  const { seen } = s.level.vines[s.monkey.vine!]
  if (seen !== s.queen.sees) { s.queen.sees = seen; events.push({ type: 'sight', sees: seen }) }
}
export function progress(s: Sim): void { s.own.sinceProgress = 0; s.hint = null }

/** Back on a vine after a fall, hanging still. */
export function hangOn(s: Sim, id: number): void {
  const { own, monkey } = s, vine = s.level.vines[id], anchor = anchorAt(vine, s.time, root)
  own.lean.x = own.lean.z = own.leanSpeed.x = own.leanSpeed.z = own.lengthSpeed = 0
  own.length = vine.length; own.from = id
  monkey.vine = id; monkey.swing = 0
  monkey.pos.x = anchor.x; monkey.pos.y = anchor.y - vine.length; monkey.pos.z = anchor.z
  monkey.vel.x = monkey.vel.y = monkey.vel.z = 0
  rest(s)
}

/** Where she brings him: his last vine, or the next one that is safe. */
function homeOf(s: Sim, vine: number): number {
  let home = vine
  while (s.down?.[home] || s.own.shaky === home) home = s.level.vines[home].next[0]
  return home
}

/** The queen swoops down, takes him just above the water, and carries him back in a soft arc. */
export function caught(s: Sim, dt: number, events: GameEvent[]): void {
  const { own, monkey, queen } = s, t = s.phaseTime, { reach, catchTime } = QUEEN
  const meet = { x: own.fallFrom.x + own.fallSpeed.x * reach * 0.4, y: 0.75, z: own.fallFrom.z + own.fallSpeed.z * reach * 0.4 }
  const { length } = s.level.vines[own.from], anchor = anchorAt(s.level.vines[own.from], s.time, root), home = { x: anchor.x, y: anchor.y - length - HAND, z: anchor.z }
  const before = { ...monkey.pos }
  if (t < reach) {
    const k = t / reach, slow = 1 - (1 - k) ** 2, dive = smooth(0, 1, k)
    monkey.pos.x = mix(own.fallFrom.x, meet.x, slow); monkey.pos.y = mix(own.fallFrom.y, meet.y, slow); monkey.pos.z = mix(own.fallFrom.z, meet.z, slow)
    queen.pos.x = mix(own.queenFrom.x, meet.x, dive); queen.pos.y = mix(own.queenFrom.y, meet.y - 0.3, dive); queen.pos.z = mix(own.queenFrom.z, meet.z, dive)
  } else {
    if (t - dt < reach) {
      s.stats.catches++
      // Around a boss a fall costs time only: the bananas of the trip are safe.
      if (!s.boss) s.bananas = Math.max(0, s.bananas - BANANA.catchCost)
      events.push({ type: 'catch' })
    }
    const k = smooth(reach, catchTime, t)
    monkey.pos.x = mix(meet.x, home.x, k); monkey.pos.z = mix(meet.z, home.z, k); monkey.pos.y = mix(meet.y, home.y, k) + 0.8 * Math.sin(Math.PI * k)
    queen.pos.x = monkey.pos.x; queen.pos.y = monkey.pos.y - 0.3; queen.pos.z = monkey.pos.z
  }
  monkey.vel.x = (monkey.pos.x - before.x) / dt; monkey.vel.y = (monkey.pos.y - before.y) / dt; monkey.vel.z = (monkey.pos.z - before.z) / dt
  if (t >= catchTime) { queen.catching = false; hangOn(s, own.from) }
}

/** After a hidden fall: back to the flag tree, with everything as it was there. */
export function restart(s: Sim, events: GameEvent[]): void {
  const { checkpoint } = s.own
  s.bananas = checkpoint.bananas; s.peels = checkpoint.peels
  checkpoint.taken.forEach((t, i) => { s.taken[i] = t })
  // They hang there again, so they count again.
  s.own.eaten = new Set(checkpoint.eaten)
  s.own.hiddenRun = 0; s.stats.resets++
  hangOn(s, checkpoint.vine)
  events.push({ type: 'restart', vine: checkpoint.vine })
  look(s, events)
}

/** The aim of a new vine. */
function fresh({ aim, level, monkey }: Sim): void { aim.pumps = 0; aim.pull = 0; aim.ready = false; aim.base = level.vines[monkey.vine!].base ?? 0 }
function rest(s: Sim): void { enter(s, 'hang'); clearLanding(s); fresh(s) }
/** A release that counts: under the least pull he only sways. `yaw` is seen from the player, like the finger. */
export function letGo(s: Sim, power: number, yaw: number, more: number = SWING.commit): void {
  if (power < SWING.leastPull) { rest(s); return }
  if (s.phase !== 'pull') enter(s, 'pull')
  s.own.commit = { pull: power, yaw: (s.aim.base ?? 0) + yaw, left: more }
}
