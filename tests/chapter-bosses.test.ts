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
