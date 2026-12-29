/**
 * Vine rush. He swings on by himself at one speed. A press changes his path in the same step, at any moment, also in the air, and one more
 * press changes it again from where he is. Up is a leap, down is a slide. Nothing waits for a beat: the vines are only what one sees.
 * Three queens are his lives. Each one catches him once. When the last one has gone, a golden crown can call one back.
 */
import type { BossId, Command, GameEvent, GameState, Level, MonkeyId, Move, RushState, Vec3 } from '../types.ts'
import { clamp, mix, put, smooth, vec } from '../math.ts'
import { ALL, badVine, blocked, HIGH, LOW, type Row } from './course.ts'
import { ALL_MOVES, NO_HELP, plays, queensFor, type Flag, type Start } from './help.ts'
import { met, moveDangers, placeOf, type Met } from './dangers.ts'
import { bendAt, busy, meet, paceOf, roundAt, stepFoe } from './foe.ts'
import { landed, liftAt, LOOK as LIGHT, rideAt, signFor, soars, WAVE, wayAt } from './ocean.ts'
import { diveAt, FAST, quickAt, ZIP, zipAt, zipOf, zipPath } from './river.ts'
import { bendOf, flingAt, flingFrom, HAND, heightAt, leanAt, leapAt, midOf, REACH, slopeOf, xOf, zOf } from './shape.ts'
import { doubleJump, duration, lift, protect } from './powers.ts'
import { GIFTS, SOFT } from './monkeys.ts'
import { ADAPT, CLEAN, CROWN, END, FALL, FLING, FOE, FRIEND, FRUIT, GOO, KIND, LEAP, LESSON, PATHS, SIDE, SLIDE, SPEED } from './tuning.ts'
import { mount, opened, revealed, rideHeight, rideSpeed, touchToy } from './gadgets.ts'
import { BALL, LIFT, liftFrom, ventUnder } from './volcano.ts'

type Own = {
  /** Where the way over to the new path began, and seconds since then. */
  from: number; over: number
  /** What was left of the height when a leap or a slide began. It fades at once. */
  rest: number; /** Seconds that this move has been made longer. */ longer: number
  /** A press that came too early. */
  keep: { move: 'leap' | 'slide'; left: number } | null
  /** The last danger row that he has passed, and when he last changed his path or his height. */
  passed: number; left: { path: number; time: number }; moved: number
  falling: boolean; /** Rows that the friend is ahead, and seconds that he still dashes past. */ lead: number; dash: number
  drop: Vec3; dive: Vec3; meet: Vec3; to: Vec3
  /** Seconds since the queen has set him down, and where she was then. */
  bye: number; byeFrom: Vec3; /** A crown has to come soon. */ gift: boolean; /** How many came. A boss gives only one, or he who does nothing would never lose. */ gifts: number
  /** Seconds of the last flight, or below 0. */ landing: number
  /** Rows whose lesson is over, how often each move was right in one, and how much of his speed a lesson leaves him now. */ taught: number[]; got: Record<Move, number>; hold: number
  /** When he pressed last. Whoever presses all the time gets no second chance. */ pressed: number; previous: number; mashes: boolean; savedRow: number
  /** Touched: seconds that are left for a late press, or below 0, when that was, and by what. */ late: number; since: number; by: (Met & { row: number }) | null
  /** Rows where he fell, now or in a try before, and those of this run. The share of his speed that he has, and seconds since the last fall. */ before: number[]; fell: number[]; pace: number; well: number; /** The share of it that is left now, for a place where he fell or a late press. */ brake: number
  /** The lesson at hand: its row, the button that it asked for, and seconds that he has waited. */ lessonAt: number; asked: Move | null; waits: number
  /** At a boss: seconds that the press which beats him has been asked for, and the round in which nobody answered the lesson. */ ask: number; dull: number
  /** His swipes in this run, and those to the side. */ swipes: number; asides: number; /** Hearts of the boss when this run began. */ had: number
  /** What he had at the last flag. */ at: Omit<Flag, 'misses'> | null
  /** Rapids and zip lines carry him so much faster now. */ quick: number; /** 1 while he hangs on a zip line, where he does not swing. */ rope: number; /** Where two of them cross he wants the one to this side. */ wish: { way: -1 | 1; left: number } | null
  /** Seconds since the leaves before the lens began to close, or below 0. Only at a boss. */ veil: number
}
export type Run = GameState & { rush: RushState; own: Own }

const START = -0.6
/** Whoever tries a boss again has so many rows to look around before the first round. */
const LOOK = 3
/**
 * Where a queen glides: metres before him, metres to the side of where the camera flies, and how high. They stay beside him, nearer than the vines that come,
 * and between those that pass. So no vine crosses them, and they never hide what lies ahead. `ASIDE`: the share of his way that the camera goes to the side, see CHASE.
 */
const SEATS = [{ far: -0.2, out: 4, up: 4.6 }, { far: -0.2, out: -4, up: 5.1 }, { far: 0, out: 4.05, up: 6.2 }, { far: -0.2, out: -4.1, up: 3.5 }, { far: 0, out: -4.05, up: 6.7 }] as const, ASIDE = 0.8
/** At the end the camera comes closer to him. The queens go this much farther ahead, so that they stay in the picture. */
const LAND = 5
/** So many metres before a flag it counts, so that he sees it go up. */
const FLAG = 7

