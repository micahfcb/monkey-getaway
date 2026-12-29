import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { inflateSync } from 'node:zlib'
import { Quaternion, Texture, Vector3 } from 'three'
import type { Kit } from '../src/scene/kit.ts'
import { Hero } from '../src/scene/cast/hero.ts'
import { Figure } from '../src/scene/cast/figure.ts'
import { readPattern } from '../src/scene/cast/files.ts'
import { createOpening } from '../src/scene/view/opening.ts'
import { createFollow } from '../src/scene/camera.ts'
import { createBurst } from '../src/scene/burst.ts'
import { Follower, newPose } from '../src/scene/cast/pose.ts'
import { greet } from '../src/scene/cast/acts.ts'
import { createGame } from '../src/sim/index.ts'
import { pond1 } from '../src/sim/rush/levels/pond1.ts'
import { heightAt } from '../src/sim/rush/shape.ts'
import { PATHS, SLIDE } from '../src/sim/rush/tuning.ts'

test('fast faces can blink and reopen at every display rate', () => {
  for (const fps of [10, 24, 30, 60, 90, 120]) {
    for (const pace of [1.7, 1.35 * 1.6]) {
      const p = newPose(), spring = new Follower()
      for (let frame = 0; frame < fps; frame++) {
        p.lid = frame < fps / 2 ? 1 : 0
        const lid = spring.to(p, 1 / fps, pace).lid
        assert.ok(lid >= 0 && lid <= 1, String(lid))
        if (frame === Math.floor(fps / 4)) assert.ok(lid > 0.99)
      }
      assert.ok(spring.now.lid < 0.001)
    }
  }
})

test('a friend waves with the free hand only as the player closes the gap', () => {
  const p = newPose()
  greet(p, 1, 0)
  assert.deepEqual(p, newPose())
  greet(p, 1, 1)
  assert.ok(p.handRy > 0.4 && p.curlR === 0 && p.mouth > 0.8)
  assert.equal(p.handLy, newPose().handLy)
})

test('a clean run keeps the horizontal field under 92 degrees and a sliding hero in frame', () => {
  for (const width of [1280, 1600, 2000]) {
    const s = createGame(pond1), follow = createFollow(), camera = follow.camera
    follow.resize(width, 800)
    const r = s.rush!
    r.clean = 1
    for (let frame = 0; frame < 240; frame++) follow.frame(1 / 60, s, false)
    const horizontal = 360 / Math.PI * Math.atan(camera.aspect * Math.tan(camera.fov * Math.PI / 360))
    assert.ok(horizontal <= 92.001, String(horizontal))
    const feet = new Vector3(0, heightAt(r.z) - SLIDE.deep - 0.4, -r.z).project(camera)
    assert.ok(feet.y > -1 && feet.y < 0, String(feet.y))
    follow.kick(1)
    r.side = 2.7
    follow.frame(1 / 60, s, true)
    assert.equal(camera.rotation.z, 0)
    assert.equal(camera.rotation.x, -13 * (Math.PI / 180))
  }
})

test('reduced motion halves a burst and keeps its shape in the same pool', () => {
  let calm = false
  const pool = createBurst(1, () => calm)
  try {
    const form = pool.root.geometry.attributes.aForm
    const at = { x: 0, y: 0, z: 0 }
    pool.at('star', at, 10)
    assert.ok(form.getX(9) > 0 && form.getX(10) === 0)
    calm = true
    pool.at('star', at, 10)
    assert.ok(form.getX(14) > 0 && form.getX(15) === 0)
    assert.equal(pool.root.geometry.attributes.aTint.getW(0), pool.root.geometry.attributes.aTint.getW(14))
  } finally { pool.dispose() }
})

const kit: Kit = {
  quality: 'low', amount: 0.45, reducedMotion: false, height: () => 0,
  loadModel: async () => { throw new Error('unexpected model request') },
  shadeUnder() {}, ripple() {}, burst() {},
}

async function actor(name: 'yaya' | 'tiny') {
  const file = new URL(`../public/models/cast/${name}.bin`, import.meta.url)
  const bytes = inflateSync(await readFile(file))
  const pattern = readPattern(Uint8Array.from(bytes).buffer, new Texture(), new Texture())
  const figure = new Figure(pattern, 1)
  return { figure, dispose() { figure.dispose(); pattern.dispose() } }
}

test('two somersaults over the trees at any frame rate, none with reduced motion', async () => {
  const model = await actor('yaya')
  try {
    for (const fps of [30, 60, 120]) for (const calm of [true, false]) {
      const hero = new Hero(model.figure, { ...kit, reducedMotion: calm }, { pace: 1, jump: 1, firm: 1 })
      const state = createGame(pond1), r = state.rush!
      state.phase = 'fly'
      state.monkey.vine = null
      r.up = 4
      const camera = createFollow().camera, planet = { x: 0, y: 0, z: 0 }
      const previous = new Quaternion()
      let radians = 0
      for (let frame = 0; frame <= 2 * fps; frame++) {
        r.fling = frame / (2 * fps)
        hero.frame({ state, time: frame / fps, dt: 1 / fps, camera, planet }, p => p)
        const q = model.figure.root.quaternion
        if (frame) radians += previous.angleTo(q)
        previous.copy(q)
      }
      assert.ok(Math.abs(radians - (calm ? 0 : 4 * Math.PI)) < 0.01, String(radians))
    }
  } finally { model.dispose() }
})

test('the friend being chased remains visible past the final bank, until arrival', async () => {
  const model = await actor('tiny'), { figure } = model
  try {
    const state = createGame(pond1), r = state.rush!, follow = createFollow()
    const view = createOpening(pond1, kit, follow, () => ({ here: [{ name: 'tiny', figure }], due: 1 }))
    view.arm(state)
    view.start(true, true)
    state.phase = 'swing'
    r.z = pond1.goal.z - 47
    r.friend = r.z / PATHS.row + 1
    figure.root.visible = false
    follow.frame(1 / 30, state, false)
    view.frame(1 / 30, 1, state, new Vector3(), follow.camera)
    assert.ok(figure.root.visible && view.leader())
    const point = figure.root.position.clone().project(follow.camera)
    assert.ok(Math.abs(point.x) < 1 && Math.abs(point.y) < 1)
    state.phase = 'arrive'
    figure.root.visible = false
    view.frame(1 / 30, 2, state, new Vector3(), follow.camera)
    assert.equal(figure.root.visible, false)
    assert.equal(view.leader(), null)
  } finally { model.dispose() }
})

test('a controlled descent stays tucked between vines instead of playing a fall', async () => {
  const model = await actor('yaya')
  try {
    const hero = new Hero(model.figure, kit, { pace: 1, jump: 1, firm: 1 })
    const state = createGame(pond1), r = state.rush!
    state.phase = 'fly'
    state.monkey.vine = null
    r.z = state.monkey.pos.z = PATHS.row / 2
    r.move = 'slide'
    r.up = -SLIDE.deep
    state.monkey.vel.y = -8
    const camera = createFollow().camera, planet = { x: 0, y: 0, z: 0 }
    hero.frame({ state, time: 1, dt: 1 / 30, camera, planet }, p => p)
    const scale = model.figure.root.scale
    assert.ok(scale.y < 0.9)
    assert.ok(Math.abs(scale.x * scale.y * scale.z - 1) < 1e-5)
    assert.equal(model.figure.holdL.power, 0)
  } finally { model.dispose() }
})
