import type { Bone } from 'three'
import { smooth } from '../../../sim/math.ts'
import { face, type Act } from './expression.ts'
import { gold, ink, joint, red, teal, white, type Stitch } from './stitch.ts'

const { sin, cos, PI } = Math
const sides = [-1,1]
const moss = 0x47bc59, lime = 0xcfe747, coral = 0xff4931, navy = 0x302453
const plum = 0x8641ba, rose = 0xf13d79, lemon = 0xffda49, sky = 0x4cd9ff

function coronet(t: Stitch, b: Bone) {
  t.ring(b,gold,[0,0,0],.73,.18)
  for (let i=0;i<6;i++) {
    const a = i*PI/3
    t.puff(b,lemon,[.74*sin(a),.19,.74*cos(a)],[.26,.39,.21],-.32*sin(a),9,'satin')
    t.puff(b,i===0?red:white,[.84*sin(a),.54,.84*cos(a)],[.12,.12,.12],0,7,'bead')
  }
}

function rex(t: Stitch,b: Bone): Act {
  const tail = joint(b,.68,.8,-.47), head = joint(b,0,2.61,.13), jaw = joint(head,0,-.29,.53)
  t.body(b,moss,[[.08,0,0,0],[.2,.88,.81,0],[.59,1.18,.96,0],[1.04,1.25,1.04,0],[1.74,1,.91,0],[2.4,.87,.7,0],[2.74,0,0,0]])
  t.puff(b,lime,[0,1,.57],[.83,.94,.56],0,14)
  t.thread(tail,moss,.41,[[0,0,0],[.99,-.28,-.27],[1.89,.02,-.52],[2.28,.93,-.68]],'plush')
  t.puff(tail,moss,[2.28,.93,-.68],[.41,.41,.41])
  for(let i=0;i<3;i++) t.puff(tail,lime,[1+i*.43,.24+i*i*.1,-.45],[.19,.29,.13],i*.38)
  t.body(head,moss,[[-.65,0,0,0],[-.54,1.22,.74,0],[-.16,1.55,1.17,0],[.55,1.55,1.19,0],[.98,1.42,1.11,0],[1.32,1.14,.92,0],[1.5,.62,.55,0],[1.55,0,0,0]])
  t.puff(jaw,lime,[0,-.09,.66],[1.32,.38,1.09],0,16)
  t.puff(jaw,ink,[0,.04,.72],[1.25,.28,1.05],0,16)
  t.puff(jaw,rose,[0,.13,1.25],[.76,.22,.51])
  t.puff(head,0x62cd50,[0,.08,1.26],[1.42,.51,1.13],0,18)
  const crown = joint(head,-.29,1.43,0)
  coronet(t,crown)
  const eyes = face(t,head,.78,1.08,.69,false)
  const feet = sides.map(d=>{
    t.puff(head,0x1e763d,[d*.46,.3,2.23],[.13,.12,.065],-.32*d)
    for (let i=0;i<2;i++) t.puff(head,white,[d*(.54+i*.42),-.23,2.11-i*.18],[.16,.26,.12],d*.21)
    t.puff(b,moss,[d*1.1,1.38,.7],[.3,.42,.44],d*.31)
    const foot = joint(b,d*.89,.5,0)
    t.puff(foot,moss,[0,0,.32],[.61,.51,.86],0,12)
    for(let i=-1;i<=1;i++) t.puff(foot,white,[i*.29,-.18,1.03],[.15,.18,.22],0,7)
    return foot
  })
  return (f,toss,hit,bow) => {
    eyes(f,toss,hit,bow)
    const step = f.state.rush!.z*1.44
    feet.forEach((o,i)=>{o.position.y=.5+.32*Math.max(0,sin(step+i*PI)); o.position.z=.29*cos(step+i*PI)})
    jaw.rotation.x = .14+.09*sin(f.time*3)+.36*toss+.26*hit
    head.rotation.z = .06*cos(step*.5)+.21*f.state.rush!.foe!.puzzle!.fill
    tail.rotation.z = .22*sin(step*.5)+.41*hit
    crown.rotation.z = .17+.17*sin(f.time*2)
    crown.position.y = 1.43+hit*.82
  }
}

