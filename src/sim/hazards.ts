/** Everything that jumps, and the peels that make it slip. */
import type { GameEvent, HazardSpec, HazardState, Vec3 } from './types.ts'
import { flat, isWater, put, smooth, vec } from './math.ts'
import { bossPeel, bossSpot, bossTarget } from './bosses/index.ts'
import { BODY_RADIUS, BOAT, BOSS_PART, FLIGHT, GUEST, PEELS, STEP, TRUCK } from './tuning.ts'
import type { Sim } from './state.ts'

/** A thrown thing starts anew each time. A vehicle turns around and jumps back, unless the road goes only one way. */
const jumpsBack = (spec: HazardSpec) => spec.kind !== 'ball' && spec.kind !== 'rock' && !spec.oneWay

/** Where it is during a jump. `pos` is its lowest point: 0 is the ground. */
export function jumpAt(spec: HazardSpec, back: boolean, t: number, into: Vec3): void {
  const a = back ? spec.to : spec.from, b = back ? spec.from : spec.to
  into.x = a.x + (b.x - a.x) * t; into.z = a.z + (b.z - a.z) * t
  if (!spec.deck) { into.y = a.y + (b.y - a.y) * t + 4 * spec.height * t * (1 - t); return }
  // Over a bridge: flat on the banks, and up and down between its ends.
  const way = back ? 1 - t : t, u = Math.min(1, Math.max(0, (way - spec.deck[0]) / (spec.deck[1] - spec.deck[0])))
  into.y = 4 * spec.height * u * (1 - u)
}
export const hazardMiddle = (spec: HazardSpec) => spec.radius * (spec.hole ? 1 : 0.8)
/** Where a body is, seen from the middle of a rolling guest: how far before or behind his plane, and how far from his middle within it. */
function inPlane(spec: HazardSpec, at: Vec3, body: Vec3): { deep: number; off: number } {
  const x = spec.to.x - spec.from.x, z = spec.to.z - spec.from.z, long = Math.sqrt(x * x + z * z), dx = body.x - at.x, dz = body.z - at.z
  return { deep: (dx * z - dz * x) / long, off: Math.hypot((dx * x + dz * z) / long, body.y - at.y - hazardMiddle(spec)) }
}
/** The visible body is the body that hits. `body` is the middle of the monkey. */
export function touches(spec: HazardSpec, at: Vec3, body: Vec3): boolean {
  if (spec.hole) {
    const { deep, off } = inPlane(spec, at, body)
    return Math.abs(deep) < GUEST.thick + BODY_RADIUS / 2 && off < spec.radius + BODY_RADIUS / 2 && off > spec.hole - BODY_RADIUS
  }
  const r = (spec.radius + BODY_RADIUS) * (spec.parks === undefined ? TRUCK.hit : 1)
  return (at.x - body.x) ** 2 + (at.y + hazardMiddle(spec) - body.y) ** 2 + (at.z - body.z) ** 2 < r * r
}
/** It stands in the way on its crates, as solid as a wall. */
export const standsInWay = (s: Sim, h: HazardState) => s.level.hazards[h.id].parks !== undefined && !s.own.turned[h.id] && (h.phase === 'away' || h.phase === 'sign')
/** Whoever flies into one that naps wakes it up for good, so nobody runs into it twice. One without an end of its nap needs a second bump. */
export function wake(s: Sim, h: HazardState, events: GameEvent[]): void {
  if (!standsInWay(s, h) || (s.level.hazards[h.id].parks === Infinity && s.own.bumped[h.id] < TRUCK.wakes)) return
  h.phase = 'sign'; h.phaseTime = 0; s.own.woken.add(h.id)
  events.push({ type: 'sign', hazard: h.id })
}
/** Does something that stands at p close the hop from a to b? */
export function inTheWay(a: Vec3, b: Vec3, p: Vec3): boolean {
  const far = flat(a, b), aside = ((b.x - a.x) * (p.z - a.z) - (b.z - a.z) * (p.x - a.x)) / far
  return Math.abs(aside) < 1 && flat(a, p) < far && flat(b, p) < far
}
/** Would one of them still stand here in `ahead` seconds? */
export function parkedAt(s: Sim, body: Vec3, ahead: number): boolean {
  return s.hazards.some((h) => {
    const spec = s.level.hazards[h.id]
    return standsInWay(s, h) && touches(spec, h.pos, body) && ahead < (h.phase === 'away' ? spec.parks! + spec.sign : spec.sign) - h.phaseTime
  })
}
function lasts(s: Sim, { id, phase }: HazardState): number {
  const spec = s.level.hazards[id]
  if (phase === 'slipped') return spec.parks === undefined ? PEELS.away : Infinity
  if (phase !== 'away') return spec[phase]
  if (spec.parks !== undefined && !s.own.turned[id]) return spec.parks
  // Traffic keeps its beat, and everybody else rests longer after a bump.
  return spec.oneWay ? spec.away : spec.away * (1 + TRUCK.rest * Math.min(TRUCK.most, s.own.bumped[id]))
}
const after = { away: 'sign', sign: 'active', active: 'away', slipped: 'away' } as const

