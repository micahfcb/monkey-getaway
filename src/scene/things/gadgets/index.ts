import { BatchedMesh, BufferAttribute, MeshLambertMaterial, Object3D, type BufferGeometry } from 'three'
import type { GameEvent, GameState, Level } from '../../../sim/types.ts'
import { opened } from '../../../sim/rush/gadgets.ts'
import { bendOf, heightAt, midOf, xOf } from '../../../sim/rush/shape.ts'
import { Loom } from '../../chapters/loom.ts'
import { finish, throwsShade, type Kit } from '../../kit.ts'
import type { Frame } from '../../parts.ts'
import { random, smooth } from '../../random.ts'
import { switchToy } from './pads.ts'
import { obstacle, type Barrier } from './toys.ts'

type Form = Barrier | 'pad' | 'left'
type Toy = { kind: Form; row: number; path: number; x: number; y: number; z: number; id: number }
const ahead = { low: 23, middle: 28, high: 34 }

/** The same swatch of pile as the scenery. It moves with the toy. */
function cloth() {
  return finish(new MeshLambertMaterial({ vertexColors: true }), {
    kind: 'plush', near: true, extra: { name: 'stuffed toys', change(s) {
      s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 local; void main() { local = position;')
      s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying vec3 local; void main() {').replace('//@surface', `
        vec3 faceDir = abs(wN);
        vec2 uv = faceDir.y > max(faceDir.x, faceDir.z) ? local.xz : faceDir.x > faceDir.z ? local.zy : local.xy;
        vec4 wool = texture2D(uFibre, uv * .85);
        wN = normalize(wN + vec3(wool.rg - .5, .0) * .45);
        albedo *= .71 + wool.b * .58;
      `)
    } },
  })
}

/** One draw for all hazards, switches and the toy he carries. Each row can
 * be culled as soon as it is behind him. No world or boss props live here. */
export function createGadgets(kit: Kit, level: Level) {
  const { chapter, switches } = level.course!.gadgets!, far = ahead[kit.quality]
  const models = new Map<Form, BufferGeometry>(), toys: Toy[] = []
  function place(row: number, path: number, kind: Form, y: number) {
    if (!models.has(kind)) {
      const loom = new Loom(chapter, Number(level.id.at(-1)), kit.quality === 'high', random(level.seed))
      if (kind === 'pad' || kind === 'left') switchToy(loom, kind === 'left' ? -1 : 1)
      else obstacle(loom, kind)
      const { geometry } = loom.finish()
      // Preserve luminous dyes. RGB must be separate from alpha for BatchedMesh.
      const colors = geometry.attributes.color, rgb = new Float32Array(colors.count * 3)
      for (let i = 0; i < colors.count; i++) {
        const glow = 1 + 1.6 * colors.getW(i)
        rgb.set([colors.getX(i) * glow, colors.getY(i) * glow, colors.getZ(i) * glow], 3 * i)
      }
      geometry.deleteAttribute('aPivot')
      geometry.setAttribute('color', new BufferAttribute(rgb, 3))
      models.set(kind, geometry)
    }
    const z = midOf(row)
    toys.push({ kind, row, path, y, z, x: xOf(path) + bendOf(z), id: -1 })
  }
  level.course!.rows.forEach(({ signs }, row) => {
    signs.forEach((sign, path) => {
      if (sign === 'U' || sign === 'D') place(row, path, sign, sign === 'U' ? 2.22 : 3.94)
      if (sign === 'B') {
        // Never point out of the track or into the next barrier.
        const left = path > 0 && signs[path - 1] !== 'B'
        const right = path < 4 && signs[path + 1] !== 'B'
        place(row, path, left && right ? 'B' : left ? 'west' : 'east', 3)
      }
    })
    const pad = switches[row]
    if (pad) for (const p of pad.lanes) {
      const y = chapter === 'honey' ? signs[p] === 'U' ? 4.12 : 1.68 : chapter === 'ember' ? 2.1 : chapter === 'lantern' ? 3.72 : 3
      place(row, p, pad.push === -1 ? 'left' : 'pad', y)
    }
  })
  const modelsUsed = [...models.values()], skin = cloth()
  const root = new BatchedMesh(toys.length + 1,
    modelsUsed.reduce((total, g) => total + g.attributes.position.count, 0),
    modelsUsed.reduce((total, g) => total + g.index!.count, 0), skin)
  root.name = 'course toys'
  const ids = new Map([...models].map(([key, model]) => [key, root.addGeometry(model)]))
  for (const model of modelsUsed) model.dispose()
  root.sortObjects = false
  root.frustumCulled = false
  throwsShade(root, true)
  for (const t of toys) {
    t.id = root.addInstance(ids.get(t.kind)!)
    root.setVisibleAt(t.id, false)
  }
  const held = root.addInstance(ids.get('pad') ?? ids.get('left')!)
  root.setVisibleAt(held, false)
  const pose = new Object3D()
  const draw = (id: number) => { pose.updateMatrix(); root.setMatrixAt(id, pose.matrix) }
  return {
    root,
    frame({ state, time }: Frame) {
      const r = state.rush!, g = r.gadget, motion = kit.reducedMotion ? 0 : 1
      for (const t of toys) {
        const gap = t.z - r.z
        const here = gap > -1.7 && gap < far
        root.setVisibleAt(t.id, here)
        if (!here) continue
        const isPad = t.kind === 'pad' || t.kind === 'left'
        const clear = !isPad && opened(r, t.row, t.path)
        const taken = isPad && g?.row === t.row && g.path === t.path
        const shrink = clear || taken ? smooth(0, 2.3, r.z - midOf(g!.row)) : 0
        const fade = smooth(far, far - 4, gap) * smooth(-1.7, -.42, gap)
        const size = Math.max(.001, fade * (1 - shrink))
        const beat = motion * Math.sin(time * (isPad ? 3.6 : 2.35) + t.path * 1.1 + t.row)
        const tall = !isPad && t.kind !== 'U' && t.kind !== 'D'
        const squat = tall ? 0 : beat * .04
        const y = t.y + (isPad ? beat * .13 : 0) + shrink * (t.kind === 'D' ? 2 : -2)
        const rocking = chapter === 'silk' ? .16 : chapter === 'lantern' ? .1 : .035
        pose.position.set(t.x, y, -t.z)
        pose.rotation.set(0, isPad ? beat * .18 : 0, beat * rocking + shrink * 1.4 * motion)
        pose.scale.set(size * (1 - squat), size * (1 + squat), size)
        kit.shadeUnder(t, size * (isPad ? .69 : 1.06), tall ? .94 : t.kind === 'U' ? .72 : .46)
        draw(t.id)
      }
      root.setVisibleAt(held, !!g && r.free && chapter !== 'ember')
      if (!g || !r.free || chapter === 'ember') return
      const { x, z } = state.monkey.pos, loft = chapter === 'lantern', flight = chapter === 'bloom' || chapter === 'frost'
      if (flight) {
        const end = midOf(g.target)
        const q = smooth(0, 2.4, r.z - midOf(g.row))
        pose.position.set(xOf(g.path) + bendOf(end), 3 + 1.1 * Math.sin(q * Math.PI), -midOf(g.row) - (end - midOf(g.row)) * q)
        pose.scale.setScalar(Math.max(.001, .8 * (1 - q)))
      } else {
        const size = loft ? .68 : chapter === 'comet' ? 1 : .48
        pose.position.set(x + (loft ? -.15 : chapter === 'comet' ? 0 : -.84), heightAt(r.z) + r.up + (loft ? 1.4 : chapter === 'comet' ? 0 : .5), -z - .5)
        pose.scale.setScalar(size)
      }
      pose.rotation.set(0, 0, motion * .15 * Math.sin(time * 3))
      draw(held)
    },
    event(e: GameEvent, state: GameState) {
      if (e.type !== 'gadget') return
      kit.burst(chapter === 'bloom' ? 'petal' : 'spark', state.monkey.pos, kit.reducedMotion ? 2 : 7)
    },
    clear() { root.dispose(); skin.dispose() },
  }
}
