/**
 * The way as notes, one line for each row. First word: what is on each of the five paths, from left to right.
 *   .  free                          #  the bank: the river is narrow here, and nobody can go there
 *   -  the vine is missing: another path, or a leap        w  a rock as high as the vines: another path
 *   t  a truck asleep on crates      h  an animal that hops on the spot
 *   j J  a truck that leaps over from the right (left) bank, and is on this path when he is there
 *        All of these are low: up, or another path.
 *   b  a ball that bounces in the air        o O  a ball that comes flying from the right (left) bank        r  a branch across the path
 *        These are high: down, or another path.
 *   M N  a giant truck that flies over from the right (left) bank, over all paths at once: it stands on every open path of its row
 *   H  a giant hay roll that comes rolling towards him, as wide as the paths that it stands on: another path. The three rows before it are free
 *      (for him it is there all the way), and so are the three rows behind it on its paths: that is where it comes from.
 *   l  the boss throws it, and it comes rolling: low        L  the same through the air: high
 * Not a danger:
 *   ^  a great lily pad that throws him high over the trees and three rows on. It stands on every open path, and the next three rows have no vines.
 * Only at a boss, and not a danger by itself (`Course.marks`, the rules of the boss say what happens there):
 *   *  the key: a free place        ~  the boss has a mishap there, so that the player sees the key once. The vine is gone then: another path, or a leap
 * Second word: what there is to get. o three bananas along the path, u three over a leap, d three under a slide, A nine along the flight from a lily pad, C a golden crown (in the row after a lily pad: at the top of the flight). The machine finds the safe way by itself, see check.ts.
 * Third word: ! a lesson. The way almost stands still before this row until he does what helps.
 */
import type { Level, MonkeyId, Vec3, Vine } from '../types.ts'
import { bendOf, flingAt, flingFrom, heightAt, leapAt, midOf, xOf, zOf } from './shape.ts'
import { DANGER, FLING, LEAP, PATHS, ROLL, SLIDE, SPEED } from './tuning.ts'

export type Sign = '.' | '#' | '-' | 'w' | 't' | 'h' | 'j' | 'J' | 'b' | 'o' | 'O' | 'r' | 'l' | 'L' | 'M' | 'N' | 'H'
/** A lily pad, or a place where only the boss knows what happens. */
export type Mark = { row: number; path: number; sign: '*' | '~' | '^' }
export type Row = { signs: Sign[]; fruit: string[]; marks?: Mark[]; /** He is taught what helps here. */ lesson?: boolean }
export type Course = {
  rows: Row[]
  /** Id of the vine, by row and path. */
  vine: (number | null)[][]
  /** Which row a moving danger belongs to, and on which path it is. */
  dangers: { row: number; path: number; sign: Sign }[]
  /** Golden crowns of this level. */
  crowns: Vec3[]
  /** Per row: the best path for somebody who only follows the way. */
  good: number[]
  /** Metres per second at the start and at the end. Missing: those of tuning.ts. */
  speed?: readonly [number, number]
  /** Only at a boss: his rules and his bends, the marks, and the vines that hang there until he has gnawed them off. See foe.ts. */
  foe?: import('./foe.ts').Foe
  /** How much faster the friends are caught here than on the stretch: a short level has less time for all four. */
  chase: number
  /** Rows with lily pads. */
  pads: number[]
  marks: Mark[]; cut: { row: number; path: number; vine: number }[]
}

/** The four friends, in the order in which he catches them. */
export const FRIENDS: MonkeyId[] = ['tiny', 'bouncy', 'long', 'heavy']
export const LOW = new Set<Sign>(['t', 'h', 'j', 'J', 'l']), HIGH = new Set<Sign>(['b', 'o', 'O', 'r', 'L', 'M', 'N'])
export const ALL = [0, 1, 2, 3, 4]

