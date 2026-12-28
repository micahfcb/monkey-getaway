/** The beaver: his secret, his three stages, and that nobody gets stuck or loses what was won. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BOSS_PART, copyInto, copyOf, createGame, LEVELS, step } from '../src/sim/index.ts'
import { PART } from '../src/sim/bosses/beaver.ts'
import { flat, wrap, yawTo } from '../src/sim/math.ts'
import { playRound } from '../src/sim/players/run.ts'
import type { Sim } from '../src/sim/state.ts'
import type { Command, GameEvent, GameState } from '../src/sim/types.ts'

const pond3 = LEVELS[2], FIRST = pond3.arena!.first
const meet = (stage: 1 | 2 | 3 = 1) => createGame(pond3, 'yaya', 0, stage)
const has = (events: GameEvent[], type: GameEvent['type']) => events.some((e) => e.type === type)
const lying = (s: GameState) => [0, 1, 2, 3, 4, 5].filter((i) => s.boss!.parts[PART.log + i].on)
/** Steps until something is true. Fails after 40 s. */
function until(s: GameState, done: (s: GameState) => boolean, commands: () => Command[] = () => []): GameEvent[] {
  const all: GameEvent[] = []
  for (let i = 0; i < 2400 && !done(s); i++) all.push(...step(s, commands()))
  assert.ok(done(s), `still ${s.boss?.mode} after 40 s`)
  return all
}
const mode = (name: string) => (s: GameState) => s.boss!.mode === name
/** To the next vine of the ring. */
function leave(s: GameState): void {
  const from = s.level.vines[s.monkey.vine!], to = s.level.vines[from.next[0]], yaw = wrap(yawTo(from.anchor, to.anchor) - from.base!)
  for (let i = 0; i < 40; i++) step(s, [{ type: 'aim', pull: 0.8, yaw }])
  step(s, [{ type: 'release' }])
  until(s, (s) => s.monkey.vine === to.id)
}
/** Up to the moment when he stands on the log. The player leaves each vine that he works on. */
function toLog(s: GameState): void {
  if (s.boss!.stage === 1) until(s, mode('laugh'))
  until(s, (s) => !mode('proud')(s) && !mode('look')(s))
  for (let i = 0; i < 4 && !mode('proud')(s) && !mode('look')(s); i++) {
    until(s, (s) => mode('proud')(s) || mode('look')(s) || (s.phase === 'hang' && (mode('gnaw')(s) || mode('chew')(s))))
    if (mode('gnaw')(s) || mode('chew')(s)) { leave(s); until(s, (s) => !mode('gnaw')(s) && !mode('chew')(s)) }
  }
  until(s, (s) => mode('proud')(s) || mode('look')(s))
}
const throwAt = (s: GameState, part: number) => { s.peels = 3; return step(s, [{ type: 'throw', hazard: BOSS_PART + part }]) }

test('the last vine of pond 3 leads to him, and he can be met again at the stage that was reached', () => {
  let met: GameState['phase'] | null = null
  playRound(pond3, 'strong', 1, 0, (s, events) => { if (!met && s.boss) { met = s.phase; assert.ok(has(events, 'grab')); assert.equal(s.monkey.vine, FIRST) } })
  assert.equal(met, 'bossIntro')
  const s = meet(3)
  assert.equal(s.phase, 'bossIntro'); assert.equal(s.boss!.stage, 3); assert.ok(s.peels > 0); assert.equal(s.queen.sees, true)
  assert.deepEqual([1, 2, 3].map((i) => s.boss!.parts[PART.dam + i - 1].on), [false, false, true])
  step(s, [{ type: 'aim', pull: 1, yaw: 0 }]); assert.equal(s.phase, 'bossIntro')
  until(s, (s) => s.phase === 'hang')
})

test('his first round: far from the player, he shows the secret and nothing happens', () => {
  const s = meet(), events = until(s, mode('laugh'))
  assert.deepEqual(events.filter((e) => e.type === 'bossMode').map((e) => e.mode), ['swim', 'warn', 'chew', 'crack', 'proud', 'run', 'wobble', 'run', 'laugh'])
  assert.equal(s.monkey.vine, FIRST); assert.equal(s.boss!.stage, 1); assert.ok(!has(events, 'fall') && !has(events, 'bossHit'))
})

