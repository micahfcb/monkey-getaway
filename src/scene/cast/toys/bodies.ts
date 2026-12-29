import type { Bone } from 'three'
import type { Chapter } from '../../../sim/rush/chapters.ts'
import type { Frame } from '../../parts.ts'
import { smooth } from '../../../sim/math.ts'
import { gaze } from '../../../sim/rush/levels/toys.ts'
import { gold, ink, joint, red, teal, white, type Stitch } from './stitch.ts'

type Act = (frame: Frame, toss: number, hit: number, bow: number) => void
const plum = 0x873cba, pink = 0xff6a97, blue = 0x2076de, navy = 0x1c2154, green = 0x91d52d
const sides = [-1,1]
const { sin, cos, PI } = Math

/** Beaded eyes with independent lids and soft blush patches. */
function face(t: Stitch, b: Bone, y: number, z: number, gap: number, smile = true, rounded = true): Act {
  const eyes = sides.map(d => {
    const eye = joint(b,d*gap,y,z)
    if (rounded) eye.rotation.y = d*.34
    t.puff(eye,ink,[0,0,0],[.29,.365,.17],0,12,'bead')
    t.puff(eye,0xfffaff,[-.07,.114,.16],[.083,.093,.037],0,8,'light')
    t.puff(eye,0xff93a3,[d*.4,-.26,-.055],[.23,.11,.064],d*.1,8)
    const brow = joint(b,d*gap,y+.48,z-.025)
    t.puff(brow,ink,[0,0,0],[.22,.052,.095],0,8)
    return {eye,brow,d}
  })
  if (smile) t.thread(b,ink,.065,[[-.31,y-.37,z+.13],[0,y-.55,z+.18],[.31,y-.37,z+.13]])
  return ({time,state},toss,hit,bow) => {
    const blink = Math.max(smooth(.965,1,cos(time*2.4)),hit,bow)
    for (const {eye,brow,d} of eyes) {
      eye.scale.y = 1 - blink*.87
      eye.rotation.z = d*(.09+.38*blink)
      brow.position.y = y+.46+.14*toss-.1*bow
      brow.rotation.z = d*(.08+.4*toss-.32*hit)
      eye.position.x = d*gap + .08 * Math.tanh((state.monkey.pos.x-state.boss!.pos.x)*.24)
    }
  }
}

export function flower(t: Stitch, b: Bone, color = white) {
  for (let i=0;i<7;i++) {
    const a = i*2*PI/7
    t.puff(b,color,[.4*cos(a),.4*sin(a),0],[.32,.205,.16],a,8)
  }
  t.puff(b,gold,[0,0,.14],[.325,.32,.18],0,12)
}

function gunk(t: Stitch, b: Bone): Act {
  t.body(b,plum,[
    [.02,0,0,0],[.035,1.88,1.35,0],[.18,2.34,1.73,0],[.46,2.46,1.8,0],[.7,2.34,1.78,0],
    [1.07,1.98,1.61,.02],[1.44,1.86,1.56,.04],[2,1.82,1.54,.05],[2.56,1.75,1.46,.09],
    [3,1.54,1.28,.15],[3.45,1.24,1,.2],[3.73,.85,.62,.22],[3.9,.48,.33,.28],[3.98,0,0,.32],
  ],true)
  const blossom = joint(b,-.47,3.58,.66)
  flower(t,blossom)
  t.puff(b,green,[.88,3.91,.06],[.82,.29,.33],.44)
  t.puff(b,0x72b229,[-.57,3.89,.05],[.28,.64,.23],.55)
  const arms = sides.map(d => {
    const arm = joint(b,d*1.58,1.18,0)
    t.puff(arm,plum,[d*.37,.1,.12],[.89,.52,.66],d*.56,14)
    t.puff(arm,0xca7fff,[d*.78,.51,.53],[.17,.07,.06],d*.56,8)
    return arm
  })
  for (const d of sides) for (let i=0;i<3;i++) t.puff(b,0xd77ce8,[d*(.86+i*.29),.71+i*.06,1.67-i*.17],[.11,.1,.064],0,8)
  const act = face(t,b,2.06,1.405,.7)
  return (f,toss,hit,bow) => {
    act(f,toss,hit,bow)
    const k = smooth(0,.48,Math.max(0,f.state.rush!.foe!.struck))
    blossom.scale.setScalar(.96+1.15*k)
    blossom.rotation.z = .26*sin(f.time*3) + k*PI
    blossom.position.y = 3.58 + .64*k
    arms.forEach((a,i) => { a.rotation.z = (i?1:-1)*(.42*sin(f.time*4+i)+.92*toss+.8*hit) })
  }
}