/** `quick`: he goes by himself, without the first touch. `known`: at a boss he begins right at the first round. */
export function createRun(level: Level, id: MonkeyId, quick = false, { known = false, help = NO_HELP, from: back = null }: Start = {}): Run {
  const { crowns, flags, foe: boss } = level.course!, stage = boss && back ? Math.min(3, FOE.hearts - back.hearts + 1) as 1 | 2 | 3 : 1, flag = !boss && back && flags[back.flag] ? back.flag : -1
  const flagRow = flags[flag]?.row
  const from = boss && (known || back) ? roundAt(level, stage) + 0.6 - (back ? 0 : zOf(LOOK)) : flagRow === undefined ? START : zOf(flagRow) - REACH + 0.2
  const path = flagRow === undefined ? 2 : level.course!.good[flagRow]
  const rush: RushState = {
    clock: 0, z: from, speed: SPEED.from, clean: 0, path, side: xOf(path), slip: 0, free: true, move: 'swing', since: 0, up: 0, goo: 0, fling: -1, warm: false, zip: -1, high: null, lift: 0,
    queens: Array.from({ length: queensFor(help) }, () => ({ here: true, pos: vec() })), saver: null, last: false,
    crowns: crowns.map((pos) => ({ pos: { ...pos }, taken: false })), friend: FRIEND.ahead, caught: flag >= 0 ? back!.caught : 0, eaten: level.trail!.map(() => false), lesson: null, glow: null, flag,
  }
  const s: Run = {
    rush, level, time: 0, phase: quick ? 'hang' : 'ready', phaseTime: 0,
    monkey: { id, pos: vec(), vel: vec(), vine: 0, swing: 0, heading: 0, eating: 0, safe: flag >= 0 ? FALL.safe : 0, bounces: 0 },
    aim: { pull: 0, yaw: 0, pumps: 0, ready: false, base: 0, targetVine: null, landing: null, path: [] },
    bananas: back?.bananas ?? 0, peels: 0, taken: level.vines.map(() => false),
    hazards: level.hazards.map((h) => ({ id: h.id, kind: h.kind, phase: 'away', phaseTime: 0, pos: { ...h.from }, vel: vec() })),
    flying: [], queen: { pos: vec(), sees: true, catching: false },
    lastFlag: 0, hint: null, hiddenFalls: 0, stats: { hops: 0, misses: back?.misses ?? 0, bumps: 0, catches: 0, resets: 0 },
    boss: null, goals: { friends: false, bananas: false, hiddenWay: false },
    own: { from: xOf(path), over: 9, rest: 0, longer: 0, keep: null, passed: Math.floor((from - 1) / PATHS.row), left: { path, time: -9 }, moved: -9, falling: false, lead: FRIEND.ahead, dash: 0, drop: vec(), dive: vec(), meet: vec(), to: vec(), bye: 9, byeFrom: vec(), gift: false, gifts: 0, landing: -1, taught: [], got: { left: 0, right: 0, up: 0, down: 0 }, hold: 1, pressed: -9, previous: -9, mashes: false, savedRow: -1, late: -1, since: 0, by: null, before: help.falls, fell: [], pace: Math.max(ADAPT.least, 1 - ADAPT.fall * Math.min(2, help.lost)), well: 0, brake: 1, lessonAt: -1, asked: null, waits: 0, ask: 0, dull: -1, swipes: 0, asides: 0, had: back?.hearts || FOE.hearts, at: flag >= 0 ? { flag, bananas: back!.bananas, caught: back!.caught, hearts: 0 } : null, quick: 1, rope: 0, wish: null, veil: -1 },
  }
  if (level.course!.speed) rush.speed = level.course!.speed[0]
  if (level.course!.foe) meet(s, back?.hearts)
  show(s, 1 / 60); s.monkey.vel = vec(0, 0, 0)
  rush.queens.forEach((q, i) => seat(s, i, q.pos)); put(s.queen.pos, rush.queens[0].pos)
  moveDangers(s, rush.z, rush.speed, 1 / 60, [])
  return s
}

const rowsOf = (s: Run): Row[] => s.level.course!.rows
const free = (s: Run) => (s.phase === 'swing' || s.phase === 'fly') && !s.own.falling && s.own.landing < 0
/** Queens who can still catch him. */
export const livesOf = (r: RushState) => r.queens.filter((q) => q.here).length
const howLong = (s: Run, move = s.rush.move) => duration(s.rush, move, GIFTS[s.monkey.id].leap)
function enter(s: Run, phase: GameState['phase']): void { s.phase = phase; s.phaseTime = 0 }

/** Is there a path so far to the left or right? The bank is no path, and whoever presses against it stays. */
const isOpen = (s: Run, path: number) => { const row = rowsOf(s)[Math.max(0, Math.floor((s.rush.z + 1.5) / PATHS.row))] ?? rowsOf(s)[rowsOf(s).length - 1]; return path >= 0 && path < PATHS.most && signOf(s, rowsOf(s).indexOf(row), path) !== '#' }
/** What stands there for him, on the way that he is on. */
const signOf = (s: Run, row: number, path: number) => opened(s.rush, row, path) ? '.' : signFor(rowsOf(s)[row], path, wayAt(s.level.course!.ocean, s.rush.high, row))

function press(s: Run, c: Command, events: GameEvent[]): void {
  const { rush: r, own } = s
  // The first touch only starts, so that nobody loses his first leap.
  if (s.phase === 'ready' || s.phase === 'hang') { enter(s, 'swing'); if (c.type !== 'lane') return }
  if (!free(s)) { if (s.phase === 'caught' && (c.type === 'up' || c.type === 'down') && (s.level.moves ?? ALL_MOVES).includes(c.type)) own.keep = { move: c.type === 'up' ? 'leap' : 'slide', left: KIND.keep }; return }
  if (r.foe && s.level.course!.foe!.rules.takes?.(s, c)) return
  // Only what he has learned. While he learns, only what is asked for.
  own.previous = own.pressed; own.pressed = r.clock; own.swipes++; if (c.type === 'lane') own.asides++
  const move: Move = c.type === 'lane' ? (c.way < 0 ? 'left' : 'right') : c.type
  if (!(s.level.moves ?? ALL_MOVES).includes(move) || (s.level.practice && r.lesson && r.lesson.wants !== move) || (s.level.practice && !r.lesson && own.taught.length < rowsOf(s).filter((x) => x.lesson).length)) { events.push({ type: 'nope', move }); return }
  // High over the trees only the sides count.
  if ((r.fling >= 0 || soars(r.high, r.z)) && c.type !== 'lane') return
  if (c.type === 'lane') {
    if (r.zip >= 0 && !letsGo(s, c.way)) { own.wish = { way: c.way, left: ZIP.wish }; events.push({ type: 'edge', way: c.way }); return }
    if (!isOpen(s, r.path + c.way)) { events.push({ type: 'edge', way: c.way }); return }
    if (r.gadget?.chapter === 'storm' && r.gadget.push) r.gadget = { ...r.gadget, push: undefined }
    own.left = { path: r.path, time: r.clock }; r.path += c.way; r.zip = -1; own.from = r.side; own.over = 0
    events.push({ type: 'lane', way: c.way })
  } else begin(s, c.type === 'up' ? 'leap' : 'slide', events)
}
function begin(s: Run, move: 'leap' | 'slide', events: GameEvent[]): void {
  const { rush: r, own } = s
  // The same again before the end: a little too early is kept, much too early is nothing.
  const twice = move === 'leap' && r.move === 'leap' && doubleJump(r)
  if (r.move === move && !twice) { if (howLong(s) + own.longer - r.since <= KIND.keep) own.keep = { move, left: KIND.keep }; return }
  if (r.hero && !twice) r.hero.doubled = false
  // Down on a wave: he dives out of it.
  if (move === 'slide' && r.high?.on === 'wave' && !r.high.whole) r.high.to = Math.min(r.high.to, r.z)
  own.rest = r.up - r.lift; r.goo = 0; own.longer = 0; own.keep = null; own.moved = r.clock; r.move = move; r.since = 0
  events.push({ type: move })
}

