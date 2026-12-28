/** The rivers: vines that drift, bridges with jeeps, and Lu who rolls by. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ALL_LEVELS, anchorAt, copyInto, copyOf, createGame, step } from '../src/sim/index.ts'
import { isFerry } from '../src/sim/drift.ts'
import { hazardMiddle, touches } from '../src/sim/hazards.ts'
import { createRnd, DEG, flat, vec, wrap, yawTo } from '../src/sim/math.ts'
import { hangOn } from '../src/sim/monkey.ts'
import { crosses } from '../src/sim/players/hands.ts'
import { blocks, queenAt } from '../src/sim/sight.ts'
import type { Sim } from '../src/sim/state.ts'
import type { Command, GameEvent, GameState, Level, MonkeyId, Vine } from '../src/sim/types.ts'
import { FLIGHT, HAND, STEP } from '../src/sim/tuning.ts'

const RIVERS = ALL_LEVELS.filter((l) => l.place === 'river'), [, river2, river3] = RIVERS
const has = (events: GameEvent[], type: GameEvent['type']) => events.some((e) => e.type === type)
const hops = (l: Level) => l.vines.filter((v) => v.base === undefined).flatMap((v) => v.next.map((n) => [v, l.vines[n]] as const)).filter(([, b]) => b.base === undefined)
/** Moments of one full rhythm. */
const rhythm = (...vines: Vine[]) => Array.from({ length: 48 }, (_, i) => (i / 48) * Math.max(1, ...vines.map((v) => v.drift?.period ?? 0)))
/** The game with this vine in his hand, `wait` seconds after the start. */
function at(l: Level, vine: number, wait = 0, monkey: MonkeyId = 'yaya'): Sim {
  const s = createGame(l, monkey) as Sim
  for (let i = 0; i < wait / STEP; i++) step(s, [])
  hangOn(s, vine)
  return s
}
function until(s: GameState, done: (s: GameState) => boolean, commands: () => Command[] = () => [], most = 40): GameEvent[] {
  const all: GameEvent[] = []
  for (let i = 0; i < most / STEP && !done(s); i++) all.push(...step(s, commands()))
  assert.ok(done(s), `still ${s.phase} after ${most} s`)
  return all
}
const toward = (s: GameState, to: number) => yawTo(anchorAt(s.level.vines[s.monkey.vine!], s.time), anchorAt(s.level.vines[to], s.time + 0.9))

