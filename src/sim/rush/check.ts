/**
 * The machine check: can every row be passed, and by whom? It knows where a player of a given reaction can be, row by row, on any path that he
 * can have come to. `steps`: paths that he can change between two dangers. Leaps and slides need a row in between, because one lasts almost as long as a row.
 */
import type { Level, Ride } from '../types.ts'
import type { Bend } from './foe.ts'
import { badOcean, forced, signFor, type High } from './ocean.ts'
import { badRiver } from './river.ts'
import { ALL, HIGH, LOW, badVine, blocked } from './course.ts'
import { ALL_MOVES } from './help.ts'
import { SPEED, PATHS } from './tuning.ts'
import { badVolcano } from './volcano.ts'

export type Plan = { path: number; move: 'swing' | 'leap' | 'slide' }
/** The way that everybody is on in this row. */
const usual = (level: Level, row: number) => forced(level.course!.ocean, row)
/** What stands there for somebody on this way. */
export const signAt = (level: Level, row: number, path: number, on: Ride['on'] | null = usual(level, row)) => signFor(level.course!.rows[row], path, on)
/** What gets him through a row on this path, or null. `on`: a wave or the clouds. */
export function moveFor(level: Level, row: number, path: number, on: Ride['on'] | null = usual(level, row)): Plan['move'] | null {
  const s = signAt(level, row, path, on), can = (move: 'up' | 'down') => !level.moves || level.moves.includes(move)
  return s === undefined ? 'swing' : blocked(s) ? null : LOW.has(s) || badVine(s) || s === 'g' ? (can('up') ? 'leap' : null) : HIGH.has(s) ? (can('down') ? 'slide' : null) : 'swing'
}
/** The paths from which the end can be reached, for each row: he stands there after the danger of that row. */
export function openPaths(level: Level, steps = 1): boolean[][] {
  const n = level.course!.rows.length, open: boolean[][] = Array.from({ length: n + 1 }, () => ALL.map(() => true))
  for (let r = n - 1; r >= 0; r--) open[r] = leads(level, r, steps, open[r + 1])
  return open
}
/** The same for a higher way that not everybody takes, from the row where it begins to the first one behind it. `open`: that of the usual way. */
export function openOn(level: Level, h: High, open: boolean[][], steps = 1): Map<number, boolean[]> {
  const out = new Map([[h.last + 1, open[h.last + 1]]]); for (let r = h.last; r > h.row; r--) out.set(r, leads(level, r, steps, out.get(r + 1)!, h)); return out
}
function leads(level: Level, r: number, steps: number, then: boolean[], h?: High): boolean[] {
  const on = (row: number) => (h && row <= h.last ? h.on : undefined)
  return ALL.map((p) => moveFor(level, r, p, on(r)) !== null && ALL.some((q) => Math.abs(p - q) <= stepsAt(level, r + 1, steps) && then[q] && moveFor(level, r + 1, q, on(r + 1)) !== null && !(moveFor(level, r, p, on(r)) !== 'swing' && moveFor(level, r + 1, q, on(r + 1)) !== 'swing') && between(level, r + 1, p, q)))
}
/** On a way as slow as this he can change two paths when the two rows before are free. */
const CALM = 6
/** A hay roll is seen for more than three seconds, and nothing else stands before it: so there he can change two paths within a row. The same on the way down a waterfall, from where he sees what is below, and before a wall of the volcano, because the great ball shows its path from the wall before. */
const stepsAt = (level: Level, row: number, steps: number) => (level.course!.rows[row]?.lesson || level.course!.volcano.walls.some((w) => row <= w.row && row > w.row - 3) || (level.course!.speed?.[1] ?? 9) <= CALM && [1, 2].every((k) => level.course!.rows[row - k]?.signs.every((x) => x === '.' || x === '#')) || [0, 1, 2].some((k) => level.course!.rows[row + k]?.signs.includes('H')) || level.course!.river.falls.some((r) => row > r && row <= r + 5) ? Math.max(2, steps) : steps)
/** On the way over no rock may stand between the two paths, and he cannot stop. */
const between = (level: Level, row: number, a: number, b: number) => ALL.every((p) => p <= Math.min(a, b) || p >= Math.max(a, b) || !blocked(signAt(level, row, p)))
/** Up and up again, or down and down again, within one row is too much for a child. */
const tooSoon = (level: Level, row: number, p: number, q: number) => { const a = moveFor(level, row, p), b = moveFor(level, row + 1, q); return a !== 'swing' && b !== 'swing' }

