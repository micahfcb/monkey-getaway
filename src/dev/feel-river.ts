/** What only the rivers have, in gray: bridges, jeeps with a load, jeeps that swim, Lu on the way, and Lu as the boss. */
import * as THREE from 'three'
import { LU } from '../sim/bosses/loop.ts'
import type { BossState, GameState, Level } from '../sim/types.ts'

type Add = (geometry: THREE.BufferGeometry, color: string) => THREE.Mesh
const HOLE = '#8a8f98', FACE = '#3b6fb5', SPOT = '#f3f3f3'

/** A wheel that stands on its rim. His middle opens along z, and a light patch shows how he turns. */
function wheel(add: Add, out: number, hole: number): THREE.Mesh {
  const tube = (out - hole) / 2, m = add(new THREE.TorusGeometry(hole + tube, tube, 10, 40), FACE)
  for (let i = 0; i < 6; i++) { const patch = new THREE.Mesh(new THREE.SphereGeometry(tube * 0.75, 8, 6), new THREE.MeshLambertMaterial({ color: i ? SPOT : '#f29a2e' })), a = (i / 6) * Math.PI * 2; patch.position.set(Math.cos(a) * (hole + tube), Math.sin(a) * (hole + tube), tube * 0.5); m.add(patch) }
  return m
}

export function createRiver(level: Level, add: Add, hazards: THREE.Mesh[]) {
  for (const { from, to, height, width } of level.bridges ?? []) {
    const long = Math.hypot(to.x - from.x, to.z - from.z), parts = 14
    for (let i = 0; i < parts; i++) {
      const u = (i + 0.5) / parts, plank = add(new THREE.BoxGeometry(long / parts + 0.05, 0.14, width), i % 2 ? '#a08a6c' : '#927d61')
      plank.position.set(from.x + (to.x - from.x) * u, 4 * height * u * (1 - u) - 0.1, -(from.z + (to.z - from.z) * u))
      plank.rotation.y = Math.atan2(to.z - from.z, to.x - from.x)
      plank.rotateZ(Math.atan((4 * height * (1 - 2 * u)) / long))
    }
  }
  const loads = level.hazards.map((h) => { if (!h.cargo) return null; const m = add(new THREE.SphereGeometry(0.55, 12, 8), '#f2c21c'); return m })
  level.hazards.forEach((h, i) => {
    if (!h.guest) return
    const old = hazards[i]; old.removeFromParent(); hazards[i] = wheel(add, h.radius, h.hole!)
  })
  const dropped = new Set<number>()
  let lu: THREE.Mesh | null = null, plug: THREE.Mesh | null = null
  const parts: THREE.Mesh[] = []

  return {
    /** After the place of each hazard is set. */
    draw(s: GameState, lens: THREE.Vector3): void {
      s.hazards.forEach((h, i) => {
        const spec = level.hazards[i], m = hazards[i], yaw = Math.atan2(spec.to.z - spec.from.z, spec.to.x - spec.from.x)
        if (spec.deck) m.visible = true
        if (h.afloat) { m.position.y = h.pos.y + 0.35 + 0.08 * Math.sin(s.time * 3 + i); (m.material as THREE.MeshLambertMaterial).color.set('#4a90c9') }
        if (h.phase === 'slipped') { m.rotation.y = h.phaseTime < 1.4 ? h.phaseTime * 9 : yaw; dropped.add(i) } else m.rotation.y = yaw
        if (spec.guest) { m.position.y = h.pos.y + spec.radius; m.rotation.set(0, yaw, 0); m.rotateZ((-(h.pos.x - spec.from.x) / spec.radius)); if (h.dizzy) m.rotateX(0.35 * h.dizzy * Math.sin(s.time * 9)) }
        // One that has already passed must not fill the picture.
        if (m.position.distanceTo(lens) < 4.5) m.visible = false
        const load = loads[i]
        if (load) { load.visible = m.visible && !dropped.has(i); load.position.copy(m.position); load.position.y += spec.radius * 0.95 }
      })
    },
    boss(s: GameState, boss: BossState): void {
      if (!lu) { lu = wheel(add, LU.out, LU.hole); plug = new THREE.Mesh(new THREE.CircleGeometry(LU.hole, 30), new THREE.MeshLambertMaterial({ color: HOLE, side: THREE.DoubleSide })); lu.add(plug) }
      const { mode, modeTime } = boss
      lu.position.set(boss.pos.x, LU.high, -boss.pos.z)
      // His face looks along his yaw. In the picture z is turned around.
      lu.rotation.set(0, Math.PI - boss.yaw, 0)
      if (mode === 'wind') lu.rotateX(-0.25 * Math.min(1, modeTime * 2)); if (mode === 'wobble') lu.rotateX(0.3 * Math.sin(modeTime * 9)); if (mode === 'dizzy') lu.rotateX(0.35 * boss.dizzy * Math.sin(modeTime * 8)); if (mode === 'bow') lu.rotateX(-1.1 * Math.min(1, modeTime))
      lu.rotateZ(boss.spin ?? 0)
      plug!.scale.setScalar(Math.max(0.001, 1 - (boss.open ?? 1)))
      boss.parts.forEach((p, i) => {
        const kind = p.id.replace(/\d+$/, ''), m = (parts[i] ??= add(new THREE.SphereGeometry({ middle: 0.01, friend: 0.45, star: 0.28, goal: 0.4, hint: 0.35, butterfly: 0.22, peel: 0.25 }[kind] ?? 0.2, 12, 8), { friend: '#7b5a43', butterfly: '#c14fd6', goal: '#ffffff', hint: '#ffffff' }[kind] ?? '#f2c21c'))
        m.visible = p.on; m.position.set(p.pos.x, p.pos.y, -p.pos.z)
      })
    },
    /** The mesh that a finger can hit. */
    get lu() { return lu },
  }
}
