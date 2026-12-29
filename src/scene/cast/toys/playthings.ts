import type { Bone } from 'three'
import { mix, smooth } from '../../../sim/math.ts'
import { bendOf, midOf, xOf } from '../../../sim/rush/shape.ts'
import { anchorage, axle, linenEnd, moonSide, nestEdge, passLane, rod, trumpet } from '../../../sim/rush/levels/expedition.ts'
import type { Frame } from '../../parts.ts'
import type { animals } from './animals.ts'
import { gold, ink, red, teal, white, type Stitch } from './stitch.ts'

type World = keyof typeof animals
const { sin, cos, PI } = Math
const sides = [-1,1]
const plum = 0x823dca, lemon = 0xffdc31, blue = 0x137ae2, rose = 0xf63471, sky = 0x50e2ff

function bolt(t: Stitch,b: Bone) {
  t.thread(b,lemon,.18,[[.36,.71,0],[-.27,.03,0],[.28,-.02,0],[-.31,-.78,0]],'light',10)
}

/** Each thrown toy fits the same hit region. These also appear as parts
 * of the larger working toys, so a throw previews the puzzle's materials. */
export function keepsake(t: Stitch,b: Bone,w: World) {
  switch(w) {
    case 'dino':
      t.puff(b,white,[0,0,0],[.58,.77,.57],0,12)
      for(let i=0;i<3;i++) t.puff(b,0x5fae37,[(i-1)*.34,.32-i*.21,.49-.11*Math.abs(i-1)],[.14,.18,.1],i-.41,7)
      break
    case 'pirate':
      t.pad(b,0x91482a,[0,0,0],[1.35,1.07,1.12],.23)
      t.pad(b,gold,[0,.12,0],[1.41,.22,1.18],.09)
      t.pad(b,lemon,[0,.04,.6],[.39,.54,.13],.06)
      break
    case 'egypt':
      t.puff(b,blue,[0,0,0],[.5,.68,.4],0,10,'satin')
      for (const d of sides) t.puff(b,gold,[d*.53,.08,0],[.42,.21,.19],d*.47,8)
      t.puff(b,teal,[0,.48,.29],[.24,.28,.14])
      break
    case 'candy':
      t.puff(b,rose,[0,0,0],[.63,.58,.56],0,10,'satin')
      for(const d of sides) t.puff(b,white,[d*.72,0,0],[.27,.38,.27],d*.18,7)
      break
    case 'storm':
      for(const d of sides) t.puff(b,plum,[d*.29,.24,0],[.48,.46,.49],0,9)
      t.puff(b,white,[0,.39,.14],[.42,.47,.41])
      t.thread(b,lemon,.13,[[.22,.16,.61],[-.16,-.23,.61],[.14,-.27,.61],[-.23,-.79,.61]],'light',9)
      break
    case 'robot':
      t.ring(b,blue,[0,0,0],.45,.22,true,'fabric',12)
      for(let i=0;i<6;i++) {
        const a = i*PI/3
        t.puff(b,teal,[cos(a)*.61,sin(a)*.61,0],[.24,.16,.19],a,6)
      }
      break
    case 'ghost':
      t.puff(b,0xc8fbff,[0,0,0],[.63,.71,.57])
      for (const d of sides) {
        t.puff(b,ink,[d*.23,.06,.51],[.115,.2,.067],0,7)
        t.puff(b,0xc8fbff,[d*.36,-.43,0],[.36,.27,.38],0,7)
      }
      break
    case 'whale':
      for(let i=-2;i<=2;i++) {
        const a = i*.49
        t.puff(b,i%2 ? rose : 0xff8b95,[.42*sin(a),.38*cos(a)-.31,0],[.24,.63,.34],-a,8)
      }
      break
    case 'turbo':
      t.ring(b,ink,[0,0,0],.53,.25,true,'felt',14)
      t.ring(b,red,[0,0,.2],.44,.074,true,'fabric',12)
      break
    case 'dream':
      for(let i=0;i<5;i++) {
        const a = i*PI*.4+PI*.5
        t.puff(b,lemon,[.32*cos(a),.32*sin(a),0],[.49,.29,.28],a,8,'satin')
      }
      t.puff(b,white,[0,0,.26],[.19,.19,.1],0,7,'light')
      break
  }
}