/** Every trap: a path on which somebody can stand after a row, and from which nothing leads on. */
export function traps(level: Level, steps = 1): string[] {
  const { rows } = level.course!, open = openPaths(level, steps), out: string[] = []; if (level.practice) return out // there the way waits, and he cannot fall
  // A missing vine lies half a row nearer than anything else in its row. So the row before it must be free, or nobody has the time.
  const signs = (i: number, on?: Ride['on']) => ALL.map((p) => signAt(level, i, p, on))
  rows.forEach((_, i) => { if (signs(i).some(badVine) && rows[i - 1] && signs(i - 1).some((s) => s !== '.' && s !== '#')) out.push(`row ${i}: a missing or slippery vine right after ${rows[i - 1].signs.join('')}`) })
  const free = (r: number, paths = ALL) => paths.every((p) => ['.', '#', undefined].includes(rows[r]?.signs[p]))
  rows.forEach((r, i) => {
    const hay = ALL.filter((p) => r.signs[p] === 'H'), pads = (r.marks ?? []).filter((m) => m.sign === '^' || m.sign === 'V').map((m) => m.path)
    if (hay.length) { for (const k of [1, 2, 3]) { if (!free(i - k)) out.push(`row ${i - k}: not free before the hay of row ${i}`); if (!free(i + k, hay)) out.push(`row ${i + k}: something stands where the hay of row ${i} comes from`) } }
    if (r.signs.includes('M') || r.signs.includes('N')) if (r.signs.some((s) => s !== '#' && s !== 'M' && s !== 'N')) out.push(`row ${i}: a giant truck needs every open path`)
    if (pads.length) { if (pads.length < r.signs.filter((s) => s !== '#').length) out.push(`row ${i}: a lily pad or an edge must lie on every open path`); for (const k of [1, 2, 3, 4]) if (!free(i + k)) out.push(`row ${i + k}: he flies there from the lily pad or the edge of row ${i}`) }
  })
  const { ocean } = level.course!; out.push(...badOcean(ocean, rows))
  for (const h of ocean.highs) {
    for (let r = h.row + 2; r <= h.last; r++) if (h.on === 'sky' && signs(r, h.on).includes('-') && signs(r - 1, h.on).some((s) => s !== '.' && s !== '#')) out.push(`row ${r}: a missing vine of the clouds right after another danger`)
    if (h.whole) continue
    // Whoever comes up there must be able to go on, from every path.
    const way = openOn(level, h, open, steps); let now = h.paths
    for (let r = h.row + 1; r <= h.last; r++) { now = ALL.filter((q) => moveFor(level, r, q, h.on) !== null && now.some((p) => Math.abs(p - q) <= steps)); for (const p of now) if (!way.get(r)![p]) out.push(`row ${r}, path ${p}, ${h.on}: nothing leads on`) }
  }
  out.push(...badRiver(level.course!.marks, (r) => rows[r]?.signs))
  out.push(...badVolcano(level.course!.volcano, rows))
  let here = ALL.filter((p) => moveFor(level, 0, p) !== null)
  for (let r = 1; r < rows.length; r++) {
    const now = ALL.filter((q) => moveFor(level, r, q) !== null && here.some((p) => Math.abs(p - q) <= stepsAt(level, r, steps) && between(level, r, p, q) && !tooSoon(level, r - 1, p, q)))
    // Whoever still stands there right before a hay roll has let three seconds go by.
    for (const p of now) if (!open[r][p] && stepsAt(level, r + 1, steps) === steps) out.push(`row ${r}, path ${p}: ${rows[r].signs.join('')} -> ${rows[r + 1]?.signs.join('')}`)
    here = now.filter((p) => open[r][p]); if (!here.length) { out.push(`row ${r}: nobody gets through`); break }
  }
  return out
}
/** Rows where another input has another result, per minute, and the longest time without one. */
export function choices(level: Level): { perMinute: number; quiet: number; at: number; next: number } {
  const { rows, speed } = level.course!, mean = speed ? (speed[0] + speed[1]) / 2 : (SPEED.from + SPEED.to) / 2, long = PATHS.row / mean; let n = 0, last = 0, quiet = 0, at = 0, next = 0
  rows.forEach((r, i) => { if (!ALL.some((p) => !['.', '#'].includes(signAt(level, i, p)!)) && !r.marks?.length) return; n++; if (i - last > quiet) { next = quiet; quiet = i - last; at = last } else next = Math.max(next, i - last); last = i })
  return { perMinute: n / (rows.length * long / 60), quiet: quiet * long, at, next: next * long }
}

