import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Mesh, PerspectiveCamera } from 'three'
import { createChapter } from '../src/scene/chapters/index.ts'
import { sceneryOf } from '../src/scene/places/encore.ts'
import { LAY } from '../src/scene/places/lay.ts'
import { LIGHT } from '../src/scene/places/light.ts'
import { dressOf } from '../src/scene/things/vines.ts'
import { WAY } from '../src/sim/rush/way.ts'

test('the original route keeps its own sky and lighting', () => {
  for (const { level } of WAY.slice(0, 16)) {
    const place = sceneryOf(level)
    assert.equal(place.chapter, undefined)
    assert.equal(place.lay, LAY[level.place])
    assert.equal(place.light, LIGHT[level.place])
  }
})

test('each new track and its ropes use the chapter on its save key, including the boss', async () => {
  const camera = new PerspectiveCamera()
  const kit = { quality: 'low' as const, reducedMotion: true }
  for (const { level, chapter } of WAY.slice(16)) {
    assert.ok(chapter)
    assert.equal(sceneryOf(level).chapter, chapter)
    assert.equal(dressOf(level), chapter)
    const scene = await createChapter(chapter, level, kit, async () => {})
    try {
      const mesh = scene.root.getObjectByName('scenery')
      assert.ok(mesh instanceof Mesh)
      const geometry = mesh.geometry
      geometry.computeBoundingBox()
      assert.ok(Number.isFinite(geometry.boundingBox.min.z), level.id)
      // The scenery has to cover the whole way and stay inside its draw
      // budget at the finish as well as at the start.
      assert.ok(geometry.boundingBox.min.z < -level.goal.z, level.id)
      let previous = -1
      for (const z of [0, level.goal.z / 2, level.goal.z]) {
        camera.position.set(0, 5.55, -z + 6)
        camera.updateMatrixWorld()
        scene.frame(z, camera)
        const { start, count } = geometry.drawRange
        assert.ok(start > previous && count > 0 && count / 3 < 35_000, level.id)
        previous = start
      }
    } finally {
      scene.dispose()
    }
  }
})