export function readCourse(notes: string): Row[] {
  const rows = notes.trim().split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('//')).map((line) => {
    const [signs, ...more] = line.split(/\s+/), lesson = more[more.length - 1] === '!', fruit = more[0] && more[0] !== '!' ? more[0] : '.....'
    if (!/^[.#\-wthjJboOrlLMNH*~^]{5}$/.test(signs) || !/^[.oudAC]{5}$/.test(fruit)) throw new Error(`Cannot read the row "${line}"`)
    return { signs: [...signs].map((s) => (s === '*' || s === '^' ? '.' : s === '~' ? '-' : s)) as Sign[], fruit: [...fruit], marks: [...signs].flatMap((sign, path) => (sign === '*' || sign === '~' || sign === '^' ? [{ row: 0, path, sign } as Mark] : [])), ...(lesson && { lesson }) }
  })
  rows.forEach((r, i) => r.marks.forEach((m) => { m.row = i }))
  // Where the river gets narrow, a rock stands at the end of the path, so that everybody sees it.
  rows.forEach((r, i) => r.signs.forEach((s, p) => { if (s !== '#' && rows[i + 1]?.signs[p] === '#') r.signs[p] = 'w' }))
  return rows
}
/** What an input costs that follows the way: a leap, a slide, a change of the path. Bananas pull a little. */
const COST = { move: 1, side: 0.8, near: 0.15, fruit: -0.5 }
export const blocked = (s: Sign | undefined) => s === undefined || s === '#' || s === 'w' || s === 'H'
/** Can he change from the path `from` in row `r - 1` to `to` in row `r`? One path for each row, because that is what a child can do. */
function follow(rows: Row[]): number[] {
  const n = rows.length, cost = rows.map(() => [0, 0, 0, 0, 0]), then = rows.map(() => [0, 0, 0, 0, 0])
  for (let r = n - 1; r >= 0; r--) for (const p of ALL) {
    const s = rows[r].signs[p]; if (blocked(s) || (s === '-' && r === 0)) { cost[r][p] = Infinity; continue }
    let best = r === n - 1 ? 0 : Infinity, way = p
    if (r < n - 1) for (const q of [p, p - 1, p + 1]) if (q >= 0 && q < 5) { const c = cost[r + 1][q] + (q === p ? 0 : COST.side); if (c < best) { best = c; way = q } }
    cost[r][p] = best + (s === '.' ? 0 : COST.move) + (rows[r].fruit[p] === '.' ? 0 : COST.fruit); then[r][p] = way
  }
  const good = [2]; for (let r = 0; r < n - 1; r++) good.push(then[r][good[r]])
  if (cost[0][2] === Infinity) throw new Error('Nobody can pass this course')
  return good
}

const at = (x: number, y: number, z: number): Vec3 => ({ x, y, z })
const oval = (x: number, z: number, wide: number, deep: number) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return { x: x + (Math.cos(a) * wide) / 2, z: z + (Math.sin(a) * deep) / 2 } })
const ANIMALS = ['pig', 'cow', 'horse'] as const
/** Water beside the last path, and how far behind the edge a truck waits. */
const BESIDE = 2.2, BANK = 1.7

