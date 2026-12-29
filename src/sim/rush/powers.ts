/** The equipment only changes an ordinary course, never the moves it accepts. */
import type { RushState } from '../types.ts'
import { LOW, type Sign } from './course.ts'
import type { Met } from './dangers.ts'
import { midOf, xOf, zOf } from './shape.ts'
import { PATHS, SLIDE } from './tuning.ts'

export function duration(r: RushState, move: RushState['move'], jump: number) {
  if (move === 'leap') return jump + (r.hero?.id === 'space' ? .88 : 0)
  if (move === 'slide') return r.hero?.id === 'diver' ? 1.26 : SLIDE.time
  return 0
}

export function doubleJump(r: RushState) {
  const h = r.hero
  if (h?.id !== 'ninja' || h.doubled || r.since < .10) return false
  h.doubled = true
  h.pulse = r.clock
  return true
}

/** A duck or a grapple lifts the rider in an arc centered on the obstacle.
 * Distance keeps the crest over the danger even when the course slows down. */
export function lift(r: RushState, signAt: (row: number) => Sign | undefined) {
  const h = r.hero
  if (!h || (h.id !== 'baby' && h.id !== 'pirate') || r.move !== 'swing' || r.gadget || r.fling >= 0 || r.zip >= 0 || r.high) return 0
  const gap = h.id === 'pirate'
  const row = gap ? Math.round(r.z / PATHS.row) : Math.floor(r.z / PATHS.row)
  const sign = signAt(row)
  if (!sign || (gap ? sign !== '-' : !LOW.has(sign))) return 0
  const distance = Math.abs(r.z - (gap ? zOf(row) : midOf(row)))
  if (distance >= 2.4) return 0
  h.pulse = r.clock
  const centered = Math.max(0, 1 - Math.abs(r.side - xOf(r.path)) / PATHS.wide)
  return centered * (gap ? 1.35 : 1.65) * Math.cos(distance / 2.4 * Math.PI / 2) ** 2
}

/** A helmet absorbs the first hit. A wand can turn another toy into fruit
 * after ten seconds. Rocks and missing vines are not toys. */
export function protect(r: RushState, hit: Met): 'shield' | 'fruit' | undefined {
  const h = r.hero
  if (h?.id === 'knight' && h.pulse < 0) {
    h.pulse = r.clock
    return 'shield'
  }
  if (h?.id !== 'wizard' || r.clock - h.pulse < 10) return
  if ('UDB'.includes(hit.sign)) {
    h.gate = { row: Math.floor(r.z / PATHS.row), path: Math.round(r.side / PATHS.wide) + 2 }
  } else if (hit.hazard !== null && hit.hazard >= 0) {
    h.converted = hit.hazard
  } else return
  h.pulse = r.clock
  return 'fruit'
}