export function stepRun(s: Run, commands: readonly Command[], dt: number): GameEvent[] {
  const events: GameEvent[] = [], { rush: r, own, monkey } = s
  s.time += dt; s.phaseTime += dt; if (s.phase === 'swing' || s.phase === 'fly' || s.phase === 'caught') r.clock += dt
  monkey.eating = Math.max(0, monkey.eating - dt / 1.6)
  for (const c of commands) if (c.type === 'lane' || c.type === 'up' || c.type === 'down') press(s, c, events)
  const n = rowsOf(s).length
  const [slow, fast] = s.level.course!.speed ?? [SPEED.from, SPEED.to], pace = r.foe ? (s.phase === 'bossWon' ? 2.6 : paceOf(s) * own.pace) : mix(slow, fast, clamp(r.z / zOf(n), 0, 1)) * own.pace
  r.speed += (pace * own.quick * (1 + SPEED.clean * r.clean) - r.speed) * (1 - Math.exp(-2 * dt))
  switch (s.phase) {
    case 'ready': break
    case 'hang': if (s.phaseTime > 0.5) enter(s, 'swing'); break
    case 'swing': case 'fly': if (own.falling) tumble(s, dt, events); else if (own.landing >= 0) land(s, dt, events); else go(s, dt, events); break
    case 'caught': carry(s, dt, events); break
    case 'bossWon': r.z += r.speed * dt; r.since += dt; r.slip = 0; r.up *= Math.exp(-6 * dt); show(s, dt); if (s.phaseTime > FOE.bow) { s.goals.friends = true; s.goals.hiddenWay = s.stats.misses === 0; enter(s, 'won'); events.push({ type: 'won' }) } break
    case 'splash': if (s.phaseTime > FALL.splash && s.phaseTime - dt <= FALL.splash) events.push({ type: 'lost' }); break
    case 'arrive': if (s.phaseTime > END.dance) { enter(s, 'won'); events.push({ type: 'won' }) } break
  }
  r.free = !own.falling && own.landing < 0 && s.phase !== 'caught' && s.phase !== 'splash' && s.phase !== 'arrive' && s.phase !== 'won'
  if (r.foe) stepFoe(s, free(s), dt, events)
  moveDangers(s, r.z, r.speed, dt, events, own.late >= 0 ? own.by?.hazard : null)
  watch(s, dt); friend(s, dt, events)
  return events
}

