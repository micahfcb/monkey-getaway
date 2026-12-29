import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chooseHero, clearHero, dress, equipped, finished, heroes, type HeroId } from '../src/heroes/gear.ts'
import { fresh } from '../src/game/progress.ts'
import { createGame, step } from '../src/sim/index.ts'
import { buildCourse } from '../src/sim/rush/course.ts'
import { MONKEYS, WAY } from '../src/sim/rush/way.ts'
import type { GameState } from '../src/sim/types.ts'

function race(id: HeroId | null, sign = '.', again = '.', fruit = '.....') {
  const rows = Array.from({length: 16}, (_, i) => i === 5 ? `..${sign}.. ${fruit}` : i === 10 ? `..${again}..` : '.....')
  const s = createGame(buildCourse('race', rows.join('\n'), 1))
  dress(s,id)
  while (s.phase === 'hang') step(s,[])
  return s
}
function run(s: GameState, z: number) {
  while (s.rush!.z < z && s.time < 30 && s.phase !== 'splash') step(s,[])
  assert.ok(s.rush!.z >= z)
  return s
}
function wait(s: GameState, ticks: number) {
  for (let i = 0; i < ticks; i++) step(s,[])
}

test('a locked or corrupt choice cannot replace a friend or affect progress', () => {
  const p = fresh()
  const db = new Map<string,string>()
  const key = 'monkey-getaway:hero'
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  try {
    Object.defineProperty(globalThis,'localStorage',{ configurable: true, value: {
      getItem: (k:string) => db.get(k), setItem: (k:string,v:string) => db.set(k,v), removeItem: (k:string) => db.delete(k),
    }})
    const before = structuredClone(p)
    db.set(key,'__proto__')
    assert.equal(equipped(p),null)
    chooseHero('knight',p)
    chooseHero('wizard',p)
    assert.equal(equipped(p),'knight')
    assert.deepEqual(before,p)
    for (const stop of WAY.slice(0,16)) p.done[stop.level.id] = { through:true, bananas:0, friends:false, queens:false }
    assert.equal(finished(p),15)
    assert.equal(new Set(heroes.map(h => h.id)).size,10)
    for (const { id } of heroes) {
      chooseHero(id,p)
      assert.equal(db.get(key),id)
      assert.equal(equipped(p),id)
      for (const m of MONKEYS) {
        const s = createGame(WAY[1].level,m)
        dress(s,id)
        assert.equal(s.monkey.id,m)
        assert.equal(s.rush!.hero?.id,id)
      }
    }
    assert.equal(equipped(fresh()),null)
    clearHero()
    assert.equal(db.size,0)
    Object.defineProperty(globalThis,'localStorage',{ configurable:true, get(){ throw Error('blocked') }})
    chooseHero('bee',p)
    assert.equal(equipped(p),'bee')
    clearHero()
    assert.equal(equipped(p),null)
  } finally {
    if (descriptor) Object.defineProperty(globalThis,'localStorage',descriptor)
    else Reflect.deleteProperty(globalThis,'localStorage')
  }
})

test('practice and all boss puzzles keep the original rules', () => {
  for (const stop of WAY.filter(x => x.level.practice || x.boss)) {
    const s = createGame(stop.level)
    for (const {id} of heroes) {
      dress(s,id)
      assert.equal(s.rush!.hero,undefined)
    }
  }
})

test('Ninja gets exactly one extra jump per flight', () => {
  const s = race('ninja')
  step(s,[{type:'up'}])
  wait(s,19)
  assert.ok(step(s,[{type:'up'}]).some(e => e.type === 'leap'))
  wait(s,17)
  assert.ok(s.rush!.up > 2.25)
  assert.ok(!step(s,[{type:'up'}]).some(e => e.type === 'leap'))
  wait(s,30)
  assert.equal(s.rush!.move,'swing')
})

test('Space flies and Diver stays under for longer, opposite swipes still work', () => {
  const space = race('space'), diver = race('diver')
  step(space,[{type:'up'}])
  step(diver,[{type:'down'}])
  wait(space,60)
  wait(diver,60)
  assert.ok(space.rush!.up > 1.6)
  assert.ok(diver.rush!.up < -.9)
  step(space,[{type:'down'}])
  step(diver,[{type:'up'}])
  assert.equal(space.rush!.move,'slide')
  assert.equal(diver.rush!.move,'leap')
})

test('Pirate grapples over a missing vine, Baby rides a low bump', () => {
  for (const [id,sign,at] of [['pirate','-',30],['baby','t',33]] as const) {
    const gifted = run(race(id,sign),at)
    assert.ok(gifted.rush!.up > 1.25)
    assert.equal(run(gifted,40).stats.misses,0)
    assert.equal(run(race(null,sign),40).stats.misses,1)
  }
})

test('a Pirate leap hooks fruit in the next lane', () => {
  for (const id of ['pirate', null] as const) {
    const s = run(race(id, '.', '.', '...u.'),30.5)
    step(s,[{type:'up'}])
    assert.equal(run(s,39).bananas,id === 'pirate' ? 3 : 0)
  }
})

test('Knight absorbs just the first hit and Wizard converts a real toy with a cooldown', () => {
  const knight = race('knight','w','w')
  const wizard = race('wizard','h','h')
  for (const s of [knight,wizard]) {
    assert.equal(run(s,42).stats.misses,0)
    assert.equal(run(s,70).stats.misses,1)
  }
  assert.equal(wizard.bananas,3)
  assert.equal(wizard.rush!.hero?.converted,0)
  assert.equal(wizard.hazards[0].phase,'away')
  assert.equal(knight.bananas,0)
  const gate = run(race('wizard','B'),40)
  assert.equal(gate.bananas,3)
  assert.deepEqual(gate.rush!.hero!.gate, {row:5, path:2})
  assert.equal(run(race('wizard','w'),40).stats.misses,1)
})

test('Timekeeper slows before a danger in the chosen lane', () => {
  const plain = run(race(null,'t'),31), clock = run(race('clock','t'),31)
  assert.ok(clock.time > plain.time + .15)
  assert.equal(clock.stats.misses,0)
})

test('Scout reaches a crown in the neighboring lane', () => {
  const s = run(race('scout','.','.','...C.'),40)
  assert.equal(s.rush!.crowns[0].taken,true)
  assert.equal(run(race(null,'.','.','...C.'),40).rush!.crowns[0].taken,false)
})

test('Honeybee earns two bananas by dodging a truck', () => {
  const s = run(race('bee','t'),31)
  step(s,[{type:'up'}])
  assert.equal(run(s,39).bananas,2)
  assert.equal(s.stats.misses,0)
})
