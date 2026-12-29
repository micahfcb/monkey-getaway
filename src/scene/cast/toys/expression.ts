import type { Bone } from 'three'
import type { Frame } from '../../parts.ts'
import { smooth } from '../../../sim/math.ts'
import { ink, joint, type Stitch } from './stitch.ts'

export type Act = (frame: Frame, toss: number, hit: number, bow: number) => void
const sides = [-1,1]

/** Beaded eyes with independent lids and soft blush patches. */
export function face(t: Stitch, b: Bone, y: number, z: number, gap: number, smile = true, rounded = true): Act {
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
    const blink = Math.max(smooth(.965,1,Math.cos(time*2.4)),hit,bow)
    for (const {eye,brow,d} of eyes) {
      eye.scale.y = 1 - blink*.87
      eye.rotation.z = d*(.09+.38*blink)
      brow.position.y = y+.46+.14*toss-.1*bow
      brow.rotation.z = d*(.08+.4*toss-.32*hit)
      eye.position.x = d*gap + .08 * Math.tanh((state.monkey.pos.x-state.boss!.pos.x)*.24)
    }
  }
}
