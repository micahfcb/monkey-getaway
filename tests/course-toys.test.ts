import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Chapter } from '../src/sim/rush/chapters.ts'
import { encoreCourses } from '../src/sim/rush/levels/encore.ts'
import { encoreCourse } from '../src/sim/rush/levels/encore/course.ts'
import { createRun, stepRun } from '../src/sim/rush/run.ts'
import { midOf } from '../src/sim/rush/shape.ts'
import type { Command, GameEvent } from '../src/sim/types.ts'

/** Isolate one interaction between two ordinary stretches. All presses go
 * through the same simulation as in a full run, with no changes to state. */
function section(chapter: Chapter, notes: string) {
  const level = encoreCourse(chapter, 1, [6, 6], 1, `. . ${notes} . . . . .`)
  const s = createRun(level, 'yaya'), events: GameEvent[] = []
  function step(...commands: Command[]) { events.push(...stepRun(s, commands, 1 / 60)) }
  function to(row: number, offset = 0) {
    while (s.rush.z < midOf(row) + offset && s.time < 15) step()
    assert.ok(s.time < 15, 'the way should keep moving')
  }
  step({ type: 'up' })
  return { s, step, to, events }
}

test('pollinating a flower opens the matching lane for this run only', () => {
  const run = section('bloom', '@3 . .BB..')
  run.to(4, 1)
  assert.equal(run.s.stats.bumps, 0)
  assert.equal(run.s.level.course!.rows[4].signs[2], 'B')
  const other = section('bloom', '@3 . .BB..')
  other.to(3)
  other.step({ type: 'lane', way: -1 })
  other.to(5)
  assert.equal(other.s.stats.bumps, 1)
})

test('winding a clock slows the approach and restores speed after the cog', () => {
  const run = section('silk', '@3 . . . B...B')
  run.to(4)
  assert.ok(run.s.rush.speed < 4)
  run.to(8)
  assert.ok(run.s.rush.speed > 5.9)
})

test('a balloon keeps him above a low obstacle and releases on Down', () => {
  const run = section('lantern', '@3 . . U')
  run.to(5)
  assert.equal(run.s.rush.up, 2)
  assert.equal(run.s.stats.bumps, 0)
  const down = section('lantern', '@3 . . D')
  down.to(5, -2)
  down.step({ type: 'down' })
  assert.equal(down.s.rush.gadget, undefined)
  down.to(5, 1)
  assert.equal(down.s.stats.bumps, 0)
})

test('a belt carries him one lane unless he jumps over it', () => {
  const ride = section('ember', '>3 . ..B..')
  ride.to(3)
  assert.equal(ride.s.rush.path, 3)
  const leap = section('ember', '>3 . ...B.')
  leap.to(2, -2)
  leap.step({ type: 'up' })
  leap.to(3)
  assert.equal(leap.s.rush.path, 2)
})

test('a drum echoes the last leap or slide only in the lane where it was played', () => {
  for (const action of ['up', 'down'] as const) {
    const chart = action === 'up' ? 'U+ . . U' : 'D+ . . D'
    for (const leave of [false, true]) {
      const run = section('honey', chart)
      run.to(2, -2)
      run.step({ type: action })
      run.to(3)
      if (leave) run.step({ type: 'lane', way: 1 })
      run.to(5, 1)
      assert.equal(run.s.stats.bumps, leave ? 1 : 0)
      assert.equal(run.events.filter(e => e.type === 'gadget').length, leave ? 1 : 2)
    }
  }
})

test('a sideways swipe through a facet clears ice on the other lanes too', () => {
  const run = section('frost', '@4 . .BB..')
  run.to(2, -1)
  run.step({ type: 'lane', way: 1 })
  run.to(3)
  run.step({ type: 'lane', way: -1 })
  run.to(4, 1)
  assert.equal(run.s.stats.bumps, 0)
  assert.equal(run.s.rush.gadget?.chapter, 'frost')
})

test('the magnetic rail holds a move across lanes and accepts the opposite swipe immediately', () => {
  const run = section('comet', '@3 . . . D')
  run.to(2, .5)
  run.step({ type: 'up' })
  run.to(3)
  run.step({ type: 'lane', way: -1 })
  run.to(4)
  assert.equal(run.s.rush.path, 1)
  assert.equal(run.s.rush.up, 2)
  run.step({ type: 'down' })
  assert.equal(run.s.rush.move, 'slide')
  run.to(6)
  assert.ok(run.s.rush.up < -1)
  assert.equal(run.s.stats.bumps, 0)
  run.to(8)
  assert.equal(run.s.rush.gadget, undefined)
  assert.ok(Math.abs(run.s.rush.up) < .01)
})

test('every new chart has a distinct route, several toys, two flags and a crown', () => {
  const routes = new Set<string>()
  for (const level of Object.values(encoreCourses)) {
    const { rows, flags, gadgets, crowns } = level.course!
    assert.equal(flags.length, 2, level.id)
    assert.ok(crowns.length, level.id)
    assert.ok(gadgets && gadgets.switches.filter(Boolean).length >= 3, level.id)
    assert.deepEqual(level.hazards, [])
    assert.deepEqual(level.blockers, [])
    routes.add(rows.map(r => r.signs.join('')).join('/'))
  }
  assert.equal(routes.size, 68)
})

