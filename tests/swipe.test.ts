import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSwipe, type Move } from '../src/game/thumbs.ts'

type Leg = { to: [number, number]; ms: number } | { rest: number }
/** A finger that goes from corner to corner, one place for each 8 ms, with whole pixels as a tablet gives them. */
function hand(legs: Leg[], { tremble = 0 } = {}): Move[] {
  let x = 200, y = 400, time = 0, n = 0; const swipe = createSwipe(x, y, time), out: Move[] = []
  const put = (px: number, py: number) => { n++; const m = swipe(Math.round(px + tremble * Math.sin(n * 2.1)), Math.round(py + tremble * Math.cos(n * 1.7)), time); if (m) out.push(m) }
  for (const leg of legs) {
    if ('rest' in leg) { for (let t = 0; t < leg.rest; t += 8) { time += 8; if (tremble) put(x, y) } continue }
    const [dx, dy] = leg.to, steps = Math.max(1, Math.round(leg.ms / 8)), fx = x, fy = y
    for (let i = 1; i <= steps; i++) { time += 8; put(fx + (dx * i) / steps, fy + (dy * i) / steps) }
    x = fx + dx; y = fy + dy
  }
  return out
}
const go = (dx: number, dy: number, ms = 120): Leg => ({ to: [dx, dy], ms })
/** A thumb turns around its root: `from` and `to` in degrees, 0 is to the right, 90 is up. */
const arc = (from: number, to: number, r = 150, ms = 200): Leg[] => Array.from({ length: 12 }, (_, i) => { const a = (k: number) => ((from + ((to - from) * k) / 12) * Math.PI) / 180; return go(r * (Math.cos(a(i + 1)) - Math.cos(a(i))), -r * (Math.sin(a(i + 1)) - Math.sin(a(i))), ms / 12) })

test('one swipe is one move, short or long, fast or slow', () => {
  for (const [dx, dy, want] of [[-1, 0, 'left'], [1, 0, 'right'], [0, -1, 'up'], [0, 1, 'down']] as const) for (const far of [26, 60, 220]) for (const ms of [40, 120, 700]) assert.deepEqual(hand([go(dx * far, dy * far, ms)]), [want], `${want}, ${far} px in ${ms} ms`)
  assert.deepEqual(hand([go(30, 0, 1500)]), ['right'], 'very slow and small')
})
test('a tap does nothing, also with a thumb that rolls or trembles', () => {
  assert.deepEqual(hand([go(7, 5, 80)]), []); assert.deepEqual(hand([go(-9, 8, 60), go(6, -5, 40)]), []); assert.deepEqual(hand([{ rest: 1200 }], { tremble: 2.5 }), [])
})
test('slanted: the longer side wins', () => {
  assert.deepEqual(hand([go(60, 45)]), ['right']); assert.deepEqual(hand([go(-45, -62)]), ['up']); assert.deepEqual(hand([go(-70, 64)]), ['left']); assert.deepEqual(hand([go(40, 80)], { tremble: 2 }), ['down'])
})
test('a thumb draws an arc: still one move', () => {
  assert.deepEqual(hand(arc(80, 150)), ['left'], 'right thumb to the left'); assert.deepEqual(hand(arc(100, 30)), ['right'], 'left thumb to the right')
  assert.deepEqual(hand(arc(5, 70)), ['up']); assert.deepEqual(hand(arc(70, 5)), ['right'], 'begins to the side, and ends down'); assert.deepEqual(hand(arc(100, 170, 110, 500)), ['left'])
})
test('the way back of the hand is no move', () => {
  assert.deepEqual(hand([go(70, 0), go(-70, 4)]), ['right']); assert.deepEqual(hand([go(0, -60), go(3, 80, 90)]), ['up']); assert.deepEqual(hand([go(70, 0), { rest: 160 }, go(-70, 0)]), ['right'], 'a short stop at the end')
})
test('a second swipe without lifting: after a stop, after the way back, and around a corner', () => {
  assert.deepEqual(hand([go(60, 0), { rest: 150 }, go(60, 0)]), ['right', 'right']); assert.deepEqual(hand([go(60, 0), go(-60, 0), go(60, 0)]), ['right', 'right'])
  assert.deepEqual(hand([go(60, 0), go(0, -70)]), ['right', 'up']); assert.deepEqual(hand([go(60, 0), { rest: 140 }, go(0, 40)]), ['right', 'down']); assert.deepEqual(hand([go(60, 0), { rest: 320 }, go(-50, 0)]), ['right', 'left'], 'he has waited, so he means it')
})
test('a trembling hand makes one move, too', () => { for (let far = 40; far < 200; far += 7) assert.deepEqual(hand([go(far, far * 0.3, 300)], { tremble: 3 }), ['right']) })
test('the same with another tablet: a place each 16 ms, and a long arc', () => {
  const along = (at: (k: number) => [number, number], ms: number, from = 0) => Array.from({ length: Math.round(ms / 16) + 1 }, (_, i) => [...at(Math.min(1, (i * 16) / ms)), from + i * 16] as const)
  const moves = (all: (readonly [number, number, number])[]) => { const f = createSwipe(...all[0]); return all.slice(1).map((p) => f(...p)).filter((m) => m !== null) }
  for (const s of [1, -1]) assert.deepEqual(moves(along((k) => [500 + s * 150 * Math.sin(k * 1.1), 400 - 150 * (1 - Math.cos(k * 1.1))], 260)), [s > 0 ? 'right' : 'left'])
  assert.deepEqual(moves([...along((k) => [500 + 90 * k, 400], 160), ...along((k) => [590, 400 - 130 * k], 200, 176)]), ['right', 'up'])
  assert.deepEqual(moves(along((k) => [500 + 9 * k, 400 + 7 * k], 120)), [])
})