/** Puts all of them into the rhythm of the level: `offset` seconds into away, sign, active. */
export function startHazards(s: Sim): void {
  s.hazards.forEach((h, i) => {
    const spec = s.level.hazards[i]
    h.phase = 'away'; h.phaseTime = spec.offset % ((spec.parks ?? spec.away) + spec.sign + spec.active)
    while (h.phaseTime >= lasts(s, h)) { h.phaseTime -= lasts(s, h); h.phase = after[h.phase] }
  })
}

/** Through the middle of a rolling guest: he drops bananas for it, once. */
export function passGuest(s: Sim, body: Vec3, events: GameEvent[]): void {
  for (const h of s.hazards) {
    const spec = s.level.hazards[h.id]
    if (!spec.hole) continue
    const { deep, off } = inPlane(spec, h.pos, body), was = s.own.guestSide[h.id]
    s.own.guestSide[h.id] = h.phase === 'active' && off < spec.hole ? Math.sign(deep) : 0
    if (!was || !s.own.guestSide[h.id] || was === s.own.guestSide[h.id]) continue
    h.dizzy = 1
    // Through is through: his rim, which rolls on, does not catch him any more.
    s.monkey.safe = GUEST.safe
    gift(s, h.id, GUEST.gift, events)
  }
}
/** Bananas that a hazard gives once in a round. */
function gift(s: Sim, id: number, count: number, events: GameEvent[]): void {
  if (s.own.gifts.has(id)) return
  s.own.gifts.set(id, s.own.checkpoint)
  s.bananas += count; s.peels = Math.min(PEELS.most, s.peels + count)
  events.push({ type: 'eat', bananas: s.bananas, peels: s.peels })
}

/** Where he waits: at his vine, however far he is pulled back now. */
const waitsAt = ({ level, monkey }: Sim): Vec3 => (monkey.vine === null ? monkey.pos : level.vines[monkey.vine].anchor)

/** All of them go home and rest. */
export function restHazards(s: Sim): void {
  for (const h of s.hazards) { h.phase = 'away'; h.phaseTime = 0; put(h.pos, s.level.hazards[h.id].from); h.vel.x = h.vel.y = h.vel.z = 0 }
}