test('a stampede knocks down low fences under the rider and the herd', () => {
  const run = section('dino', '@3 3 3 U')
  run.to(3)
  assert.equal(run.s.monkey.vine, null)
  assert.ok(run.s.rush.speed > 6.4)
  run.step({ type: 'lane', way: -1 })
  run.to(5, 1)
  assert.equal(run.s.stats.bumps, 0)
  run.to(6)
  assert.equal(run.s.rush.gadget, undefined)
})

test('a ship swings up through fruit and returns below the boom', () => {
  const run = section('pirate', '@3 A3 . D')
  run.to(3)
  assert.ok(run.s.rush.up > 1.8)
  run.to(5)
  assert.ok(run.s.rush.up < -.9)
  assert.ok(run.s.bananas >= 3)
  assert.equal(run.s.stats.bumps, 0)
})

test('stepping on the seal sinks adjacent blocks, jumping skips the seal', () => {
  for (const leap of [false, true]) {
    const run = section('egypt', '@3 . . .BB..')
    run.to(2, -2)
    if (leap) run.step({ type: 'up' })
    run.to(3)
    run.step({ type: 'lane', way: -1 })
    run.to(5, 1.2)
    assert.equal(run.s.stats.bumps, leap ? 1 : 0)
  }
})

test('jelly springs back twice, and a slide stops the next bounce', () => {
  const run = section('candy', '@3 A3 . A3 . U')
  run.to(3)
  assert.ok(run.s.rush.up > 1.9)
  run.to(4)
  assert.ok(run.s.rush.up < .1)
  run.to(5)
  assert.ok(run.s.rush.up > 1.9)
  run.step({ type: 'down' })
  assert.equal(run.s.rush.gadget, undefined)
})

test('a tornado carries the rider two lanes unless a swipe takes control', () => {
  for (const steer of [false, true]) {
    const run = section('storm', '>3 A4 A4 A5 U')
    run.to(3)
    assert.equal(run.s.rush.path, 3)
    if (steer) run.step({ type: 'lane', way: -1 })
    run.to(6, 1)
    assert.equal(run.s.rush.path, steer ? 2 : 4)
    assert.equal(run.s.stats.bumps, 0)
  }
})

test('a magnet repels alternate lanes, leaving the other polarity solid', () => {
  for (const hops of [1, 2]) {
    const run = section('robot', '@3 . . D..DD')
    run.to(2, .4)
    run.step({ type: 'lane', way: 1 })
    run.to(3)
    if (hops === 2) run.step({ type: 'lane', way: 1 })
    run.to(5, 1)
    assert.equal(run.s.stats.bumps, hops === 2 ? 0 : 1)
  }
})

test('a candle reveals collectible fruit through the opposite bookcase', () => {
  for (const lit of [false, true]) {
    const run = section('ghost', '@2 . . . .B.B.')
    if (lit) run.step({ type: 'lane', way: -1 })
    run.to(2, 1)
    if (lit) run.step({ type: 'lane', way: 1 })
    run.to(4)
    run.step({ type: 'lane', way: 1 })
    run.to(6, 1.3)
    assert.equal(run.s.stats.bumps, lit ? 0 : 1)
    const trail = run.s.level.trail!, hidden = run.s.level.course!.gadgets!.hidden!
    assert.equal(trail.some((p, i) => hidden.has(p) && run.s.rush.eaten[i]), lit)
  }
})

test('a current lifts or sinks a swimmer and an opposite stroke breaks free', () => {
  for (const rise of [false, true]) {
    const run = section('whale', rise ? '^3 A3 A3 U' : 'v3 V3 V3 D')
    run.to(3)
    assert.ok(rise ? run.s.rush.up > 1.5 : run.s.rush.up < -.8)
    run.step({ type: rise ? 'down' : 'up' })
    assert.equal(run.s.rush.gadget, undefined)
  }
})

test('boosting the kart closes the gap to the driver ahead', () => {
  const race = section('turbo', '@3 3 3 . ..B..')
  const miss = section('turbo', '@4 3 3 . ..B..')
  for (const run of [race, miss]) run.to(4)
  assert.equal(race.s.monkey.vine, null)
  assert.ok(race.s.rush.speed > miss.s.rush.speed)
  assert.ok(race.s.own.lead < miss.s.own.lead)
})

test('switching lanes reverses dream gravity until the field ends', () => {
  const run = section('dream', '^3 A3 V4 D')
  run.to(3)
  assert.ok(run.s.rush.up > 1.85)
  run.step({ type: 'lane', way: 1 })
  run.to(4)
  assert.ok(run.s.rush.up < -1)
  run.to(6)
  assert.ok(Math.abs(run.s.rush.up) < .01)
  assert.equal(run.s.stats.bumps, 0)
})
