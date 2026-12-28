/**
 * The swing alone, in gray: boxes, balls, and the real rules, loop and input. For tuning, never shown to players.
 * ?level=1 to 6, ?skill=0 to 1, ?monkey=yaya, ?boss=1 to 3 begins at his stage, ?vine=9 begins there, ?view=game takes the camera of the game, ?stay=1 does not start again after the end.
 * window.__feel has the state and the timing of each hop.
 */
import * as THREE from 'three'
import { createInput } from '../game/input.ts'
import { createLoop } from '../game/loop.ts'
import { createFollow } from '../scene/camera.ts'
import { ALL_LEVELS, anchorAt, BOSS_PART, copyOf, createGame, HAND } from '../sim/index.ts'
import { hangOn } from '../sim/monkey.ts'
import { PART as LOOP_PART } from '../sim/bosses/loop.ts'
import { wrap } from '../sim/math.ts'
import type { Sim } from '../sim/state.ts'
import type { GameState, MonkeyId, Vec3 } from '../sim/types.ts'
import { createRiver } from './feel-river.ts'

const query = new URLSearchParams(location.search)
const level = ALL_LEVELS[Number(query.get('level') ?? 1) - 1], state = createGame(level, (query.get('monkey') ?? 'yaya') as MonkeyId, Number(query.get('skill') ?? 0), (Number(query.get('boss')) || undefined) as 1 | 2 | 3 | undefined)
if (query.has('vine')) hangOn(state as Sim, Number(query.get('vine')))
const follow = query.get('view') === 'game' ? createFollow(level) : null
const canvas = document.querySelector('canvas')!, info = document.querySelector<HTMLElement>('#info')!
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true })
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200)
scene.background = new THREE.Color('#d8dade')
scene.fog = new THREE.Fog('#d8dade', 25, 75)
scene.add(new THREE.HemisphereLight('#ffffff', '#8a8a8a', 2.2))
const sun = new THREE.DirectionalLight('#ffffff', 1.6)
sun.position.set(5, 10, -4)
scene.add(sun)

// The rules look along +z with x to the right. The renderer looks along -z.
const to = (p: Vec3, into = new THREE.Vector3()) => into.set(p.x, p.y, -p.z)
const paint = (color: string) => new THREE.MeshLambertMaterial({ color })
const add = (geometry: THREE.BufferGeometry, color: string) => { const m = new THREE.Mesh(geometry, paint(color)); scene.add(m); return m }

const outline = (points: { x: number; z: number }[]) => new THREE.ShapeGeometry(new THREE.Shape(points.map((p) => new THREE.Vector2(p.x, p.z))))
const lay = (points: { x: number; z: number }[], y: number, color: string) => { const m = add(outline(points), color); m.rotation.x = -Math.PI / 2; m.position.y = y; return m }
const ground = add(new THREE.PlaneGeometry(400, 400), '#a9aca8')
ground.rotation.x = -Math.PI / 2; ground.position.y = -0.04
lay(level.shore, 0, '#8d9bab')
for (const i of level.islands ?? []) lay(i, 0.03, '#a9aca8')
const lines = new THREE.GridHelper(400, 200, '#9a9a9a', '#9f9f9f')
lines.position.y = 0.04
scene.add(lines)
for (const b of level.blockers) { const m = add(new THREE.BoxGeometry(b.size.x, b.size.y, b.size.z), '#b9b2a8'); to(b.pos, m.position); m.position.y += b.size.y / 2; m.rotation.y = -b.yaw; if (b.hole) { const h = add(new THREE.CylinderGeometry(b.hole.radius, b.hole.radius, b.size.z + 0.04, 20).rotateX(Math.PI / 2), '#444'); to(b.pos, h.position); h.position.y += b.hole.y; h.rotation.y = -b.yaw } }