export function moveHazards(s: Sim, dt: number, events: GameEvent[]): void {
  // Back at the flag, the bananas that came after it are gone. So they can be won again.
  if (s.own.restarts !== s.stats.resets) {
    s.own.restarts = s.stats.resets
    for (const [id, checkpoint] of s.own.gifts) if (checkpoint === s.own.checkpoint) s.own.gifts.delete(id)
  }
  for (const h of s.hazards) {
    const spec = s.level.hazards[h.id], home = () => (s.own.turned[h.id] ? spec.to : spec.from)
    h.phaseTime += dt
    if (h.dizzy) h.dizzy = Math.max(0, h.dizzy - dt / GUEST.dizzy)
    if (spec.parks !== undefined && h.phase === 'away') {
      // The nap begins when somebody waits before it, so everybody has the same choice. And nobody parks behind his back, where he swings back for the next hop.
      if (s.own.turned[h.id] ? s.own.woken.has(h.id) || waitsAt(s).z > spec.from.z : flat(waitsAt(s), spec.from) > PEELS.close) h.phaseTime = 0
    }
    if (h.phaseTime >= lasts(s, h)) {
      h.phaseTime -= lasts(s, h)
      if (h.phase === 'active') {
        events.push({ type: 'land', hazard: h.id })
        if (jumpsBack(spec)) s.own.turned[h.id] = !s.own.turned[h.id]
      }
      if (h.phase === 'slipped' && spec.guest) s.own.turned[h.id] = !s.own.turned[h.id]
      // A row starts again in its old order.
      if (h.phase === 'slipped' && spec.oneWay) h.phaseTime = spec.offset % spec.away
      h.phase = after[h.phase]
      if (h.phase === 'sign' || h.phase === 'active') events.push({ type: h.phase, hazard: h.id })
    }
    if (h.phase === 'active') {
      const { x, y, z } = h.pos
      jumpAt(spec, s.own.turned[h.id], h.phaseTime / spec.active, h.pos)
      h.vel.x = (h.pos.x - x) / dt; h.vel.y = (h.pos.y - y) / dt; h.vel.z = (h.pos.z - z) / dt
    } else if (h.phase === 'slipped') {
      if (spec.guest) { reel(s, h); continue }
      // It slides and tumbles near the place where the peel met it, and comes back to its bank when the time is over.
      if (h.phaseTime > PEELS.spin) { if (h.afloat) float(h); continue }
      h.vel.y -= FLIGHT.gravity * dt
      h.pos.x += h.vel.x * dt; h.pos.z += h.vel.z * dt; h.pos.y = Math.max(0, h.pos.y + h.vel.y * dt)
      if (h.pos.y === 0) { h.vel.y = 0; h.vel.x *= 0.96; h.vel.z *= 0.96; if (spec.deck && !h.afloat) h.afloat = isWater(s.level, h.pos) }
    } else {
      if (h.afloat) h.afloat = false
      put(h.pos, home()); h.vel.x = h.vel.y = h.vel.z = 0
      if (spec.oneWay && h.phase === 'away') traffic(spec, h)
    }
  }
}

/** While it is away: it drives on, out of the picture, and then the next one rolls up to the bridge. */
function traffic(spec: HazardSpec, h: HazardState): void {
  const x = spec.to.x - spec.from.x, z = spec.to.z - spec.from.z, long = Math.sqrt(x * x + z * z), speed = long / spec.active, half = spec.away / 2
  const leaves = h.phaseTime < half, far = speed * (leaves ? h.phaseTime : h.phaseTime - spec.away), at = leaves ? spec.to : spec.from
  h.vel.x = (x / long) * speed; h.vel.z = (z / long) * speed
  h.pos.x = at.x + (x / long) * far; h.pos.z = at.z + (z / long) * far
}

/** A peel only makes a guest dizzy: he reels on to the other bank, and whoever wants flies past or through him. */
function reel(s: Sim, h: HazardState): void {
  const start = s.own.reelFrom[h.id], { x, z } = h.pos
  jumpAt(s.level.hazards[h.id], s.own.turned[h.id], start + (1 - start) * smooth(0, GUEST.reel, h.phaseTime), h.pos)
  h.vel.x = (h.pos.x - x) / STEP; h.vel.z = (h.pos.z - z) / STEP; h.vel.y = 0
}

/** A jeep makes a fine boat: it swims with the current for a while, and then it dives under and drives home. */
function float(h: HazardState): void {
  h.vel.x = 0; h.vel.z = BOAT.speed; h.vel.y = h.phaseTime > BOAT.dive ? -1.6 : 0
  h.pos.y += h.vel.y * STEP; h.pos.z += h.vel.z * STEP
}

/** The nearest one ahead that a peel can still do something about. */
export function nextHazard(s: Sim): number | null {
  let best: number | null = null, bestFar: number = PEELS.range
  for (const h of s.hazards) {
    const spec = s.level.hazards[h.id], middle = spec.parks !== undefined ? spec.from : { x: (spec.from.x + spec.to.x) / 2, z: (spec.from.z + spec.to.z) / 2 }
    // One that parks is worth a peel only while it stands there.
    if (spec.parks !== undefined && !standsInWay(s, h)) continue
    const far = flat(middle, s.monkey.pos)
    if (middle.z < s.monkey.pos.z - 1.5 || h.phase === 'slipped' || far > bestFar || s.flying.some((p) => p.target === h.id)) continue
    best = h.id; bestFar = far
  }
  return best
}

const inReach = (s: Sim, id: number) => !!s.hazards[id] && s.hazards[id].phase !== 'slipped' && flat(s.hazards[id].pos, s.monkey.pos) <= PEELS.range + 6

