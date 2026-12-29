import { test } from 'node:test'
import assert from 'node:assert/strict'
import { milestone, retryCue } from '../src/ui/milestones.ts'
test('each celebration describes the stage just won even on replay',()=>{
  assert.deepEqual([100,50,15].map(milestone),['All 100 won!', 'Halfway home!', 'All friends are free!'])
})
test('retry teaches only the progress actually saved',()=>{
  const flag = {flag:0,hearts:3,bananas:0,caught:0,misses:0}
  assert.match(retryCue(),/Queens/)
  assert.match(retryCue(flag),/flag/)
  assert.match(retryCue({...flag,flag:-1,hearts:1}),/One heart/)
  assert.match(retryCue({...flag,flag:-1,hearts:2}),/Two hearts/)
})
