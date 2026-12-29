/**
 * Vine rush. He swings on by himself at one speed. A press changes his path in the same step, at any moment, also in the air, and one more
 * press changes it again from where he is. Up is a leap, down is a slide. Nothing waits for a beat: the vines are only what one sees.
 * Three queens are his lives. Each one catches him once. When the last one has gone, a golden crown can call one back.
 */
import type { BossId, Command, GameEvent, GameState, Level, MonkeyId, RushState, Vec3 } from '../types.ts'
import { clamp, mix, put, smooth, vec } from '../math.ts'
import { ALL, blocked, HIGH, LOW, type Row } from './course.ts'
import { met, moveDangers, placeOf } from './dangers.ts'
import { bendAt, busy, meet, paceOf, roundAt, stepFoe } from './foe.ts'
import { bendOf, flingAt, flingFrom, heightAt, leanAt, leapAt, midOf, REACH, slopeOf, xOf, zOf } from './shape.ts'
import { GIFTS, SOFT } from './monkeys.ts'
import { CLEAN, CROWN, END, FALL, FLING, FOE, FRIEND, FRUIT, KIND, LESSON, PATHS, QUEENS, SIDE, SLIDE, SPEED } from './tuning.ts'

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
  /** Rows whose lesson is over, and how much of his speed a lesson leaves him now. */ taught: number[]; hold: number
  /** Bumps that only make him bounce, so many are left. */ bounces: number
  /** Seconds since the leaves before the lens began to close, or below 0. Only at a boss. */ veil: number
}
export type Run = GameState & { rush: RushState; own: Own }

const START = -0.6
/**
 * Where a queen glides: metres before him, metres to the side of where the camera flies, and how high. They stay beside him, nearer than the vines that come,
 * and between those that pass. So no vine crosses them, and they never hide what lies ahead. `ASIDE`: the share of his way that the camera goes to the side, see CHASE.
 */
const SEATS = [{ far: -0.2, out: 4, up: 4.6 }, { far: -0.2, out: -4, up: 5.1 }, { far: 0, out: 4.05, up: 6.2 }] as const, ASIDE = 0.8

/** `quick`: he goes by himself, without the first touch. `known`: at a boss he begins right at the first round. */
export function createRun(level: Level, id: MonkeyId, quick = false, known = false): Run {
  const { crowns } = level.course!
  const from = known && level.course!.foe ? roundAt(level) + 0.6 : START
  const rush: RushState = {
    clock: 0, z: from, speed: SPEED.from, clean: 0, path: 2, side: 0, slip: 0, free: true, move: 'swing', since: 0, up: 0, fling: -1,
    queens: Array.from({ length: QUEENS }, () => ({ here: true, pos: vec() })), saver: null, last: false,
    crowns: crowns.map((pos) => ({ pos: { ...pos }, taken: false })), friend: FRIEND.ahead, caught: 0, eaten: level.trail!.map(() => false),
  }
  const s: Run = {
    rush, level, time: 0, phase: quick ? 'hang' : 'ready', phaseTime: 0,
    monkey: { id, pos: vec(), vel: vec(), vine: 0, swing: 0, heading: 0, eating: 0, safe: 0, bounces: 0 },
    aim: { pull: 0, yaw: 0, pumps: 0, ready: false, base: 0, targetVine: null, landing: null, path: [] },
    bananas: 0, peels: 0, taken: level.vines.map(() => false),
    hazards: level.hazards.map((h) => ({ id: h.id, kind: h.kind, phase: 'away', phaseTime: 0, pos: { ...h.from }, vel: vec() })),
    flying: [], queen: { pos: vec(), sees: true, catching: false },
    lastFlag: 0, hint: null, hiddenFalls: 0, stats: { hops: 0, misses: 0, bumps: 0, catches: 0, resets: 0 },
    boss: null, goals: { friends: false, bananas: false, hiddenWay: false },
    own: { from: 0, over: 9, rest: 0, longer: 0, keep: null, passed: Math.floor((from - 1) / PATHS.row), left: { path: 2, time: -9 }, moved: -9, falling: false, lead: FRIEND.ahead, dash: 0, drop: vec(), dive: vec(), meet: vec(), to: vec(), bye: 9, byeFrom: vec(), gift: false, gifts: 0, landing: -1, taught: [], hold: 1, bounces: GIFTS[id].bounces, veil: -1 },
  }
  if (level.course!.speed) rush.speed = level.course!.speed[0]
  if (level.course!.foe) meet(s)
  show(s, 1 / 60); s.monkey.vel = vec(0, 0, 0)
  rush.queens.forEach((q, i) => seat(s, i, q.pos)); put(s.queen.pos, rush.queens[0].pos)
  moveDangers(s, rush.z, rush.speed, 1 / 60, [])
  return s
}

