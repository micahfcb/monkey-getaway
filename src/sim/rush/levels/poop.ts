/**
 * The giant poop, boss of the volcano: huge, soft, sewn, easily offended, and always hungry. He hops backward ahead of the monkey.
 *
 * What beats him: strings of bananas hang along the paths, and he follows them with his mouth. One string leads over his own puddle (`%`).
 * As long as a clean string is left, he takes that one, and burps. When the monkey has pulled down every clean one, he sees the puddle, sweats,
 * his belly growls, and hunger wins: he slips. A string hangs so high that only a leap takes it, so nobody takes one by accident.
 * In the rematch two strings can lead over puddles. He still wants whichever clean string remains.
 * Seen before: in the first round he follows three bananas over a little puddle (`&`), and only just stays on his feet.
 *
 * `mode`, and what the picture shows:
 *   show    at the start: he rubs his belly          run     hops along                  toss   throws little ones down the paths, or goo at a vine
 *   yum     he looks at a clean string and licks      gasp    the monkey took it from him   torn   only the one over the puddle is left: he sweats
 *   gobble  he eats along a string                    wobble  the little puddle: arms like a windmill
 *   laugh   he has eaten: a burp, belly laugh         pout    all strings are gone, he is offended
 *   slip    on his back                               dizzy   he sits there, stars around him             bow   lost
 */
import { bossLevel, away, bendAt, follow, hit, leadTo, marksOf, miss, modeTo, type FoeRules } from '../foe.ts'
import { mix, smooth } from '../../math.ts'
import type { GameEvent, Level } from '../../types.ts'
import type { Course } from '../course.ts'
import { ALL, LOW } from '../course.ts'
import type { Run } from '../run.ts'
import { bendOf, midOf, xOf, zOf } from '../shape.ts'
import { PATHS, THROWN } from '../tuning.ts'
import type { RematchCourse } from './encoreBosses.ts'

/** Metres that he is ahead: when he is seen first, when a round begins, else, and after a hit. */
const FAR = 36, FACE = 8.5, LEAD = 14, FLAT = 5
/** Seconds: his way over to the string that he has chosen (the monkey can still take it), and how long he eats before it ends well or badly. */
const GO = 0.4, EAT = 1.15
/** Seconds: the wobble, the gasp, the burp, his arms before a throw. */
const WOBBLE = 1.25, GASP = 0.7, LAUGH = 1.6, SWING = 0.45
/** A string comes down from where the monkey has pulled it, so many metres per second, and gives him so many bananas. The others fall into the water. */
const FALLS = 30, GIVES = 6

type Line = NonNullable<NonNullable<Run['rush']['foe']>['strings']>[number]
/** The strings of a bend, and which bananas of the trail belong to each. */
type Known = { lines: { line: Omit<Line, 'taken'>; at: number[] }[]; /** First row of the puddle. */ puddle: number }
const plans = new WeakMap<Course, Map<number, Known>>()
function planOf(level: Level, from: number, to: number): Known {
  const course = level.course!; let all = plans.get(course); if (!all) plans.set(course, (all = new Map()))
  let known = all.get(from); if (known) return known
  const { rows } = course, lines: Known['lines'] = []; let puddle = to
  for (const path of ALL) for (let row = from; row < to; row++) {
    if (rows[row].fruit[path] !== 'g' || (row > from && rows[row - 1].fruit[path] === 'g')) continue
    let end = row; while (end < to && rows[end].fruit[path] === 'g') end++
    const lies = (sign: string) => rows.slice(row, end).some((r) => r.marks?.some((m) => m.sign === sign && m.path === path))
    lines.push({ line: { path, from: row, to: end, over: lies('%') ? 'puddle' : lies('&') ? 'little' : 'water' }, at: level.trail!.flatMap((p, i) => (p.z >= zOf(row) && p.z < zOf(end) && Math.abs(p.x - bendOf(p.z) - xOf(path)) < 0.5 ? [i] : [])) })
  }
  for (let row = to - 1; row >= from; row--) if (rows[row].marks?.some((m) => m.sign === '%')) puddle = row
  all.set(from, (known = { lines, puddle })); return known
}
const planAt = (s: Run) => { const { from, to } = bendAt(s); return planOf(s.level, from, to) }
type Rematch = { decide: readonly [number, number, number]; eat: readonly [number, number, number]; puddles: readonly [number, number, number] }
const rematches = new WeakMap<Level, Rematch>()
const stageOf = (level: Level, row: number) => Math.max(1, level.course!.foe!.bends.find((b) => row < b.to)?.stage ?? 3) - 1
/** Where he makes up his mind. On the old course this is one row into the puddle. */
const chooseAt = (level: Level, known: Known) => zOf(known.puddle + (rematches.get(level)?.decide[stageOf(level, known.puddle)] ?? 1)) - LEAD
const slipAt = (known: Known) => zOf(known.puddle + 2) - 1