for (const l of RIVERS) {
  test(`${l.id}: each vine is in reach through its whole rhythm, and a ferry comes near once in each`, () => {
    for (const [a, b] of hops(l)) {
      const far = rhythm(a, b).map((t) => flat(anchorAt(a, t), anchorAt(b, t))), name = `${a.id} to ${b.id}`
      if (isFerry(a) || isFerry(b)) { assert.ok(far.filter((f) => f <= FLIGHT.reachFull).length >= 0.3 * far.length, `${name} is open too seldom`); continue }
      assert.ok(Math.min(...far) > 4 && Math.max(...far) <= FLIGHT.reachFull, `${name}: ${Math.min(...far).toFixed(1)} to ${Math.max(...far).toFixed(1)}`)
    }
    assert.ok(l.vines.every((v) => !v.drift || v.drift.period >= 6), 'a calm rhythm')
  })

  test(`${l.id}: the first vine that drifts, the first jeep, and the first ferry hang straight ahead of a still vine`, () => {
    const first = [l.vines.find((v) => v.drift && v.way === 'main')!, l.vines.find((v) => l.hazards.some((h) => l.vines.some((a) => a.next.includes(v.id) && crosses(a.anchor, v.anchor, h.from, h.to))))!]
    for (const v of first) for (const a of l.vines.filter((a) => a.next.includes(v.id))) assert.ok(Math.abs(yawTo(a.anchor, v.anchor)) < 26 * DEG, `${a.id} to ${v.id}`)
  })

  test(`${l.id}: she sees a drifting vine all the time or never`, () => {
    for (const v of l.vines) if (v.drift) for (const t of rhythm(v)) {
      const { x, y, z } = anchorAt(v, t), queen = queenAt(l.queenPath, z, vec())
      assert.equal(!l.blockers.some((b) => blocks(b, queen, { x, y: y - v.length - HAND, z })), v.seen, `vine ${v.id} at ${t.toFixed(1)} s`)
    }
  })

  test(`${l.id}: each bridge is free for a careful hop without any peel, and nobody is hit while he hangs`, () => {
    const s = createGame(l), over = hops(l).filter(([a, b]) => l.hazards.some((h) => crosses(a.anchor, b.anchor, h.from, h.to))).map(([a, b]) => ({ a, b, free: 0, best: 0, all: 0 }))
    assert.ok(over.length >= 3)
    for (let t = 0; t < 60; t += STEP) {
      step(s, [])
      const active = s.hazards.filter((h) => h.phase === 'active')
      for (const h of active) for (const v of l.vines) { const { x, y, z } = anchorAt(v, s.time); assert.ok(!touches(l.hazards[h.id], h.pos, { x, y: y - v.length - HAND, z }), `hazard ${h.id} hits ${v.id}`) }
      for (const o of over) {
        const danger = active.some((h) => crosses(anchorAt(o.a, s.time), anchorAt(o.b, s.time), l.hazards[h.id].from, l.hazards[h.id].to))
        o.free = danger ? 0 : o.free + STEP; o.best = Math.max(o.best, o.free); o.all += danger ? 0 : STEP
      }
    }
    for (const o of over) assert.ok(o.best >= 1.8 && o.all > 20, `${o.a.id} to ${o.b.id}: ${o.best.toFixed(1)} s at best, ${o.all.toFixed(0)} s of 60`)
  })

  test(`${l.id}: at least two places where one peel clearly pays`, () => {
    // Bananas for a peel, or a row that leaves only a short gap: then a peel opens the way for much longer.
    const cargo = l.hazards.filter((h) => h.cargo).length, rows = new Set(l.hazards.filter((h) => l.hazards.some((o) => o !== h && o.bridge === h.bridge)).map((h) => h.bridge))
    assert.ok(cargo + rows.size >= 2 && cargo >= 1 && rows.size >= 1)
    for (const bridge of rows) {
      const [, last] = l.hazards.filter((h) => h.bridge === bridge), s = at(l, l.vines.find((v) => v.next.some((n) => crosses(v.anchor, l.vines[n].anchor, last.from, last.to)))!.id), row = s.hazards.filter((h) => l.hazards[h.id].bridge === bridge)
      until(s, () => row.some((h) => h.phase === 'sign')); s.peels = 1
      step(s, [{ type: 'throw', hazard: row.find((h) => h.phase === 'sign')!.id }])
      until(s, () => row.every((h) => h.phase === 'slipped'))
      const start = s.time
      until(s, () => row.some((h) => h.phase === 'active'))
      assert.ok(s.time - start > 6, `one peel opens the bridge for ${(s.time - start).toFixed(1)} s`)
    }
  })

  test(`${l.id}: the lit vine is the grabbed one, for every monkey and at every moment`, () => {
    const rnd = createRnd(7 + l.number), monkeys: MonkeyId[] = ['yaya', 'tiny', 'long', 'heavy', 'bouncy'], quiet = { ...l, hazards: [] }
    let lit = 0, dark = 0, wrong = 0
    const drifting = hops(l).filter(([a, b]) => a.drift || b.drift)
    for (let i = 0; i < 400; i++) {
      const [a, b] = drifting[i % drifting.length], s = at(quiet, a.id, rnd.range(0, 12), monkeys[i % 5]), off = rnd.bell(14 * DEG), pull = rnd.range(0.5, 1)
      for (let k = 0; k < rnd.range(24, 90); k++) step(s, [{ type: 'aim', pull, yaw: wrap(toward(s, b.id) + off) }])
      const { targetVine, landing } = s.aim, spot = landing && { ...landing }, met = vec()
      const events = step(s, [{ type: 'release' }])
      events.push(...until(s, (s) => s.phase !== 'swing' && s.phase !== 'fly' && s.phase !== 'pull', () => [], 8))
      if (targetVine !== null) anchorAt(l.vines[targetVine], s.time, met)
      const grab = events.find((e) => e.type === 'grab')
      if (targetVine === null) { dark++; if (!landing && grab) wrong++; continue }
      lit++
      if (grab?.type !== 'grab') { wrong++; continue }
      assert.equal(grab.vine, targetVine, `${a.id}, moment ${s.time.toFixed(2)}, ${s.monkey.id}`)
      assert.ok(flat(spot!, met) < 0.12, `the ring was ${flat(spot!, met).toFixed(2)} away`)
    }
    // At the very edge of the ring the last step decides, on still vines too. That may be one hop in a hundred, for hands that aim this badly.
    assert.ok(lit > 200 && dark > 10 && wrong <= 4, `${lit} lit, ${dark} dark, ${wrong} wrong`)
  })

  test(`${l.id}: only Tiny fits the hole, and the banana goal needs a hidden way`, () => {
    const small = l.vines.find((v) => v.small)!, from = l.vines.find((v) => v.way === 'main' && v.id !== small.next[0] && flat(v.anchor, small.anchor) < FLIGHT.reachFull)!
    for (const monkey of ['tiny', 'yaya', 'long', 'heavy', 'bouncy'] as const) {
      const s = at({ ...l, hazards: [] }, from.id, 0, monkey), yaw = yawTo(from.anchor, small.anchor)
      for (let i = 0; i < 60; i++) step(s, [{ type: 'aim', pull: 1, yaw }])
      const events = step(s, [{ type: 'release' }])
      events.push(...until(s, (s) => s.phase === 'hang' || s.phase === 'ready' || s.phase === 'caught' || s.phase === 'splash'))
      assert.equal(events.some((e) => e.type === 'grab' && e.vine === small.id), monkey === 'tiny', monkey)
    }
    const sum = (id: number): number => { const v = l.vines[id], n = v.next.find((k) => l.vines[k].way === 'main'); return v.bunch! + (n === undefined || l.vines[n].base !== undefined ? 0 : sum(n)) }
    const gifts = l.hazards.reduce((n, h) => n + (h.cargo ?? 0) + (h.guest ? 3 : 0), 0)
    assert.ok(sum(0) + gifts < l.bananaGoal, `the open way with all gifts has ${sum(0) + gifts}`)
  })
}