function bricks(t: Stitch,b: Bone): Act {
  const levels = [blue,gold,red].map((c,i) => {
    const block = joint(b,0,.56+i*1.14,0)
    const width = [3.3,4.14,3.65][i]
    t.pad(block,c,[0,0,0],[width,1.18,2.6],.24)
    for (const d of sides) {
      t.puff(block,i===2 ? gold : c,[d*.85,.65,0],[.44,.34,.46])
      t.pad(block,white,[d*(width*.5-.26),0,1.3],[.08,.4,.035],.014)
    }
    return block
  })
  const act = face(t,levels[1],.1,1.32,.84,true,false)
  return (f,toss,hit,bow) => {
    act(f,toss,hit,bow)
    levels.forEach((o,i) => {
      o.position.x = (.12+.08*i)*sin(f.time*2+i)+hit*(i-1)*1.45
      o.position.y = .56+i*1.14 + i*(.25*toss+hit*.5 + (f.state.rush!.foe!.ride>=0 ? .16 : 0))
      o.rotation.z = (i-1)*(.07*sin(f.time*4)+hit*.48)
    })
  }
}

export function basketball(t: Stitch, b: Bone, small = false) {
  t.puff(b,0xf56a13,[0,0,0],[2,2,2],0,small?12:26)
  const n = small ? 14 : 28
  t.ring(b,ink,[0,0,0],1.993,.05,false,'felt',n)
  const seam = joint(b)
  seam.rotation.z = PI/2
  t.ring(seam,ink,[0,0,0],1.993,.055,false,'felt',n)
  if (small) return
  for (const d of sides) {
    const arc = joint(b)
    arc.rotation.z = -.19*d
    t.ring(arc,ink,[0,d*1.33,0],1.49,.055,false,'felt',n)
  }
}

function bounce(t: Stitch, b: Bone): Act {
  const ball = joint(b,0,2,0)
  basketball(t,ball)
  const band = joint(ball,0,.84,0)
  band.rotation.z = -.09
  t.ring(band,white,[0,0,0],1.8,.315)
  t.ring(band,red,[0,-.09,0],2.085,.05)
  t.ring(band,blue,[0,.08,0],2.09,.05)
  const act = face(t,ball,-.3,1.87,.76)
  return (f,toss,hit,bow) => {
    act(f,toss,hit,bow)
    const hop = Math.abs(sin(f.time*3.7)) * (1-bow)
    ball.position.y = 1.92 + hop*.62
    ball.rotation.z = sin(f.time*3.7)*.25+hit*.7
    band.rotation.z = -.09+.18*toss
  }
}

export function bowTie(t: Stitch,b: Bone) {
  for (const d of sides) {
    const loop = joint(b,d*.56,.16,0)
    loop.rotation.z = .44*d
    loop.scale.set(1.6,1,1)
    t.ring(loop,teal,[0,0,0],.351,.14,true,'satin',16)
  }
  t.puff(b,0x13ab89,[0,0,.08],[.37,.37,.38],0,12)
}

function box(t: Stitch,b: Bone): Act {
  t.pad(b,pink,[0,1.3,0],[3.66,2.55,2.65],.38)
  t.pad(b,white,[0,.42,0],[3.7,.17,2.69],.08)
  const lid = joint(b,0,2.67,-1.3)
  t.pad(lid,red,[0,0,1.3],[4.07,.78,3.07],.18)
  t.pad(lid,teal,[0,.05,1.3],[.48,.76,3.1],.08)
  bowTie(t,joint(lid,0,.69,1.87))
  const cake = joint(b,0,2.31,0)
  t.puff(cake,white,[0,0,0],[1.1,.76,1.12],0,14)
  t.puff(cake,red,[.02,.71,.25],[.38,.38,.38])
  for (const d of sides) for (let i=0;i<2;i++) t.puff(b,white,[d*(1.18+i*.28),.77+i*.15,1.31],[.083,.055,.044],0,6)
  const act = face(t,b,1.49,1.37,.73,true,false)
  return (f,toss,hit,bow) => {
    act(f,toss,hit,bow)
    const open = smooth(0,.38,f.state.rush!.foe!.struck)
    lid.rotation.x = -1.6*open - toss*.29 - .045*(1+sin(f.time*3))
    cake.position.y = 1.34 + 2.14*open+hit*.39
  }
}

