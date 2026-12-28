/**
 * The beaver, a plush toy with big teeth, on his dam in the middle of the ring. He keeps Tiny there.
 *
 * His secret: peels bounce off his belly. But he always runs home along the log that he chewed last. A peel on that log, and he
 * slides into his own dam. Nobody says so. In his first round he shows it himself, far away from the player: he almost slips.
 *
 * A round: he follows the player from tree to tree, and swims ahead while the player flies. First he may bite through vines, then he fells a tree: it becomes a log, and its
 * vine drops too. Each time the player must have left. He stands on the end of the log, and then he runs home. One new thing per stage:
 *   1  one log
 *   2  two logs, and only the last one counts
 *   3  one log again, but he looks first, and jumps over a peel that lies there already. It has to come while he runs
 * A wrong try costs one peel and makes him laugh. Nothing that was won is ever lost.
 *
 * `mode`, and what the picture shows. `pos` is the lowest point of his body.
 *   show    on the dam at the start of a stage: he pats his belly
 *   swim    from the dam to a tree, or from tree to tree. At the tree he may wait a moment for the player, out of the water
 *   warn    at the tree: he points up at the vine and slaps with his tail
 *   gnaw    he bites at the knot of the vine, the vine shakes
 *   snap    the vine drops, the tree still stands
 *   chew    he fells the tree: tree and vine shake
 *   crack   the tree tips over toward the dam, the vine drops at once
 *   proud   on the outer end of the log, arms crossed, eyes closed
 *   look    the same in stage 3, but a paw over his eyes: he checks the log
 *   run     along the log to the dam. Over an old peel he jumps: `pos.y` rises
 *   wobble  only in his first round: one foot on a peel, arms like a windmill, and he catches himself
 *   laugh   back on the dam, he holds his belly
 *   slip    on his back along the log, into the dam
 *   dizzy   he sits in the hole of the dam. `dizzy` falls from 1 to 0
 *   bow     lost: he opens the cage, bows, and waves
 */
import type { BossState, GameEvent, Vec3 } from '../types.ts'
import { mix, put, putXYZ, vec, wrap, yawTo } from '../math.ts'
import { onVine } from '../monkey.ts'
import type { Sim } from '../state.ts'
import { act, dropVine, growBack, placeOf, ringId, stageWon, walkTo, type BossRules } from './frame.ts'

/** Seconds. Three values: one per stage. `warn` with `gnaw` or `chew` is the time to leave the vine, and `again` is the `warn` of a round that goes on. `lesson`: chewing and resting in
 * his first round. `first`: his run in it.
 * A quick player gets a quick fight, and a slow one has the full time. `left`: whoever has left the vine sees it drop so soon after that. `sure`: with a
 * peel on the log he stands there only so long. */
const TIME = { show: 0.6, warn: 0.9, gnaw: 4.6, snap: 0.2, chew: 4.6, crack: 0.7, proud: 2.6, look: 1, run: [3, 3, 3.4], wobble: 1, laugh: 0.8, lesson: 0.8, slip: 0.9, dizzy: 1.6, left: 0.35, sure: 0.6, first: 1.8, again: 0.5 }
/** Whoever fails gets more time to see it. After `hint` failed rounds in a row a ghost of a peel shows the place: finding it alone is the best moment of this fight. */
const HELP = { time: 1, most: 3, hint: 4 }
const SPEED = 10
/** Seconds without a pull. From then on the player looks, and does not fiddle. */
const CALM = 0.5
/** Along the ground from the middle: foot of the trees, and both ends of a log. */
export const REACH = { tree: 7.4, root: 6.4, dam: 1.4 }
const TOP = { dam: 1, log: 0.55, bank: 0.05 }
/** Share of the log where a peel comes down. While he runs, it lands this much ahead of him, as long as there is log left. */
const PLACE = { middle: 0.5, ahead: 0.16, last: 0.88 }
/** Half of the length of a jump over an old peel, and its height. */
const JUMP = { half: 0.12, height: 0.9 }

