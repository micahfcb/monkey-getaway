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
 *   s  a slippery vine, full of goo: he slides down on it, and at its end he falls. Another path, or a leap, also at the last moment
 * Not a danger:
 *   ^  a great lily pad that throws him high over the trees and three rows on. It stands on every open path, and the next three rows have no vines.
 * Only at a boss, and not a danger by itself (`Course.marks`, the rules of the boss say what happens there):
 *   *  the key: a free place        ~  the boss has a mishap there, so that the player sees the key once. The vine is gone then: another path, or a leap
 *   %  a big puddle of goo on the water        &  a little one. Both are free places: only a boss slips there
 * Only in the rivers: -> <- \ / X = x V and islands of #, see river.ts. Only at the volcano: v z k K q, see volcano.ts.
 * Only in the oceans: W G g Q, what comes after a |, and the words night, look and day behind a row, see ocean.ts.
 * Second word: what there is to get. o three bananas along the path, u three over a leap, d three under a slide, A nine along the flight from a lily pad, down a waterfall or from a vent, g three bananas of a string that hangs so high that only a leap takes it (rows one behind the other are one string), C a golden crown (in the row after a lily pad: at the top of the flight). The machine finds the safe way by itself, see check.ts.
 * Third word: a lesson. The way stands still before this row until the right press comes: ! whatever helps, !left !right !up !down only this one. Or F: a flag stands here, and after his last life he goes on from it.
 */
import type { Level, MonkeyId, Move, Vec3, Vine } from '../types.ts'
import { bendOf, flingAt, flingFrom, heightAt, leapAt, midOf, xOf, zOf } from './shape.ts'
import { CLOUDS, forced, liftAt, readOcean, signFor, type OceanCourse } from './ocean.ts'
import { diveAt, readRiver, type Rapid, type RiverCourse } from './river.ts'
import { DANGER, FLING, LEAP, PATHS, ROLL, SLIDE, SPEED, STRING } from './tuning.ts'
import { LIFT, liftFrom, readVolcano, type VolcanoCourse } from './volcano.ts'

/** U, D, B: chapter toys. Go up, down or sideways respectively. */
export type Sign = 'U' | 'D' | 'B' | '.' | '#' | '-' | 'w' | 't' | 'h' | 'j' | 'J' | 'b' | 'o' | 'O' | 'r' | 'l' | 'L' | 'M' | 'N' | 'H' | 's' | '=' | 'x' | 'g' | 'k'
/** A lily pad, something of the rivers or the oceans or the volcano, or a place where only the boss knows what happens. */
export type Mark = { row: number; path: number; sign: '*' | '~' | '^' | '%' | '&' | 'V' | '<' | '>' | '\\' | '/' | 'X' | 'W' | 'G' | 'Q' | 'v' | 'z' | 'K' | 'q' }
export type Row = { signs: Sign[]; fruit: string[]; marks?: Mark[]; /** He is taught this move here, or whatever helps. */ lesson?: Move | 'any'; flag?: true; /** The oceans: the vines of the clouds in this row, or it still lies on the giant wave, and what there is to get up there. */ sky?: Sign[]; crest?: boolean; above?: string[]; /** By night: it begins or ends here, or the lighthouse shows what comes. */ light?: ('night' | 'look' | 'day')[] }
export type Course = {
  rows: Row[]
  gadgets?: import('./gadgets.ts').Gadgets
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
  /** Where the flags stand, in order. */
  flags: { row: number; pos: Vec3 }[]
  /** Rows with lily pads, or with the edge of a waterfall: there he flies. */
  pads: number[]
  river: RiverCourse
  ocean: OceanCourse
  volcano: VolcanoCourse
  marks: Mark[]; cut: { row: number; path: number; vine: number }[]
}

/** The four friends, in the order in which he catches them. */
export const FRIENDS: MonkeyId[] = ['tiny', 'bouncy', 'long', 'heavy']
export const LOW = new Set<Sign>(['U', 't', 'h', 'j', 'J', 'l', '=']), HIGH = new Set<Sign>(['D', 'b', 'o', 'O', 'r', 'L', 'M', 'N'])
export const ALL = [0, 1, 2, 3, 4]
/** What is wrong here is the vine itself, half a row nearer than every other danger. */
export const badVine = (s: Sign | undefined) => s === '-' || s === 's'

