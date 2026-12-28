/** Everything that jumps, and the peels that make it slip. */
import type { GameEvent, HazardSpec, Vec3 } from './types.ts'
import { flat, put, vec } from './math.ts'
import { bossPeel, bossSpot, bossTarget } from './bosses/index.ts'
import { BODY_RADIUS, BOSS_PART, FLIGHT, PEELS } from './tuning.ts'
import type { Sim } from './state.ts'

/** A thrown thing starts anew each time. A vehicle turns around and jumps back. */
const jumpsBack = (spec: HazardSpec) => spec.kind !== 'ball' && spec.kind !== 'rock'

/** Where it is during a jump. `pos` is its lowest point: 0 is the ground. */
export function jumpAt(spec: HazardSpec, back: boolean, t: number, into: Vec3): void {
  const a = back ? spec.to : spec.from, b = back ? spec.from : spec.to
  into.x = a.x + (b.x - a.x) * t; into.z = a.z + (b.z - a.z) * t
  into.y = a.y + (b.y - a.y) * t + 4 * spec.height * t * (1 - t)
}
export const hazardMiddle = (spec: HazardSpec) => spec.radius * 0.8
/** The visible body is the body that hits. `body` is the middle of the monkey. */
export function touches(spec: HazardSpec, at: Vec3, body: Vec3): boolean {
  const r = spec.radius + BODY_RADIUS
  return (at.x - body.x) ** 2 + (at.y + hazardMiddle(spec) - body.y) ** 2 + (at.z - body.z) ** 2 < r * r
}
const lasts = (spec: HazardSpec, phase: 'away' | 'sign' | 'active' | 'slipped') => (phase === 'slipped' ? PEELS.away : spec[phase])
const after = { away: 'sign', sign: 'active', active: 'away', slipped: 'away' } as const

/** Puts all of them into the rhythm of the level: `offset` seconds into away, sign, active. */
export function startHazards(s: Sim): void {
  s.hazards.forEach((h, i) => {
    const spec = s.level.hazards[i]
    h.phase = 'away'; h.phaseTime = spec.offset % (spec.away + spec.sign + spec.active)
    while (h.phaseTime >= lasts(spec, h.phase)) { h.phaseTime -= lasts(spec, h.phase); h.phase = after[h.phase] }
  })
}

/** All of them go home and rest. */
export function restHazards(s: Sim): void {
  for (const h of s.hazards) { h.phase = 'away'; h.phaseTime = 0; put(h.pos, s.level.hazards[h.id].from); h.vel.x = h.vel.y = h.vel.z = 0 }
}

export function moveHazards(s: Sim, dt: number, events: GameEvent[]): void {
  for (const h of s.hazards) {
    const spec = s.level.hazards[h.id], home = () => (s.own.turned[h.id] ? spec.to : spec.from)
    h.phaseTime += dt
    if (h.phaseTime >= lasts(spec, h.phase)) {
      h.phaseTime -= lasts(spec, h.phase)
      if (h.phase === 'active') {
        events.push({ type: 'land', hazard: h.id })
        if (jumpsBack(spec)) s.own.turned[h.id] = !s.own.turned[h.id]
      }
      h.phase = after[h.phase]
      if (h.phase === 'sign' || h.phase === 'active') events.push({ type: h.phase, hazard: h.id })
    }
    if (h.phase === 'active') {
      const { x, y, z } = h.pos
      jumpAt(spec, s.own.turned[h.id], h.phaseTime / spec.active, h.pos)
      h.vel.x = (h.pos.x - x) / dt; h.vel.y = (h.pos.y - y) / dt; h.vel.z = (h.pos.z - z) / dt
    } else if (h.phase === 'slipped') {
      // It slides and tumbles off, and comes back to its bank when the time is over.
      if (h.phaseTime > PEELS.spin) continue
      h.vel.y -= FLIGHT.gravity * dt
      h.pos.x += h.vel.x * dt; h.pos.z += h.vel.z * dt; h.pos.y = Math.max(0, h.pos.y + h.vel.y * dt)
      if (h.pos.y === 0) { h.vel.y = 0; h.vel.x *= 0.96; h.vel.z *= 0.96 }
    } else { put(h.pos, home()); h.vel.x = h.vel.y = h.vel.z = 0 }
  }
}

/** The nearest one ahead that a peel can still do something about. */
export function nextHazard(s: Sim): number | null {
  let best: number | null = null, bestFar: number = PEELS.range
  for (const h of s.hazards) {
    const spec = s.level.hazards[h.id], middle = { x: (spec.from.x + spec.to.x) / 2, z: (spec.from.z + spec.to.z) / 2 }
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
    // Rolling or standing, it slides away along its path. The peel takes its grip, not its speed.
    const back = s.own.turned[h.id] ? -1 : 1, x = spec.to.x - spec.from.x, z = spec.to.z - spec.from.z, l = Math.sqrt(x * x + z * z)
    if (h.phase !== 'active') { h.vel.x = (-back * x * 5) / l; h.vel.z = (-back * z * 5) / l; h.vel.y = 3 }
    h.phase = 'slipped'; h.phaseTime = 0
    events.push({ type: 'slip', hazard: h.id })
  }
}
