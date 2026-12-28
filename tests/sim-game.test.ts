/** Loop, input, and saving, without a browser. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createInput } from '../src/game/input.ts'
import { createLoop, MOST_STEPS } from '../src/game/loop.ts'
import { afterStage, afterWin, fresh, isOpen, nextLevel, repaired } from '../src/game/progress.ts'
import { createGame, LEVELS, STEP } from '../src/sim/index.ts'
import type { Command, GameEvent } from '../src/sim/types.ts'

const still = { now: () => 0, request: () => 0, cancel() {} }
const listen = globalThis as unknown as { addEventListener: unknown; removeEventListener: unknown }
const page = new EventTarget()
listen.addEventListener = page.addEventListener.bind(page); listen.removeEventListener = page.removeEventListener.bind(page)

function hands(pick: (x: number, y: number) => number | null = () => null) {
  const area = Object.assign(new EventTarget(), { getBoundingClientRect: () => ({ left: 0, top: 0, width: 853, height: 533 }), setPointerCapture() {}, closest: () => null })
  let paused = 0
  const input = createInput({ area: area as unknown as HTMLElement, pick, onPause: () => { paused++ } })
  input.live = true
  const fire = (type: string, id: number, x: number, y: number, at = 0) => area.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { pointerId: id, clientX: x, clientY: y, button: 0, buttons: type === 'pointerup' ? 0 : 1, at }))
  const key = (type: string, code: string) => page.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { code, repeat: false }))
  const read = (): Command[] => [...input.read(STEP)]
  return { input, fire, key, read, paused: () => paused }
}
const last = (c: Command[]) => c[c.length - 1]

test('a drag pulls and turns, and lifting the finger lets go', () => {
  const h = hands()
  h.fire('pointerdown', 1, 400, 200); h.fire('pointermove', 1, 400, 330)
  assert.deepEqual(last(h.read()), { type: 'aim', pull: 1, yaw: 0 })
  h.fire('pointermove', 1, 480, 330)
  const turned = last(h.read()); assert.ok(turned.type === 'aim' && turned.yaw > 0.4)
  h.fire('pointerup', 1, 480, 330); assert.deepEqual(h.read(), [{ type: 'release' }]); assert.deepEqual(h.read(), [])
})
test('a canceled finger, a pause, and a lost window never let go', () => {
  for (const end of ['pointercancel', 'lostpointercapture', 'pause', 'blur']) {
    const h = hands()
    h.fire('pointerdown', 1, 400, 200); h.fire('pointermove', 1, 400, 330); h.read()
    if (end === 'pause') h.input.live = false
    else if (end === 'blur') page.dispatchEvent(new Event('blur'))
    else h.fire(end, 1, 400, 330)
    h.fire('pointerup', 1, 400, 330)
    assert.deepEqual(h.read(), [{ type: 'cancel' }], end)
  }
})
test('two fingers: one pulls, the other one throws at what it taps', () => {
  const h = hands((x) => (x > 600 ? 2 : null))
  h.fire('pointerdown', 1, 300, 200); h.fire('pointermove', 1, 300, 330); h.read()
  h.fire('pointerdown', 2, 700, 150); h.fire('pointerup', 2, 703, 152)
  assert.deepEqual(h.read(), [{ type: 'throw', hazard: 2 }])
  h.fire('pointermove', 1, 300, 300); assert.equal(last(h.read()).type, 'aim')
  h.input.throwPeel(); h.fire('pointerup', 1, 300, 300); assert.deepEqual(h.read(), [{ type: 'throw' }, { type: 'release' }])
})
test('past the end of the pull, turning back answers at once', () => {
  const h = hands(), pull = () => { const c = last(h.read()); return c.type === 'aim' ? c.pull : -1 }
  h.fire('pointerdown', 1, 400, 100); h.fire('pointermove', 1, 400, 500); assert.equal(pull(), 1)
  h.fire('pointermove', 1, 400, 440); assert.ok(pull() < 0.75)
  h.fire('pointermove', 1, 400, 60); assert.equal(pull(), 0)
  h.fire('pointermove', 1, 400, 150); assert.ok(pull() > 0.6)
})
test('keys: arrows pull and turn, letting the arrow go flies, space throws, escape pauses', () => {
  const h = hands()
  h.key('keydown', 'ArrowDown'); h.key('keydown', 'ArrowLeft')
  let c: Command[] = []
  for (let i = 0; i < 40; i++) c = h.read()
  const aim = last(c); assert.ok(aim.type === 'aim' && aim.pull === 1 && aim.yaw < -0.5)
  h.key('keydown', 'Space'); h.key('keyup', 'ArrowDown'); h.key('keyup', 'ArrowLeft')
  assert.deepEqual(h.read(), [{ type: 'throw' }, { type: 'release' }])
  h.key('keydown', 'Escape'); assert.equal(h.paused(), 1)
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
  assert.deepEqual(LEVELS.map((_, i) => isOpen(p, i)), [true, false, false])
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