/** What the state does not have to show: where each string was pulled, how many he got from it, where the meal began, and whether it is over. */
type Mine = { bend: number; pulled: number[]; got: number[]; lead: number; done: boolean; side: number; ate: number; jump: number; plucked: number }
const mine = new WeakMap<object, Mine>()
/** The path without a string that is nearest to him. */
const roomFor = (lines: Line[], side: number) => { const free = ALL.filter((p) => !lines.some((l) => l.path === p && l.over !== 'little')); return (free.length ? free : [2]).reduce((a, b) => (Math.abs(xOf(b) - side) < Math.abs(xOf(a) - side) ? b : a)) }

/** The monkey has leapt for a string: all of it comes down. */
function pull(s: Run, known: Known, dt: number, events: GameEvent[]): void {
  const { rush: r } = s, foe = r.foe!, my = mine.get(foe)!
  foe.strings!.forEach((line, i) => {
    const { at } = known.lines[i], trail = s.level.trail!
    if (line.taken < 0) {
      if (line.over === 'little' || my.ate === i || !at.some((k) => r.eaten[k])) return
      if (rematches.has(s.level)) {
        if (r.path !== line.path || r.move !== 'leap' || my.jump <= my.plucked) return
        my.plucked = my.jump
      }
      line.taken = 0; my.pulled[i] = r.z; events.push({ type: 'string', path: line.path, good: line.over === 'water' })
    }
    line.taken += dt
    for (const k of at) if (!r.eaten[k] && Math.abs(trail[k].z - my.pulled[i]) < FALLS * line.taken) { r.eaten[k] = true; if (my.got[i]++ < GIVES) { s.bananas++; events.push({ type: 'snack', bananas: s.bananas }) } }
  })
}
/** The string that he wants now: the nearest clean one, else the one over the puddle, else none. */
function wish(s: Run): number {
  const { rush: r } = s, foe = r.foe!, left = foe.strings!.map((l, i) => ({ l, i })).filter(({ l }) => l.taken < 0 && l.over !== 'little'), clean = left.filter(({ l }) => l.over === 'water')
  return (clean.length ? clean : left).sort((a, b) => Math.abs(xOf(a.l.path) - foe.side) - Math.abs(xOf(b.l.path) - foe.side))[0]?.i ?? -1
}
/** Bananas that he has passed on this string are in his mouth. */
const eats = (s: Run, at: number[]) => { for (const k of at) if (s.level.trail![k].z < s.rush.foe!.z + 0.6) s.rush.eaten[k] = true }

/** The strings of this bend, all of them still there. */
function hang(s: Run): void {
  const foe = s.rush.foe!; foe.strings = planAt(s).lines.map(({ line }) => ({ ...line, taken: -1 })); foe.pick = -1
  mine.set(foe, { bend: bendAt(s).from, pulled: foe.strings.map(() => 0), got: foe.strings.map(() => 0), lead: LEAD, done: false, side: 0, ate: -1, jump: -1, plucked: -1 })
}