/** On along the way, over to the path that he wants, up or down. */
function go(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r, own, monkey } = s, n = rowsOf(s).length, was = r.side
  monkey.safe = Math.max(0, monkey.safe - dt)
  const before = r.z; learn(s, dt, events); adapt(s, dt); r.z += stride(s) * dt; smash(s, before, events); r.since += dt; own.over += dt
  if (s.level.course!.gadgets) {
    const echo = touchToy(s, before, events)
    if (echo) begin(s, echo, events)
  }
  const pad = r.fling < 0 ? s.level.course!.pads.find((row) => r.z >= flingFrom(row) && r.z < midOf(row)) : undefined, vent = r.fling < 0 && own.over > 0.1 ? ventUnder(s.level.course!.volcano, r.z, r.path) : undefined
  if (pad !== undefined || vent) { r.fling = vent ? (r.z - liftFrom(vent.row)) / LIFT.far : 0; r.warm = !!vent; r.move = 'swing'; r.since = 0; own.rest = own.longer = 0; own.keep = null }
  if (r.fling >= 0) { const before = r.fling; r.fling += (stride(s) * dt) / (r.warm ? LIFT.far : FLING.far); if (before < FLING.low && r.fling >= FLING.low) events.push({ type: r.warm ? 'lift' : falling(s) ? 'dive' : 'fling' }); if (r.fling >= 1) { r.fling = -1; r.warm = false } }
  const k = Math.min(1, own.over / GIFTS[monkey.id].aside); if (r.zip < 0) r.side = mix(own.from, xOf(r.path), 1 - (1 - k) ** 2); carried(s, dt, events); r.slip = (r.side - was) / dt
  if (own.keep && (own.keep.left -= dt) < 0) own.keep = null
  if (r.move !== 'swing') {
    // In the magnetic field he can change height at any time. He hangs
    // at the top or bottom of the arc until he leaves the rails.
    if (r.gadget?.chapter === 'comet') r.since = Math.min(r.since, howLong(s) / 2)
    const long = howLong(s), left = long + own.longer - r.since
    // It would end just before a danger that needs it: then it lasts a little longer.
    const extra = r.gadget?.chapter === 'silk' ? 0.5 : 0
    if (left < 0.17 && own.longer < KIND.longer + extra && needs(s, r.move)) own.longer += dt
    if (r.since >= long + own.longer) { const { keep } = own; r.move = 'swing'; own.rest = r.up - r.lift; r.since = 0; if (keep) begin(s, keep.move, events) }
  }
  // The time that was added is spent at the top of the leap, or at the bottom of the slide.
  const long = howLong(s), t = r.since < long - 0.17 ? r.since : Math.max(long - 0.17, r.since - own.longer)
  const boost = r.hero?.doubled ? 1.28 : 1
  const want = r.move === 'leap' ? GIFTS[monkey.id].high * boost * leapAt(Math.min(1, t / long))
    : r.move === 'slide' ? -SLIDE.deep * Math.min(1 - (1 - Math.min(1, t / SLIDE.down)) ** 2, (long - t) / SLIDE.back)
    : r.hero ? lift(r, row => signOf(s, row, r.path)) : 0
  if (slides(s, dt)) { if (monkey.safe === 0 && !(r.foe && busy(s))) { fall(s, null, true, events); return } }
  own.rope += ((r.zip >= 0 ? 1 : 0) - own.rope) * (1 - Math.exp(-14 * dt))
  rises(s, dt, events); own.rest *= Math.exp(-22 * dt)
  r.up = want + own.rest + r.lift - goo(r) + own.rope * (FAST.high - heightAt(r.z)) + (r.fling < 0 ? 0 : r.warm ? LIFT.high * flingAt(r.fling) : falling(s) ? diveAt(r.fling) : flingAt(r.fling)) + (r.foe ? s.level.course!.foe!.rules.lift?.(s) ?? 0 : 0)
  if (r.gadget) r.up = rideHeight(r)
  if (!r.foe && r.z > zOf(n) - 0.4) { own.landing = 0; put(own.drop, placeOf(r.z, r.side, heightAt(r.z) + r.up)); monkey.vine = null; monkey.swing = r.slip = 0; enter(s, 'fly'); return }
  show(s, dt, events); if (r.move === 'swing' && own.keep) begin(s, own.keep.move, events)
  eat(s, monkey.vine === null ? monkey.pos : placeOf(r.z, r.side, heightAt(r.z) + r.up), events)
  const hit = monkey.safe > 0 || r.fling >= 0 || soars(r.high, r.z) || (r.foe && busy(s)) ? null : met(s, r.side, r.z, r.up - r.lift)
  if (hit && !s.level.practice) {
    if (GIFTS[monkey.id].soft.includes(hit.sign)) { monkey.safe = SOFT; monkey.bounces++; bumped(s, hit.hazard, events) }
    else if (own.late < 0 && r.hero && guard(s, hit, events)) { monkey.safe = SOFT }
    else if (own.late < 0) {
      // A dodge can start before contact while the body is still in the way.
      // Judge the quiet spell before that swipe, just as for one a frame late.
      const starting = r.clock - own.pressed <= KIND.starting
      own.late = KIND.late
      own.since = starting ? own.pressed : r.clock
      own.mashes = own.since - (starting ? own.previous : own.pressed) < KIND.calm
      own.by = { ...hit, row: hit.sign === '-' ? Math.round(r.z / PATHS.row) : Math.floor(r.z / PATHS.row) }
    }
  }
  if (own.late >= 0 && saved(s, dt, events)) return
  pass(s, events)
  const { flags } = s.level.course!, next = flags[r.flag + 1]; // Whoever has only watched so far gets it with his first swipes, also when it lies behind him.
  if (next && r.z >= zOf(next.row) - FLAG && plays(s)) { r.flag++; own.at = { flag: r.flag, bananas: s.bananas, caught: r.caught, hearts: 0 }; events.push({ type: 'flag', flag: r.flag }) }
}
function guard(s: Run, hit: Met, events: GameEvent[]) {
  const help = protect(s.rush, hit)
  if (!help) return false
  if (help === 'fruit') { gain(s, 3, events); s.monkey.eating = 1 }
  events.push({ type: 'near' })
  return true
}
/** Metres per second that he really makes: a lesson, a late press and a place where he fell before make him slower. */
const stride = (s: Run) => s.rush.speed * s.own.hold * s.own.brake
/** He has touched something, and the way is slow for a moment: the right press still counts. True: it did not come, and he falls. */
function saved(s: Run, dt: number, events: GameEvent[]): boolean {
  const { rush: r, own } = s, { sign, hazard, row } = own.by!, late = !own.mashes && (own.moved >= own.since || own.left.time >= own.since)
  if (late && (own.left.time >= own.since ? signOf(s, row, r.path) === '.' : (r.move === 'leap' && (LOW.has(sign) || badVine(sign) || sign === 'g')) || (r.move === 'slide' && (HIGH.has(sign) || sign === 'g')))) { own.late = -1; own.by = null; own.savedRow = row; s.monkey.safe = Math.max(s.monkey.safe, KIND.saved); events.push({ type: 'near' }); return false }
  if ((own.late -= dt) >= 0) return false
  own.late = -1; own.by = null; fall(s, hazard, sign === '-', events); return true
}
/** The button that helps in this row, from where he is. Null: nothing stands there on his path, or nothing helps. */
export function helps(s: Run, row: number): Move | null {
  const { course } = s.level, signs = rowsOf(s)[row] && ALL.map((p) => signOf(s, row, p)!), sign = signs?.[s.rush.path], good = course!.good[row]; if (!signs || !sign || sign === '.' || sign === '#') return null
  const moves = s.level.moves ?? ALL_MOVES
  const path = s.rush.path
  const gaps = ALL.filter(p => signs[p] === '.' && moves.includes(p < path ? 'left' : 'right') &&
    !ALL.some(q => signs[q] === '#' && (q - path) * (q - p) < 0))
  gaps.sort((a, b) => Math.abs(a - path) - Math.abs(b - path) || Math.abs(a - good) - Math.abs(b - good))
  const gap = gaps[0]
  if (gap === undefined || Math.abs(gap - path) > 1) {
    if (moves.includes('up') && (LOW.has(sign) || badVine(sign) || sign === 'g')) return 'up'
    if (moves.includes('down') && HIGH.has(sign)) return 'down'
  }
  return gap === undefined ? null : gap < path ? 'left' : 'right'
}
const didIt = (s: Run, move: Move | null) => (move === 'up' && s.rush.move === 'leap') || (move === 'down' && s.rush.move === 'slide')
/** Nobody is told: slower after a fall and slowly back again, and help where he fell before. */
function adapt(s: Run, dt: number): void {
  const { rush: r, own } = s; own.well += dt
  if (own.well > ADAPT.rest) own.pace = Math.min(1, own.pace + ADAPT.back * dt)
  let want = own.late >= 0 ? KIND.slow : 1; r.glow = r.lesson && (r.lesson.waiting || midOf(own.lessonAt) - r.z < 6) ? r.lesson.wants : null
  const from = Math.floor(r.z / PATHS.row)
  for (const row of [from, from + 1, from + 2]) {
    const far = (badVine(signOf(s, row, r.path)) ? zOf(row) : midOf(row)) - r.z
    if (r.hero?.id === 'clock' && far > 0 && far < r.speed && helps(s, row)) {
      r.hero.pulse = r.clock
      want = Math.min(want, .68)
    }
    if (far < 0 || far > ADAPT.ahead * r.speed || !(own.before.includes(row) || own.fell.includes(row))) continue
    const move = helps(s, row); if (move === null || didIt(s, move)) continue
    want = Math.min(want, ADAPT.slow); r.glow ??= move; break
  }
  // The key of a boss turns: the press that beats him.
  if (r.foe) {
    const { rules } = s.level.course!.foe!, now = r.foe.ride >= 0 ? rules.now(s) : null; own.ask = now ? own.ask + dt : 0
    if (now && !r.foe.puzzle) r.glow ??= now.type === 'lane' ? (now.way < 0 ? 'left' : 'right') : now.type
    if (rules.patient && own.ask > rules.patient.after) want = Math.min(want, rules.patient.slow)
  }
  own.brake += (want - own.brake) * (1 - Math.exp((own.late >= 0 ? -40 : -8) * dt))
}
/** Metres that the goo has let him down. Slowly at first. */
const goo = (r: RushState) => GOO.deep * r.goo ** 1.5
/** He holds a slippery vine and slides down on it. True at its end. A leap, or another path, and he is off it. */
function slides(s: Run, dt: number): boolean {
  const { rush: r, own, monkey } = s, row = Math.round(r.z / PATHS.row), on = monkey.vine !== null && r.move !== 'leap' && rowsOf(s)[row]?.signs[r.path] === 's' && s.level.course!.vine[row][r.path] === monkey.vine
  if (!on) { if (r.goo > 0) { own.rest -= goo(r); r.goo = 0 } return false }
  r.goo = Math.min(1, r.goo + (stride(s) * dt) / GOO.far); return r.goo === 1
}
/** The great ball ahead of him goes through a wall, or a small one bounces off. */
function smash(s: Run, before: number, events: GameEvent[]): void {
  const { rollers, small } = s.level.course!.volcano, reached = (row: number) => before + BALL.ahead < midOf(row) && s.rush.z + BALL.ahead >= midOf(row)
  for (const w of rollers.flatMap((x) => x.walls)) if (reached(w.row)) events.push({ type: 'smash', great: true, pos: placeOf(midOf(w.row), xOf(w.path), 1.6) })
  for (const w of small) if (reached(w.row)) events.push({ type: 'smash', great: false, pos: placeOf(midOf(w.row) - 1, xOf(w.path), 0.9) })
}
/** On a zip line over rocks he holds on: a press to the side lets go only where he can go on. */
const letsGo = (s: Run, way: -1 | 1): boolean => { const row = Math.floor((s.rush.z + 1) / PATHS.row); return [row, row + 1].every((i) => !blocked(rowsOf(s)[i]?.signs[s.rush.path + way])) }
/** Is this flight one down a waterfall? */
const falling = (s: Run) => s.level.course!.river.falls.some((row) => s.rush.z >= flingFrom(row) - 0.5 && s.rush.z < flingFrom(row) + FLING.far + 0.5)
/** What carries him in a river: a zip line takes him along, and rapids make him faster. */
function carried(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r, own } = s, { river } = s.level.course!, was = own.quick
  if (river.zips.length) {
    let on = zipOf(river, r.z, r.path, r.side, r.zip)
    if (own.wish && (own.wish.left -= dt) < 0) own.wish = null
    if (own.wish && on >= 0) { const { way } = own.wish, other = river.zips.findIndex((q, i) => { const x = zipAt(q, r.z); return i !== on && x !== null && Math.abs(x - r.side) < 0.6 && Math.sign(q.paths[q.paths.length - 1] - q.paths[0]) === way }); if (other >= 0) { on = other; own.wish = null } }
    if (on >= 0 && r.zip < 0) events.push({ type: 'zip' })
    // Where it lets go he is right on the path.
    if (on !== r.zip) { own.from = r.side; own.over = 0 } r.zip = on
    if (on >= 0) { r.path = zipPath(river.zips[on], r.z); r.side = mix(own.from, zipAt(river.zips[on], r.z)!, Math.min(1, own.over / SIDE.time)) }
  }
  own.quick = rideSpeed(r.gadget) ?? (r.zip >= 0 ? FAST.zip : r.warm ? LIFT.fast : quickAt(river, r.z, r.path)); if (own.quick === FAST.rapids && was !== FAST.rapids) events.push({ type: 'rapids' })
}
/** A wave or a jellyfish takes him up, holds him, and sets him down again. */
function rises(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r, own } = s, { ocean } = s.level.course!
  const next = !r.high || (r.high.on === 'wave' && r.z > r.high.to - 1) ? rideAt(ocean, r.z, r.path, r.move === 'leap') : null
  if (next && next.row !== r.high?.row) {
    // From one wave to the next one he stays up. Nothing jumps: `rest` takes over what is missing.
    if (r.high) next.from -= 4
    if (next.on === 'sky') { own.rest = r.up; own.keep = null; r.move = 'swing'; r.since = own.longer = 0 } else own.rest += r.lift - liftAt(next, r.z)
    r.high = next
    events.push(next.on === 'sky' ? { type: 'jelly', whale: next.whole } : { type: 'surf', giant: next.whole })
  }
  const was = r.z - stride(s) * dt, passes = (z: number) => was < z && r.z >= z
  if (!r.high && ocean.highs.some((h) => h.on === 'wave' && !h.whole && passes(midOf(h.row) + WAVE.reach[1]))) events.push({ type: 'foam' })
  if (ocean.nights.some((n) => n.looks.some((row) => passes(zOf(row) + LIGHT.from)))) events.push({ type: 'beam' })
  if (r.high && landed(r.high, r.z)) r.high = null
  r.lift = r.high ? liftAt(r.high, r.z) : 0
}
/** After a rescue or restart, wait at the next danger until play has begun.
 * A single opening swipe must not let the queens finish the course alone. */