/** A level asks only for moves that he has learned, and, before the oceans, never for two different ones within 1.5 seconds. */
export function unfair(level: Level): string[] {
  const { rows, speed, foe } = level.course!, moves = level.moves ?? ALL_MOVES, out: string[] = [], early = level.place === 'pond' || level.place === 'river'
  // What a row asks for from somebody who may only go to the side if a free path is next to him: up, down, or a side.
  const asks = rows.map((r) => { const open = ALL.filter((p) => r.signs[p] !== '#'), free = open.some((p) => r.signs[p] === '.'); return !open.some((p) => r.signs[p] !== '.') ? null : free ? 'side' : open.some((p) => LOW.has(r.signs[p]) || badVine(r.signs[p])) ? 'up' : 'down' })
  rows.forEach((r, i) => {
    const ask = asks[i]; if (!ask) return
    if ((ask === 'up' || ask === 'down') && !moves.includes(ask)) out.push(`row ${i}: ${r.signs.join('')} needs ${ask}, and he has not learned it`)
    const pace = speed ? speed[0] + ((speed[1] - speed[0]) * i) / rows.length : SPEED.from
    if (level.place === 'pond' && !foe && ask === 'side') for (let k = 1; k * PATHS.row < 1.2 * pace; k++) if (asks[i + k] === 'side') out.push(`rows ${i} and ${i + k}: two moves to the side within 1.2 s`)
    if (early && !foe) for (let k = 1; k * PATHS.row < 1.5 * pace; k++) if (asks[i + k] && asks[i + k] !== ask) out.push(`rows ${i} and ${i + k}: ${ask} and ${asks[i + k]} within 1.5 s`)
  })
  return out
}
/** Everything that a machine can say about a level, as lines to read. An author wants to see "none" and "fine" only. */
export function check(level: Level): string[] {
  const { rows, foe, speed } = level.course!
  if (!foe) {
    const c = choices(level)
    return [`traps, one path per row: ${traps(level, 1).join(' | ') || 'none'}`, `asks for too much: ${unfair(level).join(' | ') || 'nothing'}`, `rows ${rows.length}, dangers ${c.perMinute.toFixed(0)} per minute, longest quiet ${c.quiet.toFixed(1)} s from row ${c.at} (the rest), otherwise at most ${c.next.toFixed(1)} s`]
  }
  // A boss: each bend by itself, because after its end comes any other one of them.
  return foe.bends.filter((b) => b.stage > 0).map((b) => {
    const seconds = ((b.to - b.from) * PATHS.row) / (foe.speed?.[b.stage - 1] ?? speed![0]), bad = badBend(level, b)
    return `stage ${b.stage}, rows ${b.from} to ${b.to - 1}, ${seconds.toFixed(1)} s: ${[...(seconds > 16 ? ['longer than 16 s'] : []), ...bad].join(' | ') || 'fine'}`
  }).concat(`traps, one path per row: ${traps(level, 1).join(' | ') || 'none'}`)
}
const isFree = (level: Level, row: number) => level.course!.rows[row]?.signs.every((s) => s === '.')
function badBend(level: Level, { from, to }: Pick<Bend, 'from' | 'to'>): string[] {
  const { marks, foe } = level.course!, out: string[] = [], keys = marks.filter((m) => m.sign === '*' && m.row >= from && m.row < to), late = Math.ceil((foe!.rules.reach ?? foe!.rules.lead) / PATHS.row)
  if (![0, 1].every((i) => isFree(level, from + i)) || !isFree(level, to - 1)) out.push('the first two rows and the last one must be free')
  if (foe!.rules.bad) return [...out, ...foe!.rules.bad(level, { from, to })]
  if (!keys.length) out.push('no key')
  for (const k of keys) {
    if (![1, 2].every((i) => isFree(level, k.row + i) && k.row + i < to)) out.push(`row ${k.row}: two free rows must follow the key`)
    if (k.row - late < from - 1) out.push(`row ${k.row}: the boss passes the key before the bend begins`)
    // From everywhere where one can be when the key shows itself, two paths per row.
    const open = openTo(level, k.row, k.path, Math.max(from, k.row - late + 1)); if (open.length < 5) out.push(`row ${k.row}: out of reach from path ${ALL.filter((p) => !open.includes(p)).join(' and ')}`)
  }
  return out
}
/** Paths of a row from which one can come to this place. */
function openTo(level: Level, row: number, path: number, start: number): number[] {
  let open = [path]
  for (let r = row - 1; r >= start; r--) open = ALL.filter((p) => moveFor(level, r, p) !== null && open.some((q) => Math.abs(p - q) <= 2 && between(level, r + 1, p, q)))
  return ALL.filter((p) => open.includes(p) || moveFor(level, start, p) === null)
}
