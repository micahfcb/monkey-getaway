import { Group, Vector3 } from 'three'
import type { Chapter } from '../../../sim/rush/chapters.ts'
import type { GameEvent, GameState } from '../../../sim/types.ts'
import { mix, smooth } from '../../../sim/math.ts'
import { away } from '../../../sim/rush/foe.ts'
import { bendOf, xOf } from '../../../sim/rush/shape.ts'
import { toView, type Kit } from '../../kit.ts'
import type { Frame } from '../../parts.ts'
import { caged, dance, fly } from '../acts.ts'
import { Alive } from '../alive.ts'
import type { Figure } from '../figure.ts'
import { Follower, newPose, rest } from '../pose.ts'
import { arena } from './arena.ts'
import { bodies } from './bodies.ts'
import { gold, joint, red, Stitch, white } from './stitch.ts'

const {sin,PI} = Math
const burst = {
  dino:'leaf', pirate:'gold', egypt:'cotton', candy:'goo', storm:'drop',
  robot:'spark', ghost:'cotton', whale:'drop', turbo:'gold', dream:'spark',
  bloom:'petal', silk:'spark', lantern:'gold', ember:'cotton', honey:'cotton', frost:'drop', comet:'spark' } as const

/** The friend waits in a little flying hamper. The front folds down and the
 * friend bounds forward while the toy bows. */
function rescue(t: Stitch, friend: Figure) {
  const pod = joint(t.root), door = joint(pod,0,0,.84), floor = joint(pod,0,-.11,0)
  t.pad(floor,white,[0,0,0],[1.74,.21,1.87],.088)
  t.pad(pod,red,[0,-.17,0],[2.38,.41,2.08],.2)
  t.pad(pod,gold,[0,2.29,0],[2.39,.34,2.11],.15)
  for (const d of [-1,1]) {
    t.pad(pod,white,[d,1.16,.84],[.13,2.33,.15],.055)
    t.pad(door,gold,[d*.54,1.12,0],[.11,2.26,.12],.046)
  }
  t.pad(door,red,[0,.6,0],[2,.19,.16],.064)
  t.puff(door,gold,[0,.6,.13],[.27,.28,.12])
  const pose = newPose(), follow = new Follower(), alive = new Alive(.2), look = new Vector3()
  friend.bones.get('food')?.scale.setScalar(.001)
  return ({state:s,time,dt,camera}: Frame) => {
    const r = s.rush!, p = r.foe!.puzzle!, b = s.boss!
    const elapsed = s.phase === 'won' ? 5 : s.phase === 'bossWon' ? s.phaseTime : 0
    const close = smooth(0,1.06,elapsed), k = smooth(1.05,1.86,elapsed)
    const z = mix(b.pos.z+1,r.z+4.2,close), x = mix(p.side*5.66,xOf(r.path)+away(r.path)*5.44,close)
    pod.position.set(x+bendOf(z),1.62+.16*sin(time*2.8),-z)
    door.rotation.x = 1.57*smooth(.64,1.06,elapsed)
    floor.position.x = -away(r.path)*1.36*k
    floor.position.z = 1.68*k
    const goal = rest(pose)
    let hop = 0
    if (k===0) caged(goal,time)
    else if(k<1) fly(goal,time,.6-k*1.4,0)
    else hop = dance(goal,time,.2,1.15)
    const f = friend
    f.distance(true)
    f.root.position.copy(pod.position)
    f.root.position.x -= away(r.path)*1.36*k
    f.root.position.z += k*1.68
    f.root.position.y += f.middle*1.56 + hop + Math.sin(k*PI)*1.42
    f.root.rotation.y = -.18*p.side
    alive.look(k ? camera.position : toView(s.monkey.pos,look))
    alive.face(goal,dt,time)
    follow.to(goal,dt)
    alive.frame(f,dt)
    f.apply(follow.now)
    f.root.scale.multiplyScalar(1.56)
    f.root.updateMatrixWorld(true)
  }
}

export class ChapterToy {
  root = new Group()
  captive: Figure
  frame: (f: Frame) => void
  dispose: () => void
  event: (e: GameEvent, s: GameState) => void
  constructor(chapter: Chapter, friend: Figure, kit: Kit) {
    const t = new Stitch(), body = joint(t.root), act = bodies[chapter](t,body)
    const props = arena(t,chapter), friendAt = rescue(t,friend), { mesh, clear } = t.sew()
    this.captive = friend
    this.root.add(mesh)
    this.dispose = clear
    this.event = (e,s) => {
      if (e.type === 'bossHit' && s.boss) kit.burst(burst[chapter],{...s.boss.pos,y:3},18)
    }
    this.frame = f => {
      const {state:s,time} = f, b = s.boss, foe = s.rush?.foe
      this.root.visible = this.captive.root.visible = !!b && !!foe?.puzzle
      if(!b || !foe?.puzzle) return
      const hit = smooth(0,.135,foe.struck)*(1-smooth(.39,1.4,foe.struck))
      const wind = b.mode === 'wind' ? smooth(0,.7,b.modeTime) : b.mode === 'fling' ? 1-smooth(0,.38,b.modeTime) : 0
      const bow = b.mode === 'bow' ? smooth(.8,1.42,b.modeTime)*(1-smooth(2,2.56,b.modeTime)) : 0
      const laugh = b.mode === 'giggle' ? .11*sin(b.modeTime*16) : 0
      const tall = 1 + .036*sin(time*4.5) - .12*wind - hit*.33 - bow*.16 + laugh
      const size = mix(.8,1.22,smooth(4.5,12.5,foe.lead)), wide = size/Math.sqrt(tall)
      toView(b.pos,body.position)
      body.position.y += hit*.62 + .09*sin(time*4) + .28*bow
      body.scale.set(wide,size*tall,wide)
      body.rotation.set(-.08-.14*wind+.28*bow,.42*Math.tanh(.2*(s.monkey.pos.x-b.pos.x)),.05*sin(time*2.5)+.24*hit*sin(time*11),'YXZ')
      if(kit.reducedMotion) { body.rotation.z *= .32; body.rotation.x *= .62 }
      act(f,wind,hit,bow)
      props(f)
      friendAt(f)
      kit.shadeUnder(b.pos,2.12*wide,.82)
    }
  }
}