/** What a level can have besides its notes. */
export type Extra = { chase?: number } & Partial<Pick<Level, 'number' | 'place' | 'boss' | 'sections'>> & { speed?: readonly [number, number]; foe?: Course['foe'] }
export function buildCourse(id: string, notes: string, seed: number, { speed: pace, foe, chase = 1, ...extra }: Extra = {}): Level {
  const rows = readCourse(notes), n = rows.length, vines: Vine[] = [], vine: Course['vine'] = [], dangers: Course['dangers'] = [], crowns: Vec3[] = [], trail: Vec3[] = [], good = follow(rows), cut: Course['cut'] = [], [slow, fast] = pace ?? [SPEED.from, SPEED.to]
  const hazards: Level['hazards'] = [], blockers: Level['blockers'] = [], islands: NonNullable<Level['islands']> = []
  const pads = rows.flatMap((o, r) => (o.marks?.some((m) => m.sign === '^') ? [r] : [])), flown = (r: number) => pads.find((p) => r > p && r <= p + FLING.rows)
  const row = (r: number) => rows[Math.max(0, Math.min(n - 1, r))]
  /** The bank on one side. It comes and goes softly over some rows. */
  const edge = (z: number, way: 1 | -1): number => {
    let sum = 0
    for (let k = -2; k <= 2; k++) { const open = ALL.filter((p) => row(Math.floor((z + k * 2.6) / PATHS.row)).signs[p] !== '#'); sum += xOf(way < 0 ? open[0] : open[open.length - 1]) }
    return bendOf(z) + sum / 5 + way * (BESIDE + 0.5 * Math.sin(z * 0.13 + way))
  }
  rows.forEach((o, r) => {
    vine.push(ALL.map((p) => {
      const s = o.signs[p]
      if (s === '#' || (s === '-' && !foe) || flown(r) !== undefined) return null
      vines.push({ id: vines.length, anchor: at(xOf(p) + bendOf(zOf(r)), PATHS.top, zOf(r)), length: PATHS.vine, way: 'main', seen: true, flag: false, banana: false, bunch: 0, next: [] })
      if (s === '-') { cut.push({ row: r, path: p, vine: vines.length - 1 }); return null }
      return vines.length - 1
    }))
    const z = midOf(r), speed = slow + ((fast - slow) * r) / n
    for (const p of ALL) {
      const sign = o.signs[p], x = xOf(p) + bendOf(z)
      if (sign === 'w') { blockers.push({ kind: 'cliff', pos: at(x, 0, z), size: at(2.2, 6.2, 2), yaw: 0.3 * Math.sin(r + p) }); islands.push(oval(x, z, 3.2, 3.2)) }
      else if (sign === 'r') blockers.push({ kind: 'branch', pos: at(x, 0, z), size: at(PATHS.wide + 0.5, 3.4, 0.8), yaw: 0.12 * Math.sin(r * 2 + p) })
      else if ((sign === 'M' || sign === 'N' || sign === 'H') && o.signs[p - 1] === sign) continue // one for all of them
      else if (sign !== '.' && sign !== '-' && sign !== '#') {
        const base = { id: hazards.length, height: 2, sign: DANGER.sign - DANGER.leap, active: 2 * DANGER.leap, away: 1, offset: 0, radius: 1.2 }, side = sign === 'J' || sign === 'O' ? -1 : 1, bank = (way: 1 | -1) => at(edge(z, way) + way * BANK, 0, z), ball = sign === 'o' || sign === 'O'
        if (sign === 't') { hazards.push({ ...base, kind: 'truck', parks: Infinity, from: at(x, 1.05, z), to: at(x + (r % 2 ? 2 : -2), 1.05, z) }); blockers.push({ kind: 'crates', pos: at(x, 0, z), size: at(2.5, 1.3, 1.8), yaw: 0 }); islands.push(oval(x, z, 3.4, 2.8)) }
        else if (sign === 'H') { let last = p; while (o.signs[last + 1] === 'H') last++; const mid = xOf((p + last) / 2) + bendOf(z), wide = (last - p + 1) * PATHS.wide - 0.5; hazards.push({ ...base, kind: 'rock', rolls: wide, radius: ROLL.high / 2, from: at(mid, 0, z + ROLL.ahead), to: at(mid, 0, z), still: true }) }
        else if (sign === 'M' || sign === 'N') { const way = sign === 'M' ? 1 : -1, wait = (w: 1 | -1) => at(edge(z, w) + w * BANK * DANGER.giant, 0, z); hazards.push({ ...base, kind: 'truck', giant: DANGER.giant, from: wait(way), to: wait(way === 1 ? -1 : 1) }) }
        else if (sign === 'h') hazards.push({ ...base, kind: ANIMALS[(r + p) % 3], from: at(x, 0, z), to: at(x, 0, z - 2), still: true })
        else if (sign === 'l' || sign === 'L') hazards.push({ ...base, kind: 'thrown', radius: 0.6, from: at(x, 0, z), to: at(x, 0, z - 2), still: true })
        else if (sign === 'b') hazards.push({ ...base, kind: 'ball', radius: DANGER.round, from: at(x, 0, z), to: at(x, 0, z - 2), still: true })
        else hazards.push({ ...base, kind: ball ? 'ball' : r % 3 ? 'truck' : 'jeep', radius: ball ? DANGER.round : 1.2, from: bank(side), to: bank(side === 1 ? -1 : 1) })
        dangers.push({ row: r, path: p, sign })
      }
      const f = o.fruit[p], pad = flown(r); if (f === '.') continue
      if (f === 'A') { for (let k = 1; k < 10; k++) { const u = 0.12 + k * 0.085, q = flingFrom(r) + u * FLING.far; trail.push(at(xOf(p) + bendOf(q), heightAt(q) + flingAt(u), q)) } continue }
      if (f === 'C' && pad !== undefined) { const q = flingFrom(pad) + 0.56 * FLING.far; crowns.push(at(xOf(p) + bendOf(q), heightAt(q) + FLING.high + 0.5, q)); continue }
      if (f === 'C') { crowns.push(at(x, heightAt(z) + 0.5 + (LOW.has(sign) ? LEAP.high : 0), z)); continue }
      for (const k of [-1, 0, 1]) {
        const far = f === 'u' ? k * 0.3 * LEAP.time * speed : k * 1.9, q = z + far
        trail.push(at(xOf(p) + bendOf(q), heightAt(q) + (f === 'u' ? leapAt(0.5 + k * 0.3) : f === 'd' ? -SLIDE.deep : 0), q))
      }
    }
  })
  trail.sort((a, b) => a.z - b.z)
  // The first number in `next` is the good path, for everybody who only follows the way.
  for (let r = 0; r < n - 1; r++) for (const p of ALL) { const v = vine[r][p]; if (v !== null) vines[v].next = [good[r + 1], p, p - 1, p + 1].filter((q, i, all) => all.indexOf(q) === i).map((q) => vine[r + 1][q]).filter((q) => q !== null && q !== undefined) }
  const end = zOf(n), goal = at(bendOf(end + 5) + xOf(good[n - 1]), 0.4, end + 5), shore = (way: 1 | -1) => Array.from({ length: Math.ceil((end + 7) / 2.2) }, (_, i) => ({ x: edge(-7 + i * 2.2, way), z: -7 + i * 2.2 }))
  return {
    id, number: 1, place: 'pond', ...extra, seed, vines, hazards, blockers, islands, trail, course: { rows, vine, dangers, crowns, good, chase, pads, marks: rows.flatMap((r) => r.marks ?? []), cut, ...(pace && { speed: pace }), ...(foe && { foe }) },
    shore: [...shore(1), ...shore(-1).reverse()], queenPath: [at(4, 5.6, -10), at(4, 5.6, end + 40)], goal, bananaGoal: Math.round(trail.length * 0.5),
  }
}
