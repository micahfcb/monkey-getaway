import assert from 'node:assert/strict'
import { test } from 'node:test'
import { afterRun, afterWin, allFree, erased, fresh, missingStop, nextStop, offersPractice, onMap, openStops, openStore, prizesOf, repaired, skipped, type Progress } from '../src/game/progress.ts'
import { createGame, partyOf } from '../src/sim/index.ts'
import { LEVELS_BY_NAME } from '../src/sim/rush/levels/index.ts'
import { MONKEYS, PLACES, stopsOf, WAY, type Stop } from '../src/sim/rush/way.ts'
import type { Level } from '../src/sim/types.ts'
import { STORAGE_KEY } from '../src/store.js'

const box = (start: Record<string, string> = {}): Storage => {
  const data = new Map(Object.entries(start))
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => { data.set(k, v) }, removeItem: (k: string) => { data.delete(k) } } as Storage
}
/** The whole way behind the practice, also the places whose levels are not there yet. */
const whole: Stop[] = PLACES.slice(1).map((p) => ({ ...p, level: { id: `test ${p.name}`, boss: p.boss } as Level }))
const won = (p: Progress, stop: Stop, { bananas = 10, caught = 4, misses = 0 } = {}): Progress => {
  const s = createGame(WAY[0].level); s.level = stop.level; s.bananas = bananas; s.rush!.caught = caught; s.stats.misses = misses; return afterWin(p, s)
}