const sleeps = (s: Run) => !s.level.practice && (s.own.fell.length > 0 || s.own.at !== null) && !plays(s)
/** A lesson: before this row the way stands still until the right press comes, and then it goes on at once. */
function learn(s: Run, dt: number, events: GameEvent[]): void {
  if (s.rush.foe) { drill(s, dt); return }
  const { rush: r, own } = s, rows = rowsOf(s), row = Math.floor(r.z / PATHS.row), spot = (i: number) => (rows[i] && badVine(signOf(s, i, r.path)) ? zOf(i) : midOf(i)), at = [row, row + 1, row + 2].find((i) => (rows[i]?.lesson || (sleeps(s) && helps(s, i) !== null)) && !own.taught.includes(i) && spot(i) > r.z) ?? -1, far = spot(at) - r.z
  let want = 1
  if (at < 0 || far > LESSON.near) r.lesson = null
  else {
    const asks = rows[at].lesson ?? 'any', sign = rows[at].signs[r.path], wants = asks === 'any' ? helps(s, at) : sign === '.' && (asks === 'left' || asks === 'right') ? null : asks, half = (r.speed * LEAP.time) / 2
    if (own.lessonAt !== at) { own.lessonAt = at; own.asked = wants; own.waits = 0 }
    // Beside the danger already, or in the right move at the right time: it is done.
    const done = wants === null || (didIt(s, wants) && far < half * 2)
    if (done) {
      own.taught.push(at); const move = own.asked; r.lesson = null
      if (move) { own.got[move]++; events.push({ type: 'learned', move, got: own.got[move], of: Math.max(own.got[move], rows.filter((x) => x.lesson === move).length) }) }
    } else {
      own.asked = wants; const stop = wants === 'up' || wants === 'down' ? half : LESSON.aside; want = clamp((far - stop) / LESSON.soft, 0, 1); if (want < 0.12) want = far - stop < 0.05 ? 0 : 0.12
      const waiting = want < 0.2; if (waiting) own.waits += dt
      r.lesson = { wants, got: own.got[wants], of: Math.max(own.got[wants] + 1, rows.filter((x) => x.lesson === wants).length), waiting, waits: own.waits }
    }
  }
  own.hold = want === 1 && own.hold < 1 ? own.hold + (1 - own.hold) * (1 - Math.exp(-14 * dt)) : Math.min(own.hold, want) + (want > own.hold ? (want - own.hold) * (1 - Math.exp(-14 * dt)) : 0)
}
/** The same at a boss, in his first round: what beats him, step by step. Whoever only watches is not waited for all day. */
function drill(s: Run, dt: number): void {
  const { rush: r, own } = s, foe = r.foe!, ask = foe.hearts === FOE.hearts && foe.round < FOE.drills && foe.struck < 0 && own.dull !== foe.round ? s.level.course!.foe!.rules.teach?.(s) ?? null : null
  if (!ask) { r.lesson = null; own.waits = 0; own.hold += (1 - own.hold) * (1 - Math.exp(-14 * dt)); return }
  if (own.asked !== ask.wants) { own.asked = ask.wants; own.waits = 0 }
  own.hold += (clamp(ask.far / LESSON.soft, 0, 1) - own.hold) * (1 - Math.exp(-14 * dt)); const waiting = own.hold < 0.2; if (waiting) own.waits += dt
  if (own.waits > FOE.patience) own.dull = foe.round
  r.lesson = { wants: ask.wants, got: ask.step, of: ask.of, waiting, waits: own.waits }
}
/** Is there something right before him, or under him, that this move is good for? */
function needs(s: Run, move: 'leap' | 'slide'): boolean {
  const { rush: r } = s, kind = move === 'leap' ? LOW : HIGH
  for (const i of [Math.floor(r.z / PATHS.row), Math.floor(r.z / PATHS.row) + 1]) {
    const sign = signOf(s, i, r.path), far = (badVine(sign) ? zOf(i) : midOf(i)) - r.z
    if (sign && (kind.has(sign) || sign === 'g' || (badVine(sign) && move === 'leap')) && far > -0.9 && far < KIND.ahead) return true
  }
  return false
}
/** What one sees: he holds the next vine of his path whenever he is near enough. `pos` is then his hand, and in the air the middle of his body. */
function show(s: Run, dt: number, events?: GameEvent[]): void {
  const { rush: r, monkey } = s, row = Math.round(r.z / PATHS.row), far = r.z - zOf(row), before = { ...monkey.pos }, held = monkey.vine
  const { vine: main, ocean } = s.level.course!, table = r.high?.on === 'sky' ? ocean.sky : main
  let vine = !mount(s.level.course?.gadgets, r) && r.up - r.lift < 0.25 && r.high?.on !== 'wave' && !soars(r.high, r.z) && Math.abs(r.side - xOf(r.path)) < SIDE.under * PATHS.wide && Math.abs(far) <= REACH ? table[row]?.[r.path] ?? null : null
  const y = heightAt(r.z) + r.up, handle = r.zip >= 0 && r.move !== 'leap' ? s.level.course!.river.zips[r.zip].vine : null; let turned = 0
  if (handle !== null) { monkey.swing = -0.25; put(monkey.pos, placeOf(r.z, r.side, y + HAND)) } else if (vine !== null) {
    // While the way waits for him he swings on the spot.
    const lean = leanAt(far + 0.4 * Math.sin(s.time * 3) * (1 - s.own.hold)); monkey.swing = lean
    monkey.pos.z = zOf(row) + PATHS.vine * Math.sin(lean); monkey.pos.y = PATHS.top - PATHS.vine * Math.cos(lean) + r.up; monkey.pos.x = r.side + bendOf(monkey.pos.z)
  } else { monkey.swing = 0; put(monkey.pos, placeOf(r.z, r.side, y)); turned = clamp(r.slip * 0.03, -0.5, 0.5) }
  if (handle !== null) vine = handle
  if (vine !== null && vine !== held && events) { events.push({ type: 'grab', vine, clean: true }) }
  monkey.vine = vine; if (s.phase === 'swing' || s.phase === 'fly') { if ((vine === null) !== (s.phase === 'fly')) enter(s, vine === null ? 'fly' : 'swing') }
  monkey.heading += (Math.atan(slopeOf(r.z)) + turned - monkey.heading) * Math.min(1, 16 * dt)
  if (held === vine) { monkey.vel.x = (monkey.pos.x - before.x) / dt; monkey.vel.y = (monkey.pos.y - before.y) / dt }
  else { monkey.vel.x = r.slip; monkey.vel.y = r.move === 'leap' ? 5 : 0 }
  monkey.vel.z = r.speed
}

