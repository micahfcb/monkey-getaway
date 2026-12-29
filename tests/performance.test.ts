import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { InstancedMesh, MeshLambertMaterial, PerspectiveCamera } from 'three'
import type { Kit, Model } from '../src/scene/kit.ts'
import { readMeshes } from '../src/scene/moulds.ts'
import { createVines } from '../src/scene/things/vines.ts'
import { createGame } from '../src/sim/index.ts'
import { pond1 } from '../src/sim/rush/levels/pond1.ts'
import { createPace } from '../src/ui/device.ts'

test('the graphics pace lowers quality during sustained capped frames', () => {
  let changes = 0
  const pace = createPace(() => changes++)
  for (let frame = 0; frame < 39; frame++) pace(0.1)
  assert.equal(changes, 0)
  pace(0.1)
  assert.equal(changes, 1)
})

test('fast frames between slow windows keep the current graphics quality', () => {
  let changes = 0
  const pace = createPace(() => changes++)
  for (let frame = 0; frame < 50; frame++) pace(0.04)
  for (let frame = 0; frame < 120; frame++) pace(1 / 60)
  for (let frame = 0; frame < 50; frame++) pace(0.04)
  assert.equal(changes, 0)
})

test('rush vines upload the drawn instances and keep buds in the distant forms', async () => {
  const file = new URL('../public/models/world/toys.bin', import.meta.url)
  const meshes = await readMeshes(new Response(Uint8Array.from(await readFile(file))))
  const model: Model = { meshes, color: null, relief: null, geometry: name => meshes.get(name)!.geometry }
  const kit: Kit = { quality: 'high', amount: 1, reducedMotion: false, loadModel: async () => model, height: () => 0, ripple() {}, burst() {}, shadeUnder() {} }
  const skin = new MeshLambertMaterial()
  const landmark = { x: 0, y: 0, z: 0, size: 1 }
  const vines = createVines(kit, model, skin, { level: pond1, monkey: 'yaya', placements: [], lighthouse: landmark, planet: landmark })
  const camera = new PerspectiveCamera()
  camera.position.set(0, 5.55, 6)
  camera.updateMatrixWorld()
  try {
    const parts = vines.root.children.filter(part => part instanceof InstancedMesh)
    const budCount = (mesh: InstancedMesh) => {
      const role = mesh.geometry.getAttribute('aRole')
      let count = 0
      for (let vertex = 0; vertex < role.count; vertex++) if (role.getW(vertex) === 2) count++
      return count
    }
    assert.deepEqual(parts.map(mesh => budCount(mesh) > 0), [false, true, true])
    const frame = { dt: 1 / 60, time: 1, state: createGame(pond1), camera, planet: landmark }
    for (let tick = 0; tick < 2; tick++) {
      vines.frame(frame)
      assert.ok(parts.every(mesh => mesh.count > 0 && mesh.count < pond1.vines.length))
      for (const mesh of parts) {
        for (const attribute of [mesh.instanceMatrix, mesh.geometry.attributes.aHang, mesh.geometry.attributes.aMood]) {
          assert.deepEqual(attribute.updateRanges, [{ start: 0, count: mesh.count * attribute.itemSize }])
        }
      }
    }
  } finally {
    vines.clear()
    skin.dispose()
    for (const { geometry } of meshes.values()) geometry.dispose()
  }
})