function crab(t: Stitch,b: Bone): Act {
  const shell = joint(b,0,1.69,0), hat = joint(shell,0,1.43,0)
  t.body(shell,coral,[[-1.15,0,0,0],[-1.09,1.23,.82,0],[-.72,1.74,1.17,0],[0,1.97,1.32,0],[.59,1.84,1.27,0],[1.11,1.36,.91,0],[1.35,0,0,0]])
  t.puff(shell,0xffb246,[0,-.57,.89],[1.46,.58,.41],0,14)
  t.puff(hat,navy,[0,.02,0],[1.91,.3,1.28],0,16)
  t.body(hat,navy,[[0,1.26,.95,0],[.42,1.31,.85,0],[.92,.91,.73,0],[1,.56,.52,0],[1.02,0,0,0]])
  t.thread(hat,gold,.085,[[-1.57,.36,.73],[-.73,.16,1.11],[0,.28,1.14],[.79,.16,1.11],[1.57,.36,.73]])
  t.puff(hat,white,[0,.56,.86],[.3,.35,.14])
  t.puff(hat,red,[0,.57,.98],[.13,.14,.07])
  t.puff(hat,navy,[0,-.16,0],[1.23,.47,.86])
  const eyes = face(t,shell,.33,1.22,.7)
  const claws = sides.map(d=>{
    for (let i=0;i<3;i++) t.thread(shell,coral,.17,[[d*1.27,-.58,.6-i*.53],[d*(1.75+i*.25),-.79,.78-i*.54],[d*(1.96+i*.26),-1.42,.98-i*.56]],'plush',6)
    for (let i=0;i<3;i++) t.puff(shell,coral,[d*(1.96+i*.26),-1.42,.98-i*.56],[.17,.185,.17],0,7)
    const arm = joint(shell,d*1.54,-.16,.24)
    t.thread(arm,coral,.26,[[0,0,0],[d*.62,-.11,.39],[d*1,.42,.74]],'plush',7)
    t.puff(arm,red,[d*1,.71,.79],[.71,.73,.63],0,14)
    t.puff(arm,coral,[d*1.3,1.31,.77],[.43,.8,.49],d*.18)
    const clip = joint(arm,d*.8,.98,.87)
    t.puff(clip,coral,[-d*.24,.29,0],[.32,.62,.4],d*.63)
    return {arm,clip,d}
  })
  return (f,toss,hit,bow)=>{
    eyes(f,toss,hit,bow)
    const rock = sin(f.time*3.4)
    shell.rotation.z=.095*rock
    hat.rotation.z=-.18-.14*rock-.33*hit
    for(const {arm,clip,d} of claws) {
      arm.rotation.z = .22*rock+d*(toss*.47-.78*hit-.19)
      clip.rotation.z = d*(.31*sin(f.time*7)-.52*toss)
    }
  }
}

function gummy(t: Stitch,b: Bone): Act {
  const head = joint(b,0,2.98,0), feet = joint(b,0,.49,.25)
  t.body(b,rose,[[.04,0,0,0],[.18,1.14,.87,0],[.73,1.31,.95,0],[1.16,1.22,1,0],[1.9,1,.76,0],[2.6,0,0,0]])
  t.puff(b,0xff998c,[0,1,.78],[.84,.78,.31])
  t.body(head,rose,[[-1.2,0,0,0],[-1.08,.99,.85,0],[-.79,1.37,1.12,0],[-.38,1.62,1.26,0],[.37,1.54,1.23,0],[.86,1.17,.89,0],[1.16,.64,.61,0],[1.19,0,0,0]])
  t.puff(head,0xffc49d,[0,-.45,1.1],[.74,.51,.37],0,14)
  t.puff(head,ink,[0,-.28,1.44],[.246,.17,.12],0,10,'bead')
  t.thread(head,ink,.041,[[-.21,-.55,1.45],[0,-.65,1.46],[.21,-.55,1.45]])
  const eyes=face(t,head,.12,1.14,.72,false)
  const arms=sides.map(d=>{
    t.puff(head,rose,[d*1.19,.92,0],[.61,.63,.47],0,14)
    t.puff(head,0xff9689,[d*1.19,.92,.32],[.39,.4,.19])
    t.puff(head,white,[d*1.27,1.06,.5],[.13,.094,.044],0,6,'light')
    t.puff(feet,rose,[d*.87,0,.27],[.72,.59,.67],0,14)
    t.puff(feet,0xff998c,[d*.87,0,.83],[.36,.35,.19])
    const arm=joint(b,d*.89,1.65,.03)
    t.puff(arm,rose,[d*.55,-.13,.46],[.57,.79,.62],d*.83,14)
    return arm
  })
  return (f,toss,hit,bow)=>{
    eyes(f,toss,hit,bow)
    const p = f.state.rush!.foe!.puzzle!
    const press = p.beat===2 ? -Math.sin(PI*smooth(0,.65,p.elapsed)) : p.fill
    head.scale.set(1+.19*press,1-.21*press,1)
    head.position.y = 2.98-.48*press+.14*sin(f.time*5)
    feet.rotation.z = .16*sin(f.time*6)
    arms.forEach((o,i)=>{o.rotation.z=(i?1:-1)*(.3+.38*sin(f.time*4)+toss-.55*press)})
  }
}