const rod = new THREE.CylinderGeometry(0.07, 0.07, 1, 8).translate(0, -0.5, 0), up = new THREE.Vector3(0, -1, 0)
const vines = level.vines.map((v) => {
  const m = add(rod, v.seen ? '#e07ab0' : '#6d7a6a'), bunch = add(new THREE.SphereGeometry(0.22 + 0.05 * (v.bunch ?? 0), 12, 8), '#f2c21c')
  bunch.position.set(v.anchor.x, v.anchor.y - v.length + 0.5, -v.anchor.z + 0.25)
  if (v.flag) { const f = add(new THREE.BoxGeometry(0.9, 0.5, 0.05), '#d65'); f.position.set(v.anchor.x + 0.5, v.anchor.y - 0.4, -v.anchor.z) }
  return { m, bunch }
})
const body = add(new THREE.CapsuleGeometry(0.24, 0.3, 6, 14), '#7b5a43'), head = add(new THREE.SphereGeometry(0.27, 18, 14), '#8a664d'), arm = add(new THREE.CylinderGeometry(0.06, 0.06, 1, 8).translate(0, -0.5, 0), '#7b5a43')
const queen = add(new THREE.SphereGeometry(0.6, 16, 12), '#ff9ad0'), friends = add(new THREE.SphereGeometry(0.6, 16, 12), '#7b5a43')
to(level.goal, friends.position); friends.position.y += 0.5
const hazards = level.hazards.map((h) => add(h.kind === 'ball' ? new THREE.SphereGeometry(h.radius, 16, 12) : new THREE.BoxGeometry(h.radius * 1.5, h.radius * 1.4, h.radius * 1.7), '#c33'))
const river = createRiver(level, add, hazards)
/** The parts of a boss: white is what a peel can hit. */
const PARTS: Record<string, [THREE.BufferGeometry, string]> = {
  belly: [new THREE.SphereGeometry(0.75, 16, 12), '#8a5a3a'], log: [new THREE.CylinderGeometry(0.3, 0.3, 5, 10).rotateX(Math.PI / 2), '#a5794a'], tree: [new THREE.CylinderGeometry(0.4, 0.5, 8, 10).translate(0, 4, 0), '#6b5a48'],
  dam: [new THREE.BoxGeometry(1.3, 0.9, 1.3), '#7d6a50'], peel: [new THREE.SphereGeometry(0.28, 10, 8), '#f2c21c'], hint: [new THREE.TorusGeometry(0.4, 0.05, 8, 24).rotateX(Math.PI / 2), '#ffffff'], tiny: [new THREE.SphereGeometry(0.3, 10, 8), '#c98']
}
const parts: THREE.Mesh[] = []
function drawBoss(s: GameState): void {
  const { boss } = s, { center } = level.arena ?? { center: null }
  if (!boss || !center) return
  if (boss.id === 'loop') { river.boss(s, boss); return }
  boss.parts.forEach((p, i) => {
    const kind = p.id.replace(/\d+$/, ''), m = (parts[i] ??= add(...PARTS[kind]))
    m.visible = p.on || kind === 'belly'
    to(p.pos, m.position)
    if (kind === 'log') m.rotation.y = -Math.atan2(p.pos.x - center.x, p.pos.z - center.z)
    if (kind === 'dam') { const a = (Number(p.id.slice(-1)) / 3) * Math.PI * 2; m.position.x += Math.sin(a) * 0.9; m.position.z += Math.cos(a) * 0.9; m.position.y += 0.4 }
    if (kind === 'belly') { m.rotation.set(boss.mode === 'slip' ? Math.PI / 2 : 0, Math.PI - boss.yaw, Math.sin(s.time * 20) * (boss.mode === 'chew' || boss.mode === 'wobble' ? 0.3 : 0)); m.scale.y = boss.mode === 'dizzy' ? 0.7 : 1.2 }
  })
}
const ring = add(new THREE.TorusGeometry(0.5, 0.06, 8, 32), '#ffffff'), shadow = add(new THREE.CircleGeometry(0.42, 20), '#5d6670')
ring.rotation.x = shadow.rotation.x = -Math.PI / 2
const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 16), peels = Array.from({ length: 5 }, () => add(new THREE.SphereGeometry(0.18, 8, 6), '#f2c21c'))
dots.frustumCulled = false
scene.add(dots)

