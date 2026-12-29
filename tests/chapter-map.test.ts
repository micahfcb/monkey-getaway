import { createGame, step } from "../src/sim/index.ts"
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { chapterOf } from '../src/sim/rush/chapters.ts'
import { WAY } from '../src/sim/rush/way.ts'
import { nameOf } from '../src/ui/words.ts'

test('each chapter has five distinct map pictures and names on its original save keys', () => {
  const stops = WAY.slice(16)
  assert.equal(stops.length, 35)
  assert.equal(new Set(stops.map(nameOf)).size, 35)
  const pictures = new Set<string>()
  for (const stop of stops) {
    assert.ok(stop.chapter)
    assert.equal(chapterOf(stop.level.id), stop.chapter)
    assert.equal(stop.level.id, `rush-${stop.chapter}-${stop.boss ? 'boss' : stop.number}`)
    const patch = readFileSync(new URL(`../public/ui/patch/${stop.pic}.webp`, import.meta.url))
    assert.equal(patch.toString('ascii', 8, 12), 'WEBP')
    pictures.add(patch.toString('base64'))
  }
  assert.equal(pictures.size, 35)
})

test('both checkpoint slots still start a playable run in every redesigned stage', () => {
  for (const { level, boss } of WAY.slice(16)) {
    for (const slot of [0, 1]) {
      const from = { flag: boss ? -1 : slot, hearts: boss ? 2 - slot : 0, caught: 0, misses: 3, bananas: 5 }
      const s = createGame(level, 'yaya', { from })
      assert.equal(s.rush!.flag, from.flag, level.id)
      if (boss) assert.equal(s.rush!.foe!.hearts, from.hearts, level.id)
      for (let i = 0; i < 30; i++) step(s, [])
      assert.ok(Number.isFinite(s.rush!.z), level.id)
      assert.equal(s.stats.misses, from.misses, level.id)
    }
  }
})
