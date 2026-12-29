/** The machine checks every place of the way: no traps, a careful player gets through, and nobody gets through without looking. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { check } from '../src/sim/rush/check.ts'
import { blind, person, play, type Player } from '../src/sim/rush/players.ts'
import { MONKEYS, WAY } from '../src/sim/rush/way.ts'
import type { MonkeyId } from '../src/sim/types.ts'

const ROUNDS = 40
for (const { name, level, boss } of WAY) {
  const share = (make: (seed: number) => Player, monkey: MonkeyId = 'yaya', rounds = ROUNDS) => Array.from({ length: rounds }, (_, i) => play(level, make(i + 1), monkey)).filter((r) => r.done).length / rounds
  test(`${name}: every row can be passed`, () => { for (const line of check(level)) assert.ok(!line.startsWith('traps') || line.endsWith('none'), line); if (boss) assert.ok(check(level).every((l) => /none$|fine$/.test(l)), check(level).join('\n')) })
  for (const monkey of MONKEYS) test(`${name}: a careful player gets through as ${monkey}`, () => assert.ok(share((n) => person(0.35, 0.05, n, { knows: !!boss }), monkey) >= 0.85))
  test(`${name}: a child gets through in a few tries`, () => { const p = share((n) => person(0.6, 0.25, n, { shaky: 0.18, knows: !!boss })); assert.ok(p >= 0.6, `${p}`) })
  // The first level only teaches: wild tapping may get through now and then.
  test(`${name}: nobody gets through without looking`, () => { for (const kind of ['up', 'down', 'up and down', 'sides', 'wild', 'nothing'] as const) assert.ok(share((n) => blind(kind, n)) <= (name === 'pond1' ? 0.2 : 0.1), kind) })
}
