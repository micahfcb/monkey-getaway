/** Loop, input, and saving, without a browser. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createInput } from '../src/game/input.ts'
import { createLoop, MOST_STEPS } from '../src/game/loop.ts'
import { afterStage, afterWin, fresh, isOpen, nextLevel, repaired } from '../src/game/progress.ts'
import { createGame, LEVELS, step, STEP } from '../src/sim/index.ts'
import type { Command, GameEvent } from '../src/sim/types.ts'

const still = { now: () => 0, request: () => 0, cancel() {} }
const listen = globalThis as unknown as { addEventListener: unknown; removeEventListener: unknown }
const page = new EventTarget()
listen.addEventListener = page.addEventListener.bind(page); listen.removeEventListener = page.removeEventListener.bind(page)

function hands() {
  const area = new EventTarget(), state = createGame(LEVELS[0])
  let paused = 0
  const input = createInput({ area: area as unknown as HTMLElement, onPause: () => { paused++ } })
  input.live = true
  /** A down comes to the layer, everything later to the window. `on`: what the thumb touches. */
  const fire = (type: string, id: number, on: 'glass' | 'left' | 'right' | 'pause' = 'glass') => {
    const target = { closest: (q: string) => (on === 'glass' ? null : on === 'pause' ? (q.startsWith('button') ? target : null) : q === '[data-pick]' ? target : null), getAttribute: () => (on === 'left' ? '-1' : '1') }
    const e = Object.assign(new Event(type, { cancelable: true }), { pointerId: id, button: 0, buttons: type === 'pointerup' ? 0 : 1 })
    Object.defineProperty(e, 'target', { value: target }); (type === 'pointerdown' ? area : page).dispatchEvent(e)
  }
  const key = (type: string, code: string) => { const e = Object.assign(new Event(type, { cancelable: true }), { code, repeat: false }); Object.defineProperty(e, 'target', { value: { closest: () => null } }); page.dispatchEvent(e) }
  /** So many steps of the rules. */
  const go = (steps: number) => { const all: Command[] = []; for (let i = 0; i < steps; i++) { const c = input.read(state, STEP); all.push(...c); step(state, c) } return all }
  /** One hop with a full swing. */
  const hop = () => { fire('pointerdown', 1); go(45); fire('pointerup', 1); go(150) }
  return { input, state, fire, key, go, hop, paused: () => paused }
}

