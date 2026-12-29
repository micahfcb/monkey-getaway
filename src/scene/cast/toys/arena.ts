import type { Bone } from 'three'
import { mix, smooth } from '../../../sim/math.ts'
import type { Chapter } from '../../../sim/rush/chapters.ts'
import type { Move } from '../../../sim/types.ts'
import { bendOf, midOf, xOf } from '../../../sim/rush/shape.ts'
import type { Run } from '../../../sim/rush/run.ts'
import { hoop, nozzle, pot, socket, tugTo, valve } from '../../../sim/rush/levels/toys.ts'
import { toward } from '../../../sim/rush/levels/puzzle.ts'
import type { Frame } from '../../parts.ts'
import { basketball, bowTie, flower } from './bodies.ts'
import { gold, ink, joint, red, teal, white, type Stitch } from './stitch.ts'

const {sin,cos,PI} = Math
const purple = 0x9041be, cyan = 0x3adcff, sky = 0x2276eb
const colors: Record<Chapter,number> = {
  bloom:purple, silk:red, lantern:0xf36a18, ember:0xfd5288, honey:teal, frost:gold, comet:0x513899,
}

function star(t: Stitch, b: Bone, c: number) {
  for(let i=0;i<5;i++) {
    const a = PI*(.5+.4*i)
    t.puff(b,c,[.24*cos(a),.24*sin(a),0],[.44,.19,.16],a,7,'light')
  }
}

function projectiles(t: Stitch, chapter: Chapter) {
  const balls = Array.from({length:5},() => {
    const b = joint(t.root), color = colors[chapter]
    switch(chapter) {
      case 'bloom':
        t.puff(b,color,[0,0,0],[.78,.71,.65])
        t.puff(b,0xc189f7,[.48,.46,0],[.34,.29,.35])
        t.puff(b,0xc189f7,[-.51,-.31,.1],[.36,.29,.29])
        break
      case 'silk':
        t.pad(b,color,[0,0,0],[1.47,1.05,1.1],.16)
        for (const d of [-1,1]) t.puff(b,gold,[d*.32,.51,0],[.22,.18,.22],0,8)
        break
      case 'lantern':
        basketball(t,b,true)
        break
      case 'ember':
        t.puff(b,0xc0602e,[0,0,0],[.76,.65,.44])
        for (let i=0;i<5;i++) t.puff(b,ink,[.46*cos(1.26*i),.39*sin(1.26*i),.34],[.13,.13,.1],0,6)
        break
      case 'honey':
        t.puff(b,0xff5877,[-.22,-.37,0],[.54,.43,.42])
        t.pad(b,gold,[.16,.2,0],[.19,1.39,.27],.07)
        t.puff(b,red,[.4,.63,0],[.42,.18,.16],-.4,8)
        break
      case 'frost':
        t.puff(b,gold,[0,-.12,0],[.67,.64,.62])
        t.puff(b,gold,[0,.42,0],[.37,.6,.35],-.26)
        break
      case 'comet':
        t.puff(b,purple,[0,0,0],[.64,.64,.64])
        t.ring(b,gold,[0,0,0],.83,.082,false,'satin',14)
        break
    }
    const warn = joint(t.root)
    t.ring(warn,red,[0,0,0],.89,.14,false,'light',12)
    t.thread(warn,white,.105,[[-.52,0,-.23],[0,0,.24],[.52,0,-.23]],'light',6)
    return {b,warn}
  })
  return ({state:s,time}: Frame) => {
    const {z} = s.rush!
    let i = 0
    for (const h of s.hazards) {
      const d = s.level.course!.dangers[h.id], at = midOf(d.row), far = at-z
      if (i>=balls.length || far > 17 || far < -4 || s.rush!.foe!.struck >= 0) continue
      const {b,warn} = balls[i++]
      const visible = h.phase === 'active'
      b.position.set(h.pos.x,h.pos.y,-h.pos.z)
      b.rotation.set(chapter === 'comet' ? -.25 : 0,0,sin(time*4)*.47 + (chapter === 'silk' || chapter === 'lantern' ? h.phaseTime*6 : 0))
      b.scale.setScalar(visible ? (.26+.74*smooth(0,.26,h.phaseTime))*(chapter==='lantern' ? .37 : 1)*smooth(-4,-1,far) : .0001)
      warn.position.set(xOf(d.path)+bendOf(at),.16,-at)
      warn.rotation.y = d.sign === 'l' ? PI : 0
      warn.scale.setScalar(far < 0 ? .0001 : .94+.06*sin(time*8))
    }
    for (; i<balls.length; i++) {
      balls[i].b.scale.setScalar(.0001)
      balls[i].warn.scale.setScalar(.0001)
    }
  }
}