export function throwPeel(s: Sim, wanted: number | undefined, events: GameEvent[]): void {
  if (s.phase !== 'ready' && s.phase !== 'hang' && s.phase !== 'pull' && s.phase !== 'swing' && s.phase !== 'fly') return
  const target = s.boss ? bossTarget(s, wanted) : (wanted ?? nextHazard(s))
  // Nothing to hit: say so, and keep the peel.
  if (s.peels === 0 || target === null || (!s.boss && !inReach(s, target))) {
    events.push({ type: 'noPeel' }); return
  }
  if (s.flying.some((p) => p.target === target)) return
  s.peels--
  s.flying.push({ id: s.own.peelId++, pos: { ...s.monkey.pos }, vel: vec(), target, landed: false })
  events.push({ type: 'throw' })
}

/** A peel flies in an arc and follows its target, so a tap in time always helps. */
export function movePeels(s: Sim, dt: number, events: GameEvent[]): void {
  for (let i = s.flying.length - 1; i >= 0; i--) {
    const p = s.flying[i], atBoss = p.target! >= BOSS_PART, h = s.hazards[p.target!], spec = s.level.hazards[p.target!]
    const goal = atBoss ? bossSpot(s, p.target!) : h.pos
    // What it was meant for is gone.
    if (!goal) { s.flying.splice(i, 1); events.push({ type: 'peelBounce', pos: { ...p.pos } }); continue }
    const dx = goal.x - p.pos.x, dy = goal.y + (atBoss ? 0 : hazardMiddle(spec)) - p.pos.y, dz = goal.z - p.pos.z
    const far = Math.sqrt(dx * dx + dy * dy + dz * dz), left = Math.max(dt, far / PEELS.speed)
    p.vel.x = dx / left; p.vel.z = dz / left; p.vel.y = dy / left + 0.5 * FLIGHT.gravity * left
    p.pos.x += p.vel.x * dt; p.pos.y += p.vel.y * dt; p.pos.z += p.vel.z * dt
    if (far > (atBoss ? 0.4 : spec.radius)) continue
    s.flying.splice(i, 1)
    if (atBoss) { bossPeel(s, p.target!, events); continue }
    slip(s, h, events)
    // The next one in a row runs into it, and slips too.
    if (spec.oneWay) for (const o of s.hazards) if (o !== h && o.phase !== 'slipped' && s.level.hazards[o.id].bridge === spec.bridge) slip(s, o, events)
  }
}
/** It hops up and slides on a little, so that the player sees it spin before it is gone. On a bridge it falls over the edge. */
function slip(s: Sim, h: HazardState, events: GameEvent[]): void {
  const spec = s.level.hazards[h.id], back = s.own.turned[h.id] ? -1 : 1, x = spec.to.x - spec.from.x, z = spec.to.z - spec.from.z, l = Math.sqrt(x * x + z * z)
  if (spec.guest) { s.own.reelFrom[h.id] = h.phase === 'active' ? h.phaseTime / spec.active : 0; h.dizzy = 1 }
  else if (spec.deck) {
    // Into the river, down the stream and away from the player: over the edge of the bridge, or from the bank past its foot.
    // The second one of a row comes from farther away and slides farther, so they swim side by side.
    const down = Math.sign(-x) || 1, rolls = h.phase === 'active', shore = l * (back < 0 ? 1 - spec.deck[1] : spec.deck[0])
    const ahead = rolls ? 0.25 : (back * (shore + BOAT.in * (shore > 2 ? 2 : 1))) / (BOAT.slide * l), aside = (down * (rolls ? BOAT.push : BOAT.aside)) / l
    h.vel.x = (rolls ? h.vel.x : x) * ahead + z * aside; h.vel.z = (rolls ? h.vel.z : z) * ahead - x * aside; h.vel.y = 3
  } else if (standsInWay(s, h)) { h.vel.x = (x * PEELS.push) / l; h.vel.z = (z * PEELS.push) / l; h.vel.y = 3 }
  else if (h.phase !== 'active') { h.vel.x = (-back * x * PEELS.push) / l; h.vel.z = (-back * z * PEELS.push) / l; h.vel.y = 3 }
  else { h.vel.x *= PEELS.keep; h.vel.z *= PEELS.keep; h.vel.y = 3 }
  h.phase = 'slipped'; h.phaseTime = 0
  events.push({ type: 'slip', hazard: h.id })
  if (spec.cargo) gift(s, h.id, spec.cargo, events)
}
