/** The machine checks every place of the way: no traps, a careful player gets through, and nobody gets through without looking. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { check } from '../src/sim/rush/check.ts'
import { blind, person, play, small, type Player } from '../src/sim/rush/players.ts'
import { MONKEYS, WAY } from '../src/sim/rush/way.ts'
import type { MonkeyId } from '../src/sim/types.ts'

const ROUNDS = 40
/** Pond 1 only asks for steps to the side, so half of all wild tapping gets through. That is allowed there, and in the practice. */
const EASY = ['swings', 'pond1']
/** So many small children of 100 have to get through at once. The numbers get a little lower along the way. */
const LEAST: Record<string, number> = { swings: 1, pond: 0.88, beaver: 0.8, river: 0.8, loop: 0.75, ocean: 0.75, soccer: 0.7, volcano: 0.7, poop: 0.7 }
for (const { name, level, boss } of WAY) {
  const share = (make: (seed: number) => Player, monkey: MonkeyId = 'yaya', rounds = ROUNDS) => Array.from({ length: rounds }, (_, i) => play(level, make(i + 1), monkey)).filter((r) => r.done).length / rounds
  test(`${name}: every row can be passed, and nothing asks for too much`, () => { for (const line of check(level)) if (boss || /^(traps|asks)/.test(line)) assert.match(line, /(none|fine|nothing)$/) })
  for (const monkey of MONKEYS) test(`${name}: a careful player gets through as ${monkey}`, () => assert.ok(share((n) => person(0.35, 0.05, n, { knows: !!boss }), monkey) >= 0.95))
  test(`${name}: a small child gets through at the first try`, () => { const p = share((n) => small(n, !!boss), 'yaya', 100), least = LEAST[level.practice ? name : boss ?? level.place!]; assert.ok(p >= least, `${p}`) })
  if (!EASY.includes(name)) test(`${name}: nobody gets through without looking`, () => { for (const kind of ['up', 'down', 'up and down', 'sides', 'wild', 'nothing'] as const) assert.ok(share((n) => blind(kind, n)) <= 0.1, kind) })
}
