/** Turns the short notes of a level into the full contract, so that no level types a derived fact by hand. */
import type { Blocker, Bridge, HazardSpec, Level, Vec3, Vine } from '../types.ts'
import { inside, mix, smooth, wrap } from '../math.ts'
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
  /** It swims with the current: along this axis, so far to each side, seconds for there and back, and where in this rhythm it starts (0 to 1). */
  drift?: [axis: 'x' | 'z', amplitude: number, period: number, start: number]
}
/** Something that jumps across the hop between two vines, from bank to bank. `turned`: it starts on the left side of the hop. `back`: it waits so far behind the bank, so that two never stand in one place. `bridge`: it drives over a humpback bridge, and two over the same hop with the same tilt share one. `parks`: it stands on crates in the middle of the hop, for so many seconds. */
export type Crossing = { kind: HazardSpec['kind']; over: [number, number]; offset: number; turned?: true; tilt?: number; back?: number; bridge?: true } & Partial<Pick<HazardSpec, 'height' | 'sign' | 'active' | 'away' | 'radius' | 'guest' | 'hole' | 'cargo' | 'oneWay' | 'parks'>>
export type Notes = Omit<Level, 'vines' | 'hazards' | 'shore' | 'bridges'> & {
  spots: Spot[]
  hazards: Crossing[]
  /** The bank on both sides, from the start to the friends: z, left x, right x. */
  banks: [z: number, left: number, right: number][]
}

export function build({ spots, hazards, banks, ...rest }: Notes): Level {
  // Under each one that parks: crates on an island of their own.
  const land = rest.islands ?? []
  for (const { parks, over: [a, b] } of hazards) if (parks !== undefined) {
    const { x, z } = parkingOf(spots[a].at, spots[b].at), yaw = Math.atan2(spots[b].at[0] - spots[a].at[0], spots[b].at[1] - spots[a].at[1])
    rest.blockers = [...rest.blockers, block('crates', x, z, [3, CRATE, 1.9], yaw)]
    rest.islands = [...(rest.islands ?? []), island(x, z, 4, 2.9, yaw)]
  }
  const vines: Vine[] = spots.map((s, id) => {
    const hang = { anchor: { x: s.at[0], y: SWING.gripHeight + SWING.length + (s.up ?? 0), z: s.at[1] }, length: SWING.length }
    return {
      id, ...hang, way: s.hidden ? 'hidden' : 'main', seen: sees(hang, rest.blockers, rest.queenPath),
      flag: !!s.flag, banana: !!s.bunch, bunch: s.bunch ?? 0, next: s.next, ...(s.small && { small: true }), ...(s.base !== undefined && { base: s.base }),
      ...(s.drift && { drift: { axis: s.drift[0], amplitude: s.drift[1], period: s.drift[2], phase: s.drift[3] * 2 * Math.PI } }),
    }
  })
  const shore = shoreOf(banks), bridges: Bridge[] = [], all = hazards.map((h, id) => crossing(h, id, vines, shore, land, bridges))
  return { ...rest, vines, hazards: all, shore, ...(bridges.length && { bridges }) }
}

/** Where one parks on the hop from a to b: under the high point of the flight he would pass over it, so it stands a little behind that. Its wheels sink a little into the soft crates. */
const PARKING = 0.6, CRATE = 1.3, SEAT = 1.05
const parkingOf = (a: Point, b: Point): Vec3 => at(a[0] + (b[0] - a[0]) * PARKING, SEAT, a[1] + (b[1] - a[1]) * PARKING)

/** A bridge: its feet stand this far on the land, its height in the middle, and its width. */
const FOOT = 0.5, HUMP = 1.9, WIDE = 2