/** Each row with a danger that he has behind him makes him a little cleaner, and a close one more. */
function pass(s: Run, events: GameEvent[]): void {
  const { rush: r, own } = s, row = Math.floor((r.z - TOUCHED) / PATHS.row); if (row <= own.passed) return
  own.passed = row; s.stats.hops++
  const signs = rowsOf(s)[row] ? ALL.map((p) => signOf(s, row, p)!) : []; if (!signs.some((x) => x !== '.' && x !== '#')) return
  r.clean = Math.min(1, r.clean + CLEAN.pass)
  const here = signs[r.path], left = signs[own.left.path], dodged = own.left.path !== r.path && left !== '.' && left !== '#' && r.clock - own.left.time < CLEAN.close + PATHS.row / 2 / r.speed, jumped = here !== '.' && r.clock - own.moved < CLEAN.close
  if (r.hero?.id === 'bee' && (dodged || jumped) && own.late < 0) { r.hero.pulse = r.clock; gain(s, 2, events) }
  if (dodged || jumped) {
    r.clean = Math.min(1, r.clean + CLEAN.near)
    if (own.savedRow !== row) events.push({ type: 'near' })
  }
  own.savedRow = -1
}
/** So far behind the first vine of a row its danger is over. */
const TOUCHED = PATHS.row / 2 + 0.7