/** Build only this chapter's three articulated parts. The same simulated
 * paths and beat changes drive both the pictures and the touch targets. */
export function playthings(t: Stitch,one: Bone,two: Bone,extra: Bone,w: World) {
  switch(w) {
    case 'dino':
      keepsake(t,one,w)
      t.ring(two,0xbd6641,[0,0,0],.85,.26)
      for(const d of sides) t.puff(two,0x96dc49,[d*.76,.13,.58],[.53,.16,.24],.49*d)
      t.puff(extra,0x5cc843,[0,0,0],[.54,.55,.51])
      for(const d of sides) t.puff(extra,ink,[d*.22,.08,.44],[.07,.12,.04])
      t.puff(extra,gold,[0,-.16,.48],[.21,.12,.21])
      break
    case 'pirate':
      t.thread(one,blue,.135,[[-.76,.04,0],[-.54,-.47,0],[0,-.7,0],[.54,-.47,0],[.76,.04,0]])
      t.pad(one,blue,[0,0,0],[.25,1.44,.24])
      t.pad(one,gold,[0,.32,0],[1.19,.21,.21])
      t.ring(one,blue,[0,.82,0],.24,.09,true)
      t.body(two,0x864220,[[-.45,0,0,0],[-.4,.62,.34,0],[.03,1.04,.68,0],[.25,1.16,.78,0],[.29,0,0,0]])
      t.pad(two,white,[0,.22,0],[2.22,.17,1.31],.08)
      for(let i=-1;i<=1;i++) t.puff(two,gold,[i*.48,-.03,.64-.09*Math.abs(i)],[.11,.11,.08])
      t.pad(two,white,[0,1.01,0],[.11,1.54,.14],.04)
      t.pad(two,red,[0,1.07,.16],[1.33,.98,.29],.13)
      t.pad(two,white,[0,1.07,.31],[.27,1,.05],.02)
      t.puff(two,gold,[0,1.8,0],[.14,.14,.14])
      t.ring(extra,sky,[0,0,0],.86,.11,false,'light')
      break
    case 'egypt':
      t.pad(one,white,[0,0,0],[1,.49,.14],.06)
      t.pad(one,gold,[0,0,.075],[1,.09,.08],.036)
      t.puff(two,white,[0,0,0],[.65,.75,.65])
      for(const d of sides) t.puff(two,blue,[0,d*.57,0],[.75,.19,.75])
      keepsake(t,extra,w)
      break
    case 'candy':
      t.pad(one,rose,[0,0,0],[1.91,1.55,1.63],.52,'plush')
      t.ring(one,white,[0,.24,0],.89,.1)
      keepsake(t,two,w)
      for(let i=0;i<3;i++) t.ring(extra,lemon,[0,i*.46,0],.54,.087,false,'satin',14)
      break
    case 'storm':
      for(let i=-1;i<=1;i++) t.puff(one,0x8278c5,[i*.59,-.23*Math.abs(i),0],[.66,.6,.61])
      t.pad(two,blue,[0,.92,0],[.19,1.87,.22],.08)
      t.ring(two,white,[0,0,0],.68,.14)
      t.puff(two,gold,[0,1.89,0],[.31,.33,.31],0,10,'light')
      bolt(t,extra)
      break
    case 'robot':
      keepsake(t,one,w)
      t.ring(two,gold,[0,0,0],.9,.12,true)
      t.puff(two,ink,[0,0,0],[.29,.29,.41])
      t.thread(extra,red,.2,[[-.53,0,0],[-.53,-.52,0],[0,-.82,0],[.53,-.52,0],[.53,0,0]])
      for(const d of sides) t.pad(extra,white,[d*.53,.13,0],[.41,.38,.42])
      break
    case 'ghost':
      for (const d of sides) {
        t.pad(one,plum,[0,d*.57,0],[1.31,.24,1.08])
        t.pad(one,gold,[d*.47,0,0],[.14,1.17,.14],.06)
      }
      t.ring(one,gold,[0,.86,0],.26,.07,true)
      t.puff(two,lemon,[0,0,0],[.42,.54,.41],.14,12,'light')
      keepsake(t,extra,w)
      break
    case 'whale':
      keepsake(t,one,w)
      t.puff(two,white,[0,0,0],[.44,.44,.44],0,12,'light')
      t.ring(two,sky,[0,0,0],.68,.066,true,'satin')
      t.thread(extra,gold,.17,[[0,.43,0],[0,-.37,0],[.39,-.76,0],[.81,-.43,0],[.81,.28,0]])
      t.ring(extra,lemon,[0,.42,0],.65,.14)
      t.puff(extra,gold,[0,.2,0],[.55,.37,.55])
      break
    case 'turbo':
      t.pad(one,blue,[0,0,0],[1.48,.58,1.67],.23)
      t.pad(one,teal,[0,.36,0],[1.17,.52,.9],.19)
      for(const d of sides) t.puff(one,ink,[d*.69,-.16,.23],[.24,.37,.55])
      t.pad(two,ink,[0,0,0],[1.96,.82,.27])
      for(let i=0;i<4;i++) t.pad(two,white,[(i-1.5)*.48,i%2 ? .19 : -.19,.14],[.48,.39,.08],.03)
      t.thread(extra,lemon,.14,[[-.89,0,.43],[0,0,-.49],[.89,0,.43]],'light',8)
      break
    case 'dream':
      keepsake(t,one,w)
      t.ring(two,sky,[0,0,0],.99,.117,true,'light')
      t.thread(extra,lemon,.29,[[.31,.81,0],[-.31,.58,0],[-.59,0,0],[-.24,-.66,0],[.51,-.65,0]],'light')
      break
  }
  return ({state:s,time}:Frame) => {
    const r=s.rush!, f=r.foe!, p=f.puzzle!, stage=s.boss!.stage, active=f.ride>=0
    // The player's own vine crosses the centre of a close-up toy. Shift
    // the whole puzzle inwards together, by less than a fifth of a lane.
    const z=Math.max(midOf(p.row),r.z+4.9), shift=.46*(1-smooth(5,13,z-r.z))
    const bend=bendOf(z)-p.side*shift, start=bend+xOf(p.origin)
    const hand=bend+r.side, pulse=.12*sin(time*3), {beat,elapsed,fill}=p
    const k=smooth(0,.62,elapsed)
    one.position.set(start,2.4+pulse,-z)
    two.position.set(start,1.09,-z)
    extra.position.set(start,3.86,-z)
    switch(w) {
      case 'dino': {
        const far=nestEdge(p,stage)
        two.position.x=beat ? start : bend+xOf(far)
        one.position.x=mix(start,bend+xOf(far),fill)
        one.position.y=1.8+pulse-(beat===2 ? .71*k : 0)
        one.rotation.z=fill*p.side*1.6+pulse
        extra.position.y=1.8+1.15*k
        extra.scale.setScalar(beat===2 ? k+.001 : .001)
        break
      }
      case 'pirate':
        two.position.x=bend+xOf(anchorage(p,stage))
        two.rotation.z=.23*sin(time*3)
        two.position.z-=1.36
        one.position.x=beat===2 ? two.position.x : beat ? hand : start
        one.position.y=beat===2 ? 3.78-2.46*k : beat ? 2+1.78*k : 2+pulse
        extra.position.set(two.position.x,.36,-z)
        extra.scale.setScalar(beat===2 ? 1+k*.41 : 1+pulse)
        break
      case 'egypt': {
        const end=bend+xOf(linenEnd(p,stage))
        extra.position.x=beat ? start : end
        extra.position.y=beat ? 1.11 : 2.69+pulse
        two.position.set(active ? hand : start,2.53-(beat===2 ? k : 0),-z)
        two.rotation.y=fill*PI*4
        two.scale.setScalar(.72+fill*.42)
        one.position.set((two.position.x+extra.position.x)/2,two.position.y,-z-.44)
        one.scale.x=Math.max(.01,Math.abs(two.position.x-extra.position.x))
        break
      }
      case 'candy': {
        const rebound=beat===2 ? sin(PI*smooth(0,.79,elapsed)) : 0
        one.position.y=1.76-.47*fill+rebound*1.37
        one.scale.set(1+.24*fill,1-.54*fill+.8*rebound,1)
        two.position.y=4.27+stage*.37+pulse
        two.rotation.z=.21*sin(time*3)
        two.scale.setScalar(beat===2 ? 1-.97*k : 1)
        extra.position.y=.35
        extra.scale.y=.81-.47*fill+1.22*rebound
        break
      }
      case 'storm':
        two.position.x=bend+xOf(rod(p,stage))
        one.position.set(beat ? two.position.x : active ? hand : start,4.51+pulse,-z)
        extra.position.set(one.position.x,3.38,-z)
        extra.scale.setScalar(beat===2 ? 1+.26*sin(PI*k) : .44+pulse)
        break
      case 'robot':
        two.position.set(bend+xOf(axle(p,stage)),2.72,-z-.27)
        one.position.set(beat ? hand : start,2.72+pulse,-z)
        one.rotation.z=beat ? elapsed*4 : pulse
        extra.rotation.z=stage===2 ? 0 : PI
        extra.position.set(one.position.x,2.72+(stage===2 ? -1 : 1)*(1.09+.49*fill),-z)
        break
      case 'ghost':
        one.position.y=beat%2 ? 1.44+pulse : 3.58+pulse
        two.position.copy(one.position)
        two.scale.setScalar(beat ? 1+pulse : .31)
        extra.position.x=start-p.side*1.52
        extra.position.y=beat%2 ? 3.78+pulse : 1.35+pulse
        extra.scale.setScalar(1.19-.85*beat/(stage+1))
        break
      case 'whale':
        one.position.y=1.17
        one.scale.setScalar(1.38)
        one.rotation.x=beat ? -.61 : -.19
        extra.position.set(bend+xOf(trumpet(p,stage)),2.49,-z)
        two.position.set(beat ? hand : start,beat===2 ? 3.89-k*.94 : 2.01+(beat ? k*1.88 : pulse),-z)
        two.scale.setScalar(beat===2 ? 1-.81*k : 1)
        break
      case 'turbo':
        one.position.set(active ? hand : start,2.11+pulse,-z+fill-(beat>=2 ? 2.71 : 0))
        two.position.set(start,3.11,-z-2)
        extra.position.set(beat>=2 ? start : bend+xOf(passLane(p,stage)),.64,-z)
        extra.scale.setScalar(.76+.31*fill+pulse)
        break
      case 'dream': {
        const sign=stage===2 ? -1 : 1
        two.position.set(bend+xOf(moonSide(p,stage)),2.84+sign*1.19,-z-.32)
        one.position.x=beat ? hand : start
        one.position.y=2.84+sign*(beat===2 ? 1.19-2.52*k : beat ? 1.19*k : pulse)
        one.rotation.z=(beat ? elapsed*2 : pulse)
        extra.position.set(beat ? two.position.x : start,2.85+(beat ? -1 : 1)*sign*1.78,-z)
        extra.scale.setScalar(.83)
        extra.rotation.z=.13*sin(time*4)
        break
      }
    }
  }
}
