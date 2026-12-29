import { clamp } from '../../math.ts'
import type { Move } from '../../types.ts'
import { midOf } from '../shape.ts'
import { change, fail, puzzleRules, score, toward, type Puzzle } from './puzzle.ts'

/** A seed follows the monkey to the empty pot. Planting it makes a flower burst out of Gunk. */
export const pot = (p: Puzzle, stage: number) => p.origin - p.side * (stage === 3 ? 2 : 1)
export const gunk = puzzleRules({
  pose: 'sow', start: 'carrySeed', early: 0.12,
  ask(s, p) {
    return p.beat ? null : toward(s.rush.path, pot(p, s.boss!.stage)) ?? 'up'
  },
  play(s, p, dt, events) {
    const { path, z } = s.rush
    if (!p.beat && p.gesture === 'down') return fail(s, events)
    if (!p.beat && p.gesture === 'up') {
      p.fill = path
      change(s, events, 'tossSeed')
    }
    if (p.beat && p.elapsed > 0.8) {
      if (p.fill === pot(p, s.boss!.stage)) score(s, events, 'blossom')
      else fail(s, events)
    } else if (!p.beat && z > midOf(p.row + 3)) fail(s, events)
  },
})

/** Sliding the loose brick left or right changes where it drops. The studs must interlock. */
export const socket = (p: Puzzle, stage: number) => p.origin - p.side * (stage === 2 ? 2 : 1)
export const bricks = puzzleRules({
  pose: 'stack', start: 'crane', early: 0.65,
  ask(s, p) {
    if (p.beat) return null
    return toward(s.rush.path, socket(p, s.boss!.stage)) ?? 'down'
  },
  play(s, p, dt, events) {
    const { path } = s.rush
    if (!p.beat && p.gesture === 'down') {
      p.fill = path
      change(s, events, 'dropBrick')
    }
    if (p.beat && p.elapsed > 0.48) {
      if (p.fill === socket(p, s.boss!.stage)) score(s, events, 'unstack')
      else fail(s, events)
    }
  },
})

/** The small ball bounces twice. Keep the catch low. A leap with the ball shoots at the hoop. */
export const hoop = (p: Puzzle) => p.origin - p.side
export const bounce = puzzleRules({
  pose: 'pass', start: 'dribble', early: 0.65,
  ask(s, p) {
    if (p.beat > 1 || (p.beat && p.elapsed < 0.42)) return null
    return toward(s.rush.path, p.beat ? hoop(p) : p.origin) ?? (p.beat ? 'up' : 'down')
  },
  play(s, p, dt, events) {
    const { path, move } = s.rush
    if (!p.beat) {
      if (path !== p.origin || p.gesture === 'up') return fail(s, events)
      if (move === 'slide') change(s, events, 'catchBall')
      else if (p.elapsed >= 2.8) fail(s, events)
    } else if (p.beat === 1) {
      if (move !== 'leap' || p.elapsed < 0.2) return
      p.fill = path
      change(s, events, 'shoot')
    } else if (p.elapsed > 0.88) {
      if (p.fill === hoop(p)) score(s, events, 'swish')
      else fail(s, events)
    }
  },
})

/** The box has two ribbon ends. Grab the free end high, then pull it away from the knot. */
export const tugTo = (p: Puzzle) => p.origin + p.side
export const box = puzzleRules({
  pose: 'tie', start: 'ribbon', early: 0.95,
  ask(s, p) {
    if (p.beat) return toward(s.rush.path, tugTo(p))
    return toward(s.rush.path, p.origin) ?? 'up'
  },
  play(s, p, dt, events) {
    if (!p.beat && (s.rush.path !== p.origin || p.gesture === 'down')) return fail(s, events)
    if (!p.beat && s.rush.up > 0.7) change(s, events, 'unwind')
    if (!p.beat) return
    if (p.gesture === (p.side < 0 ? 'right' : 'left')) return fail(s, events)
    const taut = s.rush.path === tugTo(p)
    p.fill = clamp(p.fill + (taut ? 1 : -2) * dt / 0.55, 0, 1)
    if (p.fill >= 1) score(s, events, 'surprise')
    else if (s.rush.move === 'slide') fail(s, events)
  },
})

/** A woolly mute fits the nozzle. Resist the updraft by sliding, long enough to seal it.
 * Suction lifts the monkey off the mute if he leaps or slips to the side. */
export const nozzle = (p: Puzzle) => p.origin + p.side
export const vacuum = puzzleRules({
  pose: 'inhale', start: 'suction', early: 0.72,
  ask(s, p) {
    if (p.beat) return null
    return toward(s.rush.path, nozzle(p)) ?? (s.rush.move === 'slide' ? null : 'down')
  },
  play(s, p, dt, events) {
    if (!p.beat && (p.gesture === 'up' || (p.gesture === 'down' && s.rush.path !== nozzle(p)))) return fail(s, events)
    const blocked = s.rush.path === nozzle(p) && s.rush.move === 'slide'
    if (!p.beat) {
      p.fill = clamp(p.fill + (blocked ? 1 : -1) * dt / 0.52, 0, 1)
      if (p.fill >= 1) change(s, events, 'plug')
    } else if (p.elapsed > 0.68) score(s, events, 'sneeze')
  },
})
vacuum.lift = s => {
  const f = s.rush.foe!, p = f.puzzle!
  return f.ride < 0 || p.beat || s.rush.path !== nozzle(p) ? 0 : (1 - p.fill) * 0.95 * Math.min(1, p.elapsed * 2.5)
}

/** Two linked fountain pumps. Open one by jumping, then cap the other with a slide. */
export const valve = (p: Puzzle) => p.origin - p.side
export const squirter = puzzleRules({
  pose: 'sprinkle', start: 'fountain', early: 0.9,
  ask(s, p) {
    if (p.beat === 2) return null
    if (p.beat === 1) return toward(s.rush.path, valve(p)) ?? 'down'
    return toward(s.rush.path, p.origin) ?? 'up'
  },
  play(s, p, dt, events) {
    const { path, up } = s.rush
    if (!p.beat && (path !== p.origin || p.gesture === 'down')) return fail(s, events)
    if (!p.beat && up > 0.85) change(s, events, 'pressure')
    if (p.beat === 1 && p.gesture === 'down' && path !== valve(p)) return fail(s, events)
    if (p.beat === 1 && path === valve(p) && up < -0.45) change(s, events, 'backflow')
    if (p.beat === 2 && p.elapsed > 0.46) score(s, events, 'spray')
  },
})

/** Across the star rails, copy the directions the eye looks. Each correct echo lights a star. */
export function gaze(stage: number, p: Puzzle): Move {
  if (p.beat === (stage === 2 ? 0 : 1)) return p.side < 0 ? 'right' : 'left'
  return stage === 2 || p.beat === 2 ? 'down' : 'up'
}
export const eyeball = puzzleRules({
  pose: 'scan', start: 'watch', early: 1,
  ask(s, p) {
    return p.elapsed < 0.48 ? null : gaze(s.boss!.stage, p)
  },
  play(s, p, dt, events) {
    if (p.elapsed < 0.24 || !p.gesture) return
    const stage = s.boss!.stage
    if (p.gesture !== gaze(stage, p)) return fail(s, events)
    if (p.beat === (stage === 3 ? 2 : 1)) score(s, events, 'blink')
    else change(s, events, p.beat ? 'thirdLook' : 'secondLook')
  },
})
