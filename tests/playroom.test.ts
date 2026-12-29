import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createGame, step } from '../src/sim/index.ts'
import { WAY } from '../src/sim/rush/way.ts'
import { fresh } from '../src/game/progress.ts'
import { SideGame, available } from '../src/club/modes.ts'

const old = fresh()
for(const {level} of WAY.slice(0,51)) old.done[level.id]={through:true,queens:true,bananas:17,friends:true}

test('the playroom never offers unexplored bosses or future islands',()=>{
  assert.deepEqual(available('free',fresh()),[])
  assert.deepEqual(available('rush',fresh()),[])
  assert.equal(available('rush',old).length,11)
  assert.equal(available('free',old).at(-1),51)
  const game=new SideGame('rush',old,50)
  assert.equal(game.index,50)
  const played = new Set()
  for(let i=0;i<11;i++){
    assert.equal(game.final,i===10)
    played.add(game.index)
    const s=createGame(WAY[game.index].level)
    game.advance(s)
  }
  assert.equal(played.size,11)
})

test('fruit combos cap at five and a long gap breaks the chain',()=>{
  const game = new SideGame('fruit',old)
  const s=createGame(WAY[1].level)
  game.start(s)
  for(let n=1;n<=7;n++)game.event({type:'snack',bananas:n},s)
  assert.equal(game.total,25)
  s.time+=5
  game.event({type:'snack',bananas:8},s)
  assert.equal(game.total,26)
  game.start(s)
  assert.equal(game.total,0)
})
test('free play never runs out of queens even if a player falls repeatedly',()=>{
  const game=new SideGame('free',old,10)
  const s=createGame(WAY[game.index].level)
  game.start(s)
  for(let n=0;n<60*130;n++){
    // A stationary jumper now gets a steering lesson. Keep steering into danger
    // so the test actually exercises more rescues than a normal run allows.
    for(const e of step(s,n%60===0?[{type:'lane',way:n%120===0?1:-1}]:[])){
      assert.notEqual(e.type,'lost')
      game.event(e,s)
    }
  }
  assert.ok(s.stats.catches>3)
})
test('endless escape carries remaining queens and points into the next course',()=>{
  const game=new SideGame('endless',old,2)
  const s=createGame(WAY[2].level)
  game.start(s)
  game.event({type:'snack',bananas:7},s)
  s.rush!.queens[1].here=false
  game.advance(s)
  const next=createGame(WAY[game.index].level)
  game.start(next)
  assert.equal(next.rush!.queens.filter(q=>q.here).length,2)
  assert.equal(game.total,7)
})

import { record, resetRecords } from '../src/club/records.ts'
test('personal bests stay separate and reset even without persistent storage',()=>{
  resetRecords()
  assert.equal(record('fruit',35),35)
  assert.equal(record('fruit',4),35)
  assert.equal(record('rush'),0)
  assert.equal(record('fruit',Infinity),35)
  resetRecords()
  assert.equal(record('fruit'),0)
})

test('fruit display and rewards expire together, including after a rescue',()=>{
  const session = new SideGame('fruit',old)
  const s = createGame(WAY[1].level)
  session.start(s)
  session.event({type:'snack',bananas:1},s)
  session.event({type:'snack',bananas:2},s)
  assert.equal(session.chainAt(s.time + 3.99),2)
  s.time += 4
  assert.equal(session.chainAt(s.time),0)
  session.event({type:'snack',bananas:3},s)
  assert.equal(session.total,4)
  session.event({type:'snack',bananas:4},s)
  session.event({type:'catch'},s)
  assert.equal(session.chainAt(s.time),0)
  session.event({type:'snack',bananas:5},s)
  assert.equal(session.total,7)
})

test('endless carries the last chance across the finish line without a free queen',()=>{
  const session = new SideGame('endless',old)
  const s = createGame(WAY[session.index].level)
  session.start(s)
  s.rush!.queens.forEach(q=>q.here=false)
  session.advance(s)
  const next = createGame(WAY[session.index].level)
  session.start(next)
  assert.ok(next.rush!.queens.every(q=>!q.here))
  assert.equal(next.rush!.last,true)
  assert.equal(next.queen.sees,false)
})

import { lastPage, stickerGoal } from '../src/club/album.ts'

test('the book offers only collected stops, with real goals and no friend chase on bosses',()=>{
  const p=fresh()
  const best={through:true,friends:false,queens:false,bananas:9}
  assert.equal(stickerGoal(p,1),undefined)
  assert.equal(lastPage(p),0)
  for(let i=0;i<WAY.length;i++){
    p.done[WAY[i].level.id]={...best}
    assert.equal(lastPage(p),Math.max(0,Math.floor((i-1)/10)))
    if (!i) {assert.equal(stickerGoal(p,i),undefined);continue}
    assert.equal(stickerGoal(p,i)?.kind,WAY[i].boss?'queens':'friends')
    const record=p.done[WAY[i].level.id]
    if (!WAY[i].boss) record.friends=true
    assert.equal(stickerGoal(p,i)?.kind,'queens')
    record.queens=true
    assert.equal(stickerGoal(p,i)?.kind,'through')
    assert.equal(stickerGoal(p,i)?.index,i)
  }
})