test('hold and let go: he flies to the next vine without any aim', () => {
  const h = hands(); h.go(1); assert.equal(h.state.aim.picked, 1)
  h.hop(); assert.equal(h.state.monkey.vine, 1); h.hop(); assert.equal(h.state.monkey.vine, 2); h.hop(); assert.equal(h.state.monkey.vine, 3)
})
test('a short tap is no hop, and tapping on and on gets nowhere', () => {
  const h = hands(); for (let i = 0; i < 60; i++) { h.fire('pointerdown', 1); h.go(8); h.fire('pointerup', 1); h.go(6) }
  h.go(60); assert.equal(h.state.monkey.vine, 0)
})
test('at a fork the arrows pick, and a press at a sleeping truck throws a peel', () => {
  const h = hands(); for (let i = 0; i < 3; i++) h.hop()
  assert.equal(h.state.monkey.vine, 3); assert.equal(h.state.aim.choices, 2); assert.equal(h.state.aim.picked, 4); assert.ok(!h.state.aim.throws)
  h.fire('pointerdown', 2, 'left'); h.go(1); assert.equal(h.state.aim.picked, 14); assert.ok(h.state.aim.throws)
  h.fire('pointerdown', 1); assert.ok(h.go(30).some((c) => c.type === 'throw')); h.fire('pointerup', 1); h.go(60)
  assert.equal(h.state.monkey.vine, 3); assert.ok(!h.state.aim.throws, 'the way is free')
  h.hop(); assert.equal(h.state.monkey.vine, 14)
})
test('a canceled touch, a pause, and a lost window never let go', () => {
  for (const end of ['pointercancel', 'pause', 'blur']) {
    const h = hands(); h.fire('pointerdown', 1); h.go(45)
    if (end === 'pause') h.input.live = false; else if (end === 'blur') page.dispatchEvent(new Event('blur')); else h.fire(end, 1)
    h.fire('pointerup', 1)
    assert.deepEqual(h.go(1), [{ type: 'cancel' }], end); h.go(120); assert.equal(h.state.monkey.vine, 0, end)
  }
})
test('keys: arrows pick, space swings, escape rests, and a button is no hop', () => {
  const h = hands(); h.key('keydown', 'Space'); h.go(45); h.key('keyup', 'Space'); h.go(150); assert.equal(h.state.monkey.vine, 1)
  h.key('keydown', 'Escape'); assert.equal(h.paused(), 1)
  h.fire('pointerdown', 1, 'pause'); assert.deepEqual(h.go(1), [])
})
test('the loop: fixed steps, blending, no jump on a slow device, and a hit stop that slows the clock', () => {
  const state = createGame(LEVELS[0]), seen: number[] = []
  let blend = -1
  const loop = createLoop({ state, read: () => [], event() {}, draw: (before, now, alpha) => { blend = alpha; seen.push(now.time - before.time) } }, still)
  loop.frame(STEP * 2.5); assert.ok(Math.abs(state.time - 2 * STEP) < 1e-9); assert.ok(Math.abs(blend - 0.5) < 1e-6); assert.ok(Math.abs(seen[0] - STEP) < 1e-9)
  const at = state.time
  loop.frame(1); assert.ok(Math.abs(state.time - at - MOST_STEPS * STEP) < 1e-9)
  loop.frame(0); assert.equal(seen.length, 3)

  // While a level opens, pictures go on, the rules rest, and no command is taken away.
  let opens = true, reads = 0; const early = createGame(LEVELS[0]), held = createLoop({ state: early, read: () => { reads++; return [] }, event() {}, draw() {}, hold: () => opens }, still)
  held.frame(0.1); held.frame(0.1); assert.equal(early.time, 0); assert.equal(reads, 0)
  opens = false; held.frame(STEP); assert.ok(early.time > 0); assert.equal(reads, 1)

  // A grab, with and without the stop: the rules see the same steps, only later.
  const runs = [false, true].map((reduced) => {
    const s = createGame({ ...LEVELS[0], hazards: [] }), events: GameEvent['type'][] = []
    let steps = 0, frames = 0
    const l = createLoop({ state: s, read: () => (steps++ < 45 ? [{ type: 'aim', pull: 0.9, yaw: 0.05 }] : steps === 46 ? [{ type: 'release' }] : []), event: (e) => { events.push(e.type) }, draw() {} }, still)
    l.setReducedMotion(reduced)
    while (s.time < 4) { l.frame(STEP); frames++ }
    return { events, frames, z: s.monkey.pos.z }
  })
  assert.deepEqual(runs[0].events, runs[1].events); assert.equal(runs[0].z, runs[1].z); assert.ok(runs[0].frames > runs[1].frames)
})

test('a win opens the next level, keeps the best, and a broken save loses only the broken part', () => {
  let p = fresh()
  assert.deepEqual(LEVELS.map((_, i) => isOpen(p, i)), LEVELS.map((_, i) => i === 0))
  const s = createGame(LEVELS[0]); s.bananas = 19; s.goals = { friends: true, bananas: true, hiddenWay: false }; s.stats.hops = 14
  p = afterWin(p, s)
  assert.ok(isOpen(p, 1)); assert.equal(nextLevel(p), 1); assert.ok(p.skill > 0 && p.skill < 0.5)
  s.bananas = 3; s.goals = { friends: true, bananas: false, hiddenWay: true }; s.stats.misses = 9
  const again = afterWin(p, s)
  assert.deepEqual(again.levels['pond-1'], { goals: { friends: true, bananas: true, hiddenWay: true }, bananas: 19 }); assert.ok(again.skill < p.skill)
  const mended = repaired({ ...again, skill: 'x', monkeys: ['tiny', 'dragon'], monkey: 'dragon', settings: { music: false }, last: 99 })
  assert.equal(mended.skill, 0); assert.deepEqual(mended.monkeys, ['yaya', 'tiny']); assert.equal(mended.monkey, 'yaya'); assert.equal(mended.settings.music, false); assert.equal(mended.settings.sound, true); assert.equal(mended.last, LEVELS.length - 1); assert.ok(isOpen(mended, 1))
  assert.deepEqual(repaired(null), fresh())
})

test('the stage of a boss is kept until he is beaten', () => {
  const s = createGame(LEVELS[2], 'yaya', 0, 2)
  const p = afterStage(fresh(), s)
  assert.deepEqual(p.stages, { beaver: 2 }); assert.equal(afterStage(p, createGame(LEVELS[2], 'yaya', 0, 1)), p); assert.equal(afterStage(p, createGame(LEVELS[0])), p)
  assert.deepEqual(repaired({ ...p, stages: { beaver: 2, dragon: 1, loop: 7 } }).stages, { beaver: 2 })
  assert.deepEqual(afterWin(p, s).stages, {})
})
