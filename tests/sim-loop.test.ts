/** Lu the loop: his secret, his three stages, and that nobody gets stuck or loses what was won. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ALL_LEVELS, BOSS_PART, copyInto, copyOf, createGame, step } from '../src/sim/index.ts'
import { LU, NEED, PART } from '../src/sim/bosses/loop.ts'
import { createRnd, DEG, flat, wrap, yawTo } from '../src/sim/math.ts'
import { playRound } from '../src/sim/players/run.ts'
import type { Command, GameEvent, GameState, MonkeyId } from '../src/sim/types.ts'

const river3 = ALL_LEVELS.find((l) => l.boss === 'loop')!, FIRST = river3.arena!.first
const has = (events: GameEvent[], type: GameEvent['type']) => events.some((e) => e.type === type)
const mode = (...names: string[]) => (s: GameState) => names.includes(s.boss!.mode)
const stars = (s: GameState) => [0, 1].filter((i) => s.boss!.parts[PART.star + i].on).length
function until(s: GameState, done: (s: GameState) => boolean, commands: () => Command[] = () => []): GameEvent[] {
  const all: GameEvent[] = []
  for (let i = 0; i < 2400 && !done(s); i++) all.push(...step(s, commands()))
  assert.ok(done(s), `still ${s.boss?.mode} and ${s.phase} after 40 s`)
  return all
}
const next = (s: GameState) => s.level.vines[s.level.vines[s.monkey.vine!].next[0]]
const aim = (s: GameState, off = 0, pull = 0.85): Command[] => (s.monkey.vine === null ? [] : [{ type: 'aim', pull, yaw: wrap(yawTo(s.level.vines[s.monkey.vine].anchor, next(s).anchor) + off - s.level.vines[s.monkey.vine].base!) }])
/** Lets go now, and waits until he hangs again. */
const go = (s: GameState) => [...step(s, [{ type: 'release' }]), ...until(s, (s) => s.phase === 'hang' || s.phase === 'bossWon' || s.phase === 'won')]
/** The boss at this stage, after his show. The player hangs on the vine before his gap. */
function before(stage: 1 | 2 | 3 = 1, monkey: MonkeyId = 'yaya'): GameState {
  const s = createGame(river3, monkey, 0, stage)
  until(s, mode('laugh', 'roll')); until(s, mode('still')); ready(s)
  return s
}
/** Follows him, until the next hop goes through his gap. */
function ready(s: GameState): void {
  until(s, (s) => s.phase === 'hang' && mode('still', 'wind', 'turn')(s))
  const here = s.level.vines[s.monkey.vine!].anchor, to = next(s).anchor
  if (flat(s.boss!.pos, here) + flat(s.boss!.pos, to) > 1.4 * flat(here, to)) { for (let i = 0; i < 40; i++) step(s, aim(s)); go(s) }
  until(s, mode('still'))
}
/** Through him, when he turns and the ring is lit. */
function pass(s: GameState): GameEvent[] {
  until(s, (s) => mode('turn', 'slip')(s) && s.aim.targetVine === next(s).id, () => aim(s))
  return go(s)
}

test('the last vine of river 3 leads to him, and he can be met again at the stage that was reached', () => {
  let met: GameState['phase'] | null = null
  playRound(river3, 'strong', 1, 0, (s) => { if (!met && s.boss) { met = s.phase; assert.equal(s.monkey.vine, FIRST) } })
  assert.equal(met, 'bossIntro')
  const s = createGame(river3, 'yaya', 0, 3)
  assert.equal(s.boss!.stage, 3); assert.ok(s.peels > 0 && s.boss!.parts[PART.friend].on)
})

test('his first round: in the middle of the ring he shows the secret, and nothing happens to anybody', () => {
  const s = createGame(river3, 'yaya', 0, 1), events = until(s, mode('roll'))
  assert.deepEqual(events.filter((e) => e.type === 'bossMode').map((e) => e.mode), ['snap', 'still', 'wind', 'turn', 'wobble', 'laugh', 'roll'])
  assert.equal(s.boss!.stage, 1); assert.equal(stars(s), 0); assert.ok(flat(s.boss!.pos, river3.arena!.center) < 0.1)
  // Hops around him while he shows it count for nothing.
  const t = createGame(river3, 'yaya', 0, 1)
  until(t, (s) => s.phase === 'hang')
  for (let i = 0; i < 40; i++) step(t, aim(t))
  assert.ok(!has(go(t), 'bossNo')); assert.equal(t.monkey.vine, FIRST + 1); assert.equal(stars(t), 0)
})

test('a hop against him while he stands still: he snaps shut before it, laughs, and nothing is lost', () => {
  const s = before(), { vine } = s.monkey
  s.bananas = 9
  for (let i = 0; i < 40; i++) step(s, aim(s))
  assert.ok(mode('still')(s)); assert.equal(s.aim.targetVine, null, 'the aim line ends at him')
  const at = s.time, events = go(s), modes = events.filter((e) => e.type === 'bossMode').map((e) => e.mode)
  assert.ok(modes.indexOf('snap') >= 0 && events.findIndex((e) => e.type === 'bossMode' && e.mode === 'snap') < events.findIndex((e) => e.type === 'bossNo'))
  assert.equal(s.monkey.vine, vine); assert.equal(s.bananas, 9); assert.ok(s.time - at < 4.5, `it costs ${(s.time - at).toFixed(1)} s`)
  until(s, mode('laugh', 'turn')); until(s, mode('turn')); assert.ok(s.boss!.parts[PART.hint].on, 'now a ghost shows the way')
})

