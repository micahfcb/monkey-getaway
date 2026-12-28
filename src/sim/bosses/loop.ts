/**
 * Lu the loop, a big round plush track, twice as tall as a truck, who stands upright like a wheel. He keeps Long arms in a cage over
 * the middle of the ring.
 *
 * His secret: he stands in the gap to the next vine and snaps shut when somebody comes. But while he turns he cannot snap. Swing
 * through his middle then, and he gets dizzy. Nobody says so. He shows it himself, once, in the middle of the ring: a butterfly
 * bounces off when he snaps, and then it flies through while he turns, and he wobbles.
 *
 * A round: he rolls into a gap, one vine ahead of the player. The player follows, and has to pass through him twice in each stage,
 * each time in another gap. One new thing per stage:
 *   1  he stands still, and then he turns on the spot
 *   2  he rolls to and fro across the gap while he turns: go when his middle is in front of you, like with the drifting vines
 *   3  he knows by now, and turns only seldom. But a peel makes everything slip: it sends him spinning at once. He shows it with an
 *      old peel at the start of the stage. Who has no peel can wait: he gets bored and turns after a while
 * A wrong try is a bounce off a soft belly, and he laughs. Nothing that was won is ever lost. After a wrong try he turns longer.
 *
 * `mode`, and what the picture shows. `pos` is his lowest point, `yaw` is where his face looks (his middle opens along it), `open`
 * goes from 1 to 0 when he snaps shut, and `spin` turns him like a wheel.
 *   show    in the middle of the ring, at the start of a stage: he looks at the player and puffs himself up
 *   snap    shut like a purse, for a moment. In his first round a butterfly has just bounced off
 *   still   open, he does not turn. He follows the player with his eyes and waits. In stage 3 he hums and looks away
 *   wind    the sign: he leans back, his patches begin to creep, his cheeks blow up
 *   turn    he turns fast, happy, eyes in swirls, his middle wide open. In stage 2 he rolls to and fro
 *   slip    the same, but a peel has done it: faster, with a shocked face
 *   wobble  only in the middle of the ring: he sways like a coin, and catches himself
 *   laugh   he holds his sides, and opens again
 *   roll    he rolls inside the ring to the next gap, or back to the middle
 *   dizzy   somebody flew through: he staggers and droops, stars around him. `dizzy` falls from 1 to 0
 *   bow     lost: he bends down as a ramp, and opens the cage
 *   ride    he rolls around the ring and waves, Long arms rides in him
 */
import type { BossState, GameEvent, Vec3 } from '../types.ts'
import { mix, putXYZ, smooth, vec, wrap, yawTo } from '../math.ts'
import { onVine } from '../monkey.ts'
import type { Sim } from '../state.ts'
import { BODY_RADIUS } from '../tuning.ts'
import { act, placeOf, ringId, stageWon, type BossRules } from './frame.ts'

/** His size: outside, middle, half of his thickness, and the height of his middle over the water. */
export const LU = { out: 3.2, hole: 2.55, thick: 0.4, high: 3.3, foot: 0.1 }
/** Seconds. Three values: one per stage. `lesson`: the same acts in his show, where nobody has to answer. */
const TIME = {
  show: 0.7, snap: 1, still: [1.4, 1.4, 4.4], wind: 0.9, turn: [4.4, 6.2, 2.8], slip: 3.8, wobble: 1.1, laugh: 0.8, dizzy: 1.3, bow: 1.7,
  lesson: { snap: 0.9, still: 0.5, wind: 0.6, turn: 1.6, slip: 1.2 },
}
/** Whoever flies against him gets more time: seconds of turning per wrong try. In stage 3 he gets bored sooner, too. */
const HELP = { turn: 0.6, bored: 1, most: 3 }
/** How often somebody has to fly through him per stage. */
export const NEED = [2, 2, 2]
/** He stands at this share of the hop, where a body has left its vine. `sway`: how far he rolls to each side in stage 2. */
const GAP = { share: 0.68, sway: 2.9 }
/** Speed when he rolls to another gap, radians per second when he turns, and the seconds of flight before him when he snaps. */
const SPEED = { roll: 7.5, turn: 7, slip: 12, face: 7, snap: 0.3 }
/** Seconds on one vine until the next one is shown. */
const LOST = 5
const COUNT = 6