test('a peel sends the jeep into the water, where it swims like a boat, dives, and drives again', () => {
  const [l] = RIVERS, s = at(l, 5), [jeep] = s.hazards
  until(s, () => jeep.phase === 'sign'); s.peels = 1
  step(s, [{ type: 'throw', hazard: 0 }]); until(s, () => jeep.phase === 'slipped')
  until(s, () => !!jeep.afloat, () => [], 4)
  const { z } = jeep.pos, copy = copyOf(s)
  until(s, () => jeep.pos.z > z + 1, () => [], 4)
  assert.ok(jeep.pos.y === 0 && !copyInto(copy, s).hazards[1].afloat && copy.hazards[0].afloat)
  until(s, () => jeep.phase === 'active'); assert.ok(!jeep.afloat)
})

test('the jeep with bananas drops them once, and again only after a restart that took them away', () => {
  const [l] = RIVERS, id = l.hazards.findIndex((h) => h.cargo), s = at(l, 11), jeep = s.hazards[id]
  const slip = () => { until(s, () => jeep.phase === 'sign'); s.peels = 1; step(s, [{ type: 'throw', hazard: id }]); until(s, () => jeep.phase === 'slipped') }
  const before = s.bananas
  slip(); assert.equal(s.bananas, before + l.hazards[id].cargo!)
  slip(); assert.equal(s.bananas, before + l.hazards[id].cargo!)
  s.stats.resets++; s.bananas = before
  slip(); assert.equal(s.bananas, before + l.hazards[id].cargo!)
})