function eat(s: Run, at: Vec3, events: GameEvent[]): void {
  const { rush: r, own } = s, /* At a boss with strings he must be able to leave one, so there he reaches no farther than the others. */ arms = r.foe?.strings ? FRUIT.near : GIFTS[s.monkey.id].arms
  const reach = r.hero?.id === 'pirate' && r.move === 'leap' ? Math.max(arms, 3.3) : arms
  s.level.trail!.forEach((p, i) => {
    if (r.eaten[i] || Math.abs(p.z - at.z) > FRUIT.near || ((p.x - at.x) / reach) ** 2 + ((p.y - at.y) ** 2 + (p.z - at.z) ** 2) / FRUIT.near ** 2 > 1) return
    if (!revealed(s.level.course?.gadgets, r, p)) return
    r.eaten[i] = true; gain(s, 1, events); if (s.monkey.eating === 0) s.monkey.eating = 1
  })
  for (const c of r.crowns) {
    if (c.taken || Math.hypot(c.pos.x - at.x, c.pos.y - at.y, c.pos.z - at.z) > (r.hero?.id === 'scout' ? 3.18 : CROWN.near)) continue
    if (r.hero?.id === 'scout') r.hero.pulse = r.clock
    c.taken = true; const i = r.queens.findIndex((q, k) => !q.here && k !== r.saver)
    if (i < 0) gain(s, CROWN.gift, events); else { r.queens[i].here = true; r.last = false; s.queen.sees = true; const { pos } = r.queens[i]; seat(s, i, pos); pos.y += 7 }
    own.gift = own.gift && i < 0; events.push({ type: 'crown', back: i >= 0 })
  }
}
function gain(s: Run, n: number, events: GameEvent[]): void { s.bananas += n; s.goals.bananas = s.bananas >= s.level.bananaGoal; events.push({ type: 'snack', bananas: s.bananas }) }

/** Hit, or no vine there. */
function fall(s: Run, hazard: number | null, gap: boolean, events: GameEvent[]): void {
  const { rush: r, own, monkey } = s
  r.gadget = undefined
  own.fell.push(gap ? Math.round(r.z / PATHS.row) : Math.floor(r.z / PATHS.row)); own.pace = Math.max(ADAPT.least, own.pace - ADAPT.fall); own.well = 0; r.glow = null
  put(monkey.pos, placeOf(r.z, r.side, heightAt(r.z) + r.up)); monkey.vine = null; monkey.swing = 0; r.goo = 0; own.falling = true; own.keep = null; r.move = 'swing'; r.slip = 0
  monkey.vel = gap ? vec(0, -2, 5) : vec(0, 3.5, -1.5); enter(s, 'fly')
  if (!gap) bumped(s, hazard, events)
}
function bumped(s: Run, hazard: number | null, events: GameEvent[]): void { s.stats.bumps++; events.push(hazard !== null && hazard >= 0 ? { type: 'bump', hazard } : { type: 'wall', pos: { ...s.monkey.pos } }) }
function tumble(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r, own, monkey, queen } = s
  monkey.vel.y -= 17 * dt; monkey.pos.x += monkey.vel.x * dt; monkey.pos.y += monkey.vel.y * dt; monkey.pos.z += monkey.vel.z * dt; s.goals.hiddenWay = false
  if (s.phaseTime < FALL.tumble) return
  const i = r.queens.map((q) => q.here).lastIndexOf(true)
  if (s.phaseTime - dt < FALL.tumble) { s.stats.misses++; r.clean = 0; own.lead = Math.min(FRIEND.most, own.lead + FRIEND.fall); events.push({ type: 'fall', seen: i >= 0 }) }
  if (i < 0) {
    if (monkey.pos.y > 0.1) return
    monkey.pos.y = 0; put(monkey.vel, vec()); s.stats.resets++; enter(s, 'splash'); events.push({ type: 'splash', pos: { ...monkey.pos }, water: true })
    return
  }
  // The last one in the row dives. From now on her crown is gone.
  r.saver = i; r.queens[i].here = false; own.bye = -1; queen.catching = true; put(queen.pos, r.queens[i].pos)
  put(own.drop, monkey.pos); put(own.dive, queen.pos); put(own.meet, monkey.pos); own.meet.y = Math.max(0.9, monkey.pos.y - 0.9); own.meet.z += 0.6
  r.zip = -1; r.warm = false; if (r.foe) r.foe.ride = -1
  const next = haven(s); r.z = next.z; r.path = next.path; r.side = own.from = xOf(next.path); own.rest = 0; r.since = 0; own.over = 9; if (r.high && r.z > r.high.to) r.high = null; r.up = r.lift = r.high ? liftAt(r.high, r.z) : 0; put(own.to, placeOf(r.z, r.side, heightAt(r.z) + r.up))
  enter(s, 'caught')
}
/** Where she sets him down: a little way on, on the path that stays free the longest. */
function haven(s: Run): { z: number; path: number } {
  const { rush: r } = s, rows = rowsOf(s), row = Math.min(rows.length - 1, Math.floor(r.z / PATHS.row) + 1), z = zOf(row) - REACH + 0.2
  const room = (p: number): number => { const here = signOf(s, row, p); if (blocked(here) || badVine(here)) return -1; let n = 0; while (n < 4 && rows[row + n] && signOf(s, row + n, p) === '.') n++; return n + (p === s.level.course!.good[row] ? 0.6 : 0) - 0.2 * Math.abs(p - r.path) }
  return { z: Math.max(z, r.z + 0.5), path: ALL.reduce((a, b) => (room(b) > room(a) ? b : a)) }
}
/** She dives under him, carries him on to a free path, sets him down, waves, and flies off. */
function carry(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r, own, monkey, queen } = s, t = s.phaseTime, { to } = own
  if (own.keep && (own.keep.left -= dt) < 0) own.keep = null
  if (t < FALL.dive) {
    const k = t / FALL.dive
    for (const a of ['x', 'y', 'z'] as const) { monkey.pos[a] = mix(own.drop[a], own.meet[a], 1 - (1 - k) ** 2); queen.pos[a] = mix(own.dive[a], own.meet[a] - (a === 'y' ? 0.3 : 0), smooth(0, 1, k)) }
    monkey.vel.z = 0; return
  }
  if (t - dt < FALL.dive) { s.stats.catches++; events.push({ type: 'catch' }) }
  const k = Math.min(1, (t - FALL.dive) / FALL.carry), e = k * k * (3 - 2 * k), z = monkey.pos.z
  monkey.pos.x = mix(own.meet.x, to.x, e); monkey.pos.z = mix(own.meet.z, to.z, e); monkey.pos.y = mix(own.meet.y, to.y, e) + 0.7 * Math.sin(Math.PI * k); monkey.vel.z = (monkey.pos.z - z) / dt
  put(queen.pos, monkey.pos); queen.pos.y -= 0.3; monkey.heading += (Math.atan(slopeOf(monkey.pos.z)) - monkey.heading) * Math.min(1, 8 * dt)
  if (k < 1) return
  queen.catching = false; own.falling = false; own.bye = 0; put(own.byeFrom, queen.pos); monkey.safe = FALL.safe; own.passed = Math.floor(r.z / PATHS.row); r.speed = (r.foe ? paceOf(s) : (s.level.course!.speed ?? [SPEED.from])[0]) * own.pace
  enter(s, 'swing'); show(s, dt); events.push({ type: 'grab', vine: monkey.vine ?? 0, clean: false })
  if (livesOf(r) > 0) return
  r.last = true; queen.sees = false; own.gift = !r.foe || own.gifts++ < 1; events.push({ type: 'last' })
}

