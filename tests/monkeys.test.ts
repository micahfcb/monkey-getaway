/** Each friend does one small thing better, and one sees it. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createGame, step } from '../src/sim/index.ts'
import { buildCourse } from '../src/sim/rush/course.ts'
import { LEVELS_BY_NAME } from '../src/sim/rush/levels/index.ts'
import { CREW } from '../src/sim/rush/monkeys.ts'
import { MONKEYS, WAY } from '../src/sim/rush/way.ts'
import type { Command, MonkeyId } from '../src/sim/types.ts'

const DT = 1 / 60, { level } = WAY.find((w) => w.name === 'pond2')!
/** Seconds from a press until `done` says so, on an open piece of the first way. */
function after(monkey: MonkeyId, press: Command, done: (s: ReturnType<typeof createGame>) => boolean): number {
  const s = createGame(level, monkey); while (s.phase !== 'swing') step(s, [])
  step(s, [press]); for (let t = DT; t < 3; t += DT) { if (done(s)) return t; step(s, []) } return Infinity
}
test('Tiny is the fastest to the side', () => {
  const [tiny, ...rest] = (['tiny', 'yaya', 'long', 'heavy', 'bouncy'] as const).map((m) => after(m, { type: 'lane', way: 1 }, (s) => Math.abs(s.rush!.side - 2.7) < 0.01))
  for (const t of rest) assert.ok(tiny < t * 0.75, `${tiny} and ${t}`)
})
test('Bouncy leaps longer and higher', () => {
  const long = (m: MonkeyId) => { let started = false; return after(m, { type: 'up' }, (s) => { started ||= s.rush!.move === 'leap'; return started && s.rush!.move !== 'leap' }) }
  const high = (m: MonkeyId) => { let top = 0; after(m, { type: 'up' }, (s) => { top = Math.max(top, s.rush!.up); return s.time > 2 }); return top }
  assert.ok(long('bouncy') > long('yaya') + 0.08); assert.ok(high('bouncy') > high('yaya') * 1.15); assert.ok(long('yaya') < 3)
})
test('Long Arms eats from the next path', () => {
  const eaten = (m: MonkeyId) => { const s = createGame(LEVELS_BY_NAME.river1, m); while (s.rush!.z < 90 && s.time < 60 && s.phase !== 'splash') step(s, []); return s.bananas }
  assert.ok(eaten('long') > eaten('yaya'))
})
test('a flying ball bounces off Big One, and a rock does not', () => {
  const falls = (m: MonkeyId, danger: string) => { const s = createGame(buildCourse('test', `${'..... .....\n'.repeat(5)}${danger} .....\n${'..... .....\n'.repeat(5)}`, 1, {}), m); let n = 0; while (s.rush!.z < 50 && !n) for (const e of step(s, [])) if (e.type === 'fall') n++; return n }
  assert.equal(falls('yaya', '..o..'), 1); assert.equal(falls('heavy', '..o..'), 0); assert.equal(falls('heavy', '..w..'), 1)
})
test('whoever is played himself is not among the four whom he chases', () => {
  for (const m of MONKEYS) { assert.equal(new Set(CREW[m]).size, 4); assert.ok(!CREW[m].includes(m)) }
})