/** Built once, moving parts are placed by the very same paths and beat clocks as the rules. */
function props(t: Stitch, b: Bone, chapter: Chapter) {
  const one = joint(b), two = joint(b), extra = joint(b)
  switch(chapter) {
    case 'bloom':
      t.puff(one,gold,[0,0,0],[.47,.66,.48],-.15,14,'satin')
      t.puff(one,0x89df35,[.22,.69,0],[.44,.19,.22],.61)
      t.puff(one,0x44ac52,[-.2,.58,0],[.38,.17,.21],-.46)
      t.puff(two,0xd55230,[0,-.53,0],[.91,.72,.81])
      t.ring(two,white,[0,-.11,0],.81,.18)
      t.puff(two,ink,[0,-.07,0],[.78,.075,.7])
      flower(t,extra,0xff5589)
      break
    case 'silk':
      t.pad(one,sky,[0,0,0],[1.77,.83,1.1],.12)
      t.pad(two,red,[0,-.48,0],[2.18,.81,1.47],.16)
      for (const d of [-1,1]) {
        t.puff(one,gold,[d*.46,.42,0],[.24,.23,.24])
        t.puff(two,gold,[d*.46,-.07,0],[.24,.25,.24])
      }
      t.thread(two,white,.084,[[-.88,.78,-.5],[-.88,.04,-.5],[.88,.04,-.5],[.88,.78,-.5]],'light')
      break
    case 'lantern':
      basketball(t,one,true)
      t.pad(two,sky,[0,.36,-.86],[2.57,1.75,.24],.12)
      t.pad(two,white,[0,.37,-.71],[1.76,1.34,.08],.04)
      t.ring(two,red,[0,0,0],.87,.118)
      t.ring(two,white,[0,-1.01,0],.57,.06)
      for (let i=0;i<8;i++) {
        const a = i*PI/4
        t.thread(two,white,.038,[[.84*cos(a),0,.84*sin(a)],[.57*cos(a+.5),-1.02,.57*sin(a+.5)]],'felt',3)
      }
      break
    case 'ember':
      bowTie(t,one)
      for (const d of [-1,1]) t.pad(one,teal,[d*.19,-.44,0],[.31,.94,.15],.06,'satin')
      t.puff(two,0xff77a2,[0,0,0],[.62,.69,.26])
      t.ring(two,white,[0,0,.13],.49,.067,true)
      t.pad(extra,teal,[0,0,0],[1,.26,.17],.07,'satin')
      break
    case 'honey':
      t.puff(one,0xfe82b3,[0,0,0],[.68,.62,.62])
      for(let i=0;i<7;i++) t.puff(one,0xffc5c8,[.51*cos(i*.91),.5*sin(i*.91),0],[.33,.32,.28],0,8)
      t.pad(two,ink,[0,0,0],[2.18,1.19,.8],.24)
      t.pad(two,0xac65cf,[0,0,.39],[2.28,1.29,.23],.1)
      t.pad(two,ink,[0,0,.53],[1.8,.81,.15],.07)
      for (let i=0;i<3;i++) t.ring(extra,cyan,[0,0,-i*.86],.57+i*.16,.049,true,'light',12)
      break
    case 'frost':
      for (const base of [one,two]) {
        t.ring(base,cyan,[0,0,0],.83,.14)
        t.puff(base,sky,[0,-.39,0],[.85,.49,.85])
        t.puff(base,white,[0,.12,0],[.59,.29,.59])
      }
      t.puff(extra,cyan,[0,1.5,0],[.29,1.57,.31],0,12,'satin')
      for (const d of [-1,1]) t.puff(extra,0xc4fcff,[d*.31,2.47,0],[.22,.6,.21],-d*.48,10)
      break
    case 'comet':
      star(t,one,gold)
      for(let i=0;i<3;i++) t.puff(two,0x493177,[(i-1)*.89,0,0],[.47,.47,.22])
      break
  }
  const lit = chapter === 'comet' ? [-1,0,1].map(i => {
    const lamp = joint(two,i*.89,0,.22)
    star(t,lamp,gold)
    return lamp
  }) : []
  return ({state:s,time}: Frame) => {
    const r = s.rush!, f = r.foe!, p = f.puzzle!, stage = s.boss!.stage, active = f.ride >= 0
    const at = Math.max(midOf(p.row),r.z+4.2), x = (path:number,z=at) => xOf(path)+bendOf(z)
    const pulse = sin(time*3)*.12, hand = r.side + bendOf(r.z) + .66*p.side
    const lift = .5 + .5*sin(time*4.1)
    one.position.set(x(p.origin),2.63+pulse,-at)
    one.scale.setScalar(1)
    two.scale.setScalar(1)
    extra.scale.setScalar(1)
    switch(chapter) {
      case 'bloom': {
        const to = pot(p,stage), k = p.beat ? smooth(0,.8,p.elapsed) : 0
        two.position.set(x(to,r.z+7.3),1.32,-r.z-7.3)
        if(active) {
          one.position.set(mix(hand,x(p.fill,r.z+7.3),k),mix(3.24,1.46,k)+3.8*sin(PI*k),-r.z-1-6.3*k)
          one.scale.setScalar(.68)
          if (!p.beat && r.path===to) one.position.y += .76*lift
        }
        extra.position.copy(two.position)
        extra.position.y += .85
        extra.scale.setScalar(k*.86+.0001)
        break
      }
      case 'silk': {
        const to = socket(p,stage), progress = p.beat ? smooth(0,.48,p.elapsed) : 0
        two.position.set(x(to),1.31,-at)
        const snap = r.path===to && !p.beat ? lift*.44 : 0
        one.position.set(active ? (p.beat ? x(p.fill) : bendOf(at)+r.side) : x(p.origin),mix(3.8-snap,1.82,progress),-at)
        break
      }
      case 'lantern': {
        const z = r.z+7, to = hoop(p)
        two.position.set(x(to,z),3.55,-z)
        one.scale.setScalar(.33)
        one.position.y = 1.25 + Math.abs(sin(p.elapsed*PI/1.4))*.86
        if(p.beat) {
          const k = p.beat === 1 ? 0 : smooth(0,.88,p.elapsed)
          one.position.set(mix(hand,x(p.fill,z),k),2.55+k*.68+3.12*sin(PI*k),-r.z-1-6*k)
        }
        break
      }
      case 'ember': {
        const to = tugTo(p)
        two.position.set(x(to),3.4,-at)
        one.position.y = 4.19 + pulse + .42*lift
        if (p.beat) one.position.x = r.side + bendOf(at)
        const a = x(p.origin)
        extra.position.set((a+one.position.x)*.5,one.position.y,-at)
        extra.scale.x = Math.max(.01,Math.abs(a-one.position.x))
        break
      }
      case 'honey': {
        const to = nozzle(p)
        two.position.set(x(to,r.z+6),1.7,-r.z-6)
        extra.position.set(two.position.x,1.7,-r.z-3-(time*3)%1)
        if(active) {
          one.position.set(mix(hand,two.position.x,p.fill),mix(3.13,1.7,p.fill),-r.z-1.7-3.3*p.fill)
          one.scale.setScalar(.69+.09*sin(time*6))
        }
        break
      }
      case 'frost': {
        one.position.y = .91
        two.position.set(x(valve(p)),.91,-at)
        two.scale.setScalar(p.beat ? 1 : .55)
        extra.position.copy(p.beat ? two.position : one.position)
        extra.scale.y = p.beat === 2 ? 1.86 : p.beat ? .32 : 1.13+pulse
        break
      }
      case 'comet':
        one.scale.setScalar(active ? .0001 : 1.44)
        two.position.set(s.boss!.pos.x,1.05,-s.boss!.pos.z+2.38)
        lit.forEach((o,i) => {o.scale.setScalar(i<p.beat ? .67 : .0001)})
        break
    }
  }
}

