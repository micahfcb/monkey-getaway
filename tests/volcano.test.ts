/** The rules that only the volcano has: which vent carries him, and which hole the great ball leaves. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { volcano1 } from '../src/sim/rush/levels/volcano1.ts'
import { volcano2 } from '../src/sim/rush/levels/volcano2.ts'
import { createRun, stepRun } from '../src/sim/rush/run.ts'
import { midOf, zOf } from '../src/sim/rush/shape.ts'
import { BALL, breathAt, pathOfBall } from '../src/sim/rush/volcano.ts'

const VOLCANOES = [volcano1, volcano2]
/** He comes to this row on this path. Returns the events of the next two rows. */
function comes(level: typeof volcano1, row: number, path: number): string[] {
  const s = createRun(level, 'yaya', true); s.phase = 'swing'; s.rush.z = zOf(row - 1); s.rush.path = path; s.rush.speed = 7; s.monkey.safe = 9
  return Array.from({ length: 150 }, () => stepRun(s, [], 1 / 60).map((e) => e.type)).flat()
}

test('only the vent that swells carries him', () => {
  for (const level of VOLCANOES) for (const v of level.course!.volcano.vents) assert.equal(comes(level, v.row, v.path).includes('lift'), v.wakes, `${level.id} row ${v.row} path ${v.path}`)
})
test('far away each vent shows the opposite, and two seconds before him the truth', () => {
  for (const v of volcano1.course!.volcano.vents) { assert.equal(breathAt(v, -4), v.wakes ? 0 : 1); assert.equal(breathAt(v, -2), v.wakes ? 1 : 0) }
})
test('the great ball rolls through every hole, and he can follow it one path at a time', () => {
  for (const { walls } of volcano2.course!.volcano.rollers) walls.forEach((w, i) => {
    const roller = volcano2.course!.volcano.rollers.find((r) => r.walls.includes(w))!
    assert.ok(Math.abs(pathOfBall(roller, midOf(w.row))! - w.path) < 0.05, `row ${w.row}`)
    if (i) assert.ok(Math.abs(w.path - walls[i - 1].path) <= 1, `row ${w.row}: too far to the side`)
  })
  assert.ok(BALL.ahead / 7.5 > 2, 'he sees the hole for two seconds')
})