/** `parts`, by place. */
export const PART = {
  /** The middle of him. `on`: a peel can make him slip. */
  middle: 0,
  /** Long arms in the cage, over the middle of the ring. */
  friend: 1,
  /** Stars around him: how often somebody flew through in this stage. */
  star: 2,
  /** On the water: the place that he rolls to. */
  goal: 4,
  /** After a wrong try, in his middle: a ghost of a flying monkey while the way is open. In stage 3, while he stands still, a ghost of a peel. */
  hint: 5,
  /** The butterfly of his first show. */
  butterfly: 6,
  /** The old peel at the start of stage 3, under him. */
  peel: 7,
}

type Memory = {
  /** The gap where he stands, by the place of the vine before it. Null: the middle of the ring. */
  gap: number | null
  /** A show at the start of a stage: nothing counts there. */
  lesson: boolean
  tries: number
  /** Passes in this stage. */
  got: number
  /** On which side of him the player flies. */
  side: number
  /** His roll: from and to as angle and distance around the middle of the ring, and how long it takes. */
  roll: { angle: number; far: number; toAngle: number; toFar: number; time: number }
  /** Seconds since the player came to this vine. */
  vine: number | null; here: number
}
const memory = (s: Sim) => s.own.boss as Memory

/** These modes let everybody through, and in these he gets dizzy from it. */
const TURNS = new Set(['turn', 'slip'])
/** In these he is not in the way at all. */
const AWAY = new Set(['roll', 'dizzy', 'bow', 'ride', 'show', 'wobble'])

function lasts(mode: string, stage: number, m: Memory): number {
  const { lesson } = TIME, help = Math.min(HELP.most, m.tries)
  if (m.lesson && mode in lesson) return lesson[mode as keyof typeof lesson]
  if (mode === 'still') return TIME.still[stage - 1] - (stage === 3 ? HELP.bored * help : 0)
  if (mode === 'turn') return TIME.turn[stage - 1] + HELP.turn * help
  return (TIME as unknown as Record<string, number>)[mode] ?? Infinity
}
/** What comes next when nobody does anything. */
function after(mode: string, stage: number, m: Memory): string {
  if (m.lesson) return { show: stage === 1 ? 'snap' : stage === 3 ? 'slip' : 'laugh', snap: 'still', still: 'wind', wind: 'turn', turn: 'wobble', slip: 'wobble', wobble: 'laugh' }[mode] ?? 'roll'
  return { still: 'wind', wind: 'turn', turn: 'still', slip: 'still', snap: 'laugh', laugh: 'still' }[mode] ?? 'still'
}
/** His mode and its time, `ahead` seconds from now. */
function later(boss: BossState, m: Memory, ahead: number): { mode: string; time: number } {
  let { mode } = boss, time = boss.modeTime + ahead
  for (let i = 0; i < 6 && time >= lasts(mode, boss.stage, m); i++) { time -= lasts(mode, boss.stage, m); mode = after(mode, boss.stage, m) }
  return { mode, time }
}
const swayAt = (boss: BossState, m: Memory, mode: string, time: number) => (mode === 'turn' && boss.stage === 2 && !m.lesson ? GAP.sway * Math.sin((2 * Math.PI * time) / lasts(mode, 2, m)) : 0)

/** The place in a gap, on the water, and the heading of the hop through it. */
export function gapAt(s: Sim, place: number, into: Vec3 = vec()): { spot: Vec3; yaw: number } {
  const a = s.level.vines[ringId(s, place)].anchor, b = s.level.vines[ringId(s, place + 1)].anchor
  putXYZ(into, mix(a.x, b.x, GAP.share), LU.foot, mix(a.z, b.z, GAP.share))
  return { spot: into, yaw: yawTo(a, b) }
}
const spot = vec()
/** A body near him: how far behind his plane, and how far from his middle. */
function near(s: Sim, m: Memory, sway: number, pos: Vec3): { deep: number; off: number } {
  const { yaw } = gapAt(s, m.gap!, spot), x = Math.sin(yaw), z = Math.cos(yaw), dx = pos.x - spot.x, dz = pos.z - spot.z
  return { deep: dx * x + dz * z, off: Math.hypot(dx * z - dz * x - sway, pos.y - LU.high) }
}

