/** Everything that is in his way. What moves follows his own progress, so a warning is always as long, and nothing depends on luck. */
import type { GameEvent, GameState, Vec3 } from '../types.ts'
import { clamp } from '../math.ts'
import { blocked, HIGH, LOW, type Sign } from './course.ts'
import { signFor, wayAt } from './ocean.ts'
import { bendOf, midOf, xOf, zOf } from './shape.ts'
import { opened } from './gadgets.ts'
import { JEEP } from './river.ts'
import { DANGER, PATHS, ROLL, THROWN, TOUCH } from './tuning.ts'

/** Moves all dangers. `z`: how far he is, `speed`: how fast he goes. `held`: this one touches him now, and he may still press. A log stays at his feet for so long: a hit must not look like a miss. */
export function moveDangers(s: GameState, z: number, speed: number, dt: number, events: GameEvent[], held: number | null = null): void {
  const { dangers } = s.level.course!
  for (const h of s.hazards) {
    if (h.id === s.rush?.hero?.converted) { h.phase = 'away'; continue }
    const { row, path, sign } = dangers[h.id], spec = s.level.hazards[h.id], late = (z - midOf(row)) / speed, { x, y } = h.pos
    if (sign === 't') { h.phaseTime += dt; continue }
    if (late < -6 || late > 2) { h.phase = 'away'; continue }
    if (spec.rolls) {
      const was = h.phase; h.phase = late < -ROLL.time || late > 1.4 ? 'away' : 'active'; h.phaseTime += dt
      // It bends with the way, on the paths where it was announced.
      h.pos.z = midOf(row) - late * (ROLL.ahead / ROLL.time); h.pos.x = spec.to.x - bendOf(midOf(row)) + bendOf(h.pos.z); h.pos.y = ROLL.high / 2; h.vel.z = -ROLL.ahead / ROLL.time
      if (was === 'away' && h.phase === 'active') { h.phaseTime = 0; events.push({ type: 'active', hazard: h.id }) }
      continue
    }
    if (sign === 'x') {
      // It drives over its bridge at one speed, and is on this path when he is there.
      const way = spec.to.x > spec.from.x ? 1 : -1, was = h.phase, far = Math.abs(spec.to.x - spec.from.x) / 2 + 5; h.pos.x = xOf(path) + bendOf(midOf(row)) + way * JEEP * late; h.pos.z = midOf(row); h.vel.x = way * JEEP
      h.phase = Math.abs(h.pos.x - (spec.from.x + spec.to.x) / 2) > far ? 'away' : 'active'; h.phaseTime = h.phase === was ? h.phaseTime + dt : 0; if (h.phase === 'active' && was !== 'active') events.push({ type: 'active', hazard: h.id })
      continue
    }
    if (spec.kind === 'thrown') {
      // A low one hops over the water, and is at the top of a hop when it meets him, so that everybody sees what hits his feet.
      // It leaves the hands of the boss, wherever he is at that moment, and is on its path long before it reaches the monkey.
      const was = h.phase, { foe } = s.rush!, k = (late + THROWN.time) / THROWN.time; h.phase = k < 0 || late > 0.7 ? 'away' : 'active'; if (!foe || h.phase === 'away' || foe.hearts === 0) { h.phase = 'away'; continue }
      if (was !== 'active') { h.vel.x = foe.side + bendOf(foe.z); h.vel.y = foe.z; h.vel.z = 0; h.phaseTime = 0; events.push({ type: 'active', hazard: h.id }) }
      h.phaseTime += dt; const go = Math.min(1, k), over = Math.min(1, k / 0.45), wide = over * over * (3 - 2 * over)
      const hit = h.vel.z > 0 && !s.rush!.free, coming = h.vel.y + (midOf(row) - h.vel.y) * go; if (held === h.id) h.vel.z = 1
      h.pos.z = held === h.id ? Math.max(z + THROWN.touch, Math.min(h.pos.z, coming)) : hit ? h.pos.z + dt * 3 : k < 1 ? coming : Math.min(h.pos.z, midOf(row)) - dt * 4; h.pos.x = h.vel.x + (xOf(path) + bendOf(h.pos.z) - h.vel.x) * wide
      h.pos.y = sign === 'L' ? THROWN.high + 1.4 * Math.sin(Math.PI * Math.min(1, k)) * (1 - k * 0.5) : THROWN.low + 2.6 * (1 - over) * (1 - over) + 1.5 * Math.sin(Math.PI * over) * (1 - over) + (over === 1 ? THROWN.hop * Math.abs(Math.cos((Math.PI * late) / 0.55)) * clamp((k - 0.45) / 0.2, 0, 1) : 0)
      // After a hit it bounces back from his feet and drops into the water.
      if (hit) { h.vel.z += dt; h.pos.y = Math.max(THROWN.low, THROWN.low + THROWN.hop + 3 * (h.vel.z - 1) - 9 * (h.vel.z - 1) ** 2) }
      continue
    }
    if (spec.still) {
      // It hops in his time: what it does now, it also does when he is there.
      const beat = late / 0.8, up = Math.abs(Math.cos(Math.PI * beat))
      h.phase = 'active'; h.phaseTime = ((((beat + 0.5) % 1) + 1) % 1) * spec.active
      h.pos.y = sign === 'b' ? DANGER.ball - DANGER.round * 0.8 + 0.5 * (up - 1) : DANGER.low * up
    } else {
      const was = h.phase
      h.phase = late < -DANGER.sign || late > DANGER.leap ? 'away' : late < -DANGER.leap ? 'sign' : 'active'
      const k = clamp((late + DANGER.leap) / (2 * DANGER.leap), 0, 1), arch = 4 * k * (1 - k), middle = (spec.giant ? s.rush!.side : xOf(path)) + bendOf(midOf(row)), { from, to } = spec
      h.phaseTime = h.phase === 'sign' ? late + DANGER.sign : h.phase === 'active' ? k * spec.active : was === 'away' ? h.phaseTime + dt : 0
      // Over his path at the moment when he is there, wherever that path lies between the banks.
      h.pos.x = from.x + (to.x - from.x) * k + (middle - (from.x + to.x) / 2) * arch
      h.pos.y = HIGH.has(sign) ? (spec.giant ? 3 * arch ** 0.6 : (DANGER.ball - DANGER.round * 0.8) * Math.min(1, 0.25 + 0.75 * arch) * (k > 0 && k < 1 ? 1 : 0)) : (DANGER.low + 0.3) * arch
      if (h.phase !== was && h.phase !== 'away') events.push({ type: h.phase as 'sign' | 'active', hazard: h.id })
      if (was === 'active' && h.phase === 'away') events.push({ type: 'land', hazard: h.id })
    }
    h.vel.x = (h.pos.x - x) / dt; h.vel.y = (h.pos.y - y) / dt; h.vel.z = 0
  }
}

