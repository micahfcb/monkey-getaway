/** Swipes of a small hand: slow, slanted, curved, and with a way back. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createFlick, type Move } from '../src/game/thumbs.ts'

type Point = [x: number, y: number, ms: number]
const swipe = (at: (k: number) => [number, number], ms: number, from = 0): Point[] => Array.from({ length: Math.round(ms / 16) + 1 }, (_, i, ) => { const t = i * 16; const [x, y] = at(Math.min(1, t / ms)); return [x, y, from + t] })
const moves = (points: Point[]): Move[] => { const f = createFlick(...points[0]); return points.slice(1).map((p) => f(...p)).filter((m) => m !== null) }

test('a straight swipe is one move, in all four ways', () => {
  for (const [x, y, move] of [[-1, 0, 'left'], [1, 0, 'right'], [0, -1, 'up'], [0, 1, 'down']] as const) for (const ms of [80, 200, 450, 700]) assert.deepEqual(moves(swipe((k) => [500 + x * 160 * k, 400 + y * 160 * k], ms)), [move], `${move} ${ms}`)
})
test('a slanted swipe counts for its longer side', () => assert.deepEqual(moves(swipe((k) => [500 - 150 * k, 400 - 100 * k], 250)), ['left']))
test('a thumb that swipes in an arc makes one move', () => {
  for (const s of [1, -1]) assert.deepEqual(moves(swipe((k) => [500 + s * 150 * Math.sin(k * 1.1), 400 - 150 * (1 - Math.cos(k * 1.1))], 260)), [s > 0 ? 'right' : 'left'])
})
test('a small way back is no move, and a tap neither', () => {
  assert.deepEqual(moves([...swipe((k) => [500 + 120 * k, 400], 160), ...swipe((k) => [620 - 45 * k, 400], 120, 176)]), ['right'])
  assert.deepEqual(moves(swipe((k) => [500 + 9 * k, 400 + 7 * k], 120)), [])
})
test('the same way again after a rest, and a clear turn, count without lifting', () => {
  assert.deepEqual(moves([...swipe((k) => [500 + 90 * k, 400], 160), ...swipe((k) => [590 + 90 * k, 400], 160, 460)]), ['right', 'right'])
  assert.deepEqual(moves([...swipe((k) => [500 + 90 * k, 400], 160), ...swipe((k) => [590, 400 - 130 * k], 200, 176)]), ['right', 'up'])
})
test('a tremble while it rests is no move', () => assert.deepEqual(moves(swipe((k) => [500 + 3 * Math.sin(k * 60), 400 + 3 * Math.cos(k * 47)], 1500)), []))