/** Rolls to a gap, or with null to the middle of the ring. */
function rollTo(s: Sim, boss: BossState, gap: number | null, events: GameEvent[]): void {
  const m = memory(s), { center } = s.level.arena!, polar = (p: Vec3) => ({ angle: Math.atan2(p.x - center.x, p.z - center.z), far: Math.hypot(p.x - center.x, p.z - center.z) })
  const from = polar(boss.pos), to = gap === null ? { angle: from.angle, far: 0 } : polar(gapAt(s, gap, spot).spot)
  if (from.far < 0.1) from.angle = to.angle
  // Around the ring the same way as the player, so they never meet.
  const turn = -((from.angle - to.angle + 4 * Math.PI) % (2 * Math.PI)), long = Math.abs(turn) * Math.max(from.far, to.far) * (gap === null ? 0 : 1) + Math.abs(from.far - to.far)
  m.gap = gap
  m.roll = { ...from, toAngle: gap === null ? from.angle : from.angle + turn, toFar: to.far, time: Math.max(0.6, long / SPEED.roll) }
  act(boss, 'roll', events)
}
/** The gap after the next vine. So there is always one free hop, and then him. */
const nextGap = (s: Sim) => (placeOf(s, s.monkey.vine ?? s.own.from) + 1) % COUNT

function roll(s: Sim, boss: BossState, dt: number, events: GameEvent[]): void {
  const m = memory(s), { center } = s.level.arena!, { roll: r } = m, k = Math.min(1, boss.modeTime / r.time), t = smooth(0, 1, k)
  const angle = mix(r.angle, r.toAngle, t), far = mix(r.far, r.toFar, t) - (m.gap === null || r.far < 0.1 ? 0 : 0.6 * Math.sin(Math.PI * k)), { x, z } = boss.pos
  putXYZ(boss.pos, center.x + far * Math.sin(angle), LU.foot, center.z + far * Math.cos(angle))
  boss.spin! += Math.hypot(boss.pos.x - x, boss.pos.z - z) / LU.out
  face(boss, k < 0.75 ? angle : aimed(s, boss, m), dt)
  if (k < 1) return
  if (m.gap === null) { act(boss, 'show', events); return }
  // Never into somebody who flies through this gap right now.
  if (!onVine(s) && s.phase !== 'caught' && placeOf(s, s.own.from) === m.gap) return
  act(boss, 'still', events)
}
/** In a gap he looks at whoever comes. In the middle of the ring he looks at the player. */
const aimed = (s: Sim, boss: BossState, m: Memory) => (m.gap === null ? yawTo(boss.pos, s.monkey.pos) : gapAt(s, m.gap, spot).yaw + Math.PI)
function face(boss: BossState, yaw: number, dt: number): void { boss.yaw = wrap(boss.yaw + wrap(yaw - boss.yaw) * Math.min(1, SPEED.face * dt)) }

/** Somebody flies toward him, and he will not be turning then: he snaps shut just before. */
function watch(s: Sim, boss: BossState, m: Memory, events: GameEvent[]): void {
  const { monkey: { pos, vel }, own } = s
  if (m.gap === null || (boss.mode !== 'still' && boss.mode !== 'wind') || s.phase !== 'fly' || own.fell) return
  const { yaw } = gapAt(s, m.gap, spot), speed = vel.x * Math.sin(yaw) + vel.z * Math.cos(yaw), { deep, off } = near(s, m, 0, pos)
  const time = -deep / Math.max(0.1, speed)
  if (deep < 0 && time < SPEED.snap && off < LU.out && !TURNS.has(later(boss, m, time).mode)) act(boss, 'snap', events)
}

/** Has he just flown through? Then it is dizzy time. */
function passed(s: Sim, boss: BossState, m: Memory, events: GameEvent[]): boolean {
  if (m.gap === null || m.lesson || !TURNS.has(boss.mode) || s.phase !== 'fly' || s.own.fell) { m.side = 0; return false }
  const { deep, off } = near(s, m, swayAt(boss, m, boss.mode, boss.modeTime), s.monkey.pos), side = Math.sign(deep), was = m.side
  m.side = side
  if (was >= 0 || side <= 0 || off > LU.hole) return false
  m.side = 0; m.got++
  boss.dizzy = 1
  if (m.got >= NEED[boss.stage - 1] && stageWon(boss, events)) s.own.won = true
  act(boss, 'dizzy', events)
  return true
}

