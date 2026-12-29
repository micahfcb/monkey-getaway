/** Studio portraits of the actual player for the wardrobe. */
import { PerspectiveCamera, Scene, WebGLRenderer } from 'three'
import { Figure } from '../scene/cast/figure.ts'
import { loadPattern } from '../scene/cast/files.ts'
import { newPose } from '../scene/cast/pose.ts'
import { ride } from '../scene/cast/riding.ts'
import { createFibre } from '../scene/fibre.ts'
import { look } from '../scene/kit.ts'
import { LIGHT, setLight } from '../scene/places/light.ts'
import { outfit } from '../heroes/outfit.ts'
import { heroes } from '../heroes/gear.ts'

export async function render(name = 'yaya', back = false) {
  const out = new WebGLRenderer({alpha: true, antialias: true})
  out.setSize(640, 640)
  setLight({ ...LIGHT.pond, sun: { side: -119, up: 48 } })
  const fibre = createFibre('high')
  look.uFibre.value = fibre
  look.uHaze.value.z = 0
  look.uGrade.value.w = .72
  const files = await loadPattern(name, 'high')
  const fig = new Figure(files, 1.2, 5)
  const scene = new Scene(), cam = new PerspectiveCamera(27,1,.1,12)
  const scale = name === 'tiny' ? .78 : name === 'long' ? 1.09 : 1
  scene.add(fig.root)
  for (const part of ['food','bite0','bite1','bite2']) fig.bone(part).scale.setScalar(.001)
  cam.position.set(0,.48*scale,3.02*scale)
  cam.lookAt(0,.164*scale,0)
  const photos: Record<string, string> = {}
  for (const [i, hero] of heroes.entries()) {
    const gear = outfit(hero.id, fig, 'high')
    const pose = newPose()
    const turn = (i % 2 ? -.38 : .38)
    fig.root.rotation.y = (back ? Math.PI : 0) + turn
    Object.assign(pose,{headY: -.66*turn,headZ: .1*Math.sin(i+2),headX:-.12,mouth:.42,brow:.52,tailAside:-.95,tailDown:.61})
    if (hero.id === 'baby') ride(pose,0,0,false)
    else if (hero.id === 'space' || hero.id === 'bee') Object.assign(pose,{handLx:.45,handRx:-.45,handLy:.32,handRy:.23,footRz:.17,footLy:-.25})
    else if (i % 2) Object.assign(pose,{handRx:-.448,handRy:.31,handRz:.1,footRz:.16,handLz:.2})
    else Object.assign(pose,{handLx:.437,handLy:.325,handLz:.14,footLz:.17})
    fig.apply(pose)
    out.render(scene,cam)
    photos[hero.id] = out.domElement.toDataURL('image/webp',.92)
    gear.dispose()
  }
  fig.dispose()
  files.dispose()
  fibre.dispose()
  out.dispose()
  out.forceContextLoss()
  return photos
}