const mix = (a: Vec3, b: Vec3, t: number, into: THREE.Vector3) => into.set(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, -(a.z + (b.z - a.z) * t))
const holds = (s: GameState) => s.monkey.vine !== null
const hand = new THREE.Vector3(), middle = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), focus = new THREE.Vector3(), look = new THREE.Matrix4()
/** `monkey.pos` is the hand on a vine and the middle of the body in the air. This gives both, all the time. */
function pose(s: GameState): void {
  to(s.monkey.pos, a)
  if (holds(s)) { to(anchorAt(level.vines[s.monkey.vine!], s.time), b); hand.copy(a); middle.copy(a).sub(b).normalize().multiplyScalar(HAND).add(a) } else { middle.copy(a); hand.copy(a); hand.y += HAND }
}
const bunchOf = (i: number) => vines[i].bunch
let turn = 0, first = true
const oldHand = new THREE.Vector3(), oldMiddle = new THREE.Vector3()

function draw(before: GameState, now: GameState, t: number, dt: number): void {
  pose(before); oldHand.copy(hand); oldMiddle.copy(middle)
  pose(now); hand.lerpVectors(oldHand, hand, t); middle.lerpVectors(oldMiddle, middle, t)
  body.position.copy(middle)
  body.quaternion.setFromUnitVectors(up, a.copy(middle).sub(hand).normalize())
  head.position.copy(middle).lerp(hand, 0.55)
  arm.position.copy(hand); arm.quaternion.copy(body.quaternion); arm.scale.y = hand.distanceTo(middle)
  shadow.position.set(middle.x, 0.06, middle.z)
  level.vines.forEach((v, i) => {
    const { m, bunch } = vines[i], held = now.monkey.vine === i
    to(anchorAt(v, now.time), m.position)
    if (v.drift) { bunch.position.x = m.position.x; bunch.position.z = m.position.z + 0.25 }
    if (held) { a.copy(hand).sub(m.position); m.scale.y = a.length() + 0.4; m.quaternion.setFromUnitVectors(up, a.normalize()) } else { m.scale.y = v.length + 0.4; m.quaternion.identity() }
    bunch.visible = v.banana && !now.taken[i]
    ;(m.material as THREE.MeshLambertMaterial).emissive.set(now.aim.targetVine === i ? '#777777' : now.hint === i ? '#444400' : '#000000')
  })
  now.hazards.forEach((h, i) => {
    const m = hazards[i]
    mix(before.hazards[i].pos, h.pos, t, m.position)
    m.position.y += level.hazards[i].radius * 0.8 + (h.phase === 'sign' ? 0.12 * Math.abs(Math.sin(now.time * 22)) : 0)
    m.visible = h.phase !== 'slipped' || h.phaseTime < 1.2
    ;(m.material as THREE.MeshLambertMaterial).color.set(h.phase === 'sign' ? '#ff8a00' : '#cc3333')
  })
  river.draw(now, (follow?.camera ?? camera).position)
  peels.forEach((m, i) => { m.visible = i < now.flying.length; if (m.visible) to(now.flying[i].pos, m.position) })
  mix(before.queen.pos, now.queen.pos, t, queen.position)
  drawBoss(now)
  const { landing, path } = now.aim, aiming = now.phase === 'pull'
  ring.visible = landing !== null
  if (landing) to(landing, ring.position)
  dots.count = aiming ? Math.min(16, Math.ceil(path.length / 2)) : 0
  for (let i = 0; i < dots.count; i++) { to(path[i], a); dots.setMatrixAt(i, look.makeTranslation(a)) }
  dots.instanceMatrix.needsUpdate = true

  // Behind and slightly high. It follows the vine, not the swing, and turns a part of the aim.
  if (holds(now)) { to(anchorAt(level.vines[now.monkey.vine!], now.time), a); a.lerp(middle, 0.35) } else a.copy(middle)
  a.y = 2.9 + (middle.y - 2.9) * 0.25
  const k = first ? 1 : 1 - Math.exp(-5 * dt), aim = aiming || now.phase === 'swing' || now.phase === 'fly' ? wrap(now.aim.yaw - (now.aim.base ?? 0)) : 0
  first = false
  focus.lerp(a, k); turn += wrap((now.aim.base ?? 0) + aim * 0.45 - turn) * (1 - Math.exp(-4 * dt))
  camera.position.set(focus.x - Math.sin(turn) * 6.6, focus.y + 2, focus.z + Math.cos(turn) * 6.6)
  // A vine right in front of the lens would cover him, above all the one he just left.
  vines.forEach(({ m }, i) => { m.visible = now.monkey.vine === i || Math.hypot(m.position.x - camera.position.x, m.position.z - camera.position.z) > 6.5 || m.position.z > camera.position.z || level.vines[i].base !== undefined; if (now.down?.[i]) m.visible = bunchOf(i).visible = false })
  camera.lookAt(focus.x + Math.sin(turn) * 5, focus.y - 0.3, focus.z - Math.cos(turn) * 5)
  if (follow) {
    const shown = copyOf(now)
    follow.escort(dt, shown); follow.frame(dt, shown, false); to(shown.queen.pos, queen.position)
  }
  const lens = follow?.camera ?? camera
  if (follow) vines.forEach(({ m }, i) => { m.visible = !now.down?.[i] && (now.monkey.vine === i || Math.hypot(m.position.x - lens.position.x, m.position.z - lens.position.z) > 5 || m.position.z > lens.position.z) })
  renderer.render(scene, lens)
  info.textContent = `${now.phase}  bananas ${now.bananas}  peels ${now.peels}  ${now.queen.sees ? 'she sees you' : 'SHE DOES NOT SEE YOU'}\nhops ${now.stats.hops}  misses ${now.stats.misses}  bumps ${now.stats.bumps}  time ${now.time.toFixed(0)}${now.boss ? `\n${now.boss.mode} ${now.boss.modeTime.toFixed(1)}  stage ${now.boss.stage}` : ''}`
}

