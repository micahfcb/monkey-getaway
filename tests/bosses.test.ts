/** What makes a boss fair for a slow child: time for the right press, one lesson, and no win for somebody who only watches. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createGame, flagOf, helpAfter, NO_HELP, step } from '../src/sim/index.ts'
import { LEVELS_BY_NAME } from '../src/sim/rush/levels/index.ts'
import { luAt } from '../src/sim/rush/levels/loop.ts'
import { blind, person, play, small } from '../src/sim/rush/players.ts'
import type { Run } from '../src/sim/rush/run.ts'
import type { Command } from '../src/sim/types.ts'
import { bendAt } from '../src/sim/rush/foe.ts'
import { zOf } from '../src/sim/rush/shape.ts'
import { FOE } from '../src/sim/rush/tuning.ts'

const { beaver, loop, ball, poop } = LEVELS_BY_NAME
/** Hits and misses in a minute of somebody who knows the key, but presses it only `late` seconds after it was asked for. The lesson does not count. */
function slowly(level: typeof loop, late: number, hearts: number) {
  const hand = person(0.3, 0, 4, { knows: true }), { rules } = level.course!.foe!; let asked = 0
  return play(level, (s, dt) => { s.own.dull = s.rush.foe!.round; const c = hand(s, dt); if (s.rush.foe!.ride < 0) { asked = 0; return c } const now = rules.now(s); asked = now ? asked + dt : 0; return now && asked >= late ? [now] : [] }, 'yaya', 60, { from: { flag: -1, bananas: 0, caught: 0, misses: 0, hearts } })
}
test('Lu and the ball: the right press counts for 1.8 seconds, at every speed', () => {
  for (const level of [loop, ball]) for (const hearts of [3, 2, 1]) { const r = slowly(level, 1.8, hearts); assert.ok(r.hits > 0 && r.missed === 0, `${level.id} ${hearts}: ${r.hits} ${r.missed}`) }
})
test('every small child beats every boss within three tries', () => {
  for (const level of [beaver, loop, ball, poop]) for (let n = 1; n <= 20; n++) { let done = false; for (let k = 0; k < 3 && !done; k++) done = play(level, small(n * 10 + k, true)).done; assert.ok(done, `${level.id} ${n}`) }
})
test('the ball waits in his first round for the way to the goal, and then for the way out', () => {
  const s = createGame(ball) as Run, asked: string[] = []
  for (let t = 0; t < 60 * 60 && s.rush.foe!.hearts === FOE.hearts; t++) { const { lesson } = s.rush, go = lesson?.waiting && lesson.waits > 2; if (go) asked.push(`${lesson.got}`); s.monkey.safe = 1; step(s, go ? [{ type: 'lane', way: lesson.wants === 'left' ? -1 : 1 }] : []) }
  assert.equal(s.rush.foe!.hearts, FOE.hearts - 1); assert.deepEqual([...new Set(asked)], ['0', '1'])
})
test('whoever only watches loses at every boss', () => {
  for (const level of [beaver, loop, ball, poop]) { const r = play(level, blind('nothing', 1), 'yaya', 200); assert.equal(r.end.phase, 'splash', level.id); assert.equal(r.hits, 0) }
})
test('the curtain of Lu is open only while he waits there', () => {
  const s = createGame(loop) as Run, hand = person(0.3, 0, 4, { knows: true })
  for (let t = 0; t < 60 * 60 && s.phase !== 'bossWon'; t++) { step(s, hand(s, 1 / 60)); if (['show', 'turn', 'snap', 'roll', 'laugh'].includes(s.boss!.mode)) assert.equal(luAt(s).open, 0, s.boss!.mode) }
})
/** Up to five tries, each with what the last one left: help, flag, hearts. The try that wins, or 0. */
function tries(level: typeof loop, make: (n: number) => ReturnType<typeof blind>): number {
  let help = NO_HELP, from: ReturnType<typeof flagOf> = null
  for (let n = 1; n <= 5; n++) { const { done, end } = play(level, make(n), 'yaya', 300, { known: n > 1, help, from }); if (done) return n; help = helpAfter(help, end); from = flagOf(end) }
  return 0
}
test('from pond 2 on nobody gets through without going to the side, however often he tries', () => {
  for (const [name, level] of Object.entries(LEVELS_BY_NAME)) if (!level.practice && name !== 'pond1' && name !== 'stretch') for (const kind of ['nothing', 'up', 'down', 'up and down'] as const) assert.equal(tries(level, (n) => blind(kind, n)), 0, `${name} ${kind}`)
})
test('leaps alone never beat the beaver, in whatever beat', () => {
  for (let beat = 0.3; beat < 2.5; beat += 0.1) assert.equal(tries(beaver, (n) => { let wait = n * 0.13; return (_, dt) => { wait -= dt; if (wait > 0) return []; wait = beat; return [{ type: 'up' }] } }), 0, `${beat}`)
})
test('the strings of the poop leave two seconds to think before each one, in every round', () => {
  const s = createGame(poop) as Run, won = new Set<number>(), seen = new Set<number>(); let wait = 2, bend = -1
  for (let t = 0; t < 60 * 120 && s.phase !== 'bossWon'; t++) {
    s.monkey.safe = 1; const { from, stage } = bendAt(s), c: Command[] = []; if (from !== bend) { bend = from; wait = 2; if (stage > 0) seen.add(from) }
    wait -= 1 / 60; const next = stage > 0 && wait <= 0 ? s.rush.foe!.strings!.filter((l) => l.taken < 0 && l.over === 'water').sort((a, b) => Math.abs(a.path - s.rush.path) - Math.abs(b.path - s.rush.path))[0] : undefined
    if (next && next.path !== s.rush.path) { c.push({ type: 'lane', way: next.path < s.rush.path ? -1 : 1 }); wait = 0.45 } else if (next && s.rush.z > zOf(next.from) - 2) { c.push({ type: 'up' }); wait = 0.45 }
    for (const e of step(s, c)) { if (e.type === 'string') wait = 2; if (e.type === 'bossHit') won.add(bend) }
  }
  assert.ok(seen.size >= FOE.hearts); assert.deepEqual([...won], [...seen])
})

test('a fast player can finish the Lantern rematch after a late arrival', () => {
  for (const seed of [9, 42]) {
    const result = play(LEVELS_BY_NAME.lanternBoss, person(0.3, 0, seed, { knows: true }), 'yaya', 120)
    assert.ok(result.done, `seed ${seed} got stuck`)
    assert.equal(result.hits, 3)
  }
})