function gorilla(t: Stitch,b: Bone): Act {
  const chest = joint(b,0,1.62,0), head = joint(chest,0,1.21,.39)
  t.body(chest,navy,[[-1.46,0,0,0],[-1.28,1.08,.8,0],[-.4,1.35,1.07,0],[.36,1.82,1.27,0],[.81,1.73,1.18,0],[1.18,1.16,.98,0],[1.3,0,0,0]])
  t.puff(chest,0x5661aa,[0,-.31,.9],[1.1,.97,.39])
  t.puff(head,navy,[0,.1,0],[1.36,1.39,1.16],0,18)
  t.puff(head,0x838ed1,[0,-.08,.67],[1.18,.87,.49],0,14)
  t.puff(head,0x838ed1,[0,-.5,1.04],[.84,.58,.52],0,14)
  t.thread(head,ink,.06,[[-.39,-.62,1.5],[0,-.76,1.54],[.39,-.62,1.5]])
  t.thread(head,lemon,.158,[[.31,1.83,0],[-.2,1.36,.31],[.23,1.39,.43],[-.27,.89,.91]],'light',10)
  const eyes=face(t,head,.21,1.05,.54,false)
  const fists=sides.map(d=>{
    t.puff(head,ink,[d*.17,-.29,1.51],[.107,.15,.07],d*.39)
    t.puff(head,navy,[d*1.19,.03,0],[.39,.39,.27])
    t.puff(chest,navy,[d*.81,-1.11,.28],[.69,.58,.78])
    const arm=joint(chest,d*1.35,.48,0)
    t.puff(arm,navy,[d*.56,-.41,.26],[.84,1.12,.82],d*.52,14)
    t.ring(arm,lemon,[d*.91,-.91,.51],.68,.108,false,'satin',14)
    t.puff(arm,0x5661aa,[d*.96,-1.24,.69],[.87,.79,.85],0,14)
    for(let j=-1;j<=1;j++) t.puff(arm,0x838ed1,[d*(.96+j*.42),-1.4,1.32],[.216,.36,.19])
    return arm
  })
  return (f,toss,hit,bow)=>{
    eyes(f,toss,hit,bow)
    const beat=sin(f.time*5), flash=f.state.boss!.mode==='thunder'
    chest.rotation.y=.18*beat
    head.rotation.y=-.2*beat
    fists.forEach((o,i)=>{o.rotation.x=-.48+(i?1:-1)*.42*beat-.71*toss-.65*hit-(flash ? .9 : 0)})
  }
}