test('whoever flies against a jeep on its bridge falls once, and a fall on a bridge never ends on it', () => {
  const [l] = RIVERS, s = at(l, 5), [jeep] = s.hazards
  until(s, () => jeep.phase === 'sign' && jeep.phaseTime > 1)
  let events: GameEvent[] = []
  for (let i = 0; i < 40; i++) events.push(...step(s, [{ type: 'aim', pull: 0.9, yaw: toward(s, 6) }]))
  events = step(s, [{ type: 'release' }])
  events.push(...until(s, (s) => s.phase === 'hang'))
  assert.equal(events.filter((e) => e.type === 'bump').length, 1); assert.ok(has(events, 'catch')); assert.equal(s.monkey.vine, 5)
  // A weak hop comes down on the bridge itself.
  const t = at({ ...l, hazards: [] }, 5)
  for (let i = 0; i < 40; i++) step(t, [{ type: 'aim', pull: 0.25, yaw: 0.9 }])
  events = step(t, [{ type: 'release' }]); events.push(...until(t, (s) => s.phase === 'hang')); assert.ok(!has(events, 'arrive'))
})

test('Lu rolls over a bridge of river 3: a hop through his middle makes him dizzy and pays once, and his rim is a bump', () => {
  const id = river3.hazards.findIndex((h) => h.guest === 'loop'), spec = river3.hazards[id], from = river3.vines.find((v) => v.next.some((n) => crosses(v.anchor, river3.vines[n].anchor, spec.from, spec.to)))!
  let through = 0, bumps = 0
  for (let wait = 0; wait < 5; wait += 0.1) {
    const s = at(river3, from.id), lu = s.hazards[id]
    until(s, () => lu.phase === 'sign')
    for (let i = 0; i < wait / STEP + 40; i++) step(s, [{ type: 'aim', pull: 1, yaw: toward(s, from.next[0]) }])
    const before = s.bananas, events = step(s, [{ type: 'release' }])
    events.push(...until(s, (s) => s.phase === 'hang'))
    if (has(events, 'bump')) { bumps++; assert.equal(s.monkey.vine, from.id) }
    if (lu.dizzy) { through++; assert.ok(!has(events, 'bump')); assert.equal(s.monkey.vine, from.next[0]); assert.equal(s.bananas, before + 3 + river3.vines[from.next[0]].bunch!) }
  }
  assert.ok(through >= 2 && bumps >= 4, `${through} moments lead through him, ${bumps} against him`)
  assert.ok(hazardMiddle(spec) > spec.hole!)
})

test('a peel only makes the guest dizzy: he reels over to the other bank, never into the water, and hurts nobody', () => {
  const id = river3.hazards.findIndex((h) => h.guest === 'loop'), spec = river3.hazards[id], s = at(river3, 9), lu = s.hazards[id]
  until(s, () => lu.phase === 'active' && lu.phaseTime > 1); s.peels = 1
  const end = s.own.turned[id] ? spec.from : spec.to
  step(s, [{ type: 'throw', hazard: id }]); until(s, () => lu.phase === 'slipped')
  assert.ok(lu.dizzy === 1)
  until(s, () => flat(lu.pos, end) < 0.05); assert.ok(!lu.afloat && lu.pos.y === 0)
  until(s, () => lu.phase !== 'slipped'); assert.ok(flat(lu.pos, end) < 0.05)
})

test('the choice of river 2: both ways are open and seen, one has only drifting vines, the other only jeeps', () => {
  const fork = river2.vines[4], [still, quick] = fork.next.map((n) => { const way = [n]; while (!river2.vines[way[0]].next.includes(8)) way.unshift(river2.vines[way[0]].next[0]); return way })
  const jeeps = (way: number[]) => river2.hazards.filter((h) => way.some((v) => river2.vines[v].next.some((n) => crosses(river2.vines[v].anchor, river2.vines[n].anchor, h.from, h.to)))).length
  assert.ok([...still, ...quick].every((v) => river2.vines[v].seen && river2.vines[v].way === 'main'))
  assert.ok(quick.every((v) => river2.vines[v].drift) && jeeps(quick) === 0); assert.ok(still.every((v) => !river2.vines[v].drift) && jeeps(still) === 2)
})