test('peels bounce off his belly, and the button throws at the belly unless the player aims at a log', () => {
  const s = meet()
  toLog(s); s.peels = 3
  step(s, [{ type: 'throw' }]); assert.equal(s.flying[0].target, BOSS_PART + PART.belly)
  assert.ok(has(until(s, (s) => !s.flying.length), 'peelBounce')); assert.equal(s.boss!.stage, 1)
  const [log] = lying(s), from = s.level.vines[s.monkey.vine!], yaw = wrap(yawTo(from.anchor, s.boss!.parts[PART.log + log].pos) - from.base!)
  for (let i = 0; i < 10; i++) step(s, [{ type: 'aim', pull: 0.3, yaw }])
  step(s, [{ type: 'aim', pull: 0.3, yaw }, { type: 'throw' }]); assert.equal(s.flying[0].target, BOSS_PART + PART.log + log)
})

test('he gnaws the vine of the player: a clear sign, then it drops, she catches him, and brings him to a vine that holds', () => {
  const s = meet()
  until(s, mode('laugh')); until(s, mode('warn'))
  assert.equal(s.hint, FIRST + 1)
  s.bananas = 9
  const at = s.time, events = until(s, (s) => s.down![FIRST])
  assert.ok(s.time - at >= 1.9, `only ${(s.time - at).toFixed(1)} s`)
  events.push(...until(s, (s) => s.phase === 'hang'))
  assert.ok(has(events, 'fall') && has(events, 'catch')); assert.equal(s.monkey.vine, FIRST + 1); assert.equal(s.bananas, 9)
  until(s, (s) => !s.down![FIRST])
})

test('whoever leaves early gets a quick fight: the vine drops behind him, and he is awaited at the next tree', () => {
  const s = meet()
  until(s, mode('laugh')); until(s, mode('gnaw'))
  const at = s.time
  leave(s)
  assert.ok(s.down![FIRST]); assert.equal(s.stats.misses, 0)
  until(s, mode('warn')); assert.equal(s.monkey.vine, FIRST + 1)
  assert.ok(s.time - at < 4, `${(s.time - at).toFixed(1)} s for one hop`)
})

test('a hop that has begun is never spoiled by the falling tree', () => {
  const s = meet()
  until(s, mode('laugh')); until(s, mode('gnaw'))
  const from = s.level.vines[s.monkey.vine!], yaw = wrap(yawTo(from.anchor, s.level.vines[from.next[0]].anchor) - from.base!)
  until(s, (s) => s.boss!.modeTime > 3.7, () => [{ type: 'aim', pull: 0.8, yaw }])
  step(s, [{ type: 'release' }]); until(s, (s) => s.phase === 'hang')
  assert.equal(s.monkey.vine, FIRST + 1); assert.equal(s.stats.misses, 0)
})

test('three stages: one log, the last of two logs, and a peel that comes while he runs', () => {
  const s = meet()
  toLog(s); throwAt(s, PART.log + lying(s)[0])
  assert.ok(has(until(s, mode('dizzy')), 'bossHit')); assert.equal(s.boss!.stage, 2)

  // The older log does nothing, and nothing is lost.
  toLog(s); assert.equal(lying(s).length, 2)
  const near = (s: GameState) => lying(s).sort((a, b) => flat(s.boss!.parts[PART.tree + a].pos, s.boss!.pos) - flat(s.boss!.parts[PART.tree + b].pos, s.boss!.pos))
  throwAt(s, PART.log + near(s)[1])
  let events = until(s, mode('laugh')); assert.ok(has(events, 'bossNo')); assert.equal(s.boss!.stage, 2)
  toLog(s); throwAt(s, PART.log + near(s)[0]); until(s, mode('dizzy')); assert.equal(s.boss!.stage, 3)

  // Too early: he looks, and jumps over it. While he runs it works, also when the early one still lies there.
  toLog(s); throwAt(s, PART.log + lying(s)[0])
  let top = 0
  events = until(s, mode('laugh'), () => { top = Math.max(top, s.boss!.pos.y); return [] })
  assert.ok(top > 1.2 && has(events, 'bossNo')); assert.equal(s.boss!.stage, 3)
  toLog(s); throwAt(s, PART.log + lying(s)[0]); until(s, mode('run')); throwAt(s, PART.log + lying(s)[0])
  events = until(s, (s) => s.phase === 'won')
  assert.ok(has(events, 'bossHit') && has(events, 'bossWon')); assert.ok(s.goals.friends)
  assert.equal(s.boss!.mode, 'bow'); assert.equal(s.boss!.parts[PART.tiny].on, false)
})