function vacuum(t: Stitch,b: Bone): Act {
  const shell = joint(b,0,2.18,0)
  t.pad(shell,0x1ac6b1,[0,0,0],[3.32,3.37,2.7],1.08,'plush')
  t.pad(shell,gold,[0,1,.99],[1.37,.47,.74],.22)
  t.thread(shell,0x175886,.17,[[-.85,1.18,0],[-.7,2.05,0],[.7,2.05,0],[.85,1.18,0]])
  const wheels = sides.map(d => {
    const wheel = joint(b,d*1.02,.63,.08)
    t.puff(wheel,navy,[0,0,0],[.67,.67,.83])
    t.puff(wheel,gold,[0,0,.71],[.33,.33,.18])
    return wheel
  })
  const hose = joint(shell,0,-.98,1.08)
  t.thread(hose,0xb876d8,.37,[[0,0,0],[1.2,-.28,.24],[2.2,.27,.25],[2.33,1.78,0],[1.95,2.8,-.34]],'plush',24)
  for (let i=0;i<5;i++) t.ring(hose,0x7b519e,[2.32,.46+i*.28,.17-i*.04],.38,.046,false,'fabric',12)
  t.pad(hose,0xdba3fb,[1.9,2.82,-.21],[1.35,.9,1.17],.25)
  t.pad(hose,navy,[1.9,2.82,.4],[1,.53,.14],.064)
  const act = face(t,shell,0,1.34,.68,false,false)
  return (f,toss,hit,bow) => {
    act(f,toss,hit,bow)
    hose.rotation.z = .085*sin(f.time*4) - .36*toss + hit*.46
    const plugged = f.state.rush!.foe!.puzzle!.fill
    shell.rotation.z = .11*cos(f.time*3.6) + .16*hit
    shell.scale.x = 1 + .24*plugged*(1-hit)
    hose.scale.y = 1-.24*plugged
    wheels.forEach(o => {o.rotation.z = f.state.rush!.z/.64})
  }
}

function squirter(t: Stitch,b: Bone): Act {
  t.body(b,0xffbd14,[
    [.02,0,0,0],[.08,1.22,1.08,0],[.28,1.61,1.36,0],[.63,1.89,1.55,0],
    [1.17,2,1.66,0],[1.72,1.92,1.61,0],[2.22,1.71,1.46,0],[2.85,1.24,1,.02],
    [3.37,.71,.65,.05],[3.76,.37,.35,.09],[4.03,.18,.18,.06],[4.15,0,0,0],
  ])
  const spout = joint(b,0,3.83,0)
  t.thread(spout,0x32ceff,.145,[[0,0,0],[-.28,.63,0],[-.7,.77,0],[-1.12,.54,.1]])
  t.puff(spout,0x43d9ff,[-1.15,.48,.08],[.21,.27,.2],-.52)
  t.pad(b,navy,[0,1.83,1.29],[3.75,1.4,.78],.39)
  for (const d of sides) t.puff(b,0x74dcff,[d*.76,1.83,1.67],[.625,.56,.19],0,14)
  const act = face(t,b,1.75,1.82,.76,false,false)
  t.thread(b,ink,.07,[[-.32,.99,1.61],[0,.82,1.58],[.32,.99,1.61]])
  return (f,toss,hit,bow) => {
    act(f,toss,hit,bow)
    spout.rotation.z = sin(f.time*4)*.3+.46*toss
    spout.scale.setScalar(1+1.12*hit+f.state.rush!.foe!.puzzle!.beat*.22*(1-bow))
  }
}

function eyeball(t: Stitch,b: Bone): Act {
  const eye = joint(b,0,2.47,0), iris = joint(eye), orbit = joint(b,0,2.47,0)
  t.puff(eye,white,[0,0,0],[2,2,2],0,26)
  t.puff(iris,navy,[0,0,1.6],[1.42,1.42,.52],0,20)
  t.puff(iris,0x1cc6b2,[0,0,1.72],[1.31,1.31,.54],0,20)
  t.puff(iris,0x171131,[0,0,2.08],[.94,.94,.34],0,18,'bead')
  t.puff(iris,white,[-.3,.4,2.38],[.26,.26,.13],0,10,'light')
  t.puff(iris,white,[.47,-.17,2.37],[.13,.13,.08],0,8,'light')
  t.ring(orbit,gold,[0,0,0],2.95,.14,false,'satin',36)
  t.ring(orbit,0xffe583,[0,0,0],2.68,.045)
  const star = joint(orbit)
  t.puff(star,red,[2.9,0,0],[.35,.36,.36])
  return (f,toss,hit,bow) => {
    const p = f.state.rush!.foe!.puzzle!, direction = f.state.rush!.foe!.ride >= 0 && gaze(f.state.boss!.stage,p)
    const look = .56 * smooth(0,.22,p.elapsed)
    iris.rotation.x = direction ? direction==='up'?-look:direction==='down'?look:0 : .12*sin(f.time*2)
    iris.rotation.y = direction ? direction==='left'?-look:direction==='right'?look:0 : .25*sin(f.time*1.6)
    orbit.rotation.set(.04+.08*cos(f.time*3),0,.26+.12*sin(f.time*2)+hit*.35)
    star.rotation.y = f.time*1.5
    eye.scale.y = 1-.84*Math.max(hit,bow*.14,toss*.38)
  }
}

export const bodies: Record<Chapter,(t: Stitch, b: Bone) => Act> = {
  bloom:gunk, silk:bricks, lantern:bounce, ember:box, honey:vacuum, frost:squirter, comet:eyeball,
}
