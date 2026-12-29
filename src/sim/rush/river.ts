/**
 * What only the rivers have. Signs in the notes (course.ts):
 *   #  between two open paths: an island. The river forks around it.
 *   -> <-  a vine on a rope. It slides over to the side of the arrow, and hangs there when he comes. Where it was, no vine is left.
 *   \ / X  a zip line, one path further in each row. Whoever holds on to it is carried across. A press to the side lets go,
 *      but not over rocks. X: two of them cross, and a press takes the one to that side.
 *   =  a rope bridge from bank to bank, low, on every open path        x  a jeep on that bridge: another path
 *   V  the edge of a waterfall, on every open path. The world drops one floor, and he flies down. Like behind a lily pad, the next three rows have no vines.
 * Rapids are given by row and path beside the notes: water in which he goes faster.
 *
 * Floors: the rules stay flat, and every height in them counts from his own way. Only the picture (scene/floors.ts) has floors: `floorAt` is the edge, and `glideAt` the way down that he flies.
 */
import { smooth } from '../math.ts'
import type { Mark } from './course.ts'
import { midOf, xOf, zOf } from './shape.ts'
import { FLING, PATHS } from './tuning.ts'

/** Water in which he goes faster, on these paths, from one row to another. */
export type Rapid = { from: number; to: number; paths: readonly number[] }
export type RiverCourse = {
  /** Rows with an edge. */
  falls: number[]
  /** Vines on ropes: where one hangs when he comes, and the path from which it slides there. */
  slides: { row: number; path: number; was: number; vine: number }[]
  /** Zip lines: the path in each row, from the first row on. `vine`: the handle. */
  zips: { row: number; paths: number[]; vine: number }[]
  rapids: Rapid[]
}

/** How deep a floor is, how long the edge is as it is drawn, how far behind the middle of its row it begins, and the small leap before the way down. */
export const FLOOR = { high: 8, edge: 2.6, from: 0.2, hop: 0.9 }
/** Seconds before he comes: the vine begins to slide, and it has arrived. */
export const SLIDER = { from: 2.8, to: 1.6 }
/** Metres per second of a jeep on a bridge. */
export const JEEP = 1.2
/** Height of the middle of his body on a zip line, and how much faster he goes on it and in the rapids. */
export const FAST = { zip: 1.22, rapids: 1.15, high: 2.95 }

/** Seconds that a press on a zip line is kept, for the place where two of them cross. */
export const ZIP = { wish: 1.1 }
export const flightFrom = (row: number) => midOf(row) - FLING.low * FLING.far
/** Height of the floor as it is drawn. The last one lies at 0. */
export function floorAt(falls: readonly number[], z: number): number { let y = 0; for (const r of falls) y += FLOOR.high * (1 - smooth(0, 1, (z - midOf(r) - FLOOR.from) / FLOOR.edge)); return y }
/** The same as a way for somebody who flies: slowly at first, so that the lens comes over the edge, then faster, and softly down. */
export function glideAt(falls: readonly number[], z: number): number { let y = 0; for (const r of falls) y += FLOOR.high * (1 - smooth(0.08, 1, (z - flightFrom(r)) / FLING.far) ** 1.25); return y }
/** What the flight adds to his height over that way down, `q` from 0 to 1. */
export const diveAt = (q: number) => FLOOR.hop * Math.sin(Math.PI * Math.min(1, q * 1.15)) * (1 - q)

/** Metres that a vine on a rope still is beside its last place, `late` seconds after he has passed it. */
export const slideAt = ({ path, was }: { path: number; was: number }, late: number) => (was - path) * PATHS.wide * (1 - smooth(-SLIDER.from, -SLIDER.to, late))
/** Where a zip line is at this place of the way, metres from the middle, or null before and behind it. */
export function zipAt({ row, paths }: { row: number; paths: number[] }, z: number): number | null {
  const q = (z - midOf(row)) / PATHS.row, last = paths.length - 1, i = Math.max(0, Math.min(last, Math.floor(q))); if (z < zOf(row) - 1 || q > last + 0.3) return null
  return xOf(paths[i]) + (xOf(paths[Math.min(last, i + 1)]) - xOf(paths[i])) * Math.max(0, Math.min(1, q - i))
}
/** The path to which it carries him from here. */
export const zipPath = ({ row, paths }: { row: number; paths: number[] }, z: number) => paths[Math.max(0, Math.min(paths.length - 1, Math.ceil((z - midOf(row)) / PATHS.row)))]
/** The zip line that he can hold here, or -1. When two cross, the one that he is on already. */
export function zipOf(river: RiverCourse, z: number, path: number, side: number, on: number): number {
  const near = (i: number, far: number) => { const x = river.zips[i] ? zipAt(river.zips[i], z) : null; return x !== null && Math.abs(x - side) < far }
  return near(on, 2) ? on : river.zips.findIndex((q, i) => zipPath(q, z) === path && near(i, 1.1))
}

/** Reads ropes, zip lines and edges from the marks. `vines`: makes a vine at a place, and tells its number. */
export function readRiver(marks: readonly Mark[], rapids: Rapid[], vine: (number | null)[][], make: (row: number, path: number) => number): RiverCourse {
  const at = (row: number, path: number) => marks.find((m) => m.row === row && m.path === path)?.sign, zips: RiverCourse['zips'] = []
  for (const way of [1, -1] as const) {
    const sign = way === 1 ? '\\' : '/', on = (row: number, path: number) => [sign, 'X'].includes(at(row, path) ?? '')
    for (const m of marks) if (m.sign === sign && !on(m.row - 1, m.path - way)) { const paths = [m.path]; while (on(m.row + paths.length, m.path + way * paths.length)) paths.push(m.path + way * paths.length); const handle = make(m.row, m.path); vine[m.row][m.path] = handle; zips.push({ row: m.row, paths, vine: handle }) }
  }
  return { falls: [...new Set(marks.filter((m) => m.sign === 'V').map((m) => m.row))], zips, rapids, slides: marks.flatMap((m) => (m.sign === '>' || m.sign === '<' ? [{ row: m.row, path: m.path, was: m.path + (m.sign === '>' ? -1 : 1), vine: vine[m.row][m.path]! }] : [])) }
}
/** What an author has to keep to. */
export function badRiver(marks: readonly Mark[], signs: (row: number) => readonly string[]): string[] {
  const out: string[] = []
  for (const m of marks) if ((m.sign === '>' && signs(m.row)[m.path - 1] !== '-') || (m.sign === '<' && signs(m.row)[m.path + 1] !== '-')) out.push(`row ${m.row}: a rope needs its missing vine: -> or <-`)
  for (let r = 0; signs(r); r++) if (signs(r).some((s) => s === '=' || s === 'x') && signs(r).some((s) => !'#=x'.includes(s))) out.push(`row ${r}: a bridge goes over every open path`)
  return out
}
/** How much faster the water carries him here. */
export const quickAt = (river: RiverCourse, z: number, path: number) => (river.rapids.some((q) => q.paths.includes(path) && z >= zOf(q.from) && z < zOf(q.to)) ? FAST.rapids : 1)