/** Finds the land on both sides of the hop, so a vehicle always starts and lands on a bank. */
function crossing({ over, turned, tilt = 0, back = 0, bridge, ...more }: Crossing, id: number, vines: Vine[], shore: Level['shore'], islands: Level['shore'][], bridges: Bridge[]): HazardSpec {
  const [a, b] = over.map((v) => vines[v].anchor), across = Math.atan2(b.x - a.x, b.z - a.z) + Math.PI / 2 + tilt
  const wet = (x: number, z: number) => inside(shore, x, z) && !islands.some((i) => inside(i, x, z))
  const land = (way: 1 | -1) => {
    let far = 0
    const spot = () => at((a.x + b.x) / 2 + way * far * Math.sin(across), 0, (a.z + b.z) / 2 + way * far * Math.cos(across))
    while (far < 30 && wet(spot().x, spot().z)) far += 0.1
    const foot = far + FOOT
    far += 1.3 + back
    const rest = spot()
    far = foot
    return { rest, foot: spot() }
  }
  const right = land(1), left = land(-1), [from, to] = turned ? [left, right] : [right, left], spec: HazardSpec = { id, height: 3, sign: 1.5, active: 1.5, away: 1.3, radius: 1.3, ...more, from: from.rest, to: to.rest }
  if (more.parks !== undefined) {
    spec.from = parkingOf([a.x, a.z], [b.x, b.z])
    // One that never leaves has no other bank. It only shows where its nose points.
    if (more.parks === Infinity) spec.to = at(spec.from.x + (turned ? 1 : -1) * Math.sin(across), SEAT, spec.from.z + (turned ? 1 : -1) * Math.cos(across))
  }
  if (!bridge) return spec
  spec.height = more.height ?? HUMP
  const long = Math.sqrt((to.rest.x - from.rest.x) ** 2 + (to.rest.z - from.rest.z) ** 2), share = (p: Vec3) => Math.sqrt((p.x - from.rest.x) ** 2 + (p.z - from.rest.z) ** 2) / long
  spec.deck = [share(from.foot), share(to.foot)]
  const same = bridges.findIndex((b) => Math.abs(b.from.x - right.foot.x) + Math.abs(b.from.z - right.foot.z) < 0.01)
  spec.bridge = same >= 0 ? same : bridges.push({ from: right.foot, to: left.foot, height: spec.height, width: WIDE }) - 1
  return spec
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

/** Two jeeps in a row over one bridge, always from the right. One peel is enough: the second one runs into the first. */
export const convoy = (over: [number, number]): Crossing[] => {
  const both = { kind: 'jeep', over, bridge: true, oneWay: true, tilt: -0.35, sign: 1.5 } as const
  return [{ ...both, offset: 0.55, active: 1.9, away: 2 }, { ...both, offset: 0, active: 2.35, away: 1.55, back: 2.7 }]
}

/**
 * Behind a fork: an island on the left of the way, with a wall of houses or rocks that hides whoever goes behind it. The wall begins at
 * `from`. A mill, the first of two
 * houses, stands farther right, because its wheel and its tub stick out on the left. A slim tree hides the last vine, where the hidden way comes back. `later`: the way comes back so much farther on.
 */
export function screen([x, z]: Point, kinds: Blocker['kind'][], from = 5.4, later = 0): { islands: Ground[]; blockers: Blocker[] } {
  const end = 17.8 + later, each = (end - from) / kinds.length, tree: Point = [x - 1.06, z + 21.88 + later]
  return {
    // The last vine hangs over the water between the two.
    islands: [island(x - 1.8, z + (from + end) / 2, 5.8, (end - from) * 1.2), island(...tree, 2, 2.8, 0.445)],
    blockers: [...kinds.map((kind, i) => block(kind, x - (i === 0 && kind !== 'cliff' ? 1.8 : 2.6), z + from + each * (i + 0.5), [1.7, 5, each - 0.2])), block('bigTree', ...tree, [0.7, 5, 1.3], 0.445)],
  }
}
/** The four vines behind such a wall. */
export const behind = ([x, z]: Point): Point[] => ([[-4.8, 4.3], [-6.5, 9.9], [-5.6, 15.5], [-3, 20.5]] as Point[]).map(([dx, dz]) => [round(x + dx), round(z + dz)])

/** Cliffs on their own rock, on the left of two vines of the main way, and the queen behind them. `first`: the vine where she disappears. */
export function cliffs(way: Point[], first: number): { island: Ground; blocker: Blocker; queen: Record<number, number> } {
  const x = way[first][0] - 4.7, z = way[first][1] + 5.95
  return { island: island(x, z, 3.2, 11), blocker: block('cliff', x, z, [2.4, 4.6, 8.9]), queen: { [first]: -5.2, [first + 1]: -9, [first + 2]: -7.6, [first + 3]: -3.6 } }
}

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
export function ring([x, z]: Point, first: number, radius = 5.2): { arena: NonNullable<Level['arena']>; spots: Spot[] } {
  const count = 6, spots = Array.from({ length: count }, (_, i): Spot => {
    const a = Math.PI - (i * 2 * Math.PI) / count
    return { at: [x + radius * Math.sin(a), z + radius * Math.cos(a)], next: [first + ((i + 1) % count)], bunch: 1, base: wrap(a - Math.PI + LOOK), ...(i === 0 && { flag: true }) }
  })
  return { arena: { center: at(x, 0, z), radius, first, count }, spots }
}
const LOOK = (15 * Math.PI) / 180

/** A wall across the hop from a to b, with a small hole just where the smallest monkey flies. */
export function holeIn(a: Point, b: Point, share = 0.7): Blocker {
  const mid = (i: 0 | 1) => a[i] + (b[i] - a[i]) * share
  return { ...block('crates', mid(0), mid(1), [2.4, 5.6, 0.7], Math.atan2(b[0] - a[0], b[1] - a[1])), hole: { y: 4.4, radius: 0.85 } }
}

type Ground = { x: number; z: number }[]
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
/**
 * The banks of a river. They follow the vines, `wide` beside the outermost ones, and come close at each bridge (`narrows`: the hops with one),
 * so that a jeep stays in the picture on both banks.
 */
export function stream(spots: Spot[], narrows: [number, number][], wide = 4.6, narrow = 3.1): Notes['banks'] {
  const z = spots.map((s) => s.at[1]), first = Math.min(...z) - 3, rows = Math.round((Math.max(...z) + 3 - first) / 3), long = (Math.max(...z) + 3 - first) / rows
  const bridges = narrows.map(([a, b]) => (spots[a].at[1] + spots[b].at[1]) / 2)
  return Array.from({ length: rows + 1 }, (_, i): Notes['banks'][number] => {
    const at = first + i * long, near = spots.filter((s) => Math.abs(s.at[1] - at) < 4.5)
    const half = Math.min(wide, ...bridges.map((b) => mix(narrow, wide, smooth(1.5, 5, Math.abs(b - at)))))
    const side = (way: 1 | -1) => way * (half + Math.max(...near.map((s) => way * s.at[0] + (s.drift?.[0] === 'x' ? 0.4 * s.drift[1] : 0))))
    return [at, side(-1), side(1)]
  })
}
/** The queen's path beside a way. She glides level with the next vine, `aside` from it, so she is in the picture wherever he looks. Give a vine its own number to send her behind a cliff. */
export function escort(way: Point[], aside: number, own: Record<number, number> = {}, height = 5.2): Vec3[] {
  const [x, z] = way[way.length - 1], path = way.map((p, i) => at(p[0] + (own[i] ?? aside), height, p[1]))
  return [...path, at(x + aside, height, z + 14)]
}
const round = (v: number) => Math.round(v * 10) / 10