const rules: FoeRules = {
  lead: LEAD, stand: 0.55,
  begin(s) {
    const r = s.rush, foe = r.foe!, here = bendAt(s); foe.lead = here.stage === 0 ? FAR : FACE; foe.z = r.z + foe.lead
    hang(s); foe.side = xOf(roomFor(foe.strings!, xOf(r.path + away(r.path))))
  },
  step(s, dt, events) {
    // He who comes on the way to him goes on into the first round without any leaves between.
    if (mine.get(s.rush.foe!)!.bend !== bendAt(s).from) hang(s)
    const { rush: r } = s, foe = r.foe!, b = s.boss!, my = mine.get(foe)!, here = bendAt(s), known = planAt(s), strings = foe.strings!
    if (here.stage === 0) { foe.lead = mix(FAR, FACE, smooth(0, 0.8, r.z / zOf(here.to))); follow(s, r.path + away(r.path), 0.7, dt); modeTo(s, 'show', events); return }
    pull(s, known, dt, events)
    if (foe.struck >= 0) { leadTo(s, FLAT, 3, dt); b.dizzy = Math.max(0, 1 - foe.struck / 3); modeTo(s, foe.struck < 0.8 ? 'slip' : 'dizzy', events); return }
    const time = b.modeTime, best = wish(s)
    if (b.mode === 'gobble') {
      const k = Math.min(1, time / (rematches.get(s.level)?.eat[b.stage - 1] ?? EAT)), line = strings[foe.pick!], bad = line.over === 'puddle'; follow(s, line.path, 0.25, dt); eats(s, known.lines[foe.pick!].at)
      // To the middle of the puddle, wherever the monkey is by now.
      foe.lead = mix(my.lead, bad ? Math.max(4.5, slipAt(known) - r.z) : LEAD - 2, k); foe.z = r.z + foe.lead
      if (k < 1) return
      my.done = true; if (bad) hit(s, events); else { miss(s, events); foe.pick = -1; modeTo(s, 'laugh', events) }
      return
    }
    // Three bananas over the little puddle.
    const snack = strings.findIndex((l) => l.over === 'little'), spot = snack < 0 ? 0 : midOf(strings[snack].from)
    if (snack >= 0 && strings[snack].taken < 0) {
      eats(s, known.lines[snack].at); follow(s, strings[snack].path, 0.35, dt); leadTo(s, LEAD, 2.2, dt); foe.look = 0
      if (foe.z > spot) { strings[snack].taken = 0; modeTo(s, 'wobble', events) } else modeTo(s, 'yum', events)
      return
    }
    leadTo(s, LEAD, 2.2, dt); const wants = best >= 0 ? strings[best] : undefined
    if (my.done || b.mode === 'pout') { foe.look = 0; follow(s, roomFor(strings, foe.side), 0.8, dt); if (b.mode === 'laugh' && time > LAUGH) modeTo(s, 'run', events); return }
    if (r.z > chooseAt(s.level, known)) {
      if (!wants) { my.done = true; foe.pick = -1; miss(s, events); modeTo(s, 'pout', events); return }
      if (my.side === 0) my.side = 1e-6
      // The monkey can still take it while he goes there. Then he wants the next one.
      foe.pick = best; foe.look = 0; my.side += dt; follow(s, wants.path, GO, dt)
      if (my.side > GO && Math.abs(foe.side - xOf(wants.path)) < 0.9) { my.lead = foe.lead; my.ate = best; modeTo(s, 'gobble', events) } else modeTo(s, wants.over === 'puddle' ? 'torn' : 'yum', events)
      return
    }
    foe.pick = best; follow(s, roomFor(strings, foe.side), 0.6, dt); foe.look = wants ? Math.sign(xOf(wants.path) - foe.side) : 0
    s.hint = foe.hint >= 2 ? glow(s) : null; foe.key = wants?.over === 'water' ? marksOf(s).findIndex((m) => m.sign === '%' && m.row >= here.from) : -1
    if (b.mode === 'wobble' && time < WOBBLE) return
    if (events.some((e) => e.type === 'string')) { b.mode = ''; modeTo(s, 'gasp', events); return }
    if (b.mode === 'gasp' && time < GASP) return
    const { rows } = s.level.course!, tosses = rows.some((row, i) => i >= here.from && i < here.to && ((row.signs.some((x) => x === 'l' || x === 'L') && inside(midOf(i) - THROWN.time * r.speed - r.z, r.speed)) || (row.signs.includes('s') && inside(zOf(i) - foe.z, r.speed))))
    if (tosses) { modeTo(s, 'toss', events); return }
    if (b.mode === 'toss' && time < SWING + 0.25) return
    modeTo(s, !wants || r.z < zOf(here.from) + 3 ? 'run' : wants.over === 'puddle' ? 'torn' : 'yum', events)
  },
  key(s) {
    const { rush: r } = s, foe = r.foe!, here = bendAt(s); if (here.stage === 0 || foe.struck >= 0 || mine.get(foe)!.done || s.boss!.mode === 'gobble') return null
    return goal(s)
  },
  takes(s, command) {
    const { rush: r, own } = s
    if (rematches.has(s.level) && command.type === 'up' && r.move !== 'leap') {
      const my = mine.get(r.foe!)!
      my.jump = r.clock - own.pressed > 0.4 ? r.clock : -1
    }
    return false
  },
  now() { return null },
  bad(level, { from, to }) {
    const { rows } = level.course!, { lines, puddle } = planOf(level, from, to), out: string[] = [], clean = lines.filter((l) => l.line.over === 'water'), wet = lines.filter((l) => l.line.over === 'puddle')
    const puddles = rematches.get(level)?.puddles[stageOf(level, from)] ?? 1
    if (wet.length !== puddles) return [`${puddles} strings must lead over puddles`]
    if (!clean.length) out.push('no clean string')
    const last = Math.floor(chooseAt(level, { lines, puddle }) / PATHS.row)
    for (const { line } of lines) if (line.over !== 'little') { if (line.to < puddle + 3) out.push(`path ${line.path}: the string ends before he has eaten`); for (let row = line.from; row <= puddle; row++) if (LOW.has(rows[row].signs[line.path]) || rows[row].signs[line.path] === 's') out.push(`row ${row}: a leap over a danger would take the string of path ${line.path}`) }
    for (const { line } of wet) for (const k of [0, 1, 2]) if (!rows[puddle + k]?.marks?.some((m) => m.sign === '%' && m.path === line.path)) out.push('the puddles must be three rows long and start together')
    // Can all of them be taken in time, from every path, with two paths per row and one leap in every second row?
    const first = Math.min(...clean.map((l) => l.line.from)), full = 2 ** clean.length - 1, stuck = ALL.filter((start) => {
      let now = new Set([`${start},0,0`])
      for (let row = first; row <= last; row++) {
        const then = new Set<string>()
        for (const key of now) { const [path, got, leapt] = key.split(',').map(Number); for (const q of ALL) if (Math.abs(q - path) <= 2 && !['#', 'w'].includes(rows[row].signs[q])) { then.add(`${q},${got},0`); const i = clean.findIndex((l) => l.line.path === q && row >= l.line.from); if (!leapt && i >= 0 && rows[row].signs[q] === '.') then.add(`${q},${got | (1 << i)},1`) } }
        now = then
      }
      return ![...now].some((key) => +key.split(',')[1] === full)
    })
    if (stuck.length) out.push(`not all clean strings can be taken from path ${stuck.join(' and ')}`)
    return out
  },
}
/** From the moment `SWING` seconds before something until just after it. */
const inside = (metres: number, speed: number) => metres < SWING * speed && metres > -0.25 * speed
/** Seconds that somebody slow needs to see a place, go there and leap, and the least that it takes, with more for every path to the side. */
const EASY = 1.7, LEAST = 0.3, ASIDE = 0.2
/** The place where a leap takes the next clean string: far enough ahead for somebody slow, or else the last one that is still in time. */
function goal(s: Run): { row: number; path: number; move: 'leap' } | null {
  const { rush: r } = s, known = planAt(s), { rows } = s.level.course!, end = chooseAt(s.level, known) + 5
  const ways = r.foe!.strings!.filter((l) => l.taken < 0 && l.over === 'water').flatMap((l) => {
    const by = Math.abs(l.path - r.path), late = (row: number) => (midOf(row) - r.z) / r.speed, all: number[] = []
    for (let row = l.from; row < l.to && midOf(row) < end; row++) if (late(row) > LEAST + ASIDE * by && rows[row].signs[l.path] === '.') all.push(row)
    return all.length ? [{ row: all.find((row) => late(row) > EASY) ?? all[all.length - 1], path: l.path, move: 'leap' as const, by }] : []
  })
  const best = ways.sort((a, b) => a.by - b.by)[0]; return best ? { row: best.row, path: best.path, move: 'leap' } : null
}
/** The vine that glows as a hint: where the leap takes the next clean string. */
const glow = (s: Run): number | null => { const g = goal(s); return g ? s.level.course!.vine[g.row][g.path] ?? null : null }