const direction: Record<Move,number> = { up:0,down:PI,left:PI*.5,right:-PI*.5 }
export function arena(t: Stitch, chapter: Chapter) {
  const stage = joint(t.root), action = props(t,stage,chapter), thrown = projectiles(t,chapter)
  const mark = joint(stage), arrow = joint(stage)
  const trail = Array.from({length:4},()=> {
    const dot = joint(stage)
    t.puff(dot,gold,[0,0,0],[.12,.12,.12],0,8,'light')
    return dot
  })
  t.ring(mark,white,[0,0,0],1,.12,false,'light')
  t.ring(mark,teal,[0,0,0],1.16,.09)
  t.puff(mark,0x108970,[0,-.125,0],[1.2,.14,1.2])
  t.puff(arrow,ink,[0,0,0],[.86,.86,.16],0,14)
  t.ring(arrow,gold,[0,0,0],.81,.082,true,'light')
  t.pad(arrow,white,[0,-.1,.16],[.24,.89,.11],.05,'light')
  t.thread(arrow,white,.137,[[-.42,.04,.14],[0,.46,.14],[.42,.04,.14]],'light',6)
  return (frame: Frame) => {
    thrown(frame)
    const s = frame.state as Run, r = s.rush, f = r.foe!, p = f.puzzle!
    stage.scale.setScalar(f.key >= 0 ? 1 : .0001)
    if (f.key < 0) return
    action(frame)
    const near = f.ride >= 0, z = Math.max(midOf(p.row),r.z+3.5)
    mark.position.set(xOf(p.origin)+bendOf(z),.16,-z)
    mark.scale.setScalar(near ? .0001 : 1+.06*sin(frame.time*4))
    const next = s.level.course!.foe!.rules.now(s)
    const gesture = near ? next?.type==='lane' ? next.way===1?'right':'left' : next?.type : toward(r.path,p.origin)
    // The toy shows where its moving piece goes. Only a player stuck for a
    // few rounds sees the actual gesture. The last hint is the sewn hand.
    const show = gesture && f.hint > 0 && f.hint < 3
    arrow.scale.setScalar(show ? .75+.054*sin(frame.time*5) : .0001)
    for (let i=0; i<trail.length; i++) {
      const dot = trail[i], k = (frame.time*.85+i*.16)%1
      const on = near && gesture && !show && chapter!=='comet'
      dot.scale.setScalar(on ? .16+sin(k*PI) : .0001)
      if (!on) continue
      const dx = gesture==='left' ? -1 : gesture==='right' ? 1 : 0
      const dy = gesture==='up' ? 1 : gesture==='down' ? -1 : 0
      const at = r.z+1.6+2*k
      dot.position.set(bendOf(at)+r.side+dx*2.6*k,3.3+1.85*k*dy+.34*sin(PI*k),-at)
    }
    if (gesture) {
      arrow.position.set(bendOf(r.z+1.4)+r.side+.92*p.side,5.54+.08*sin(frame.time*4),-r.z-1.4)
      arrow.rotation.z = direction[gesture]
    }
  }
}
