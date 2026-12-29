import assert from 'node:assert/strict'
import { test } from 'node:test'
import { advance, courses, finish, key, keyMove, loadBook, rows, saveBook, start, steer, swipe, tiles, winner, targetFor, type Track } from '../src/playground/rally.ts'

test('three ready courses and arbitrary drawings can finish without input',()=>{
  for (const track of [...courses,...tiles.map(t=>Array(27).fill(t) as Track)]) {
    assert.equal(track.length, rows*3)
    assert.ok(track.every(tile=>tiles.includes(tile)))
    const d = start()
    for (let i=0;i<2400;i++) advance(d,track,1/60)
    assert.equal(d.distance,finish)
    assert.equal(d.next,rows)
    assert.ok(d.elapsed < 35 && d.elapsed > 20)
    assert.ok(d.finished)
  }
})

test('a split race is simultaneous, independent, and counts each pickup once',()=>{
  const a=start(), b=start()
  const track=Array(27).fill('empty')
  track[0]='star'
  track[2]='banana'
  assert.deepEqual(keyMove('A',2),[0,'left'])
  assert.deepEqual(keyMove('ArrowRight',2),[1,'right'])
  assert.deepEqual(keyMove('ArrowRight',1),[0,'right'])
  assert.equal(swipe(5,-3),undefined)
  assert.equal(swipe(-19,5),'left')
  assert.equal(swipe(-4,19),'down')
  steer(a,'left')
  steer(b,'right')
  for (let i=0;i<700;i++) {
    advance(a,track,.05)
    advance(b,track,.05)
  }
  assert.equal(a.fruit,3)
  assert.equal(b.fruit,1)
  assert.ok(a.elapsed < b.elapsed)
  assert.equal(winner([b,a]),1)
  assert.equal(winner([a,b]),0)
  assert.equal(winner([b,{...b}]),-1)
})

test('jump and duck work early or late, hitting a toy just slows the kart',()=>{
  for (const tile of ['cap','bee']) {
    const track=Array(27).fill(tile)
    for (const timing of [2,2.8,3,3.5]) {
      const d=start()
      for(let n=0;n<70;n++) {
        if (n===timing*20) steer(d,tile==='cap'?'up':'down')
        advance(d,track,.05)
      }
      assert.equal(d.fruit,timing<3.5 ? 1 : 0)
      assert.equal(d.bump>0,timing===3.5)
    }
  }
})

test('course saves are independent, corrupt copies are skipped, blocked storage is safe',()=>{
  const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  let raw='oops'
  try {
    Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
      getItem:()=>raw,
      setItem:(k:string,v:string)=>{assert.equal(k,key);raw=v},
    }})
    assert.deepEqual(loadBook(),[null,null,null])
    assert.ok(saveBook(courses))
    assert.deepEqual(loadBook(),courses)
    raw=JSON.stringify([Array(27).fill('bad'),courses[1],[]])
    assert.deepEqual(loadBook(),[null,courses[1],null])
    Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){throw Error()}})
    assert.equal(saveBook(courses),false)
    assert.deepEqual(loadBook(),[null,null,null])
  } finally {
    if (old) Object.defineProperty(globalThis,'localStorage',old)
    else Reflect.deleteProperty(globalThis,'localStorage')
  }
})

test('short swipes work on each side without turning a tap into movement',()=>{
  assert.equal(swipe(13,1),undefined)
  assert.equal(swipe(13,1,true),'right')
  assert.equal(swipe(-13,1,true),'left')
  assert.equal(swipe(2,1,true),undefined)
})

import { cut, place, half, KART } from '../src/playground/road.ts'
test('each toy stays centered on its quilt patch as the road approaches',()=>{
  assert.equal(place(0).y, KART)
  for(let row=1;row<=9;row++){
    for(const ahead of [1.7,1,.4,0,-.2]){
      const { y }=place(ahead)
      assert.ok(Math.abs(cut(y,row-ahead)-(row%2?.25:.75))<1e-10)
      assert.ok(half(y)>half(y-.01))
    }
  }
})

test('each rally rewards reading the route, while idle and single-swipe repeats still finish',()=>{
  for (const track of courses) {
    const target = targetFor(track)
    for (const move of [null,'left','right','up','down'] as const) {
      const d = start()
      for (let frame=0; frame<2400 && !d.finished; frame++) {
        if (move && frame%10===0) steer(d,move)
        advance(d,track,1/60)
      }
      assert.ok(d.finished)
      assert.ok(d.fruit<target)
    }
    const d = start()
    for (let frame=0; frame<2400 && !d.finished; frame++) {
      const row = track.slice(d.next*3,d.next*3+3)
      const wanted = (['star','banana','cap','bee'] as const).find(t=>row.includes(t))
      if (wanted && d.next+1-d.distance<.25) {
        const x = row.indexOf(wanted)
        if (x!==d.lane) steer(d,x<d.lane?'left':'right')
        else if (!d.air && (wanted==='cap'||wanted==='bee')) steer(d,wanted==='cap'?'up':'down')
      }
      advance(d,track,1/60)
    }
    assert.ok(d.finished && d.fruit>=target)
    assert.equal(d.missed,null)
  }
})

test('a custom ride with no choice has no target, even with automatic stars',()=>{
  assert.equal(targetFor(Array(27).fill('empty')),0)
  assert.equal(targetFor(Array(27).fill('star')),0)
  assert.equal(targetFor(Array(27).fill('bee')),7)
})

test('a boost and a bump last the same time at different frame rates',()=>{
  const times = [13,30,60,90,120].map(fps=>{
    const d=start()
    for(let f=0; f<40*fps && !d.finished; f++) advance(d,courses[1],1/fps)
    assert.ok(d.finished && d.missed)
    return d.elapsed
  })
  assert.equal(new Set(times).size,1)
})