export type Met = { sign: Sign; hazard: number | null }
/** Does what stands on this path stop somebody who is `up` metres over his way? */
export const stops = (sign: Sign, up: number): boolean =>
  // A gull flies right at his height: over it or under it.
  sign === 'g' ? up < TOUCH.over && up > -TOUCH.under :
  blocked(sign) || (LOW.has(sign) ? up < TOUCH.over : HIGH.has(sign) ? up > -TOUCH.under : sign === '-' && up < 0.4)
/** The danger that he has just met, or null. `up`: over the way that he is on, also on a wave or in the clouds. It counts only on the path where it was announced: what flies over to the other bank just misses him elsewhere. */
export function met(s: GameState, side: number, z: number, up: number): Met | null {
  const { rows, dangers, ocean } = s.level.course!, { high } = s.rush!, on = (row: number) => signFor(rows[row], path, wayAt(ocean, high, row)), path = Math.round(side / PATHS.wide + 2)
  if (Math.abs(side - xOf(path)) > TOUCH.wide) return null
  const row = Math.floor(z / PATHS.row), sign = on(row), near = Math.round(z / PATHS.row)
  if (on(near) === '-' && Math.abs(z - zOf(near)) < TOUCH.gap && stops('-', up)) return { sign: '-', hazard: null }
  if (opened(s.rush!, row, path)) return null
  if (!sign || sign === '.' || sign === '-' || Math.abs(z - midOf(row)) > (blocked(sign) ? TOUCH.rock : TOUCH.deep) || !stops(sign, up)) return null
  const mine = dangers.findIndex((d) => d.row === row && d.path === path)
  return { sign, hazard: mine < 0 ? dangers.findIndex((d) => d.row === row && d.sign === sign) : mine }
}
export const placeOf = (z: number, side: number, y: number): Vec3 => ({ x: side + bendOf(z), y, z })
