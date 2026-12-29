/**
 * What only the volcano has. Signs in the notes (course.ts):
 *   v  a vent that blows when he comes: whoever is on its path flies up on its warm breath, over the next two rows. The third row must be free, there he comes down.
 *   z  a vent that sleeps then. Far away it is the other way round: this one still blows, and `v` still sleeps. So he must look which one swells now.
 *   k  a wall of crumbly stones: another path        K  the same wall, but the great stone ball rolls ahead of him and breaks it, so this path is free
 *   q  the same wall, and a small ball rolls against it. It only bounces off: another path
 * The great ball rolls from one K to the next one, and after the last one it leaves the way. So whoever follows it finds every hole.
 *
 * All of it follows from his own place on the way: nothing here has a clock of its own, so a warning is always as long.
 */
import { clamp, smooth } from '../math.ts'
import type { Mark, Row } from './course.ts'
import { midOf } from './shape.ts'
import { FLING } from './tuning.ts'

export type Vent = { row: number; path: number; wakes: boolean }
/** One great ball: the walls that it breaks, and where. `from`: where it comes onto the way, `side`: from which bank. */
export type Roller = { from: number; side: -1 | 1; walls: { row: number; path: number }[] }
export type VolcanoCourse = { vents: Vent[]; rollers: Roller[]; /** Rows with a wall, and the paths that it stands on. */ walls: { row: number; paths: number[] }[]; /** Small balls. */ small: { row: number; path: number }[] }

/** The flight on warm air: metres of all that, how high against that of a lily pad, over so many rows, and how much faster he is. */
export const LIFT = { far: 16.5, high: 0.9, rows: 2, fast: 1.12 }
/** Seconds before he comes: the vent begins to swell (or to fall asleep), and it is done. */
export const BREATH = { from: 3.2, to: 2.3 }
/** The great ball: metres that it is ahead of him, its size, and metres that it needs to another path. */
export const BALL = { ahead: 16, round: 1.75, small: 0.7, over: 9, before: 34, after: 15 }

/** How much a vent blows, 0 to 1, `late` seconds after he has passed it. */
export const breathAt = ({ wakes }: Vent, late: number): number => { const k = smooth(-BREATH.from, -BREATH.to, late); return wakes ? k : 1 - k }
/** Where the flight from this vent begins, a little before its middle. */
export const liftFrom = (row: number) => midOf(row) - FLING.low * LIFT.far

/** The great ball at the place `z` of the way: on which path (also between two, and beside the way), or null when it is not there. */
export function pathOfBall({ from, side, walls }: Roller, z: number): number | null {
  const last = midOf(walls[walls.length - 1].row), out = side < 0 ? -1.6 : 5.6; if (z < from || z > last + BALL.after) return null
  let path = out, at = from
  for (const w of walls) { path += (w.path - path) * smooth(at, at + BALL.over, z); at = midOf(w.row) + 1.5; if (z < at) return path }
  return path + ((walls[walls.length - 1].path < 2 ? -1.8 : 5.8) - path) * smooth(last + 2, last + BALL.after, z)
}

export function readVolcano(marks: readonly Mark[], rows: readonly Row[]): VolcanoCourse {
  const of = (sign: string) => marks.filter((m) => m.sign === sign), rollers: Roller[] = [], spot = ({ row, path }: Mark) => ({ row, path })
  for (const m of of('K')) { const r = rollers[rollers.length - 1], last = r?.walls[r.walls.length - 1]; if (last && m.row - last.row <= 6) r.walls.push(spot(m)); else rollers.push({ from: midOf(m.row) - BALL.before, side: m.path < 2 ? 1 : -1, walls: [spot(m)] }) }
  return {
    vents: marks.filter((m) => m.sign === 'v' || m.sign === 'z').map((m) => ({ ...spot(m), wakes: m.sign === 'v' })), rollers, small: of('q').map(spot),
    walls: rows.flatMap((r, row) => { const paths = r.signs.flatMap((s, p) => (s === 'k' || r.marks?.some((m) => m.path === p && m.sign === 'K') ? [p] : [])); return paths.length ? [{ row, paths }] : [] }),
  }
}
/** What an author has to keep to. */
export function badVolcano({ vents, rollers }: VolcanoCourse, rows: readonly Row[]): string[] {
  const out: string[] = [], free = (r: number) => rows[r]?.signs.every((s) => s === '.' || s === '#') ?? true
  for (const v of vents) if (v.wakes && !free(v.row + LIFT.rows + 1)) out.push(`row ${v.row + LIFT.rows + 1}: he comes down there from the vent of row ${v.row}`)
  for (const { walls } of rollers) walls.forEach((w, i) => {
    if (i && w.row - walls[i - 1].row < 3) out.push(`row ${w.row}: too soon after the last wall`)
    // The ball hides what stands right before it on its path, so nothing may stand there.
    for (let r = Math.max(0, i ? walls[i - 1].row + 2 : w.row - 2); r < w.row; r++) if (rows[r].signs[w.path] !== '.') out.push(`row ${r}: nobody sees this behind the great ball`)
  })
  return out
}
/** The vent whose breath takes him now, or undefined. */
export const ventUnder = ({ vents }: VolcanoCourse, z: number, path: number): Vent | undefined => vents.find((v) => v.wakes && v.path === path && z >= liftFrom(v.row) && z < midOf(v.row))
/** Metres along the way where the flight that he is on ends. */
export const downAt = (z: number, q: number) => z + (1 - clamp(q, 0, 1)) * LIFT.far
