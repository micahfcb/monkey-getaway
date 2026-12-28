/**
 * Scripted players. They steer with the same commands as a finger and see only what the screen shows.
 * They compare versions of the game. They are not children.
 */
import type { Command, GameState, Vec3 } from '../types.ts'
import { gesture } from '../gesture.ts'
import { createRnd, DEG, flat, wrap, yawTo, type Rnd } from '../math.ts'
import { anchorAt, isFerry } from '../drift.ts'
import { inTheWay } from '../hazards.ts'
import { FLIGHT } from '../tuning.ts'
import { beaverPlan } from './beaver.ts'
import { loopPlan } from './loop.ts'

export type Player = (s: GameState) => Command[]
export type PlayerName = 'none' | 'masher' | 'wild' | 'releaser' | 'beginner' | 'weak' | 'average' | 'strong' | 'openWay' | 'straight' | 'stubborn'

/** Seconds from the hop to the grab. */
const LEAD = 0.9

const hanging = (s: GameState) => s.phase === 'ready' || s.phase === 'hang' || s.phase === 'pull'

/** One blind stroke after the other. The masher is quick and strokes in all directions. The wild one knows that he must pull down, and never aims. */
function masher(rnd: Rnd, spread: number, quickest: number, slowest: number): Player {
  let at = 0, long = 0, pause = 0, x = 0, y = 0
  return () => {
    if (pause-- > 0) return []
    if (at === 0) {
      const way = rnd.range(-spread, spread), length = rnd.range(0.4, 1.4)
      x = Math.sin(way) * length; y = Math.cos(way) * length; long = Math.round(rnd.range(quickest, slowest))
    }
    if (++at > long) { at = 0; pause = Math.round(rnd.range(3, 10)); return [{ type: 'release' }] }
    const out: Command[] = [{ type: 'aim', ...gesture((x * at) / long, (y * at) / long) }]
    if (at === 1 && rnd() < 0.3) out.push({ type: 'throw' })
    return out
  }
}

/** A steady rhythm of full pulls straight down, without looking. */
function releaser(rnd: Rnd): Player {
  let beat = Math.round(rnd.range(0, 30))
  return () => {
    beat++
    const at = beat % 60
    if (at === 0) return [{ type: 'release' }]
    return at > 20 ? [{ type: 'aim', pull: Math.min(1, (at - 20) / 20), yaw: 0 }] : []
  }
}

export type Skill = {
  /** Seconds before each pull, and to notice a change. */
  think: number; notice: number
  /** Spread of the aim in degrees, and of the pull. */
  aim: number; pull: number
  /** Chance to look out for a vehicle, to throw a peel at it, and to correct the aim until a ring lights up. */
  watch: number; peel: number; correct: number
  /** Chance to take the hidden way at a fork. */
  brave: number
  /** Around the beaver: chance to leave a vine that he gnaws, to try a peel on the log before the secret is known, and to look closely at what he does. */
  flee: number; curious: number; sharp: number
}
const SKILLS: Record<'beginner' | 'weak' | 'average' | 'strong' | 'openWay', Skill> = {
  beginner: { think: 1.5, notice: 0.8, aim: 14, pull: 0.18, watch: 0.5, peel: 0.3, correct: 0.25, brave: 0.4, flee: 0.7, curious: 0.3, sharp: 0.4 },
  weak: { think: 1.2, notice: 0.6, aim: 11, pull: 0.14, watch: 0.65, peel: 0.4, correct: 0.45, brave: 0.4, flee: 0.75, curious: 0.35, sharp: 0.5 },
  average: { think: 0.8, notice: 0.4, aim: 7, pull: 0.1, watch: 0.85, peel: 0.6, correct: 0.75, brave: 0.5, flee: 0.9, curious: 0.5, sharp: 0.7 },
  strong: { think: 0.4, notice: 0.22, aim: 3, pull: 0.05, watch: 1, peel: 0.9, correct: 1, brave: 1, flee: 1, curious: 0.7, sharp: 0.9 },
  /** Hands of the strong one, but never leaves the open way. */
  openWay: { think: 0.4, notice: 0.22, aim: 3, pull: 0.05, watch: 1, peel: 0.9, correct: 1, brave: 0, flee: 1, curious: 0.7, sharp: 0.9 },
}