export const loop: BossRules = {
  start(s, stage) {
    const { center, first, count } = s.level.arena!, part = (id: string, y: number, on: boolean) => ({ id, pos: { ...center, y }, on })
    if (count !== COUNT) throw new Error(`Lu needs a ring of ${COUNT} vines`)
    s.own.boss = { gap: null, lesson: true, tries: 0, got: 0, side: 0, roll: { angle: 0, far: 0, toAngle: 0, toFar: 0, time: 1 }, vine: null, here: 0 } satisfies Memory
    return {
      id: 'loop', stage, mode: 'show', modeTime: 0, pos: { ...center, y: LU.foot }, yaw: yawTo(center, s.level.vines[first].anchor), dizzy: 0, open: 1, spin: 0,
      parts: [part('middle', LU.high, false), part('friend', 7, true), part('star0', LU.high, false), part('star1', LU.high, false), part('goal', 0, false), part('hint', LU.high, false), part('butterfly', LU.high, false), part('peel', 0, false)],
    }
  },

  move(s, boss, dt, events) {
    const m = memory(s)
    m.here = m.vine === s.monkey.vine ? m.here + dt : 0; m.vine = s.monkey.vine
    if (!passed(s, boss, m, events)) watch(s, boss, m, events)
    switch (boss.mode) {
      case 'roll': roll(s, boss, dt, events); break
      case 'dizzy':
        boss.dizzy = Math.max(0, 1 - boss.modeTime / TIME.dizzy)
        boss.spin! += SPEED.turn * boss.dizzy * dt
        if (boss.dizzy > 0) break
        if (s.own.won) { boss.parts[PART.friend].on = false; act(boss, 'bow', events); break }
        // He waits until the player hangs, or he would not know where to go.
        if (!onVine(s)) break
        if (m.got >= NEED[boss.stage - 2]) { m.got = m.tries = 0; m.lesson = true; rollTo(s, boss, null, events) } else rollTo(s, boss, nextGap(s), events)
        break
      case 'bow': if (boss.modeTime >= TIME.bow) act(boss, 'ride', events); break
      case 'ride': {
        const { center } = s.level.arena!, a = Math.atan2(boss.pos.x - center.x, boss.pos.z - center.z) - (SPEED.roll / 4.2) * dt, far = mix(Math.hypot(boss.pos.x - center.x, boss.pos.z - center.z), 4.2, Math.min(1, 3 * dt))
        putXYZ(boss.pos, center.x + far * Math.sin(a), LU.foot, center.z + far * Math.cos(a))
        boss.spin! += (SPEED.roll / LU.out) * dt; face(boss, a, dt)
        break
      }
      default: {
        if (TURNS.has(boss.mode)) boss.spin! += (boss.mode === 'slip' ? SPEED.slip : SPEED.turn) * dt
        // The player went past him while he was away: he hurries after.
        if (m.gap !== null && onVine(s) && (m.gap - placeOf(s, s.monkey.vine!) + COUNT) % COUNT > 1) { rollTo(s, boss, nextGap(s), events); break }
        const over = boss.modeTime - lasts(boss.mode, boss.stage, m)
        if (over >= 0) {
          const next = after(boss.mode, boss.stage, m)
          if (next === 'roll') { if (!onVine(s)) break; m.lesson = false; rollTo(s, boss, nextGap(s), events); break }
          act(boss, next, events)
          // His rhythm is exact, because the aim line runs ahead in it.
          boss.modeTime = over
        }
        if (m.gap !== null) {
          const { spot: at, yaw } = gapAt(s, m.gap, boss.pos), sway = swayAt(boss, m, boss.mode, boss.modeTime)
          at.x += sway * Math.cos(yaw); at.z -= sway * Math.sin(yaw)
        }
        face(boss, aimed(s, boss, m), dt)
      }
    }
    show(s, boss, m)
  },

  blocks(s, boss, pos, ahead) {
    const m = memory(s)
    if (m.gap === null || AWAY.has(boss.mode)) return false
    const { deep, off: far } = near(s, m, 0, pos)
    if (Math.abs(deep) > LU.thick || far > LU.out + GAP.sway + 1) return false
    const { mode, time } = later(boss, m, ahead), { off } = near(s, m, swayAt(boss, m, mode, time), pos)
    if (off > LU.out + BODY_RADIUS / 2) return false
    return !TURNS.has(mode) || off > LU.hole - (s.own.stats.small ? 0 : 0.7 * BODY_RADIUS)
  },

  bumped(s, boss, events) {
    memory(s).tries++
    events.push({ type: 'bossNo', pos: { ...s.monkey.pos } })
    if (!TURNS.has(boss.mode) && boss.mode !== 'snap') act(boss, 'snap', events)
  },

  nudges(s, boss) {
    const m = memory(s)
    if (!onVine(s) || s.own.won) return false
    if (m.gap !== null && ringId(s, m.gap) === s.monkey.vine && !AWAY.has(boss.mode)) return m.tries > 0 && TURNS.has(boss.mode)
    return m.here > LOST
  },

  // A peel is only for him, wherever the finger is. When it cannot help now, he keeps it.
  mark: (_s, boss) => (boss.parts[PART.middle].on ? PART.middle : null),
  spot: (_s, boss) => boss.parts[PART.middle].pos,
  peel(_s, boss, _part, events) {
    if (boss.parts[PART.middle].on) { act(boss, 'slip', events); return }
    events.push({ type: 'peelBounce', pos: { ...boss.parts[PART.middle].pos } })
  },
}