test('a peel that comes too late meets his back', () => {
  const s = meet()
  toLog(s); until(s, (s) => mode('run')(s) && s.boss!.modeTime > 1.9)
  throwAt(s, PART.log + lying(s)[0]); assert.equal(s.flying[0].target, BOSS_PART + PART.belly)
})

test('bananas grow back around him, give peels, and never count twice', () => {
  const s = meet()
  until(s, mode('laugh')); leave(s)
  const { bananas } = s, id = s.monkey.vine!
  assert.equal(bananas, 1); assert.ok(s.taken[id])
  leave(s); until(s, (s) => !s.taken[id])
  const around = s as Sim
  for (let i = 0; i < 5; i++) { until(s, (s) => s.phase === 'hang'); leave(s) }
  assert.equal(s.bananas, around.own.eaten.size); assert.ok(s.peels > 3)
})

test('the picture gets a copy of him', () => {
  const s = meet(), copy = copyOf(s)
  until(s, mode('chew'), () => { copyInto(copy, s); return [] }); copyInto(copy, s)
  assert.deepEqual(copy.boss, s.boss); assert.deepEqual(copy.down, s.down); assert.notEqual(copy.boss!.parts[0], s.boss!.parts[0]); assert.notEqual(copy.boss!.pos, s.boss!.pos)
})

test('lazy players never beat him, and beginners do within three attempts', () => {
  const wins = (name: 'masher' | 'wild' | 'releaser' | 'beginner' | 'strong', rounds: number) => Array.from({ length: rounds }, (_, i) => {
    let stage: 1 | 2 | 3 = 1
    for (let attempt = 0; attempt < 3; attempt++) { const r = playRound(pond3, name, i + 5000 * attempt, 0, undefined, stage); if (r.won) return true; stage = r.state.boss!.stage }
    return false
  }).filter(Boolean).length / rounds
  for (const name of ['masher', 'wild', 'releaser'] as const) assert.ok(wins(name, 20) < 0.05, name)
  assert.ok(wins('beginner', 40) >= 0.85); assert.equal(wins('strong', 10), 1)
})

test('a finger that stays down when he loses does not hold up the win', () => {
  const s = meet(3) as Sim, events: GameEvent[] = []
  until(s, (s) => s.phase === 'hang')
  step(s, [{ type: 'aim', pull: 0.5, yaw: 0 }])
  s.own.won = true; s.boss!.dizzy = 0
  for (let i = 0; i < 900 && s.phase !== 'won'; i++) events.push(...step(s, [{ type: 'aim', pull: 0.5, yaw: 0 }]))
  assert.equal(events.filter((e) => e.type === 'bossWon').length, 1)
  assert.equal(s.phase, 'won')
})

test('while the pale peel shows the place, the button hits that log', () => {
  const s = meet()
  until(s, mode('laugh'))
  // Whoever leaves every tree and throws nothing sees the place in a later round.
  const shown = (s: GameState) => s.boss!.parts[PART.hint].on && s.phase === 'hang'
  for (let i = 0; i < 6 && !shown(s); i++) {
    until(s, (s) => shown(s) || (s.phase === 'hang' && (mode('gnaw')(s) || mode('chew')(s))))
    if (!shown(s)) { leave(s); until(s, (s) => shown(s) || (!mode('gnaw')(s) && !mode('chew')(s))) }
  }
  assert.ok(shown(s))
  for (let i = 0; i < 36; i++) step(s, [])
  assert.ok(shown(s))
  s.peels = 3; step(s, [{ type: 'throw' }])
  until(s, mode('slip'))
})
