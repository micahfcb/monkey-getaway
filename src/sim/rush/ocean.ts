/**
 * What only the oceans have: a higher way, on which the same signs mean something else. Signs in the notes (course.ts):
 *   W  a wave, on every open path. Whoever leaps at it rides on its crest for three rows: what is low, and missing vines, pass below him. A slide dives out of it.
 *      Whoever does nothing swings through the foam, and nothing happens.
 *   G  the giant wave, on every open path. It comes from behind and takes everybody along, as long as the rows have a | behind their signs.
 *   g  a gull. It flies so high that it only meets somebody on a wave or in the clouds: up, down, or another path.
 *   Q  a jellyfish. Whoever is on its path is thrown up to the vines of the clouds. On every open path it is the whale, who blows everybody up.
 *   |  what comes after it belongs to the higher way. In the first word the vines of the clouds: . - # g (they begin three rows after the jellyfish, and end with the last such row).
 *      In the second word what there is to get up there, on a wave too.
 * More words behind a row: `night` it gets dark here, `day` it is light again, `look` when he is here the lighthouse shows for a moment what comes.
 */
import { smooth } from '../math.ts'
import type { Ride } from '../types.ts'
import type { Mark, Row, Sign } from './course.ts'
import { heightAt, midOf, zOf } from './shape.ts'

/** Dark from one row to another. `looks`: when he is there, the light sweeps over the next rows. */
export type Night = { from: number; to: number; looks: readonly number[] }
/** One higher way. `last`: its last row. `paths`: where it takes him, `whole`: everywhere. */
export type High = { on: Ride['on']; row: number; last: number; paths: number[]; whole: boolean }
export type OceanCourse = { highs: High[]; nights: Night[]; /** Ids of the vines in the clouds. */ sky: (number | null)[][] }

/** Rows on a wave, height of his middle on its crest, and metres until he is up, and down again. `reach`: a leap counts so far before the middle of the wave, and behind it. */
export const WAVE = { rows: 3, high: 4.35, giant: 5, up: 2.6, down: 2.6, reach: [2.6, 0.5] as const }
/** How high the clouds are over the trees, metres of the flight up and of the way down. He comes down on the jellyfish `before` its middle, so deep. */
export const CLOUDS = { high: 6.8, up: 15, down: 12, before: 2.4, dip: 1, over: 1.5 }
/** Metres before and behind the row of a look: the light comes, stays and goes. And how soon it gets dark. */
export const LOOK = { from: 1.5, until: 12.5, soft: 2.5, dusk: 7 }

/** The jelly that throws everybody up out of this night: its lighthouse stands in the water behind it, and he flies over it. */
export const thrownOver = (ocean: OceanCourse, night: Night): High | undefined => ocean.highs.find((h) => h.whole && h.on === 'sky' && h.row >= night.from && h.row < night.to)
/** Finds the higher ways. */
export function readOcean(rows: readonly Row[]): OceanCourse {
  const highs: High[] = [], at = (word: 'night' | 'look' | 'day') => rows.flatMap((r, i) => (r.light?.includes(word) ? [i] : [])), days = at('day'), nights = at('night').map((from): Night => { const to = days.find((d) => d > from) ?? rows.length; return { from, to, looks: at('look').filter((r) => r >= from && r < to) } })
  rows.forEach((r, row) => {
    const of = (sign: Mark['sign']) => (r.marks ?? []).filter((m) => m.sign === sign).map((m) => m.path), open = r.signs.filter((s) => s !== '#').length
    const wave = of('W'), giant = of('G'), jelly = of('Q'), end = (from: number, on: (q: Row) => boolean) => { let last = from; while (rows[last + 1] && on(rows[last + 1])) last++; return last }
    if (wave.length) highs.push({ on: 'wave', row, last: row + WAVE.rows, paths: wave, whole: false })
    if (giant.length) highs.push({ on: 'wave', row, last: end(row, (q) => q.crest === true), paths: giant, whole: true })
    if (jelly.length) highs.push({ on: 'sky', row, last: end(row + 2, (q) => q.sky !== undefined), paths: jelly, whole: jelly.length === open })
  })
  return { highs, nights, sky: rows.map(() => [null, null, null, null, null]) }
}
/** The higher way that everybody is on in this row, if there is one. */
export const forced = (ocean: OceanCourse, row: number): Ride['on'] | null => ocean.highs.find((h) => h.whole && row > h.row && row <= h.last)?.on ?? null

const LOWS = 'thjJ-'
/** What a sign is for somebody on this way: a wave carries him over what is low, and a gull flies over whoever swings below. */
export function signFor(row: Row | undefined, path: number, on: Ride['on'] | null): Sign | undefined {
  const s = on === 'sky' ? row && (row.sky?.[path] ?? '.') : row?.signs[path]
  return s === 'g' && on === null ? '.' : on === 'wave' && s !== undefined && LOWS.includes(s) ? '.' : s
}
/** On which way he is in this row, if he goes on as now. */
export const wayAt = (ocean: OceanCourse, ride: Ride | null, row: number): Ride['on'] | null => (ride && row > ride.row && midOf(row) < ride.to ? ride.on : forced(ocean, row))

