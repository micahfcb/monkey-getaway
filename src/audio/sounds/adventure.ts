/** One short response per toy. The second sound of a pair lands after the swipe. */
import type { Recipe } from '../render/recipe.ts'
import { ring, tone } from '../render/dsp.ts'
import { boing, brush, leaves, plop, squeak, thump, whoosh, wood } from './materials.ts'

export const toys: Recipe[] = [
  { name: 'toy.bloom', seconds: .52, lufs: -22, make(o, r) {
    leaves(o, r, 0, .32, 9, .32); plop(o, r, .04, 610); plop(o, r, .14, 1100, .6)
  } },
  { name: 'toy.silk', seconds: .45, lufs: -23, make(o, r) {
    for (let i = 0; i < 5; i++) wood(o, r, i * .05, i % 2 ? 880 : 640, 1 - i * .13)
    ring(o, 1120, [[1, .4, .08], [2.8, .09, .03]], .55, .21)
  } },
  { name: 'toy.lantern', seconds: .57, lufs: -22, make(o, r) {
    whoosh(o, r, 0, .36, 520, 1720, .34); squeak(o, r, .02, 470, .25, .66); plop(o, r, .27, 790)
  } },
  { name: 'toy.ember', seconds: .51, lufs: -23, make(o, r) {
    brush(o, r, 0, .28, 760, 1800, .5); thump(o, r, .06, .7); boing(o, .13, 306, .28, .45)
  } },
  { name: 'toy.honey', seconds: .64, lufs: -22, make(o, r) {
    thump(o, r, 0, 1.2); wood(o, r, 0, 260, .6); thump(o, r, .19, .83, .45); wood(o, r, .19, 370, .35)
  } },
  { name: 'toy.frost', seconds: .62, lufs: -23, make(o, r) {
    brush(o, r, 0, .12, 2500, 800, .32)
    for (let i = 0; i < 5; i++) ring(o, 1035 + r() * 720, [[1, .48, .12], [2.4, .1, .05]], .45, i*.038)
  } },
  { name: 'toy.comet', seconds: .68, lufs: -22, make(o, r) {
    whoosh(o, r, 0, .46, 320, 1320, .48)
    tone(o, { f: [[0, 190], [.1, 290], [.27, 1120], [.37, 790]], rise: .025, fall: .13, gain: .28 })
  } },
]

// Each new character speaks in short sounds made by its own moving parts.
export const characterSounds: Recipe[] = [
  { name: 'friend.bloom', seconds: .65, lufs: -21, make(o,r) {
    for (const [t,f] of [[0,190],[.075,235],[.21,420],[.235,300]]) plop(o,r,t,f)
  } },
  { name: 'friend.silk', seconds: .48, lufs: -21, make(o,r) {
    for (let i=0; i<4; i++) wood(o,r,i*.082,510-i*85)
    thump(o,r,.23,.75,.55)
  } },
  { name: 'friend.lantern', seconds: .63, lufs: -21, make(o,r) {
    for (const t of [0,.26,.41]) { thump(o,r,t,.85); boing(o,t,185,.17,.48) }
  } },
  { name: 'friend.ember', seconds: .54, lufs: -21, make(o,r) {
    brush(o,r,0,.2,1200,2900); brush(o,r,.16,.13,1800,500); wood(o,r,.27,320)
  } },
  { name: 'friend.honey', seconds: .68, lufs: -22, make(o,r) {
    whoosh(o,r,0,.55,170,1160,1,.76)
    tone(o,{f:[[0,110],[.31,314],[.39,351],[.46,145]],rise:.11,fall:.16,gain:.4})
  } },
  { name: 'friend.frost', seconds: .64, lufs: -22, make(o,r) {
    squeak(o,r,0,620,.18,.44); brush(o,r,.09,.4,2000,570,.5)
    for (let i=0;i<6;i++) plop(o,r,.13+i*.042,910-i*99,.58)
  } },
  { name: 'friend.comet', seconds: .63, lufs: -22, make(o,r) {
    brush(o,r,0,.15,620,1900,.44)
    tone(o,{f:[[0,580],[.07,1300],[.17,580],[.24,240]],rise:.012,fall:.18,gain:.38})
    plop(o,r,.23,220)
  } },
]

// The expedition uses the same small sampler as the first two journeys.
const expedition: Record<string, Recipe['make']> = {
  dino(o,r) { for (let i=0;i<3;i++) thump(o,r,i*.13,1.5-i*.26); brush(o,r,.06,.33,240,920,.32) },
  pirate(o,r) { wood(o,r,0,530); brush(o,r,.04,.29,400,2600); plop(o,r,.16,800); plop(o,r,.22,1560) },
  egypt(o,r) { brush(o,r,0,.34,3800,640); for(let i=0;i<5;i++) wood(o,r,.056*i,300+i*90,.45) },
  candy(o,r) { plop(o,r,0,310); plop(o,r,.09,630); plop(o,r,.19,1280,.65) },
  storm(o,r) { whoosh(o,r,0,.48,230,2900); brush(o,r,.08,.25,4900,400,.33) },
  robot(o,r) { wood(o,r,0,440); wood(o,r,.08,1400); ring(o,860,[[1,.54,.09],[2.31,.13,.06]],.45,.13) },
  ghost(o,r) { whoosh(o,r,0,.47,570,1800); plop(o,r,.11,1020,.38) },
  whale(o,r) { for(let i=0;i<7;i++) plop(o,r,.047*i,390+(i*373)%900,.64) },
  turbo(o,r) { brush(o,r,0,.32,160,1100); for(let i=0;i<7;i++) thump(o,r,i*.044,1.2-i*.1,.25) },
  dream(o,r) { ring(o,1330,[[1,.52,.17],[1.93,.19,.12]],.6,.03); plop(o,r,.14,1850,.35) },
}
Object.entries(expedition).forEach(([key,make],i)=>{
  toys.push({name:'toy.'+key,seconds:.61,lufs:-22,make})
  characterSounds.push({name:'friend.'+key,seconds:.71,lufs:-22,make(o,r,take) {
    const pitch=[158,310,207,604,133,440,709,255,383,535][i]
    make(o,r,take)
    tone(o,{f:[[0,pitch],[.08,pitch*(i%2?1.8:.75)],[.24,pitch*1.24],[.39,pitch*.66]],rise:.02,fall:.16,gain:.43})
  }})
})