function robot(t: Stitch,b: Bone): Act {
  const torso=joint(b,0,1.48,0), head=joint(torso,0,1.68,0), aerial=joint(head,0,.93,0)
  t.pad(torso,0x337cc6,[0,0,0],[2.85,1.89,1.91],.41)
  t.pad(torso,navy,[0,0,.96],[1.96,1.21,.24],.12)
  t.pad(head,teal,[0,0,0],[3.28,1.93,2.17],.38)
  t.pad(head,navy,[0,0,.95],[2.85,1.37,.4],.18)
  t.pad(aerial,ink,[0,.31,0],[.19,.77,.2],.09)
  t.puff(aerial,red,[0,.79,0],[.31,.31,.31],0,12,'light')
  const bars = [-1,0,1].map(i=>{
    const lamp=joint(torso,.54*i,0,1.12)
    t.pad(lamp,i===-1?red:i===1?teal:lemon,[0,0,0],[.39,.82,.09],.04,'light')
    return lamp
  })
  const arms=sides.map(d=>{
    const eye=joint(head,d*.63,.09,1.18)
    t.pad(eye,sky,[0,0,0],[.35,.74,.1],.05,'light')
    t.pad(head,gold,[d*1.66,0,0],[.4,1.08,1.21],.2)
    t.pad(torso,navy,[d*.82,-1.06,.11],[1.12,.88,1.73],.25)
    const arm=joint(torso,d*1.42,.35,0)
    t.pad(arm,lemon,[d*.45,.12,0],[.93,.93,1.2],.25)
    t.thread(arm,navy,.235,[[d*.39,0,0],[d*.85,-.49,.43],[d*.97,-.76,.91]],'fabric',6)
    t.pad(arm,red,[d*.97,-.81,1.1],[1.16,.49,.79],.2)
    for (const j of sides) t.pad(arm,white,[d*.97+j*.36,-1.12,1.29],[.37,.65,.56],.13)
    return {arm,eye,d}
  })
  t.thread(head,white,.05,[[-.24,-.31,1.16],[0,-.42,1.17],[.24,-.31,1.16]],'light',6)
  return (f,toss,hit,bow)=>{
    const p=f.state.rush!.foe!.puzzle!
    aerial.rotation.z=.32*cos(f.time*6)+hit*.72
    head.rotation.z=.12*sin(f.time*3)
    bars.forEach((o,i)=>{o.scale.y=hit ? .16 : p.beat ? 1 : .58+.34*sin(f.time*6-i)})
    for (const {arm,eye,d} of arms) {
      arm.rotation.x=-.33-.22*sin(f.time*4)-.85*toss
      arm.rotation.z=d*(hit+.46*p.fill)
      eye.scale.y=1-.8*Math.max(hit,bow,smooth(.96,1,cos(f.time*3)))
      eye.rotation.z=d*(.18-.45*toss)
    }
  }
}

function ghost(t: Stitch,b: Bone): Act {
  const robe=joint(b,0,.42,0), crown=joint(robe,.09,3.68,0)
  t.body(robe,0xc4efff,[[0,0,0,0],[.01,1.97,1.34,0],[.26,2.17,1.62,0],[.5,1.94,1.51,0],[.92,1.63,1.27,0],[1.77,1.61,1.28,0],[2.58,1.43,1.19,.05],[3.12,1.22,1.01,.09],[3.58,.87,.69,.13],[3.73,0,0,.16]],true)
  coronet(t,crown)
  const eyes=face(t,robe,2.28,1.13,.62,false)
  const cuffs=sides.map(d=>{
    t.puff(robe,0x6576ca,[d*.62,2.29,.91],[.56,.67,.32],d*.09,14)
    t.puff(robe,plum,[d*.76,1.12,.93],[1.07,.26,.4],d*.38)
    const arm=joint(robe,d*1.23,1.34,.01)
    t.thread(arm,0xc4efff,.39,[[0,0,0],[d*.64,.27,.19],[d*.79,.76,.42]],'plush',9)
    t.puff(arm,white,[d*.82,.83,.43],[.44,.58,.41],d*.19)
    return arm
  })
  const mouth=joint(robe,0,1.68,1.27)
  t.puff(mouth,navy,[0,0,0],[.24,.32,.126])
  t.puff(robe,gold,[0,.89,1.33],[.39,.41,.22])
  t.puff(robe,teal,[0,.89,1.5],[.24,.25,.13],0,10,'bead')
  return (f,toss,hit,bow)=>{
    eyes(f,toss,hit,bow)
    const wave=sin(f.time*3)
    robe.position.y=.57+.31*wave
    robe.rotation.z=.16*cos(f.time*3)
    mouth.scale.y=.83+.22*wave+.41*toss
    crown.position.y=3.68+hit*.74+.11*wave
    crown.rotation.z=-.24-.26*hit
    cuffs.forEach((o,i)=>{o.rotation.z=(i?1:-1)*(.45*wave-.39+.42*toss-.81*hit)})
  }
}

