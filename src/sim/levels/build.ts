/** Turns the short notes of a level into the full contract, so that no level types a derived fact by hand. */
import type { Blocker, HazardSpec, Level, Vec3, Vine } from '../types.ts'
import { inside, wrap } from '../math.ts'
import { sees } from '../sight.ts'
import { SWING } from '../tuning.ts'

export type Spot = {
  at: [x: number, z: number]
  /** Vines that a player is meant to reach from here. Empty: the friends come next. */
  next: number[]
  bunch?: number
  flag?: true
  hidden?: true
  /** Behind a small hole: only Tiny gets here. */
  small?: true
  /** The heading of the view, in the ring around a boss. */
  base?: number
  /** Raises or lowers the vine, for cliffs. */
  up?: number
}
/** Something that jumps across the hop between two vines, from bank to bank. `turned`: it starts on the left side of the hop. */
export type Crossing = { kind: HazardSpec['kind']; over: [number, number]; offset: number; turned?: true; tilt?: number } & Partial<Pick<HazardSpec, 'height' | 'sign' | 'active' | 'away' | 'radius'>>
export type Notes = Omit<Level, 'vines' | 'hazards' | 'shore'> & {
  spots: Spot[]
  hazards: Crossing[]
  /** The bank on both sides, from the start to the friends: z, left x, right x. */
  banks: [z: number, left: number, right: number][]
}

export function build({ spots, hazards, banks, ...rest }: Notes): Level {
  const vines: Vine[] = spots.map((s, id) => {
    const hang = { anchor: { x: s.at[0], y: SWING.gripHeight + SWING.length + (s.up ?? 0), z: s.at[1] }, length: SWING.length }
    return {
      id, ...hang, way: s.hidden ? 'hidden' : 'main', seen: sees(hang, rest.blockers, rest.queenPath),
      flag: !!s.flag, banana: !!s.bunch, bunch: s.bunch ?? 0, next: s.next, ...(s.small && { small: true }), ...(s.base !== undefined && { base: s.base }),
    }
  })
  const shore = shoreOf(banks)
  return { ...rest, vines, hazards: hazards.map((h, id) => crossing(h, id, vines, shore, rest.islands ?? [])), shore }
}

/** Finds the land on both sides of the hop, so a vehicle always starts and lands on a bank. */
function crossing({ over, turned, tilt = 0, ...more }: Crossing, id: number, vines: Vine[], shore: Level['shore'], islands: Level['shore'][]): HazardSpec {
  const [a, b] = over.map((v) => vines[v].anchor), across = Math.atan2(b.x - a.x, b.z - a.z) + Math.PI / 2 + tilt
  const wet = (x: number, z: number) => inside(shore, x, z) && !islands.some((i) => inside(i, x, z))
  const land = (way: 1 | -1) => {
    let far = 0
    const spot = () => at((a.x + b.x) / 2 + way * far * Math.sin(across), 0, (a.z + b.z) / 2 + way * far * Math.cos(across))
    while (far < 30 && wet(spot().x, spot().z)) far += 0.1
    far += 1.3
    return spot()
  }
  const right = land(1), left = land(-1)
  return { id, height: 3, sign: 1.5, active: 1.5, away: 1.3, radius: 1.3, ...more, from: turned ? left : right, to: turned ? right : left }
}

/** A soft closed outline through the notes of the banks. */
function shoreOf(banks: Notes['banks']): Level['shore'] {
  const rows: { z: number; left: number; right: number }[] = []
  for (let i = 0; i < banks.length - 1; i++) {
    const [p, a, b, q] = [banks[Math.max(0, i - 1)], banks[i], banks[i + 1], banks[Math.min(banks.length - 1, i + 2)]]
    const parts = Math.max(1, Math.round((b[0] - a[0]) / 1.6))
    for (let k = 0; k < parts; k++) {
      const t = k / parts
      rows.push({ z: a[0] + (b[0] - a[0]) * t, left: curve(p[1], a[1], b[1], q[1], t), right: curve(p[2], a[2], b[2], q[2], t) })
    }
  }
  const [z, left, right] = banks[banks.length - 1]
  rows.push({ z, left, right })
  // Round ends: both banks close in half circles.
  const cap = (row: { z: number; left: number; right: number }, way: 1 | -1) => {
    const middle = (row.left + row.right) / 2, r = (row.right - row.left) / 2, depth = Math.min(r, 3)
    return [0.25, 0.5, 0.75].map((t) => ({ x: middle + r * Math.cos(Math.PI * t), z: row.z + way * depth * Math.sin(Math.PI * t) }))
  }
  return [
    ...rows.map((r) => ({ x: r.right, z: r.z })), ...cap(rows[rows.length - 1], 1),
    ...rows.map((r) => ({ x: r.left, z: r.z })).reverse(), ...cap(rows[0], -1).reverse(),
  ]
}
/** Catmull-Rom between b and c. */
const curve = (a: number, b: number, c: number, d: number, t: number) =>
  0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)