const input = createInput({ area: canvas, onPause: () => loop.run(!loop.running), pick(x, y) {
  let best: number | null = null, near = 60
  // Lu is so big that a finger anywhere on him means him.
  if (river.lu && state.boss?.parts[LOOP_PART.middle].on) return BOSS_PART + LOOP_PART.middle
  const all = state.boss ? parts.map((m, i): [THREE.Mesh, number] => [m, BOSS_PART + i]).filter(([, i]) => /belly|log/.test(state.boss!.parts[i - BOSS_PART].id)) : hazards.map((m, i): [THREE.Mesh, number] => [m, i])
  all.forEach(([m, i]) => { 
    if (!m.visible) return
    // A log counts along its whole length.
    const long = m.geometry instanceof THREE.CylinderGeometry ? 2.5 : 0
    for (let k = -1; k <= 1; k += 0.5) {
      m.localToWorld(a.set(0, 0, k * long)).project(camera)
      const d = Math.hypot((a.x * 0.5 + 0.5) * innerWidth - x, (0.5 - a.y * 0.5) * innerHeight - y)
      if (a.z < 1 && d < near) { near = d; best = i }
    }
  })
  return best
} })
const feel = { state, log: [] as string[], hops: [] as { aim: number; swing: number; fly: number; all: number }[] }
let grabbed = 0, released = 0, flew = 0
const loop = createLoop({ state, read: input.read, draw, event(e, s) {
  feel.log.push(`${s.time.toFixed(2)} ${e.type}${e.type === 'bossMode' ? ' ' + e.mode : ''}`)
  if (e.type === 'release') released = s.time
  if (e.type === 'takeoff') flew = s.time
  if (e.type === 'grab') { feel.hops.push({ aim: released - grabbed, swing: flew - released, fly: s.time - flew, all: s.time - grabbed }); grabbed = s.time }
  if (e.type === 'catch' || e.type === 'restart') grabbed = s.time + 1
  if (e.type === 'won' && !query.has('stay')) location.reload()
} })
document.querySelector('#peel')!.addEventListener('pointerdown', input.throwPeel)
const size = () => { renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.setSize(innerWidth, innerHeight, false); follow?.resize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix() }
addEventListener('resize', size)
size()
input.live = true
loop.run(true)
Object.assign(window, { __feel: { ...feel, loop } })
