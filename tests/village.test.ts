import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fresh } from '../src/game/progress.ts'
import { balance, gift, newHome, openVillage, place, prices } from '../src/village/home.ts'

test('welcome fruit buys a treehouse, and copies and moves never cost twice', () => {
  const p = fresh()
  const h = newHome()
  const house = place(p,h,'house',0)
  assert.equal(balance(p,house), 0)
  const next = place(p,place(p,house,'house',4),'house',0)
  assert.deepEqual(next.build,[null,null,'garden',null,'house'])
  assert.deepEqual(next.owned, ['garden','house'])
  assert.deepEqual(p,fresh())
  assert.equal(place(p,next,'pool',3),next)
  assert.equal(place(p,next,'house',5),next)
})

test('adventure bests and rescued friends fund the village without changing their records', () => {
  const p = fresh()
  p.done.pond = { bananas:20, through:true, friends:true, queens:true }
  const h = newHome()
  assert.equal(place(p,h,'pool',3),h)
  p.monkeys.push('tiny')
  assert.equal(balance(p,h),prices.pool)
  const pool = place(p,h,'pool',3)
  assert.equal(balance(p,pool),0)
  p.done.pond.bananas = 42
  assert.equal(balance(p,pool),22)
  assert.equal(balance(fresh(),pool),0)
  assert.equal(place(p,pool,'pup','heavy'),pool)
  assert.equal(place(p,pool,'pup',3),pool)
  assert.equal(place(p,pool,'house','tiny'),pool)
  const dressed = place(p,place(p,pool,'pup','tiny'),'bow','tiny')
  assert.equal(dressed.pets.tiny,'pup')
  assert.equal(dressed.dress.tiny,'bow')
  assert.equal(balance(p,dressed),6)
  assert.equal(p.done.pond.bananas,42)
})

test('surprises stay hidden until discovered and can be unequipped', () => {
  const h = newHome(), p = fresh()
  for (const toy of ['bunny', 'cap'] as const) {
    assert.equal(place(p,h,toy,'yaya'),h)
    const found = gift(h,toy)
    assert.equal(gift(found,toy),found)
    const key = toy==='bunny'?'pets':'dress'
    const wearing = place(p,found,toy,'yaya')
    assert.equal(wearing[key].yaya,toy)
    assert.equal(place(p,wearing,toy,'yaya')[key].yaya,undefined)
    assert.equal(balance(p,wearing),balance(p,h))
  }
})

test('only the village key is touched, invalid toys are removed, stale storage cannot overwrite a session', () => {
  let raw = 'bad'
  let full = false
  const storage = {
    removeItem(k:string) { assert.equal(k,'monkey-getaway:village'); raw = '' },
    getItem(k:string) { assert.equal(k,'monkey-getaway:village'); return raw },
    setItem(k:string,v:string) { assert.equal(k,'monkey-getaway:village'); if (full) throw Error(); raw = v },
  }
  const store = openVillage(storage)
  assert.deepEqual(store.read(),newHome())
  raw = JSON.stringify({owned:['house','house','unknown'],build:['house','pool','???','garden','pup','house'],pets:{yaya:'pup'}})
  assert.deepEqual(store.read().build,['house',null,null,'garden',null])
  assert.equal(store.read().pets.yaya,undefined)
  assert.equal(balance(fresh(),store.read()),0)
  const h = place(fresh(),gift(newHome(),'cap'),'cap','yaya')
  assert.equal(store.write(h),true)
  assert.equal(openVillage(storage).read().dress.yaya,'cap')
  full = true
  assert.equal(store.write(newHome()),false)
  assert.deepEqual(store.read(),newHome())
  store.clear()
  assert.equal(raw,'')
  const blocked = openVillage({removeItem(){throw Error()}, getItem(){throw Error()}, setItem(){throw Error()}})
  assert.deepEqual(blocked.read(),newHome())
  assert.equal(blocked.write(h),false)
  assert.deepEqual(blocked.read(),h)
  blocked.clear()
  assert.deepEqual(blocked.read(),newHome())
})
