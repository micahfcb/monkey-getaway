import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chapters, type Chapter } from '../src/sim/rush/chapters.ts'
import { encoreBosses } from '../src/sim/rush/levels/encoreBosses.ts'
import { blind, person, play, type Player } from '../src/sim/rush/players.ts'
import type { Move } from '../src/sim/types.ts'

/** An independent script. It uses the location of the toy and the monkey's own
 * controls. It never asks the boss for the solution. */
function answer(key: Chapter, stage: number, left: boolean): Move[] {
  const inward = left ? 'right' : 'left', outward = left ? 'left' : 'right'
  switch (key) {
    case 'bloom': return stage === 3 ? [inward, inward, 'up'] : [inward, 'up']
    case 'silk': return stage === 2 ? [inward, inward, 'down'] : [inward, 'down']
    case 'lantern': return ['down', inward, 'up']
    case 'ember': return ['up', outward]
    case 'honey': return [outward, 'down']
    case 'frost': return ['up', inward, 'down']
    case 'dino': return stage===2 ? [inward,inward,outward,outward] : [inward,outward]
    case 'pirate': return ['up',stage===2 ? inward : outward,'down']
    case 'egypt': return stage!==2 ? [inward,outward,'down'] : [inward,inward,outward,outward,'down']
    case 'candy': return ['down','up']
    case 'storm': return stage===2 ? [outward,'down',inward] : [inward,'down',outward]
    case 'robot': return stage===3 ? ['up',inward,inward] : [stage===2 ? 'down' : 'up',inward]
    case 'ghost': return (['down','up','down','up'] as Move[]).slice(0,stage+1)
    case 'whale': return stage===2 ? ['down',inward,inward] : ['down',inward]
    case 'turbo': return stage===2 ? ['down',outward,inward] : ['down',inward,outward]
    case 'dream': return stage===2 ? ['down',inward,'up'] : ['up',stage===3 ? outward : inward,'down']
    case 'comet': return stage === 3 ? ['up', inward, 'down'] : stage === 2 ? [inward,'down'] : ['up', inward]
  }
}

function patient(key: Chapter, late: number): Player {
  const approach = person(.35,0,9)
  let wait = 0, at = 0
  return (s,dt) => {
    const f = s.rush.foe!, p = f.puzzle!
    if (f.ride < 0) {
      wait = 0
      at = 0
      if (f.key < 0) return approach(s,dt)
      return p.origin === s.rush.path || s.own.over < .3 ? [] : [{type:'lane', way: p.origin < s.rush.path ? -1 : 1}]
    }
    wait += dt
    if (wait < late) return []
    wait = 0
    const m = answer(key,s.boss!.stage,p.origin < 2)[at++]
    if (!m) return []
    return m==='left' || m==='right' ? [{type:'lane', way:m==='left' ? -1 : 1}] : [{type:m}]
  }
}
for (const [key] of chapters) {
  const level = encoreBosses[key+'Boss']
  test(`${key}: each answer works with a slow swipe, including after a restart`,() => {
    for (const hearts of [3,2,1]) {
      const from = hearts===3 ? null : {flag:-1,bananas:5,caught:0,misses:1,hearts}
      const result = play(level, patient(key,1.8),'yaya',90,{from})
      assert.ok(result.done, `stuck at stage ${result.end.boss!.stage} with ${hearts} hearts at start`)
      assert.equal(result.hits,hearts)
      assert.equal(result.missed,0)
    }
  })
  test(`${key}: dodging alone never opens the cage and waiting costs the last life`,() => {
    const dodge = play(level,person(.35,0,1),'tiny',100)
    assert.equal(dodge.falls,0)
    assert.equal(dodge.hits,0)
    const idle = play(level,blind('nothing',9),'yaya',180)
    assert.equal(idle.hits,0)
    assert.equal(idle.end.phase,'splash')
  })
}

test('a ride hands the monkey back without dropping a full body height in one frame', () => {
  for (const key of ['candy','whale','dream'] as const) {
    for (const delay of [.35,1.3]) {
      const player = person(delay,0,9,{knows:true})
      let previous = 0, largest = 0
      const result = play(encoreBosses[key+'Boss'],(s,dt) => {
        const {up,foe} = s.rush
        if (foe!.ride>=0 || foe!.struck>=0) largest = Math.max(largest,Math.abs(up-previous))
        previous = up
        return player(s,dt)
      })
      assert.ok(result.done,key)
      assert.ok(largest<1,`${key} moved ${largest} m at ${delay} s`)
    }
  }
})

test('the puzzle lets players experiment, then guides a swipe even on a later heart', () => {
  const level = encoreBosses.bloomBoss
  const dodge = person(.35, 0, 5)
  let tried = false, guided = false, cleared = false, wait = 0
  const result = play(level, (s, dt) => {
    const { foe, lesson, glow } = s.rush
    if (foe!.struck >= 0) {
      assert.equal(foe!.hint, 0)
      assert.equal(lesson, null)
      assert.equal(glow, null)
      cleared = true
      return []
    }
    if (foe!.key < 0) return dodge(s, dt)
    if (foe!.hint < 3) {
      tried = true
      assert.equal(lesson, null)
      assert.equal(glow, null)
      return []
    }
    if (!glow || (wait += dt) < .65) return []
    guided = true
    wait = 0
    const m = glow
    return m === 'left' || m === 'right' ? [{ type: 'lane', way: m === 'left' ? -1 : 1 }] : [{ type: m }]
  }, 'yaya', 120, { from: { flag: -1, bananas: 0, caught: 0, misses: 1, hearts: 2 } })
  assert.ok(tried && guided && cleared)
  assert.equal(result.hits, 1)
})