/** The place where a queen glides now. */
function seat(s: Run, i: number, into: Vec3): void {
  const { far: near, out, up } = SEATS[i % SEATS.length], far = near + (s.phase === 'arrive' || s.phase === 'won' ? LAND : 0), { z, side } = s.rush, turn = Math.atan((bendOf(z + 16) - bendOf(z - 2)) / 18), x = bendOf(z) + side * ASIDE, sway = 0.18 * Math.sin(s.time * 0.9 + i * 2)
  into.x = x + Math.sin(turn) * far + Math.cos(turn) * (out + sway); into.y = up + s.rush.lift * 0.9 + 0.12 * Math.sin(s.time * 1.3 + i * 2); into.z = z + Math.cos(turn) * far - Math.sin(turn) * (out + sway)
}
const goal = vec()
function watch(s: Run, dt: number): void {
  const { rush: r, own, queen } = s, k = 1 - Math.exp(-6.5 * dt), drift = s.phase === 'swing' || s.phase === 'fly' ? r.speed * dt : 0
  r.queens.forEach((q, i) => { if (!q.here) return; seat(s, i, goal); q.pos.z += own.falling ? 0 : drift; q.pos.x += (goal.x - q.pos.x) * k; q.pos.y += (goal.y - q.pos.y) * k; q.pos.z += (goal.z - q.pos.z) * k })
  if (r.saver !== null) {
    put(r.queens[r.saver].pos, queen.pos)
    if (queen.catching) return
    // She stays beside him for a moment and waves. Then she goes up and away.
    own.bye += dt; const t = own.bye, up = Math.max(0, t - 0.55); queen.pos.x += (1.9 * dt) * (own.byeFrom.x > bendOf(own.byeFrom.z) ? 1 : -1); queen.pos.z += drift * (up > 0 ? 1.25 : 0.96) + dt * 1.6; queen.pos.y += dt * (1.1 + 9 * up)
    if (t > FALL.leave) r.saver = null
    return
  }
  // The scene looks at one queen for her light and for his eyes: the nearest one.
  const i = r.queens.findIndex((q) => q.here); if (i >= 0) put(queen.pos, r.queens[i].pos)
  // The last queen has gone. After a while a crown hangs on a path beside the good one.
  if (own.gift && free(s) && s.monkey.safe < 0.4) { const at = giftAt(s); own.gift = !!r.foe && !at; if (at) r.crowns.push({ pos: at, taken: false }) }
}
function giftAt(s: Run): Vec3 | null {
  // At a boss it must hang on this bend.
  const rows = rowsOf(s), { good } = s.level.course!, first = Math.floor(s.rush.z / PATHS.row) + CROWN.after, last = s.rush.foe ? bendAt(s).to - 1 : rows.length - 2
  for (let row = first; row < Math.min(last, first + 8); row++) for (const p of [good[row] - 1, good[row] + 1, good[row]]) {
    const now = rows[row].signs[p], then = rows[row + 1].signs[p], was = rows[row - 1].signs[p]
    if (now === '.' && !blocked(was) && was !== '-' && then !== undefined && !badVine(then) && !blocked(then)) return placeOf(midOf(row), xOf(p), heightAt(midOf(row)) + 0.4)
  }
  return null
}

/** The last flight ends on the grass, beside the friends. */
function land(s: Run, dt: number, events: GameEvent[]): void {
  const { monkey, own, level: { goal: to } } = s, k = Math.min(1, (own.landing += dt) / END.fly)
  monkey.pos.x = mix(own.drop.x, to.x, k); monkey.pos.z = mix(own.drop.z, to.z - 0.6, k); monkey.pos.y = mix(own.drop.y, to.y + 0.6, k) + 7 * k * (1 - k); monkey.vel.y = 6 - 12 * k
  if (k < 1) return
  s.goals.friends = true; s.goals.hiddenWay = s.stats.misses === 0
  enter(s, 'arrive'); events.push({ type: 'arrive' })
}

/** The friend goes on ahead. The cleaner the player, the faster the gap closes. A touch, and the next one comes past from behind. */
function friend(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r, own } = s
  if (s.phase === 'ready' || r.caught === FRIEND.all || r.foe) return
  if (own.dash > 0) { own.dash = Math.max(0, own.dash - dt); own.lead += (FRIEND.ahead - FRIEND.past) * (dt / FRIEND.dash) } else if (free(s)) {
    own.lead = Math.min(FRIEND.most, own.lead + mix(FRIEND.flees, -FRIEND.closes * s.level.course!.chase, r.clean) * dt)
    // The rapids are the short way: there he gets nearer.
    if (r.gadget?.chapter === 'turbo') own.lead -= (own.quick - 1) * r.speed * dt / PATHS.row
    if (own.quick === FAST.rapids) own.lead -= ((FAST.rapids - 1) * r.speed * dt) / PATHS.row
    if (own.lead <= FRIEND.touch) {
      s.bananas += FRIEND.gift; events.push({ type: 'tag', friend: r.caught }, { type: 'snack', bananas: s.bananas })
      r.caught++; own.lead = FRIEND.past; own.dash = FRIEND.dash
    }
  }
  r.friend = Math.min(rowsOf(s).length, r.z / PATHS.row + own.lead)
}

/** Everything that the display needs, and nothing more. While he tumbles, the queen who will catch him has left the display already. */
export type Display = { queens: number; last: boolean; friends: boolean[]; bananas: number; /** The boss of this level, and his hearts. */ foe: { who: BossId; hearts: number } | null }
export function displayOf(s: GameState): Display {
  const r = s.rush!
  const coming = (s as Run).own.falling && s.phase === 'fly' ? 1 : 0
  return { queens: Math.max(0, livesOf(r) - coming), last: r.last, friends: Array.from({ length: FRIEND.all }, (_, i) => i < r.caught), bananas: s.bananas, foe: r.foe && s.level.boss ? { who: s.level.boss, hearts: r.foe.hearts } : null }
}