const rowsOf = (s: Run): Row[] => s.level.course!.rows
const free = (s: Run) => (s.phase === 'swing' || s.phase === 'fly') && !s.own.falling && s.own.landing < 0
/** Queens who can still catch him. */
export const livesOf = (r: RushState) => r.queens.filter((q) => q.here).length
const howLong = (s: Run, move = s.rush.move) => (move === 'leap' ? GIFTS[s.monkey.id].leap : move === 'slide' ? SLIDE.time : 0)
function enter(s: Run, phase: GameState['phase']): void { s.phase = phase; s.phaseTime = 0 }

/** Is there a path so far to the left or right? The bank is no path, and whoever presses against it stays. */
const isOpen = (s: Run, path: number) => { const row = rowsOf(s)[Math.max(0, Math.floor((s.rush.z + 1.5) / PATHS.row))] ?? rowsOf(s)[rowsOf(s).length - 1]; return path >= 0 && path < PATHS.most && row.signs[path] !== '#' }

function press(s: Run, c: Command, events: GameEvent[]): void {
  const { rush: r, own } = s
  // The first touch only starts, so that nobody loses his first leap.
  if (s.phase === 'ready' || s.phase === 'hang') { enter(s, 'swing'); if (c.type !== 'lane') return }
  if (!free(s)) { if (s.phase === 'caught' && (c.type === 'up' || c.type === 'down')) own.keep = { move: c.type === 'up' ? 'leap' : 'slide', left: KIND.keep }; return }
  if (r.foe && s.level.course!.foe!.rules.takes?.(s, c)) return
  // High over the trees only the sides count.
  if (r.fling >= 0 && c.type !== 'lane') return
  if (c.type === 'lane') {
    if (!isOpen(s, r.path + c.way)) { events.push({ type: 'edge', way: c.way }); return }
    own.left = { path: r.path, time: r.clock }; r.path += c.way; own.from = r.side; own.over = 0
    events.push({ type: 'lane', way: c.way })
  } else begin(s, c.type === 'up' ? 'leap' : 'slide', events)
}
function begin(s: Run, move: 'leap' | 'slide', events: GameEvent[]): void {
  const { rush: r, own } = s
  // The same again before the end: a little too early is kept, much too early is nothing.
  if (r.move === move) { if (howLong(s) + own.longer - r.since <= KIND.keep) own.keep = { move, left: KIND.keep }; return }
  own.rest = r.up; own.longer = 0; own.keep = null; own.moved = r.clock; r.move = move; r.since = 0
  events.push({ type: move })
}