/** The ride that begins here, or null. `leaps`: only a leap takes him onto a wave. */
export function rideAt(ocean: OceanCourse, z: number, path: number, leaps: boolean): Ride | null {
  for (const h of ocean.highs) {
    const mid = midOf(h.row); if (!h.paths.includes(path)) continue
    if (h.on === 'sky' ? z < mid - CLOUDS.before || z > mid - CLOUDS.before + 1 : h.whole ? z < zOf(h.row) || z > zOf(h.row) + 1 : !leaps || z < mid - WAVE.reach[0] || z > mid + WAVE.reach[1]) continue
    return { on: h.on, row: h.row, from: z, to: midOf(h.last) + (h.on === 'sky' ? 1.6 : 2.4), whole: h.whole }
  }
  return null
}
/** Metres that the ride has lifted him over his usual way. */
export function liftAt(ride: Ride, z: number): number {
  const down = smooth(0, 1, (z - ride.to) / (ride.on === 'sky' ? CLOUDS.down : WAVE.down))
  if (ride.on === 'wave') return smooth(0, 1, (z - ride.from) / (ride.whole ? 6 : WAVE.up)) * (1 - down) * ((ride.whole ? WAVE.giant : WAVE.high) + 0.12 * Math.sin(z * 0.55) - heightAt(z))
  const at = z - ride.from; if (at < CLOUDS.before) return -CLOUDS.dip * Math.sin((Math.PI / 2) * (at / CLOUDS.before))
  // Up at once, a little too high, and from there into the first vine.
  const q = Math.min(1, (at - CLOUDS.before) / (CLOUDS.up - CLOUDS.before)); return -CLOUDS.dip * (1 - q) ** 6 + CLOUDS.high * (1 - (1 - q) ** 2.6) * (1 - down) + CLOUDS.over * Math.sin(Math.PI * q)
}
/** He flies up to the clouds or down from them: nothing can hurt him, and only the sides count. */
export const soars = (ride: Ride | null, z: number): boolean => ride !== null && ride.on === 'sky' && (z < ride.from + CLOUDS.up || z > ride.to)
/** The ride is over, and he is back on his usual way. */
export const landed = (ride: Ride, z: number): boolean => z > ride.to + (ride.on === 'sky' ? CLOUDS.down : WAVE.down)
/** Share of the flight up, for the somersaults, or below 0. */
export const thrownAt = (ride: Ride | null, z: number): number => (ride?.on === 'sky' && z > ride.from + CLOUDS.before && z < ride.from + CLOUDS.up ? (z - ride.from - CLOUDS.before) / (CLOUDS.up - CLOUDS.before) : -1)

/** How dark it is here, and how much the light of the lighthouse shows, 0 to 1. `sweep`: from one side to the other while it shows. */
export function nightAt(ocean: OceanCourse, z: number): { dark: number; shows: number; sweep: number } {
  const night = ocean.nights.find((n) => z > zOf(n.from) - LOOK.dusk && z < zOf(n.to) + LOOK.dusk); if (!night) return { dark: 0, shows: 0, sweep: 0 }
  const dark = smooth(0, 1, (z - zOf(night.from) + LOOK.dusk) / LOOK.dusk) * (1 - smooth(0, 1, (z - zOf(night.to)) / LOOK.dusk))
  let shows = 0, sweep = 0
  for (const row of night.looks) { const at = z - zOf(row), k = smooth(0, LOOK.soft, at - LOOK.from) * (1 - smooth(-LOOK.soft, 0, at - LOOK.until)); if (k > shows) { shows = k; sweep = (at - LOOK.from) / (LOOK.until - LOOK.from) } }
  // Whoever is thrown up out of the dark is over the haze: all is to be seen under the stars, and the light goes round.
  for (const h of ocean.highs) if (h.whole && h.on === 'sky' && h.row >= night.from) { const at = z - midOf(h.row), k = smooth(0, CLOUDS.up / 2, at); if (k > shows && midOf(h.last) > z) { shows = k; sweep = 0.5 - 0.5 * Math.cos(at * 0.12) } }
  return { dark, shows, sweep }
}

/** What an author has to keep to. */
export function badOcean(ocean: OceanCourse, rows: readonly Row[]): string[] {
  const out: string[] = [], free = (row: number) => !rows[row] || rows[row].signs.every((s) => '.#g'.includes(s))
  for (const h of ocean.highs) {
    const open = rows[h.row].signs.filter((s) => s !== '#').length
    if (!free(h.row)) out.push(`row ${h.row}: what takes him up needs a free row`)
    if (h.on === 'wave' && h.paths.length !== open) out.push(`row ${h.row}: a wave goes over every open path`)
    if (h.on === 'wave' && !h.whole) for (let r = h.row + 1; r <= h.last; r++) if (rows[r]?.signs.some((s) => !'.thjJ-wg#'.includes(s))) out.push(`row ${r}: on a wave there are only low things, rocks and gulls`)
    if (h.on === 'wave' && !free(h.last + 1)) out.push(`row ${h.last + 1}: the wave sets him down there`)
    if (h.on === 'wave' && rows[h.last + 2]?.signs.includes('-')) out.push(`row ${h.last + 2}: a missing vine right after a wave`)
    if (h.on === 'sky') {
      if (h.last < h.row + 4) out.push(`row ${h.row}: the clouds need at least two rows, from row ${h.row + 3} on`)
      for (const r of [h.row + 1, h.row + 2, h.row + 3]) if (rows[r]?.sky?.some((s) => s !== '.' && s !== '#')) out.push(`row ${r}: he is still flying up there`)
      for (const r of [h.last + 2, h.last + 3]) if (!free(r)) out.push(`row ${r}: he comes down there`)
    }
  }
  return out
}
