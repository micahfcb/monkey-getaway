import { openStops, type Progress } from '../game/progress.ts'
import { WAY } from '../sim/rush/way.ts'
import type { GameEvent, GameState } from '../sim/types.ts'

export const games = {
  free: ['Free play','Endless saves'],
  rush: ['Boss rush','Beat them all'],
  endless: ['Endless escape','Keep your queens'],
  fruit: ['Banana bonanza','Chain your catches'],
} as const
export type Mode = keyof typeof games

/** Repeat only open places. Side games never spend a flag or unlock a stage. */
export function available(mode:Mode, p:Progress) {
  return WAY.slice(0,openStops(p)).flatMap(({boss,level},i) =>
    !level.practice && (mode==='rush' ? !!boss : !boss) ? [i] : [])
}
export class SideGame {
  pool: number[]
  round = 0
  score = 0
  lives = 3
  bonus = 0
  multiplier = 0
  last = -99
  previous = 0
  mode: Mode
  constructor(mode:Mode,p:Progress,first?:number) {
    this.mode = mode
    const places = available(mode,p)
    if (!places.length) throw Error('No open places')
    const pivot = Math.max(0,places.indexOf(first ?? -1))
    this.pool = places.slice(pivot).concat(places.slice(0,pivot))
  }
  get index(){return this.pool[this.round%this.pool.length]}
  get final(){return this.mode==='fruit' || (this.mode==='rush' && this.round+1===this.pool.length)}
  get total(){return this.score+this.bonus}
  start(s:GameState){
    this.bonus=0; this.last=-99; this.multiplier=0; this.previous=0
    if(this.mode==='endless') s.rush!.queens.forEach((q,i)=>{q.here=i<this.lives})
  }
  event(e:GameEvent,s:GameState){
    if (e.type==='catch') {
      this.multiplier=0
      if (this.mode==='free' || this.mode==='fruit') {
        const r=s.rush!
        if(r.saver!==null) r.queens[r.saver].here=true
        s.queen.sees=true; r.last=false
      }
    }
    if (e.type==='snack') {
      this.multiplier=this.mode==='fruit' && s.time-this.last<4 ? Math.min(5,this.multiplier+1) : 1
      this.last=s.time
      this.bonus+=Math.max(0,e.bananas-this.previous)*this.multiplier
      this.previous=e.bananas
    }
    if (e.type==='won') this.bonus+=this.mode==='rush'?100:0
  }
  advance(s:GameState){
    if(this.mode==='endless')this.lives=Math.max(1,s.rush!.queens.filter(q=>q.here).length)
    this.score=this.total; this.bonus=0; this.round++
  }
}