test('through his middle while he turns: he gets dizzy, and two of those win a stage', () => {
  for (const stage of [1, 2, 3] as const) {
    const s = before(stage)
    for (let i = 0; i < NEED[stage - 1]; i++) {
      assert.equal(stars(s), i)
      const events = pass(s)
      assert.ok(!has(events, 'bossNo') && !has(events, 'fall')); assert.equal(has(events, 'bossHit'), i === NEED[stage - 1] - 1)
      if (i < NEED[stage - 1] - 1) ready(s)
    }
    if (stage < 3) { assert.equal(s.boss!.stage, stage + 1); until(s, mode('show')); assert.ok(flat(s.boss!.pos, river3.arena!.center) < 0.1) }
  }
})

test('stage 2: he rolls to and fro while he turns, so the way is open only for a part of it, but long enough', () => {
  const s = before(2)
  until(s, mode('turn'), () => aim(s))
  let open = 0, all = 0, longest = 0, now = 0
  while (mode('turn')(s)) { step(s, aim(s)); all++; now = s.aim.targetVine === null ? 0 : now + 1; open += now ? 1 : 0; longest = Math.max(longest, now) }
  assert.ok(open / all > 0.2 && open / all < 0.7, `open for ${Math.round((100 * open) / all)}%`); assert.ok(longest / 60 > 0.7, `${(longest / 60).toFixed(2)} s in a row`)
})

test('stage 3: a peel sends him spinning at once, a peel is never wasted, and without any peel he turns after a while', () => {
  const s = before(3)
  s.peels = 2
  const events = step(s, [{ type: 'throw' }])
  assert.ok(has(events, 'throw')); assert.equal(s.flying[0].target, BOSS_PART + PART.middle)
  until(s, mode('slip')); assert.ok(has(step(s, [{ type: 'throw' }]), 'noPeel')); assert.equal(s.peels, 1)
  assert.ok(!has(pass(s), 'bossNo')); assert.equal(stars(s), 1)
  const t = before(3), at = t.time
  t.peels = 0
  until(t, mode('turn')); assert.ok(t.time - at < 8, `he turns after ${(t.time - at).toFixed(1)} s`)
})

test('the ring lights up only when he lets the flier through, at every moment and in every stage', () => {
  const rnd = createRnd(11), monkeys: MonkeyId[] = ['yaya', 'tiny', 'long', 'heavy', 'bouncy']
  let lit = 0, dark = 0, lucky = 0
  for (let i = 0; i < 240; i++) {
    const s = before(((i % 3) + 1) as 1 | 2 | 3, monkeys[i % 5]), off = rnd.bell(9 * DEG), wait = rnd.range(0.6, 9)
    if (i % 6 === 2) step(s, [{ type: 'throw' }])
    for (let t = 0; t < wait * 60; t++) step(s, aim(s, off))
    const { targetVine } = s.aim, events = go(s), grab = events.find((e) => e.type === 'grab')
    if (targetVine === null) { dark++; if (grab) lucky++; continue }
    lit++
    assert.ok(grab?.type === 'grab' && grab.vine === targetVine, `a lit ring fooled ${s.monkey.id} at stage ${(i % 3) + 1}`)
  }
  assert.ok(lit > 60 && dark > 60 && lucky <= 8, `${lit} lit, ${dark} dark, ${lucky} came through a dark one`)
})

test('Tiny fits more easily than the others', () => {
  const share = (monkey: MonkeyId) => {
    const s = before(2, monkey); let open = 0
    until(s, mode('turn'), () => aim(s)); while (mode('turn')(s)) { step(s, aim(s)); if (s.aim.targetVine !== null) open++ }
    return open
  }
  assert.ok(share('tiny') > 1.1 * share('heavy'), `${share('tiny')} steps against ${share('heavy')}`)
})

test('whoever only waits is never pushed off, and sees where to go', () => {
  const s = createGame(river3, 'yaya', 0, 1), all: GameEvent[] = []
  for (let i = 0; i < 60 * 60; i++) all.push(...step(s, []))
  assert.equal(s.monkey.vine, FIRST); assert.ok(!has(all, 'fall') && has(all, 'hint')); assert.equal(s.hint, FIRST + 1)
})

test('after the third stage he opens the cage, gives a ride, and the round is won', () => {
  const s = before(3)
  pass(s); ready(s)
  const events = pass(s)
  events.push(...until(s, (s) => s.phase === 'won'))
  assert.ok(has(events, 'bossWon') && s.goals.friends && !s.boss!.parts[PART.friend].on)
  assert.ok(['bow', 'ride'].every((m) => events.some((e) => e.type === 'bossMode' && e.mode === m)))
})

test('he stays inside the ring, on the water, and the copy for the picture has everything', () => {
  const l = river3, copy = copyOf(createGame(l, 'yaya', 0, 1)), { center } = l.arena!
  playRound(l, 'average', 3, 0, (s) => {
    if (!s.boss) return
    copyInto(copy, s)
    assert.ok(flat(s.boss.pos, center) < 7.8 && s.boss.pos.y === LU.foot && s.boss.open! >= 0 && s.boss.open! <= 1)
    assert.deepEqual(copy.boss, s.boss)
  }, 1)
})

test('bananas grow back around him, so nobody runs out of peels for long', () => {
  const s = before(3), at = s.monkey.vine!
  s.peels = 0
  s.taken.fill(true, FIRST, FIRST + 6)
  until(s, (s) => !s.taken[FIRST + ((at - FIRST + 1) % 6)])
})