export function stepRun(s: Run, commands: readonly Command[], dt: number): GameEvent[] {
  const events: GameEvent[] = [], { rush: r, own, monkey } = s
  s.time += dt; s.phaseTime += dt; if (s.phase === 'swing' || s.phase === 'fly' || s.phase === 'caught') r.clock += dt
  monkey.eating = Math.max(0, monkey.eating - dt / 1.6)
  for (const c of commands) if (c.type === 'lane' || c.type === 'up' || c.type === 'down') press(s, c, events)
  const n = rowsOf(s).length
  const [slow, fast] = s.level.course!.speed ?? [SPEED.from, SPEED.to], pace = r.foe ? (s.phase === 'bossWon' ? 2.6 : paceOf(s)) : mix(slow, fast, clamp(r.z / zOf(n), 0, 1))
  r.speed += (pace * (1 + SPEED.clean * r.clean) - r.speed) * (1 - Math.exp(-2 * dt))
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
  moveDangers(s, r.z, r.speed, dt, events)
  watch(s, dt); friend(s, dt, events)
  return events
}

/** On along the way, over to the path that he wants, up or down. */
function go(s: Run, dt: number, events: GameEvent[]): void {
  const { rush: r, own, monkey } = s, n = rowsOf(s).length, was = r.side
  monkey.safe = Math.max(0, monkey.safe - dt)
  learn(s, dt); r.z += r.speed * own.hold * dt; r.since += dt; own.over += dt
  const pad = r.fling < 0 ? s.level.course!.pads.find((row) => r.z >= flingFrom(row) && r.z < midOf(row)) : undefined
  if (pad !== undefined) { r.fling = 0; r.move = 'swing'; r.since = 0; own.rest = own.longer = 0; own.keep = null }
  if (r.fling >= 0) { const before = r.fling; r.fling += (r.speed * dt) / FLING.far; if (before < FLING.low && r.fling >= FLING.low) events.push({ type: 'fling' }); if (r.fling >= 1) r.fling = -1 }
  const k = Math.min(1, own.over / GIFTS[monkey.id].aside); r.side = mix(own.from, xOf(r.path), 1 - (1 - k) ** 2); r.slip = (r.side - was) / dt
  if (own.keep && (own.keep.left -= dt) < 0) own.keep = null
  if (r.move !== 'swing') {
    const long = howLong(s), left = long + own.longer - r.since
    // It would end just before a danger that needs it: then it lasts a little longer.
    if (left < 0.17 && own.longer < KIND.longer && needs(s, r.move)) own.longer += dt
    if (r.since >= long + own.longer) { const { keep } = own; r.move = 'swing'; own.rest = r.up; r.since = 0; if (keep) begin(s, keep.move, events) }
  }
  // The time that was added is spent at the top of the leap, or at the bottom of the slide.
  const long = howLong(s), t = r.since < long - 0.17 ? r.since : Math.max(long - 0.17, r.since - own.longer)
  const want = r.move === 'leap' ? GIFTS[monkey.id].high * leapAt(Math.min(1, t / long)) : r.move === 'slide' ? -SLIDE.deep * Math.min(1 - (1 - Math.min(1, t / SLIDE.down)) ** 2, (SLIDE.time - t) / SLIDE.back) : 0
  own.rest *= Math.exp(-22 * dt); r.up = want + own.rest + (r.fling >= 0 ? flingAt(r.fling) : 0) + (r.foe ? s.level.course!.foe!.rules.lift?.(s) ?? 0 : 0)
  if (!r.foe && r.z > zOf(n) - 0.4) { own.landing = 0; put(own.drop, placeOf(r.z, r.side, heightAt(r.z) + r.up)); monkey.vine = null; monkey.swing = r.slip = 0; enter(s, 'fly'); return }
  show(s, dt, events); if (r.move === 'swing' && own.keep) begin(s, own.keep.move, events)
  eat(s, monkey.vine === null ? monkey.pos : placeOf(r.z, r.side, heightAt(r.z) + r.up), events)
  const hit = monkey.safe > 0 || r.fling >= 0 || (r.foe && busy(s)) ? null : met(s, r.side, r.z, r.up)
  if (hit && hit.sign !== '-' && own.bounces > 0) { own.bounces--; monkey.safe = SOFT; monkey.bounces++; bumped(s, hit.hazard, events) } else if (hit) { fall(s, hit.hazard, hit.sign === '-', events); return }
  pass(s, events)
}
/** Before the first danger of a kind the way almost stands still until he does what helps, and then it goes on at once. */
function learn(s: Run, dt: number): void {
  const { rush: r, own } = s, row = Math.floor(r.z / PATHS.row), at = [row, row + 1].find((i) => rowsOf(s)[i]?.lesson && !own.taught.includes(i) && midOf(i) > r.z)
  let want = 1
  if (at !== undefined && own.over > SIDE.time) {
    const sign = rowsOf(s)[at].signs[r.path], left = (midOf(at) - r.z) / r.speed, good = sign === '.' || (LOW.has(sign) && r.move === 'leap') || (HIGH.has(sign) && r.move === 'slide')
    if (good && left < 0.75) own.taught.push(at); else if (!good) want = mix(LESSON.slow, 1, smooth(LESSON.full, LESSON.from, left))
  }
  own.hold += (want - own.hold) * (1 - Math.exp((want > own.hold ? -14 : -30) * dt))
}
/** Is there something right before him, or under him, that this move is good for? */
function needs(s: Run, move: 'leap' | 'slide'): boolean {
  const { rush: r } = s, rows = rowsOf(s), kind = move === 'leap' ? LOW : HIGH
  for (const i of [Math.floor(r.z / PATHS.row), Math.floor(r.z / PATHS.row) + 1]) {
    const sign = rows[i]?.signs[r.path], far = (sign === '-' ? zOf(i) : midOf(i)) - r.z
    if (sign && (kind.has(sign) || (sign === '-' && move === 'leap')) && far > -0.9 && far < KIND.ahead) return true
  }
  return false
}
/** What one sees: he holds the next vine of his path whenever he is near enough. `pos` is then his hand, and in the air the middle of his body. */
function show(s: Run, dt: number, events?: GameEvent[]): void {
  const { rush: r, monkey } = s, row = Math.round(r.z / PATHS.row), far = r.z - zOf(row), before = { ...monkey.pos }, held = monkey.vine
  const vine = r.up < 0.25 && Math.abs(r.side - xOf(r.path)) < SIDE.under * PATHS.wide && Math.abs(far) <= REACH ? s.level.course!.vine[row]?.[r.path] ?? null : null
  const y = heightAt(r.z) + r.up; let turned = 0
  if (vine !== null) {
    const lean = leanAt(far); monkey.swing = lean
    monkey.pos.z = zOf(row) + PATHS.vine * Math.sin(lean); monkey.pos.y = PATHS.top - PATHS.vine * Math.cos(lean) + r.up; monkey.pos.x = r.side + bendOf(monkey.pos.z)
  } else { monkey.swing = 0; put(monkey.pos, placeOf(r.z, r.side, y)); turned = clamp(r.slip * 0.03, -0.5, 0.5) }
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
  const { signs } = rowsOf(s)[row] ?? { signs: [] }; if (!signs.some((x) => x !== '.' && x !== '#')) return
  r.clean = Math.min(1, r.clean + CLEAN.pass)
  const here = signs[r.path], left = signs[own.left.path], dodged = own.left.path !== r.path && left !== '.' && left !== '#' && r.clock - own.left.time < CLEAN.close + PATHS.row / 2 / r.speed, jumped = here !== '.' && r.clock - own.moved < CLEAN.close
  if (dodged || jumped) { r.clean = Math.min(1, r.clean + CLEAN.near); events.push({ type: 'near' }) }
}
/** So far behind the first vine of a row its danger is over. */
const TOUCHED = PATHS.row / 2 + 0.7