export function poopRematch(course: RematchCourse, rematch: Rematch): Level {
  const level = bossLevel({ ...course, boss: 'poop', place: 'volcano', rules })
  rematches.set(level, rematch)
  return level
}

export const poop = bossLevel({
  id: 'rush-poop', boss: 'poop', place: 'volcano', number: 12, seed: 77, speed: [5.8, 6.2, 6.6], mirror: true, rules,
  way: `
.....
..... ..o..
.....
..... ..o..
.....
.....
`,
  // One clean string, then two side by side and two further apart, then two far apart and three. The puddle lies under another one each time. Every round ends with a throw over all paths.
  stages: [[`
.....
..&.. ..g..
.....
..... .g.g.
..... .g.g.
..... .g.g.
L.l.L .g.g.
..... .g.g.
..... .g.g.
...%. .g.g.
...%. .g.g.
L.L%L .g.g.
.....
lllll
.....
`], [`
.....
.....
..... gg.g.
..... gg.g.
..... gg.g.
..l.L gg.g.
..... gg.g.
..... gg.g.
..... gg.g.
..l.. gg.g.
...%. gg.g.
...%. gg.g.
.ll%l gg.g.
.....
LLLLL
.....
`, `
.....
.....
..... .ggg.
..... .ggg.
..... .ggg.
..... .ggg.
..... .ggg.
..... .ggg.
..... .ggg.
l...l .ggg.
..%.. .ggg.
..%.. .ggg.
ll%ll .ggg.
.....
lllll
.....
`], [`
.....
.....
..... gg..g
..... gg..g
..s.. gg..g
..... gg..g
..lL. gg..g
..... gg..g
..... gg..g
..LL. gg..g
....% gg..g
....% gg..g
.lll% gg..g
.....
LLLLL
.....
`, `
.....
.....
..... ggg.g
..... ggg.g
..... ggg.g
..... ggg.g
..... ggg.g
..... ggg.g
..... ggg.g
..... ggg.g
..L.. ggg.g
....% ggg.g
....% ggg.g
l.ll% ggg.g
.....
lllll
.....
`]],
})