const COUNT = 6
/** Vines that he only bites through before the first log of a round. More hops, and no harder secret. One less after each failed round, so the next chance comes sooner. */
const BITES = [1, 0, 2]
/** Logs per round. The last stage has a new trick, so he needs only one again. */
const LOGS = [1, 2, 1]
/** `parts`, by place. The README says what each one means. */
export const PART = { belly: 0, log: 1, tree: 1 + COUNT, dam: 1 + 2 * COUNT, peel: 4 + 2 * COUNT, hint: 6 + 2 * COUNT, tiny: 7 + 2 * COUNT }

type Memory = {
  /** Rounds lost in this stage. */
  tries: number
  /** His first round, far away from the player. */
  lesson: boolean
  /** Trees that lie down, by place in the ring. The last one is the one he runs along. */
  chewed: number[]
  tree: number
  /** Vines that he bit through in this round, by place in the ring. */
  bitten: number[]
  /** How far he has run along the log, 0 to 1. */
  along: number
  lying: { log: number; at: number; early: boolean }[]
  /** A peel was wasted in this round. */
  wasted: boolean
  /** Seconds since the player left the vine that he works on. */
  left: number
}
const memory = (s: Sim) => s.own.boss as Memory

/** The tree of a vine stands on the bank, between this vine and the next one. */
export function treeAt(s: Sim, place: number, far: number, y: number, into: Vec3 = vec()): Vec3 {
  const { center } = s.level.arena!, a = Math.PI * (1 - (2 * place + 1) / COUNT)
  putXYZ(into, center.x + far * Math.sin(a), y, center.z + far * Math.cos(a))
  return into
}
const onLog = (s: Sim, log: number, at: number, into?: Vec3) => treeAt(s, log, mix(REACH.root, REACH.dam, at), TOP.log, into)
const lastLog = (m: Memory) => m.chewed[m.chewed.length - 1]
const more = (m: Memory) => HELP.time * Math.min(HELP.most, m.tries)
const runTime = (boss: BossState, m: Memory) => (m.lesson ? TIME.first : TIME.run[boss.stage - 1] + more(m))
/** Where a peel on this log comes down now. */
const landing = (boss: BossState, m: Memory, log: number) => (boss.mode === 'run' && log === lastLog(m) ? Math.max(PLACE.middle, m.along + PLACE.ahead) : PLACE.middle)
const isLog = (part: number) => part >= PART.log && part < PART.log + COUNT

function swimTo(s: Sim, boss: BossState, place: number, events: GameEvent[]): void {
  memory(s).tree = place
  act(boss, 'swim', events)
}
/** The tree of the vine where the player hangs, or where his flight goes. */
function follow(s: Sim, boss: BossState, events: GameEvent[]): void {
  const vine = onVine(s) ? s.monkey.vine : s.phase === 'swing' || s.phase === 'fly' ? s.aim.targetVine : null
  if (vine !== null && !s.down![vine]) swimTo(s, boss, placeOf(s, vine), events)
}

/** All trees stand and all vines hang again. */
function tidy(s: Sim, boss: BossState): void {
  const m = memory(s)
  for (const place of m.bitten) growBack(s, ringId(s, place))
  for (const log of m.chewed) { growBack(s, ringId(s, log)); boss.parts[PART.log + log].on = false; boss.parts[PART.tree + log].on = true }
  m.bitten = []; m.chewed = []; m.lying = []; m.along = 0; m.wasted = false
}

function run(s: Sim, boss: BossState, dt: number, events: GameEvent[]): void {
  const m = memory(s), log = lastLog(m)
  m.along += dt / runTime(boss, m)
  onLog(s, log, m.along, boss.pos)
  for (const p of m.lying) {
    if (p.log !== log) continue
    const off = Math.abs(m.along - p.at) / JUMP.half
    if (p.early && off < 1) boss.pos.y += JUMP.height * (1 - off * off)
    if (p.early || m.along < p.at) continue
    m.lying = []
    act(boss, m.lesson && !m.wasted ? 'wobble' : 'slip', events)
    return
  }
  if (m.along < 1) return
  if (!m.lesson) m.tries++
  if (m.wasted) events.push({ type: 'bossNo', pos: { ...boss.pos } })
  act(boss, 'laugh', events)
}