const MARKS = '*~^%&V<>\\/XWGQvzKq'
export function readCourse(notes: string): Row[] {
  const rows = notes.trim().split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('//')).map((line) => {
    const [first, ...more] = line.split(/\s+/), [signs, sky] = first.split('|'), word = more[more.length - 1], says = more.filter((w): w is 'night' | 'look' | 'day' => w === 'night' || w === 'look' || w === 'day'), lesson = word?.startsWith('!') ? ((word.slice(1) || 'any') as Move | 'any') : undefined, flag = word === 'F', [fruit, above = '.....'] = (more[0] && /^.{5}(\|.{5})?$/.test(more[0]) && !more[0].startsWith('!') ? more[0] : '.....').split('|')
    if (!/^[.#\-wthjJboOrlLMNH*~^s%&V<>\\/X=xWGQgvzkKqUDB]{5}$/.test(signs) || !/^[.oudACg]{5}$/.test(fruit) || !/^([.#\-g]{5})?$/.test(sky ?? '') || !/^[.ouC]{5}$/.test(above)) throw new Error(`Cannot read the row "${line}"`)
    return { signs: [...signs].map((s) => (s === '~' ? '-' : s === 'q' ? 'k' : MARKS.includes(s) ? '.' : s)) as Sign[], fruit: [...fruit], marks: [...signs].flatMap((sign, path) => (MARKS.includes(sign) ? [{ row: 0, path, sign } as Mark] : [])), ...(lesson && { lesson }), ...(flag && { flag }), ...(says.length && { light: says }), ...(sky && { sky: [...sky] as Sign[] }), ...(sky === '' && { crest: true }), above: [...above] } as Row
  })
  rows.forEach((r, i) => r.marks!.forEach((m) => { m.row = i }))
  // Where the river gets narrow, a rock stands at the end of the path, so that everybody sees it.
  rows.forEach((r, i) => r.signs.forEach((s, p) => { if (s !== '#' && rows[i + 1]?.signs[p] === '#') r.signs[p] = 'w' }))
  return rows
}
/** What an input costs that follows the way: a leap, a slide, a change of the path. Bananas pull a little. */
const COST = { move: 1, side: 0.8, near: 0.15, fruit: -0.5 }
export const blocked = (s: Sign | undefined) => s === undefined || s === '#' || s === 'B' || s === 'w' || s === 'H' || s === 'x' || s === 'k'
/** Can he change from the path `from` in row `r - 1` to `to` in row `r`? One path for each row, because that is what a child can do. */
function follow(rows: Row[]): number[] {
  const n = rows.length, cost = rows.map(() => [0, 0, 0, 0, 0]), then = rows.map(() => [0, 0, 0, 0, 0])
  for (let r = n - 1; r >= 0; r--) for (const p of ALL) {
    const s = rows[r].signs[p]; if (blocked(s) || (badVine(s) && r === 0)) { cost[r][p] = Infinity; continue }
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
/** A bridge of the rivers: so high, so wide, and flat, because it is as high on every path. Its feet stand so far on the land. */
const BRIDGE = { high: 1.75, wide: 2.2, flat: 6 }, LANDS = 1.4
/** Islands: each run of # that has open paths on both sides. */
function split(rows: Row[]): { x: number; z: number }[][] {
  const inner = (r: number, p: number) => rows[r]?.signs[p] === '#' && rows[r].signs.slice(0, p).some((s) => s !== '#') && rows[r].signs.slice(p + 1).some((s) => s !== '#'), out: { x: number; z: number }[][] = []
  for (const p of ALL) for (let r = 0; r < rows.length; r++) {
    if (!inner(r, p) || inner(r - 1, p)) continue
    let end = r; while (inner(end + 1, p)) end++
    // Round at both ends, and a little wavy. The rock before it stands on its tip.
    const from = midOf(r) - 5.2, to = midOf(end) + 3, right: { x: number; z: number }[] = [], left: typeof right = [], n = Math.ceil((to - from) / 2)
    for (let i = 0; i <= n; i++) { const z = from + ((to - from) * i) / n, round = Math.sqrt(Math.min(1, Math.min(z - from + 0.3, to - z + 0.3) / 3)), half = round * (1.25 + 0.15 * Math.sin(z * 0.9)); right.push({ x: xOf(p) + bendOf(z) + half, z }); left.push({ x: xOf(p) + bendOf(z) - half, z }) }
    out.push([...right, ...left.reverse()]); r = end
  }
  return out
}

/** What a level can have besides its notes. */
export type Extra = { chase?: number; rapids?: Rapid[] } & Partial<Pick<Level, 'number' | 'place' | 'boss' | 'peek' | 'sections' | 'moves' | 'teaches' | 'practice'>> & { speed?: readonly [number, number]; foe?: Course['foe'] }
export function buildCourse(id: string, notes: string, seed: number, { speed: pace, foe, chase = 1, rapids = [], ...extra }: Extra = {}): Level {
  const rows = readCourse(notes), n = rows.length, vines: Vine[] = [], vine: Course['vine'] = [], dangers: Course['dangers'] = [], crowns: Vec3[] = [], trail: Vec3[] = [], ocean = readOcean(rows), good = follow(rows.map((o, r) => ({ ...o, signs: ALL.map((p) => signFor(o, p, forced(ocean, r))!) }))), cut: Course['cut'] = [], [slow, fast] = pace ?? [SPEED.from, SPEED.to]
  const hazards: Level['hazards'] = [], blockers: Level['blockers'] = [], islands: NonNullable<Level['islands']> = []
  const marks = rows.flatMap((r) => r.marks ?? []), bridges: NonNullable<Level['bridges']> = [], pads = rows.flatMap((o, r) => (o.marks?.some((m) => m.sign === '^' || m.sign === 'V') ? [r] : [])), falls = pads.filter((r) => rows[r].marks!.some((m) => m.sign === 'V')), flown = (r: number) => pads.find((p) => r > p && r <= p + FLING.rows)
  const volcano = readVolcano(marks, rows)
  const row = (r: number) => rows[Math.max(0, Math.min(n - 1, r))]
  /** The bank on one side. It comes and goes softly over some rows. */
  const edge = (z: number, way: 1 | -1): number => {
    let sum = 0
    for (let k = -2; k <= 2; k++) { const open = ALL.filter((p) => row(Math.floor((z + k * 2.6) / PATHS.row)).signs[p] !== '#'); sum += xOf(way < 0 ? open[0] : open[open.length - 1]) }
    return bendOf(z) + sum / 5 + way * (BESIDE + 0.5 * Math.sin(z * 0.13 + way))
  }
  const hang = (r: number, p: number) => vines.push({ id: vines.length, anchor: at(xOf(p) + bendOf(zOf(r)), PATHS.top, zOf(r)), length: PATHS.vine, way: 'main', seen: true, flag: false, banana: false, bunch: 0, next: [] }) - 1
  rows.forEach((o, r) => {
    vine.push(ALL.map((p) => {
      const s = o.signs[p]
      if (s === '#' || (s === '-' && !foe) || flown(r) !== undefined || o.marks?.some((m) => m.path === p && '\\/X'.includes(m.sign))) return null
      const id = hang(r, p)
      if (s === '-') { cut.push({ row: r, path: p, vine: id }); return null }
      return id
    }))
    o.sky?.forEach((s, p) => { if (s === '#' || s === '-') return; ocean.sky[r][p] = vines.length; vines.push({ id: vines.length, anchor: at(xOf(p) + bendOf(zOf(r)), PATHS.top + CLOUDS.high, zOf(r)), length: PATHS.vine, way: 'sky', seen: true, flag: false, banana: false, bunch: 0, next: [] }) })
    const z = midOf(r), first = o.signs.findIndex((s) => s === '=' || s === 'x')
    if (first >= 0) bridges.push({ from: at(edge(z, 1) + LANDS, 0, z), to: at(edge(z, -1) - LANDS, 0, z), height: BRIDGE.high, width: BRIDGE.wide, flat: BRIDGE.flat })
    const speed = slow + ((fast - slow) * r) / n
    for (const p of ALL) {
      const sign = o.signs[p], x = xOf(p) + bendOf(z)
      // Below a zip line they are lower than the lens, so that he sees over them where it goes.
      if (sign === 'w') { blockers.push({ kind: 'cliff', pos: at(x, 0, z), size: at(2.2, o.marks?.some((m) => '\\/X'.includes(m.sign)) ? 4.3 : 6.2, 2), yaw: 0.3 * Math.sin(r + p) }); islands.push(oval(x, z, 3.2, 3.2)) }
      else if (sign === 'r') blockers.push({ kind: 'branch', pos: at(x, 0, z), size: at(PATHS.wide + 0.5, 3.4, 0.8), yaw: 0.12 * Math.sin(r * 2 + p) })
      else if ((sign === 'M' || sign === 'N' || sign === 'H') && o.signs[p - 1] === sign) continue // one for all of them
      else if (sign !== '.' && !badVine(sign) && sign !== '#' && sign !== '=' && sign !== 'g' && sign !== 'k' && sign !== 'U' && sign !== 'D' && sign !== 'B') {
        const base = { id: hazards.length, height: 2, sign: DANGER.sign - DANGER.leap, active: 2 * DANGER.leap, away: 1, offset: 0, radius: 1.2 }, side = sign === 'J' || sign === 'O' ? -1 : 1, bank = (way: 1 | -1) => at(edge(z, way) + way * BANK, 0, z), ball = sign === 'o' || sign === 'O'
        if (sign === 't') { hazards.push({ ...base, kind: 'truck', parks: Infinity, from: at(x, 1.05, z), to: at(x + (r % 2 ? 2 : -2), 1.05, z) }); blockers.push({ kind: 'crates', pos: at(x, 0, z), size: at(2.5, 1.3, 1.8), yaw: 0 }); islands.push(oval(x, z, 3.4, 2.8)) }
        else if (sign === 'H') { let last = p; while (o.signs[last + 1] === 'H') last++; const mid = xOf((p + last) / 2) + bendOf(z), wide = (last - p + 1) * PATHS.wide - 0.5; hazards.push({ ...base, kind: 'rock', rolls: wide, radius: ROLL.high / 2, from: at(mid, 0, z + ROLL.ahead), to: at(mid, 0, z), still: true }) }
        else if (sign === 'M' || sign === 'N') { const way = sign === 'M' ? 1 : -1, wait = (w: 1 | -1) => at(edge(z, w) + w * BANK * DANGER.giant, 0, z); hazards.push({ ...base, kind: 'truck', giant: DANGER.giant, from: wait(way), to: wait(way === 1 ? -1 : 1) }) }
        else if (sign === 'x') hazards.push({ ...base, kind: 'jeep', bridge: bridges.length - 1, oneWay: true, away: 9, ...(r % 2 ? { from: bridges[bridges.length - 1].from, to: bridges[bridges.length - 1].to } : { from: bridges[bridges.length - 1].to, to: bridges[bridges.length - 1].from }) })
        else if (sign === 'h') hazards.push({ ...base, kind: ANIMALS[(r + p) % 3], from: at(x, 0, z), to: at(x, 0, z - 2), still: true })
        else if (sign === 'l' || sign === 'L') hazards.push({ ...base, kind: 'thrown', radius: 0.6, from: at(x, 0, z), to: at(x, 0, z - 2), still: true })
        else if (sign === 'b') hazards.push({ ...base, kind: 'ball', radius: DANGER.round, from: at(x, 0, z), to: at(x, 0, z - 2), still: true })
        else hazards.push({ ...base, kind: ball ? 'ball' : r % 3 ? 'truck' : 'jeep', radius: ball ? DANGER.round : 1.2, from: bank(side), to: bank(side === 1 ? -1 : 1) })
        dangers.push({ row: r, path: p, sign })
      }
      const f = o.fruit[p], pad = flown(r); if (f === '.') continue
      const vent = volcano.vents.find((v) => v.wakes && v.path === p && (v.row === r || v.row === r - 1)), over = (u: number) => { const q = liftFrom(vent!.row) + u * LIFT.far; return at(xOf(p) + bendOf(q), heightAt(q) + LIFT.high * flingAt(u), q) }
      if (f === 'A' && vent) { for (let k = 1; k < 9; k++) trail.push(over(0.14 + k * 0.09)); continue }
      if (f === 'C' && vent && vent.row === r - 1) { const c = over(0.56); c.y += 0.4; crowns.push(c); continue }
      if (f === 'A') { for (let k = 1; k < 10; k++) { const u = 0.12 + k * 0.085, q = flingFrom(r) + u * FLING.far; trail.push(at(xOf(p) + bendOf(q), heightAt(q) + (falls.includes(pad!) ? diveAt(u) : flingAt(u)), q)) } continue }
      if (f === 'C' && pad !== undefined) { const q = flingFrom(pad) + 0.56 * FLING.far; crowns.push(at(xOf(p) + bendOf(q), heightAt(q) + (falls.includes(pad) ? diveAt(0.56) : FLING.high) + 0.5, q)); continue }
      if (f === 'C') { crowns.push(at(x, heightAt(z) + 0.5 + (LOW.has(sign) ? LEAP.high : 0), z)); continue }
      for (const k of [-1, 0, 1]) {
        const far = f === 'u' ? k * 0.3 * LEAP.time * speed : f === 'g' ? k * 2 : k * 1.9, q = z + far
        trail.push(at(xOf(p) + bendOf(q), heightAt(q) + (f === 'u' ? leapAt(0.5 + k * 0.3) : f === 'd' ? -SLIDE.deep : f === 'g' ? STRING.up - (k ? 0 : STRING.sag) : 0), q))
      }
    }
  })
  // What lies on a wave or in the clouds: as high as he is there.
  rows.forEach((o, r) => o.above?.forEach((f, p) => {
    const h = ocean.highs.find((x) => r >= x.row && r <= x.last); if (f === '.') return; if (!h) throw new Error(`Row ${r}: nothing leads up there`)
    const ride = { ...h, from: h.on === 'sky' ? midOf(h.row) - CLOUDS.before : zOf(h.row), to: midOf(h.last) + 1.6 }, put = (q: number, up: number) => at(xOf(p) + bendOf(q), heightAt(q) + liftAt(ride, q) + up, q)
    if (f === 'C') crowns.push(put(midOf(r), 0.4)); else for (const k of [-1, 0, 1]) trail.push(put(midOf(r) + k * 1.9, f === 'u' ? leapAt(0.5 + k * 0.3) : 0))
  }))
  const river = readRiver(marks, rapids, vine, hang)
  trail.sort((a, b) => a.z - b.z)
  // The first number in `next` is the good path, for everybody who only follows the way.
  for (let r = 0; r < n - 1; r++) for (const p of ALL) { const v = vine[r][p]; if (v !== null) vines[v].next = [good[r + 1], p, p - 1, p + 1].filter((q, i, all) => all.indexOf(q) === i).map((q) => vine[r + 1][q]).filter((q) => q !== null && q !== undefined) }
  const end = zOf(n), goal = at(bendOf(end + 5) + xOf(good[n - 1]), 0.4, end + 5), shore = (way: 1 | -1) => Array.from({ length: Math.ceil((end + 7) / 2.2) }, (_, i) => ({ x: edge(-7 + i * 2.2, way), z: -7 + i * 2.2 }))
  return {
    id, number: 1, place: 'pond', ...extra, seed, vines, hazards, blockers, islands: [...islands, ...split(rows)], ...(bridges.length && { bridges }), trail, course: { rows, vine, dangers, flags: rows.flatMap((o, r) => (o.flag ? [{ row: r, pos: at(edge(zOf(r), 1) + 0.9, 0, zOf(r)) }] : [])), crowns, good, chase, pads, river, ocean, volcano, marks, cut, ...(pace && { speed: pace }), ...(foe && { foe }) },
    shore: [...shore(1), ...shore(-1).reverse()], queenPath: [at(4, 5.6, -10), at(4, 5.6, end + 40)], goal, bananaGoal: Math.round(trail.length * 0.5),
  }
}
