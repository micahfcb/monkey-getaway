/** What makes a boss fair for a slow child: time for the right press, one lesson, and no win for somebody who only watches. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createGame, step } from '../src/sim/index.ts'
import { LEVELS_BY_NAME } from '../src/sim/rush/levels/index.ts'
import { luAt } from '../src/sim/rush/levels/loop.ts'
import { blind, person, play, small } from '../src/sim/rush/players.ts'
import type { Run } from '../src/sim/rush/run.ts'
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