test('the order of the places, and which boss follows which', () => {
  assert.deepEqual(PLACES.slice(0, 16).map((p) => p.name), ['swings', 'pond1', 'pond2', 'pond3', 'beaver', 'river1', 'river2', 'river3', 'loop', 'ocean1', 'ocean2', 'ocean3', 'ball', 'volcano1', 'volcano2', 'poop'])
  // A name in the list and the level behind it belong together.
  for (const x of WAY) { assert.equal(x.level, LEVELS_BY_NAME[x.name]); assert.equal(x.level.boss, x.boss); assert.equal(x.level.place, x.place) }
  assert.equal(new Set(WAY.map((x) => x.level.id)).size, WAY.length)
})
test('the way ends before the first place that is not there yet', () => {
  const some = Object.fromEntries(PLACES.filter((p) => p.name !== 'river2').map((p) => [p.name, {} as Level]))
  assert.deepEqual(stopsOf(some).map((x) => x.name), ['swings', 'pond1', 'pond2', 'pond3', 'beaver', 'river1'])
})
test('places open one after the other, and behind them hangs one cover', () => {
  let p = fresh()
  for (let i = 0; i < whole.length; i++) {
    assert.equal(openStops(p, whole), i + 1); assert.equal(nextStop(p, whole), i)
    assert.deepEqual(onMap(p, whole, false), { clear: i + 1, last: Math.min(i + 1, whole.length - 1) })
    p = won(p, whole[i])
  }
  assert.equal(nextStop(p, whole), whole.length); assert.equal(openStops(p, whole), whole.length)
  assert.deepEqual(onMap(p, whole, false), { clear: whole.length, last: whole.length - 1 }, 'all are there: no cover, no unfinished hoop')
})
test('where more places will come, the way ends at an unfinished hoop', () => {
  const ponds = whole.slice(0, 4); let p = fresh(); for (const x of ponds.slice(0, 3)) p = won(p, x)
  assert.deepEqual(onMap(p, ponds, true), { clear: 4, last: 4 }, 'under a cover, as long as the boss is not beaten')
  p = won(p, ponds[3]); assert.deepEqual(onMap(p, ponds, true), { clear: 5, last: 4 })
  // As soon as the river is there it takes that place, open, and the next cover hangs behind it.
  assert.deepEqual(onMap(p, whole.slice(0, 7), true), { clear: 5, last: 5 })
})
test('three prizes: through, all four friends, no queen. Each one stays', () => {
  const [pond] = whole, s = createGame(WAY[0].level); s.rush!.caught = 3; s.stats.misses = 1
  assert.deepEqual(prizesOf(s), { through: true, friends: false, queens: false })
  let p = won(fresh(), pond, { caught: 4, misses: 2, bananas: 50 }); assert.deepEqual(p.done[pond.level.id], { through: true, friends: true, queens: false, bananas: 50 })
  p = won(p, pond, { caught: 1, misses: 0, bananas: 20 }); assert.deepEqual(p.done[pond.level.id], { through: true, friends: true, queens: true, bananas: 50 })
})
test('the end of the map leads to a place where a prize is missing', () => {
  const ponds = whole.slice(0, 4); let p = fresh(); for (const x of ponds) p = won(p, x, { misses: x.name === 'pond2' ? 1 : 0 })
  assert.equal(missingStop(p, ponds), 1); p = won(p, ponds[1]); assert.equal(missingStop(p, ponds), 0, 'nothing is missing')
  // A boss has no friends to catch, so only his queens count.
  assert.equal(missingStop(won(p, ponds[3], { caught: 0 }), ponds), 0)
})
test('each boss sets his friend free, once', () => {
  let p = fresh(); const list = [['tiny'], ['long'], ['heavy'], ['bouncy']]
  whole.filter((x) => x.boss).forEach((x, i) => { p = won(p, x); assert.deepEqual(p.monkeys, ['yaya', ...list.slice(0, i + 1).flat()]); assert.equal(won(p, x).monkeys.length, p.monkeys.length) })
})
test('the save comes back as it was', () => {
  const storage = box(), store = openStore(storage), p: Progress = { ...won(fresh(), WAY[0]), settings: { music: false, sound: true, reducedMotion: true, buttons: false } }
  store.save(p); assert.deepEqual(openStore(storage).load(), p); assert.ok(storage.getItem('monkey-getaway:v2')); assert.equal(STORAGE_KEY, 'monkey-getaway:v2')
})
test('everybody begins again, and only the switches of the first version come along', () => {
  const old = JSON.stringify({ levels: { 'pond-1': { goals: { friends: true }, bananas: 40 } }, monkeys: ['yaya', 'tiny'], monkey: 'tiny', stages: { beaver: 2 }, skill: 1, settings: { music: false, sound: false, reducedMotion: true } })
  const storage = box({ 'monkey-getaway:v1': old })
  assert.deepEqual(openStore(storage).load(), { ...fresh(), settings: { music: false, sound: false, reducedMotion: true, buttons: false } })
  assert.equal(storage.getItem('monkey-getaway:v1'), old, 'the old save stays as it is')
})
test('one broken value costs only itself', () => {
  const id = WAY[0].level.id, p = repaired({ done: { [id]: { friends: 'yes', queens: true, bananas: -5 }, x: null }, monkeys: ['tiny', 'cat', 7], monkey: 'cat', settings: { music: 0, sound: false } })
  assert.deepEqual(p.done[id], { through: true, friends: false, queens: true, bananas: 0 }); assert.deepEqual(p.monkeys, ['yaya', 'tiny']); assert.equal(p.monkey, 'yaya')
  assert.deepEqual(p.settings, { music: true, sound: false, reducedMotion: false, buttons: false })
  for (const x of [null, 3, 'x', [], { done: [] }]) assert.deepEqual(repaired(x), fresh())
})
test('to start over keeps the switches', () => {
  const p = { ...won(fresh(), WAY[0]), settings: { music: false, sound: true, reducedMotion: false, buttons: false } }; assert.deepEqual(erased(p), { ...fresh(), settings: p.settings })
})
test('whoever beat a boss before his friend was saved has the friend', () => {
  const boss = WAY.find((x) => x.boss === 'beaver')!; assert.deepEqual(repaired({ done: { [boss.level.id]: {} } }).monkeys, ['yaya', 'tiny'])
})
test('the practice comes first, and whoever is further already gets it offered once', () => {
  assert.ok(WAY[0].level.practice); assert.equal(nextStop(fresh()), 0); assert.ok(!offersPractice(fresh()), 'it is his first place anyway')
  const skips = skipped(fresh(), WAY[0].level.id); assert.equal(nextStop(skips), 1); assert.equal(openStops(skips), 2); assert.ok(!offersPractice(skips))
  // A save from before there was a practice: nothing is lost, and the way goes on where it was.
  const old = won(won(fresh(), WAY[1]), WAY[2]); assert.equal(nextStop(old), 3); assert.equal(openStops(old), 4); assert.ok(offersPractice(old)); assert.ok(!offersPractice({ ...old, offered: true }))
  assert.notEqual(missingStop(won(skips, WAY[1], { misses: 1 })), 0, 'no prize is missing in the practice')
})
test('a lost run helps the next one, and a win ends the help', () => {
  const s = createGame(WAY[1].level); s.stats.resets = 1; const { id } = s.level
  assert.deepEqual(afterRun(fresh(), s).help[id]?.lost ?? 0, 0, 'whoever only watched gets no help')
  Object.assign((s as unknown as { own: object }).own, { swipes: 9, asides: 9 })
  let p = afterRun(afterRun(fresh(), s), s); assert.equal(p.help[id].lost, 2); assert.deepEqual(repaired(JSON.parse(JSON.stringify(p))), p)
  s.phase = 'won'; p = afterRun(p, s); assert.deepEqual(p.help, {})
})
test('he goes on from his last flag, and a win or a new start takes it away', () => {
  const s = createGame(WAY[1].level), { id } = s.level, at = { flag: 0, bananas: 20, caught: 1, misses: 2, hearts: 0 }, { own } = s as unknown as { own: { at: typeof at | null } }
  own.at = at; s.stats.misses = 4; const p = afterRun(fresh(), s)
  assert.deepEqual(p.flags, { [id]: { ...at, misses: 4 } }); assert.deepEqual(repaired(JSON.parse(JSON.stringify(p))), p)
  assert.deepEqual(afterRun(p, createGame(WAY[1].level)).flags, {}, 'he began from the start')
  s.phase = 'won'; assert.deepEqual(afterRun(p, s).flags, {})
})
test('behind the last place, with every friend free, all of them dance at the first pond', () => {
  let p = fresh(); assert.equal(allFree(p), false)
  for (const stop of WAY) p = won(p, stop)
  assert.equal(allFree(p), true); assert.equal(allFree({ ...p, monkeys: ['yaya'] }), false); assert.equal(allFree(p, WAY, true), false)
  for (const monkey of MONKEYS) { const s = partyOf(LEVELS_BY_NAME.pond1, monkey); assert.equal(s.phase, 'won', monkey); assert.equal(s.rush.caught, 4); assert.equal(s.stats.misses, 0) }
})

test('a completed original save opens Bloom and keeps its prizes and crew', () => {
  let p = fresh()
  for (const stop of WAY.slice(0, 16)) p = won(p, stop)
  const old = repaired(JSON.parse(JSON.stringify(p)))
  assert.deepEqual(old.done, p.done)
  assert.deepEqual(old.monkeys, MONKEYS)
  assert.equal(nextStop(old), 16)
  assert.equal(WAY[16].level.id, 'rush-bloom-1')
  assert.equal(allFree(old), false)
  assert.deepEqual(onMap(old), { clear: 17, last: 17 })
  assert.equal(WAY.length, 101)
  for (const [i, stop] of WAY.entries()) {
    if (i < 16) continue
    assert.equal(!!stop.boss, i % 5 === 0)
    assert.equal(stop.number, i % 5)
    assert.equal(nextStop(p), i)
    p = repaired(won(p, stop))
    assert.deepEqual(p.monkeys, MONKEYS)
    assert.equal(allFree(p), i === 100)
  }
  assert.deepEqual(onMap(p), { clear: 101, last: 100 })
})