function squid(t: Stitch,b: Bone): Act {
  const mantle=joint(b,0,1.12,0)
  t.body(mantle,plum,[[0,0,0,0],[.04,.91,.86,0],[.48,1.52,1.18,0],[1.26,1.62,1.29,0],[2.11,1.29,1.05,.04],[2.86,.91,.76,.17],[3.42,.39,.35,.3],[3.66,0,0,.44]])
  for (const d of sides) {
    t.puff(mantle,0xc367d9,[d*1.08,2.51,-.21],[.61,1.06,.42],.71*d,12)
    t.puff(mantle,white,[d*.68,1.17,.97],[.61,.68,.34],0,14)
    for(let i=0;i<3;i++) t.puff(mantle,rose,[d*(.21+i*.34),2.39-i*.16,.96-i*.05],[.14,.17,.08],0,7)
  }
  const eyes=face(t,mantle,1.13,1.29,.64,false)
  const mouth=joint(mantle,0,.54,1.07)
  t.puff(mouth,navy,[0,0,0],[.29,.29,.18])
  t.ring(mouth,rose,[0,0,.17],.29,.115,true,'satin',14)
  const arms=Array.from({length:10},(_,i)=>{
    const a=i*PI/5+.31, long=i===2 || i===7, o=joint(mantle,.88*sin(a),.31,.79*cos(a))
    o.rotation.y=a
    t.thread(o,plum,.24,[[0,0,0],[0,-.73,.21],[0,-.96,.76],[0,-.83,1.26],[0,-.49,1.39]],'plush',11)
    t.puff(o,0xc76cd9,[0,-.45,1.39],[.24,.31,.24],0,8)
    t.puff(o,0xffa6b4,[0,-.71,1.57],[.13,.13,.1],0,7)
    if (long) o.scale.z=1.54
    return o
  })
  return (f,toss,hit,bow)=>{
    eyes(f,toss,hit,bow)
    const wave=sin(f.time*3.5)
    mantle.position.y=1.23+.24*wave
    mantle.scale.y=1+.08*wave
    mouth.scale.setScalar(.81+.16*wave+.55*toss+hit)
    arms.forEach((o,i)=>{o.rotation.x=.26*sin(f.time*4+i*.81)-.38*toss-.61*hit})
  }
}

function cheetah(t: Stitch,b: Bone): Act {
  const car=joint(b,0,.79,0), head=joint(car,0,2.04,-.12), tail=joint(car,1.09,.65,-.99)
  t.pad(car,red,[0,.08,0],[3.47,1.31,3.12],.45)
  t.pad(car,white,[0,.09,.02],[.62,1.39,3.23],.27)
  t.pad(car,teal,[0,.91,.94],[2.46,.54,.39],.19)
  t.pad(car,navy,[0,-.26,1.62],[1.43,.29,.14],.07)
  t.thread(tail,gold,.164,[[0,0,0],[1.34,.22,0],[1.61,1.32,0],[.96,1.62,0]],'plush')
  t.puff(tail,ink,[.94,1.62,0],[.26,.19,.23])
  t.body(head,gold,[[-1,0,0,0],[-.87,1,.83,0],[-.55,1.36,1,0],[.15,1.54,1.19,0],[.74,1.29,1.03,0],[1.17,.74,.7,0],[1.26,0,0,0]])
  const eyes=face(t,head,.18,1.06,.59,false)
  const wheels=sides.map(d=>{
    t.puff(car,lemon,[d*1.03,.19,1.53],[.42,.27,.17],0,10,'light')
    t.puff(head,ink,[d*1.08,.83,-.08],[.54,.57,.42])
    t.puff(head,gold,[d*1.08,.83,.16],[.43,.44,.31])
    t.puff(head,white,[d*.32,-.43,1.02],[.49,.39,.32],0,12)
    t.thread(head,ink,.065,[[d*.72,-.03,1.11],[d*.68,-.29,1.15],[d*.79,-.49,1.05]],'felt',7)
    for(let i=0;i<4;i++) t.puff(head,ink,[d*(.23+.31*i),.91-.11*i,.94-.038*i*i],[.129,.112,.08],.22*i,8)
    const tire=joint(car,d*1.64,0,.7)
    t.puff(tire,navy,[0,0,0],[.51,.76,.88],0,14)
    t.puff(tire,gold,[d*.39,0,0],[.17,.48,.53])
    return tire
  })
  t.puff(head,ink,[0,-.29,1.37],[.24,.15,.16])
  t.thread(head,ink,.05,[[-.27,-.62,1.29],[0,-.73,1.26],[.27,-.62,1.29]])
  return (f,toss,hit,bow)=>{
    eyes(f,toss,hit,bow)
    car.rotation.y=.16*sin(f.time*2.8)+hit*.55
    car.rotation.x=.11*toss-.16*hit
    head.rotation.z=.16*cos(f.time*3)
    tail.rotation.z=.35*sin(f.time*5)+.5*hit
    wheels.forEach(o=>{o.rotation.x=f.state.rush!.z/.8})
  }
}

