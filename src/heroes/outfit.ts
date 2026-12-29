/** Sew the hat to the head and the pack to the chest. Merge each piece once
 * during loading so all the trim costs no extra draws during a run. */
import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, DataTexture, Mesh,
  MeshLambertMaterial, SphereGeometry, TorusGeometry, TubeGeometry, Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Figure } from '../scene/cast/figure.ts'
import { finish, type Kit } from '../scene/kit.ts'
import type { GameState, MonkeyId } from '../sim/types.ts'
import { mount } from '../sim/rush/gadgets.ts'
import type { HeroId } from './gear.ts'

const gold = 0xffb32f, honey = 0xffde52, red = 0xf02b47, sea = 0x0cb5ae, sky = 0x6deafa
const white = 0xfff3d9, ink = 0x242445, violet = 0x7947cf, blue = 0x2861cd, pink = 0xff70a6
type Point = [number, number, number]

export function outfit(id: HeroId, f: Figure, quality: Kit['quality'], monkey: MonkeyId = 'yaya') {
  const fine = quality !== 'low'
  const whiteMap = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1)
  whiteMap.needsUpdate = true
  const material = finish(new MeshLambertMaterial({ vertexColors: true, map: whiteMap }), { kind: 'plush', rim: 1.1, fibre: fine ? 1.5 : 0 })
  const pieces: BufferGeometry[] = []
  const meshes: Mesh[] = []
  function piece(c: number, g: BufferGeometry) {
    const p = g.getAttribute('position'), col = new Color(c), rgb = new Float32Array(p.count * 3)
    for (let i = 0; i < p.count; i++) col.toArray(rgb, i * 3)
    g.setAttribute('color', new BufferAttribute(rgb, 3))
    pieces.push(g)
  }
  function bean(c: number, x: number, y: number, z: number, w: number, h = w, d = w, angle = 0) {
    const n = w + h + d > .35 ? (fine ? 28 : 18) : (fine ? 14 : 9)
    piece(c, new SphereGeometry(1, n, Math.ceil(n * .6)).scale(w, h, d).rotateZ(angle).translate(x, y, z))
  }
  function cord(c: number, width: number, ...path: Point[]) {
    const curve = new CatmullRomCurve3(path.map(p => new Vector3(...p)))
    piece(c, new TubeGeometry(curve, path.length * (fine ? 5 : 3), width, fine ? 9 : 6, false))
    for (const [x,y,z] of [path[0], path[path.length - 1]]) bean(c,x,y,z,width)
  }
  function hoop(c: number, radius: number, thickness: number, x: number, y: number, z: number, horizontal = false) {
    piece(c, new TorusGeometry(radius, thickness, fine ? 10 : 7, fine ? 36 : 22).rotateX(horizontal ? Math.PI / 2 : 0).translate(x, y, z))
  }
  function sew(bone: string) {
    const g = mergeGeometries(pieces)
    for (const part of pieces) part.dispose()
    pieces.length = 0
    const mesh = new Mesh(g, material)
    f.bone(bone).add(mesh)
    meshes.push(mesh)
    return mesh
  }
  function star(x: number, y: number, z: number, size: number) {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * .4
      bean(honey,x - Math.sin(a)*size*.4,y+Math.cos(a)*size*.4,z,size*.28,size*.61,size*.19,a)
    }
  }
  const sides = [-1,1]
  const cap = (color: number) => bean(color,0,.329,-.002,.226,.135,.212)
  const brim = (color: number) => bean(color,0,.307,0,.325,.032,.282)
  switch (id) {
    case 'ninja':
      cap(ink)
      hoop(red,.205,.046,0,.31,0,true)
      for (const z of [-.243,.243]) star(0,.313,z,.057)
      bean(red,-.207,.324,-.118,.063)
      cord(red,.037,[-.21,.32,-.12],[-.31,.36,-.16],[-.42,.31,-.18],[-.51,.36,-.22])
      cord(red,.028,[-.21,.32,-.12],[-.31,.27,-.17],[-.43,.23,-.25])
      break
    case 'pirate':
      cap(red)
      brim(ink)
      for (const z of [-.187,.187]) {
        bean(ink,0,.374,z,.314,.069,.069)
        bean(ink,0,.43,z,.179,.142,.062)
        cord(gold,.016,[-.296,.386,z],[-.186,.434,z],[0,.569,z],[.186,.434,z],[.296,.386,z])
        hoop(white,.03,.012,0,.491,z*1.36)
        cord(white,.014,[0,.458,z*1.36],[0,.372,z*1.36])
        cord(white,.015,[-.074,.424,z*1.36],[0,.371,z*1.36],[.074,.424,z*1.36])
      }
      break
    case 'space':
      bean(white,0,.266,-.061,.257,.239,.218)
      hoop(white,.223,.039,0,.209,.076)
      for (const s of sides) {
        bean(blue,s*.25,.202,.005,.064,.105,.111)
        bean(sky,s*.304,.206,0,.023,.061,.064)
      }
      cord(red,.012,[.17,.352,-.12],[.31,.533,-.12])
      bean(red,.31,.533,-.12,.043)
      break
    case 'baby':
      cap(pink)
      hoop(white,.207,.035,0,.316,0,true)
      bean(white,0,.481,-.01,.085)
      for (const s of sides) bean(pink,.14*s,.462,0,.081,.121,.071,-.65*s)
      break
    case 'wizard':
      cap(violet)
      brim(violet)
      hoop(gold,.23,.017,0,.312,0,true)
      cord(violet,.11,[0,.39,0],[-.02,.494,0],[-.099,.556,0])
      cord(violet,.068,[-.079,.56,0],[-.178,.62,0],[-.29,.583,0])
      star(-.308,.517,0,.078)
      for (const z of [-1,1]) {
        star(.052,.401,.185*z,.057)
        star(-.088,.514,.112*z,.034)
      }
      break
    case 'knight':
      cap(blue)
      hoop(gold,.21,.029,0,.304,0,true)
      bean(ink,0,.42,0,.098,.047,.097)
      for (const s of [-1,0,1]) bean(red,s*.061,.507,-.032,.047,.128,.098,-s*.44)
      for (const s of sides) {
        bean(blue,s*.222,.208,-.069,.061,.136,.112)
        bean(honey,s*.258,.223,.018,.032)
      }
      break
    case 'bee':
      cap(gold)
      hoop(ink,.205,.03,0,.322,0,true)
      for (const s of sides) {
        cord(ink,.017,[s*.097,.401,0],[s*.14,.542,0],[s*.242,.597,0])
        bean(honey,s*.242,.597,0,.063)
      }
      break
    case 'diver':
      cap(sea)
      hoop(blue,.211,.03,0,.299,0,true)
      for (const s of sides) hoop(honey,.084,.022,s*.091,.337,.181)
      cord(gold,.033,[.212,.147,.026],[.341,.257,.068],[.369,.537,.036],[.435,.576,.036])
      bean(red,.425,.577,.036,.056,.039,.058,.46)
      break
    case 'scout':
      cap(0x38974f)
      brim(0x5cbf51)
      hoop(0xa54c1b,.212,.033,0,.352,0,true)
      bean(0x5cbf51,0,.416,0,.151,.095,.153)
      for (const z of [-.235,.235]) star(0,.363,z,.061)
      bean(red,.206,.476,0,.047,.141,.026,-.52)
      break
    case 'clock':
      cap(0x008d96)
      brim(ink)
      bean(0x008d96,0,.449,0,.184,.122,.173)
      hoop(gold,.181,.026,0,.429,0,true)
      for (const s of sides) {
        bean(gold,s*.129,.555,0,.096,.065,.084,-s*.52)
        bean(white,0,.425,s*.208,.103,.103,.019)
        hoop(gold,.101,.016,0,.425,s*.211)
        cord(ink,.011,[-.041,.46,s*.231],[0,.425,s*.231],[.046,.481,s*.231])
      }
      break
  }
  const hat = sew('head')
  const head = f.bone('tuft').position.y / .364
  hat.scale.set(Math.min(1.04, .65 + .35*head), head, .6 + .4*head)
  f.bone('tuft').scale.setScalar(.02)

  // The silhouette on the back remains visible from the follow camera.
  switch (id) {
    case 'knight':
      bean(gold,0,0,-.227,.225,.242,.068)
      bean(blue,0,0,-.249,.201,.218,.071)
      star(0,0,-.316,.132)
      break
    case 'space':
    case 'diver':
      for (const s of sides) {
        bean(id === 'space' ? red : gold,s*.125,.017,-.189,.081,.213,.096)
        bean(id === 'space' ? white : sea,s*.125,-.012,-.193,.085,.137,.099)
        bean(ink,s*.125,-.151,-.19,.073,.048,.076)
      }
      break
    case 'bee':
      for (const s of sides) {
        bean(white,.249*s,.088,-.2,.11,.257,.05,-s*.93)
        bean(sky,.181*s,-.054,-.213,.081,.191,.047,s*1.33)
      }
      bean(ink,0,0,-.212,.091,.158,.081)
      hoop(gold,.079,.021,0,0,-.212,true)
      break
    case 'ninja':
      cord(red,.041,[.051,.133,-.141],[.191,.007,-.243],[.277,-.192,-.328],[.432,-.262,-.389])
      cord(red,.035,[.04,.132,-.14],[.152,-.027,-.237],[.133,-.325,-.278])
      break
    case 'pirate':
      hoop(gold,.137,.035,0,.002,-.195)
      hoop(white,.085,.017,0,.002,-.204)
      break
    case 'wizard':
      cord(gold,.022,[.152,-.189,-.212],[-.31,.231,-.224])
      star(-.313,.235,-.228,.102)
      break
    case 'scout':
      bean(0x9a502c,0,0,-.188,.201,.208,.109)
      bean(gold,0,.068,-.247,.187,.105,.071)
      bean(white,0,0,-.32,.033)
      break
    case 'clock':
      for (const s of sides) bean(gold,0,s*.141,-.22,.158,.026,.071)
      for (const s of sides) cord(white,.055,[-.083,s*.104,-.22],[0,0,-.22],[.083,s*.104,-.22])
      break
    case 'baby':
      hoop(gold,.339,.093,0,-.087,0,true)
      bean(honey,0,.021,.322,.157,.178,.144)
      bean(0xff6a28,0,-.005,.445,.124,.045,.108)
      bean(honey,0,-.021,-.338,.093,.123,.067)
      for (const s of sides) {
        bean(ink,.081*s,.061,.439,.021)
        bean(honey,.381*s,-.048,-.027,.084,.057,.179)
      }
      break
  }
  const pack = sew(id === 'baby' ? 'hips' : 'chest')
  const scale = Math.min(1.22, Math.max(.72, f.middle / .44))
  pack.scale.setScalar(scale)
  if (id !== 'baby' && monkey === 'heavy') pack.position.z = -.086

  if (id === 'space') {
    for (const s of sides) {
      bean(gold,s*.125,-.273,-.199,.061,.137,.058)
      bean(honey,s*.125,-.247,-.237,.044,.102,.035)
    }
  }
  if (id === 'pirate') {
    cord(red,.04,[0,0,0],[.22,.72,.82],[.35,1.53,1.25])
    cord(honey,.073,[.35,1.53,1.25],[.37,1.88,1.34],[.68,1.93,1.34],[.76,1.72,1.34])
  }
  const effect = pieces.length ? sew(id === 'pirate' ? 'handL' : 'chest') : null
  if (effect) {
    if (id === 'pirate') f.root.add(effect)
    else { effect.position.copy(pack.position); effect.scale.copy(pack.scale) }
    effect.visible = false
  }
  let last = -10
  return {
    frame(s: GameState, kit: Kit) {
      const r = s.rush, h = r?.hero
      if (!r || !h) { if (effect) effect.visible = false; pack.visible = true; last = -10; return }
      const active = r.free && r.clock - h.pulse < .15
      if (effect) effect.visible = r.free && (r.move === 'leap' || (id === 'pirate' && active))
      if (effect?.visible && id === 'pirate') {
        f.at('handL', effect.position)
        f.root.worldToLocal(effect.position)
      }
      if (id === 'baby') pack.visible = !mount(s.level.course?.gadgets, r) && r.free
      if (id === 'knight') pack.visible = h.pulse < 0 || active
      if (active && last < 0 && !kit.reducedMotion) kit.burst(id === 'clock' ? 'spark' : 'gold', s.monkey.pos, 6)
      last = active ? r.clock : -10
    },
    dispose() {
      for (const m of meshes) { m.removeFromParent(); m.geometry.dispose() }
      f.bone('tuft').scale.setScalar(1)
      material.dispose()
      whiteMap.dispose()
    },
  }
}