/** An island as an oval on the ground. */
export function island(x: number, z: number, wide: number, deep: number, yaw = 0): { x: number; z: number }[] {
  return Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2, px = (Math.cos(a) * wide) / 2, pz = (Math.sin(a) * deep) / 2
    return { x: x + px * Math.cos(yaw) + pz * Math.sin(yaw), z: z - px * Math.sin(yaw) + pz * Math.cos(yaw) }
  })
}
export const at = (x: number, y: number, z: number): Vec3 => ({ x, y, z })
export const block = (kind: Blocker['kind'], x: number, z: number, size: [number, number, number], yaw = 0): Blocker =>
  ({ kind, pos: at(x, 0, z), size: at(...size), yaw })

/**
 * Six vines around a boss, one short hop apart. They run to the right, so he is always at the left of the way out.
 * The view on each vine looks past him, a little toward the next one.
 */
export function ring([x, z]: Point, first: number): { arena: NonNullable<Level['arena']>; spots: Spot[] } {
  const count = 6, radius = 5.2, spots = Array.from({ length: count }, (_, i): Spot => {
    const a = Math.PI - (i * 2 * Math.PI) / count
    return { at: [x + radius * Math.sin(a), z + radius * Math.cos(a)], next: [first + ((i + 1) % count)], bunch: 1, base: wrap(a - Math.PI + LOOK), ...(i === 0 && { flag: true }) }
  })
  return { arena: { center: at(x, 0, z), radius, first, count }, spots }
}
const LOOK = (15 * Math.PI) / 180

/** A wall across the hop from a to b, with a small hole just where the smallest monkey flies. */
export function holeIn(a: Point, b: Point, share = 0.7): Blocker {
  const mid = (i: 0 | 1) => a[i] + (b[i] - a[i]) * share
  return { ...block('crates', mid(0), mid(1), [2.4, 5.6, 0.7], Math.atan2(b[0] - a[0], b[1] - a[1])), hole: { y: 3.9, radius: 0.85 } }
}

export type Point = [x: number, z: number]
/** A way as hops: distance, and turn in degrees (0 is straight ahead, positive is right). */
export function walk(start: Point, hops: [far: number, turn: number][]): Point[] {
  const points = [start]
  for (const [far, turn] of hops) {
    const [x, z] = points[points.length - 1], a = (turn * Math.PI) / 180
    points.push([round(x + far * Math.sin(a)), round(z + far * Math.cos(a))])
  }
  return points
}
/** `count` points on a circle from a to b, without the ends, with equal hops of length `hop`. Side 1 bows to the right. */
export function bow(a: Point, b: Point, count: number, hop: number, side: 1 | -1): Point[] {
  const dx = b[0] - a[0], dz = b[1] - a[1], chord = Math.sqrt(dx * dx + dz * dz), hops = count + 1
  // Half of the angle that the hops cover: a wider angle needs more hops for the same distance.
  let half = 1.5
  while (half > 0.05 && (chord * Math.sin(half / hops)) / Math.sin(half) > hop) half -= 0.01
  const r = chord / (2 * Math.sin(half)), start = Math.atan2(dx, dz) + side * half
  let [x, z] = a
  return Array.from({ length: count }, (_, i) => {
    const turn = start - (side * half * (2 * i + 1)) / hops, step = 2 * r * Math.sin(half / hops)
    x += step * Math.sin(turn); z += step * Math.cos(turn)
    return [round(x), round(z)] as Point
  })
}
const round = (v: number) => Math.round(v * 10) / 10