function monkey(t: Stitch,b: Bone, sleeping: boolean): Act {
  const fur = sleeping ? 0x553284 : 0x8f492f, skin = sleeping ? 0xf6a3bc : 0xffc47d
  const head=joint(b,0,2.88,.08), tail=joint(b,-.71,.93,-.49)
  t.body(b,fur,[[.13,0,0,0],[.34,.88,.76,0],[1,1.04,.87,0],[1.82,.84,.73,0],[2.44,0,0,0]])
  t.thread(tail,fur,.18,[[0,0,0],[-1.15,-.46,0],[-1.98,.21,.03],[-1.91,1.04,.19],[-1.38,1.06,.26],[-1.44,.64,.32]],'plush',19)
  t.body(head,fur,[[-1.18,0,0,0],[-1.07,.89,.8,0],[-.51,1.51,1.1,0],[.15,1.61,1.26,0],[.81,1.38,1.13,0],[1.29,.77,.7,0],[1.41,0,0,0]])
  t.puff(head,skin,[0,-.45,1],[1.02,.66,.44],0,16)
  t.thread(head,ink,.053,[[-.34,-.54,1.43],[0,-.71,1.42],[.34,-.54,1.43]])
  const eyes=face(t,head,.12,1.35,.61,false)
  const arms=sides.map(d=>{
    t.puff(head,fur,[d*1.49,.11,0],[.63,.64,.38],0,12)
    t.puff(head,skin,[d*1.54,.11,.26],[.42,.43,.21])
    t.puff(head,skin,[d*.53,.15,.95],[.79,.8,.42],0,14)
    t.puff(head,ink,[d*.12,-.31,1.43],[.062,.076,.035],0,7)
    t.puff(b,fur,[d*.75,.45,.06],[.54,.49,.68])
    t.puff(b,skin,[d*.75,.39,.59],[.36,.32,.2])
    const arm=joint(b,d*.73,1.56,.28)
    t.thread(arm,fur,.29,[[0,0,0],[d*.55,-.31,.09],[d*1,-.17,.43]],'plush',8)
    t.puff(arm,skin,[d*1.02,-.12,.54],[.37,.43,.34])
    return arm
  })
  const cloth=joint(head,0,.79,0)
  if(sleeping) {
    t.body(cloth,plum,[[0,1.44,1.19,0],[.36,1.31,1.12,.09],[.73,.92,.73,.32],[1.04,.59,.51,.64],[1.18,.36,.28,.99],[1.25,0,0,1.36]])
    t.ring(cloth,white,[0,0,0],1.33,.18)
    t.puff(cloth,lemon,[1.47,1.08,.12],[.36,.39,.36])
    t.puff(b,plum,[0,1,.46],[1,.89,.59])
    for(let i=0;i<3;i++) t.puff(b,lemon,[0,.61+.37*i,1.04],[.1,.1,.07],0,7)
  } else {
    for(let i=0;i<4;i++) {
      const o=joint(b,0,.63+i*.34,0)
      o.rotation.z=(i%2 ? .14 : -.14)
      o.scale.z=.87
      t.ring(o,i%2 ? white : 0xf7d594,[0,0,0],.96,.238,false,'felt',18)
    }
    t.ring(cloth,white,[0,0,0],1.33,.28,false,'felt')
    t.ring(cloth,lemon,[0,.36,0],1.06,.214,false,'satin')
    t.puff(cloth,teal,[0,.11,1.59],[.29,.41,.14],0,12,'bead')
    t.thread(cloth,white,.172,[[1,0,0],[1.9,.1,0],[2.21,-.54,0],[2.03,-1.04,.11],[2.42,-1.38,.17]],'felt')
  }
  return (f,toss,hit,bow)=>{
    eyes(f,toss,hit,bow)
    const p=f.state.rush!.foe!.puzzle!, roll=sin(f.time*2.8)
    head.rotation.z=roll*.12 + (sleeping ? .17 : 0)
    tail.rotation.z=roll*.18-hit*.39
    cloth.rotation.z=sleeping ? -.12+.14*roll-.41*hit : -.17-.55*p.fill
    cloth.position.y=.79+.41*hit
    arms.forEach((o,i)=>{o.rotation.z=(i?1:-1)*(.21+.29*sin(f.time*3+i)+.83*toss+.47*hit)})
  }
}

export const animals = {
  dino:rex, pirate:crab, egypt:(t: Stitch,b: Bone)=>monkey(t,b,false), candy:gummy,
  storm:gorilla, robot, ghost, whale:squid, turbo:cheetah, dream:(t: Stitch,b: Bone)=>monkey(t,b,true),
}