/** `learns`: he pulls straight down like the first hand shows, until a hint shows him the diagonal. False: he never learns it. */
function reader(k: Skill, rnd: Rnd, learns?: boolean): Player {
  let vine: number | null = -1, wait = 0, time = 0, goal: number | null = null, off = 0, pull = 0, held = 0, tries = 0, watching = false, noticed = 0, dares = false
  let plain = learns !== undefined
  const spot = (s: GameState, ahead = 0): Vec3 => (goal === null ? s.level.goal : anchorAt(s.level.vines[goal], s.time + ahead))
  /** The heading to the next vine. A sharp eye aims at the place where a drifting vine will be, a slow one where it was a moment ago. */
  const heading = (s: GameState) => yawTo(anchorAt(s.level.vines[vine!], s.time), spot(s, k.sharp * LEAD - k.notice))
  const plan = (s: GameState) => {
    const from = s.level.vines[s.monkey.vine!]
    if (from.id !== vine) {
      tries = 0; vine = from.id
      const hidden = from.next.find((n) => s.level.vines[n].way === 'hidden'), open = from.next.find((n) => s.level.vines[n].way === 'main')
      goal = !from.next.length ? null : hidden !== undefined && (open === undefined || rnd() < k.brave) ? hidden : (open ?? from.next[0])
    }
    // Each miss from the same place teaches a little.
    const care = 0.75 ** tries++
    off = rnd.bell(k.aim * DEG * care)
    pull = Math.min(1, Math.max(0.2, 0.55 + (Math.min(FLIGHT.reachFull, flat(anchorAt(from, s.time), spot(s))) - 4.5) * 0.2 + rnd.bell(k.pull * care)))
    if (rnd() < k.correct) pull = Math.max(pull, 0.85)
    // Whoever has bumped into it once looks out for it.
    watching = rnd() < k.watch || tries > 1; held = 0; noticed = 0
    if (s.level.hazards.some((h) => h.guest)) dares = rnd() < k.curious
    wait = k.think * rnd.range(0.7, 1.4)
  }
  /** A vehicle that stands in the next hop, or whose way crosses it, from the moment it shows its sign until it lands. Some dare to fly through a guest. */
  const danger = (s: GameState) => {
    const a = anchorAt(s.level.vines[vine!], s.time), b = spot(s)
    return s.hazards.find((h) => {
      const spec = s.level.hazards[h.id], { from, to, guest } = spec
      if (spec.parks !== undefined && h.phase !== 'slipped' && inTheWay(a, b, from)) return h.phase !== 'away' || flat(h.pos, from) < 0.1
      if (h.phase !== 'sign' && h.phase !== 'active') return false
      return !(guest && dares) && crosses(a, b, from, to)
    })
  }
  const beaver = beaverPlan(k, rnd), lu = loopPlan(k, rnd)
  return (s) => {
    const { hold, throwAt: slip } = lu(s), { throwAt, stay } = s.boss?.id === 'loop' ? { throwAt: slip, stay: s.phase === 'bossIntro' || s.phase === 'bossWon' } : beaver(s)
    if (throwAt !== null) return [{ type: 'throw', hazard: throwAt }]
    if (stay) { time = 0; return s.phase === 'pull' ? [{ type: 'cancel' }] : [] }
    if (!hanging(s)) { time = 0; return [] }
    if (time === 0) plan(s)
    // The hand on the screen teaches him while he still thinks.
    if (learns && s.hint !== null) plain = false
    time += 1 / 60
    // He knows the next vine already, and the beaver is at the tree.
    if (time < (s.boss ? wait * 0.6 : wait)) return []
    const t = Math.min(1, (time - wait) / 0.4)
    const out: Command[] = [{ type: 'aim', pull: pull * t, yaw: plain ? 0 : wrap(heading(s) + off - (s.aim.base ?? 0)) }]
    if (t < 1) return out
    held += 1 / 60
    if (held < k.notice) return out
    if (s.aim.targetVine !== goal && s.aim.landing === null && rnd() < k.correct * 0.06) {
      // The ring is dark: turn a little toward the vine, pull a little more.
      off *= 0.5; pull = Math.min(1, pull + 0.08); return out
    }
    if (hold) return out
    if (s.aim.landing === null && held < 2 * k.correct) return out
    // A ferry is far away for most of the time. Everybody sees that, and waits a while.
    if (s.aim.targetVine !== goal && goal !== null && held < 4 + 10 * k.watch && (isFerry(s.level.vines[goal]) || isFerry(s.level.vines[vine!]))) return out
    const truck = watching ? danger(s) : undefined
    noticed = truck ? k.notice : noticed - 1 / 60
    if (truck) {
      const free = !s.flying.some((p) => p.target === truck.id)
      // This one never drives away, and he has nothing to throw: then the open way.
      if (free && s.peels === 0 && s.level.hazards[truck.id].parks === Infinity) { goal = s.level.vines[vine!].next[0]; held = 0; return out }
      return s.peels > 0 && free && rnd() < k.peel * 0.03 ? [...out, { type: 'throw', hazard: truck.id }] : out
    }
    if (noticed > 0) return out
    time = 0
    return [...out, { type: 'release' }]
  }
}

const side = (a: Vec3, b: Vec3, p: Vec3) => (b.x - a.x) * (p.z - a.z) - (b.z - a.z) * (p.x - a.x)
export const crosses = (a: Vec3, b: Vec3, c: Vec3, d: Vec3) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0

export function createPlayer(name: PlayerName, seed: number): Player {
  const rnd = createRnd(seed * 7919 + 13)
  if (name === 'none') return () => []
  if (name === 'masher') return masher(rnd, Math.PI, 5, 16)
  if (name === 'wild') return masher(rnd, Math.PI * 0.42, 20, 40)
  if (name === 'releaser') return releaser(rnd)
  if (name === 'straight' || name === 'stubborn') return reader(SKILLS.beginner, rnd, name === 'straight')
  return reader(SKILLS[name], rnd)
}