export const beaver: BossRules = {
  start(s, stage) {
    const { center, first, count } = s.level.arena!, part = (id: string, pos: Vec3, on: boolean) => ({ id, pos, on })
    if (count !== COUNT) throw new Error(`The beaver needs a ring of ${COUNT} vines`)
    const all = Array.from({ length: COUNT }, (_, i) => i), middle = (y: number) => ({ ...center, y })
    s.own.boss = { tries: 0, lesson: stage === 1, bitten: [], chewed: [], tree: 0, along: 0, lying: [], wasted: false, left: 0 } satisfies Memory
    return {
      id: 'beaver', stage, mode: 'show', modeTime: 0, pos: middle(TOP.dam), yaw: yawTo(center, s.level.vines[first].anchor), dizzy: 0,
      parts: [
        part('belly', middle(TOP.dam + 0.9), true),
        ...all.map((i) => part(`log${i}`, onLog(s, i, PLACE.middle), false)),
        ...all.map((i) => part(`tree${i}`, treeAt(s, i, REACH.tree, 0), true)),
        ...[1, 2, 3].map((i) => part(`dam${i}`, middle(0), i >= stage)),
        part('peel0', middle(0), false), part('peel1', middle(0), false), part('hint', middle(0), false), part('tiny', middle(0.4), true),
      ],
    }
  },

  move(s, boss, dt, events) {
    const m = memory(s), { center } = s.level.arena!, t = boss.modeTime, stage = boss.stage - 1
    m.left = onVine(s) && s.monkey.vine === ringId(s, m.tree) ? 0 : m.left + dt
    const soon = !m.lesson && m.left > TIME.left
    switch (boss.mode) {
      case 'show':
        boss.yaw = yawTo(boss.pos, s.monkey.pos)
        if (t < TIME.show) break
        if (m.lesson) swimTo(s, boss, (placeOf(s, s.own.from) + COUNT / 2) % COUNT, events)
        else follow(s, boss, events)
        break
      case 'swim': {
        boss.pos.y = -0.3
        if (!walkTo(boss, treeAt(s, m.tree, REACH.tree - 0.8, 0), SPEED, dt)) break
        boss.pos.y = TOP.bank; boss.yaw = yawTo(center, boss.pos)
        // He is there first, and waits for the player. If the player comes down somewhere else, he follows.
        if (!m.lesson && !onVine(s)) break
        if (!m.lesson && s.monkey.vine !== ringId(s, m.tree)) { follow(s, boss, events); break }
        s.own.shaky = ringId(s, m.tree)
        act(boss, 'warn', events)
        break
      }
      case 'warn': if (t >= (m.bitten.length || m.chewed.length ? TIME.again : TIME.warn)) act(boss, !m.lesson && m.bitten.length < BITES[stage] - m.tries ? 'gnaw' : 'chew', events); break
      case 'gnaw':
        if (t < TIME.gnaw && !soon) break
        dropVine(s, ringId(s, m.tree)); m.bitten.push(m.tree)
        act(boss, 'snap', events)
        break
      case 'snap': if (t >= TIME.snap) follow(s, boss, events); break
      case 'chew':
        if (t < (m.lesson ? TIME.lesson : TIME.chew) && !soon) break
        dropVine(s, ringId(s, m.tree)); boss.parts[PART.tree + m.tree].on = false
        act(boss, 'crack', events)
        break
      case 'crack':
        if (t >= TIME.crack && !m.chewed.includes(m.tree)) {
          m.chewed.push(m.tree); boss.parts[PART.log + m.tree].on = true
          // In his first round a peel lies there: the bunch of this vine fell down with the tree.
          if (m.lesson) m.lying.push({ log: m.tree, at: PLACE.middle, early: false })
        }
        if (t < TIME.crack) break
        if (m.chewed.length < LOGS[stage]) { follow(s, boss, events); break }
        onLog(s, m.tree, 0, boss.pos); boss.yaw = yawTo(boss.pos, center)
        act(boss, stage === 2 ? 'look' : 'proud', events)
        break
      case 'proud': case 'look':
        // With a peel under his way there is nothing left to wait for.
        if (stage < 2 && !m.lesson && t > TIME.sure && m.lying.some((p) => p.log === lastLog(m))) { act(boss, 'run', events); break }
        if (t < (m.lesson ? TIME.lesson : TIME[boss.mode] + (stage === 2 ? 0 : more(m)))) break
        if (stage === 2) for (const p of m.lying) p.early = true
        act(boss, 'run', events)
        break
      case 'run': run(s, boss, dt, events); break
      case 'wobble': if (t >= TIME.wobble) act(boss, 'run', events); break
      case 'laugh':
        putXYZ(boss.pos, center.x, TOP.dam, center.z); boss.yaw = yawTo(boss.pos, s.monkey.pos)
        if (t < TIME.laugh) break
        m.lesson = false
        if (m.chewed.length) tidy(s, boss)
        follow(s, boss, events)
        break
      case 'slip':
        m.along = Math.min(1, m.along + dt / TIME.slip)
        onLog(s, lastLog(m), m.along, boss.pos)
        if (t < TIME.slip) break
        putXYZ(boss.pos, center.x, TOP.log, center.z)
        boss.parts[PART.dam + stage].on = false; boss.dizzy = 1
        if (stageWon(boss, events)) s.own.won = true
        m.tries = 0; m.lesson = false
        act(boss, 'dizzy', events)
        break
      case 'dizzy':
        boss.dizzy = Math.max(0, 1 - t / TIME.dizzy)
        if (boss.dizzy > 0) break
        if (!s.own.won) { putXYZ(boss.pos, center.x, TOP.dam, center.z); tidy(s, boss); act(boss, 'show', events); break }
        boss.parts[PART.tiny].on = false
        act(boss, 'bow', events)
        break
    }
    show(s, boss, m)
  },

  mark(s, boss, wanted) {
    const m = memory(s), logs = m.chewed.map((i) => PART.log + i)
    let part = wanted
    // The button means what he aims at. Without an aim he throws at the big belly, like everybody would.
    if (part === undefined) {
      part = PART.belly
      // The pale peel on the log shows the place, so the button must hit it too. Only for a hand that has stopped to look: blind strokes never rest.
      if (boss.parts[PART.hint].on && !s.own.finger.down && s.time - s.own.lastPull > CALM) part = PART.log + lastLog(m)
      else if (s.phase === 'pull') {
        const off = (i: number) => Math.abs(wrap(yawTo(s.monkey.pos, boss.parts[i].pos) - s.aim.yaw))
        for (const i of logs) if (off(i) < off(part)) part = i
      }
    }
    if (part !== PART.belly && !logs.includes(part)) return null
    if (part === PART.belly) return boss.parts[PART.belly].on ? part : null
    // Too late for the log: it meets his back.
    if (landing(boss, m, part - PART.log) > PLACE.last) return PART.belly
    return m.lying.some((p) => p.log === part - PART.log && !p.early && !(m.lesson && !m.wasted)) ? null : part
  },

  spot(s, boss, part) {
    if (part === PART.belly) return boss.parts[PART.belly].pos
    return isLog(part) && boss.parts[part].on ? onLog(s, part - PART.log, landing(boss, memory(s), part - PART.log)) : null
  },

  peel(s, boss, part, events) {
    const m = memory(s), log = part - PART.log
    if (part === PART.belly || landing(boss, m, log) > PLACE.last) {
      const pos = { ...boss.parts[PART.belly].pos }
      events.push({ type: 'peelBounce', pos }, { type: 'bossNo', pos })
      return
    }
    // A peel of the player on the log of the first round is as good as any.
    if (m.lesson) m.lying = []
    m.lying.push({ log, at: landing(boss, m, log), early: false })
    m.wasted = true
  },
}

/** The parts that follow from the rest. */
function show(s: Sim, boss: BossState, m: Memory): void {
  const { parts, mode } = boss, belly = parts[PART.belly]
  putXYZ(belly.pos, boss.pos.x, boss.pos.y + 0.9, boss.pos.z)
  belly.on = mode !== 'slip' && mode !== 'dizzy' && mode !== 'bow'
  for (const i of [0, 1]) {
    const lying = m.lying[i], part = parts[PART.peel + i]
    part.on = !!lying
    if (lying) onLog(s, lying.log, lying.at, part.pos)
  }
  const hint = parts[PART.hint], now = mode === 'run' || (mode === 'proud' && boss.stage < 3)
  hint.on = m.tries >= HELP.hint && now && !m.lying.some((p) => p.log === lastLog(m) && !p.early) && landing(boss, m, lastLog(m)) <= PLACE.last
  if (hint.on) put(hint.pos, onLog(s, lastLog(m), landing(boss, m, lastLog(m))))
}