function eat(s: Run, at: Vec3, events: GameEvent[]): void {
  const { rush: r, own } = s, { arms } = GIFTS[s.monkey.id]
  s.level.trail!.forEach((p, i) => {
    if (r.eaten[i] || Math.abs(p.z - at.z) > FRUIT.near || ((p.x - at.x) / arms) ** 2 + ((p.y - at.y) ** 2 + (p.z - at.z) ** 2) / FRUIT.near ** 2 > 1) return
    r.eaten[i] = true; gain(s, 1, events); if (s.monkey.eating === 0) s.monkey.eating = 1
  })
  for (const c of r.crowns) {
    if (c.taken || Math.hypot(c.pos.x - at.x, c.pos.y - at.y, c.pos.z - at.z) > CROWN.near) continue
    c.taken = true; const i = r.queens.findIndex((q, k) => !q.here && k !== r.saver)
    if (i < 0) gain(s, CROWN.gift, events); else { r.queens[i].here = true; r.last = false; s.queen.sees = true; const { pos } = r.queens[i]; seat(s, i, pos); pos.y += 7 }
    own.gift = own.gift && i < 0; events.push({ type: 'crown', back: i >= 0 })
  }
}
function gain(s: Run, n: number, events: GameEvent[]): void { s.bananas += n; s.goals.bananas = s.bananas >= s.level.bananaGoal; events.push({ type: 'snack', bananas: s.bananas }) }