/** The parts that follow from the rest. */
function show(s: Sim, boss: BossState, m: Memory): void {
  const { parts, mode, modeTime: t, pos } = boss, { center } = s.level.arena!, still = mode === 'still' || mode === 'wind' || mode === 'snap' || mode === 'laugh'
  boss.open = mode === 'snap' ? Math.max(0, 1 - t / 0.14) : mode === 'laugh' && !m.lesson ? smooth(0.2, 0.7, t) : 1
  putXYZ(parts[PART.middle].pos, pos.x, LU.high, pos.z)
  parts[PART.middle].on = still && m.gap !== null
  for (const i of [0, 1]) {
    const star = parts[PART.star + i], a = s.time * 2.4 + i * Math.PI
    star.on = i < m.got
    putXYZ(star.pos, pos.x + 1.6 * Math.sin(a), LU.high + LU.out + 0.7, pos.z + 1.6 * Math.cos(a))
  }
  const goal = parts[PART.goal]
  goal.on = mode === 'roll'
  if (m.gap === null) putXYZ(goal.pos, center.x, LU.foot, center.z); else gapAt(s, m.gap, goal.pos)
  const hint = parts[PART.hint]
  hint.on = m.gap !== null && m.tries > 0 && (TURNS.has(mode) || (boss.stage === 3 && mode === 'still'))
  putXYZ(hint.pos, pos.x, LU.high, pos.z)
  const peel = parts[PART.peel]
  peel.on = m.lesson && boss.stage === 3 && (mode === 'show' || mode === 'slip')
  putXYZ(peel.pos, pos.x, LU.foot, pos.z)

  // The butterfly comes from the player's side: first against his belly, then through his middle.
  const butterfly = parts[PART.butterfly], x = Math.sin(boss.yaw), z = Math.cos(boss.yaw)
  butterfly.on = m.lesson && boss.stage === 1 && ['show', 'snap', 'still', 'wind', 'turn', 'wobble'].includes(mode)
  const far = mode === 'show' ? mix(3.4, 0.4, t / TIME.show) : mode === 'snap' ? 0.4 + 2.6 * smooth(0, 0.7, t) : mode === 'turn' ? mix(3, -2.4, smooth(0.1, 1.3, t)) : mode === 'wobble' ? -2.4 - 3 * t : 3
  putXYZ(butterfly.pos, pos.x + far * x, LU.high + 0.3 * Math.sin(s.time * 5) + (mode === 'wobble' ? 2 * t : 0), pos.z + far * z)
}