/** Hit, or no vine there. */
function fall(s: Run, hazard: number | null, gap: boolean, events: GameEvent[]): void {
  const { rush: r, own, monkey } = s
  put(monkey.pos, placeOf(r.z, r.side, heightAt(r.z) + r.up)); monkey.vine = null; monkey.swing = 0; own.falling = true; own.keep = null; r.move = 'swing'; r.slip = 0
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
  if (r.foe) r.foe.ride = -1
  const next = haven(s); r.z = next.z; r.path = next.path; r.side = own.from = xOf(next.path); r.up = own.rest = 0; r.since = 0; own.over = 9; put(own.to, placeOf(r.z, r.side, heightAt(r.z)))
  enter(s, 'caught')
}
/** Where she sets him down: a little way on, on the path that stays free the longest. */
function haven(s: Run): { z: number; path: number } {
  const { rush: r } = s, rows = rowsOf(s), row = Math.min(rows.length - 1, Math.floor(r.z / PATHS.row) + 1), z = zOf(row) - REACH + 0.2
  const room = (p: number): number => { if (blocked(rows[row].signs[p]) || rows[row].signs[p] === '-') return -1; let n = 0; while (n < 4 && rows[row + n] && rows[row + n].signs[p] === '.') n++; return n + (p === s.level.course!.good[row] ? 0.6 : 0) - 0.2 * Math.abs(p - r.path) }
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
  queen.catching = false; own.falling = false; own.bye = 0; put(own.byeFrom, queen.pos); monkey.safe = FALL.safe; own.passed = Math.floor(r.z / PATHS.row); r.speed = r.foe ? paceOf(s) : (s.level.course!.speed ?? [SPEED.from])[0]
  enter(s, 'swing'); show(s, dt); events.push({ type: 'grab', vine: monkey.vine ?? 0, clean: false })
  if (livesOf(r) > 0) return
  r.last = true; queen.sees = false; own.gift = !r.foe || own.gifts++ < 1; events.push({ type: 'last' })
}

/** The place where a queen glides now. */
function seat(s: Run, i: number, into: Vec3): void {
  const { far, out, up } = SEATS[i], { z, side } = s.rush, turn = Math.atan((bendOf(z + 16) - bendOf(z - 2)) / 18), x = bendOf(z) + side * ASIDE, sway = 0.18 * Math.sin(s.time * 0.9 + i * 2)
  into.x = x + Math.sin(turn) * far + Math.cos(turn) * (out + sway); into.y = up + 0.12 * Math.sin(s.time * 1.3 + i * 2); into.z = z + Math.cos(turn) * far - Math.sin(turn) * (out + sway)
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
    if (now === '.' && !blocked(was) && was !== '-' && then !== undefined && then !== '-' && !blocked(then)) return placeOf(midOf(row), xOf(p), heightAt(midOf(row)) + 0.4)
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
