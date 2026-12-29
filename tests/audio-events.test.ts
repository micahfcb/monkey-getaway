import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ALL, beside, KINDS, level, still } from '../src/audio/lab/script.ts'
import { TELL } from '../src/audio/events.ts'
import { actOf } from '../src/audio/boss.ts'
import { createGame, step } from '../src/sim/index.ts'
import { buildCourse } from '../src/sim/rush/course.ts'
import { midOf } from '../src/sim/rush/shape.ts'
import { person } from '../src/sim/rush/players.ts'
import type { Run } from '../src/sim/rush/run.ts'
import { WAY } from '../src/sim/rush/way.ts'
import type { GameEvent, GameState } from '../src/sim/types.ts'
import { desk, RECIPES } from './audio-help/desk.ts'

/** What one event sounds like, without the music. */
function hear(e: GameEvent, s: GameState = beside('truck', e.type.startsWith('boss') ? 'beaver' : undefined)) {
  const k = desk(); k.d.screen('play'); k.frame(s); k.hits.length = 0
  k.d.event(e, s); return k
}

test('every event of the contract is heard at once, and every sound exists', () => {
  const tried = new Set(Object.values(ALL).map((e) => e.type))
  assert.deepEqual(Object.keys(TELL).filter((t) => !tried.has(t as GameEvent['type'])), [])
  for (const [name, e] of Object.entries(ALL)) {
    const k = hear(e)
    if (name === 'won') { assert.equal(k.d.player.wanted, 'win'); continue }
    if (name === 'bossMode, chew') continue // an endless sound, tested below
    assert.ok(k.effects().length > 0, name); assert.deepEqual([...k.missing], [], name)
    assert.ok(Math.min(...k.effects().map((h) => (h.p.at ?? 0) - k.clock.t)) < 0.12, `${name} answers late`)
  }
})
test('what repeats has several takes, and a warning has only one', () => {
  const takes = (n: string) => RECIPES.find((r) => r.name === n)!.takes ?? 1
  for (const n of ['release', 'takeoff', 'grab.clean', 'grab.rough', 'eat', 'bump']) assert.ok(takes(n) >= 4, n)
  for (const n of ['splash', 'catch', 'truck.land', 'ui.tap', 'peel.none']) assert.ok(takes(n) >= 3, n)
  for (const k of KINDS) assert.equal(takes(`${k}.warn`), 1)
})
test('each clean grab in a row is higher, a rough one sings no note, and a fall begins again', () => {
  const k = desk(), s = beside('truck'), note = () => k.effects().filter((h) => h.name.startsWith('marimba')).map((h) => h.p.note!)[0]
  k.d.screen('play'); k.frame(s)
  const grab = (clean = true) => { k.hits.length = 0; k.clock.t += 3; k.d.event({ type: 'grab', vine: 1, clean }, s); return note() }
  const row = [grab(), grab(), grab()]
  assert.ok(row[0] < row[1] && row[1] < row[2], String(row))
  assert.equal(grab(false), undefined); assert.ok(grab() > row[2])
  k.d.event({ type: 'fall', seen: true }, s); assert.equal(grab(), row[0])
})
test('a warning ends when the danger begins', () => {
  for (const kind of KINDS) {
    const s = beside(kind), k = desk(); k.d.screen('play'); k.frame(s); k.d.event({ type: 'sign', hazard: 0 }, s)
    const cue = k.named(`${kind}.warn`)[0]; assert.equal(cue.p.group, 'danger')
    assert.ok(Math.abs(cue.voice!.end - k.clock.t - s.level.hazards[0].sign) < 0.12, `${kind} ${cue.voice!.end - k.clock.t}`)
  }
})
test('a danger far away does not shout, and one that is over is silent', () => {
  const s = beside('truck'), z = s.level.hazards[0].from.z, at = (from: number) => { s.monkey.pos.z = z + from; return hear({ type: 'sign', hazard: 0 }, s).named('truck.warn')[0]?.p.group }
  assert.equal(at(-6), 'danger'); assert.equal(at(-14), 'others'); assert.equal(at(-40), undefined); assert.equal(at(14), undefined)
})
test('the queen has a tune of her own, and only her catch plays it', () => {
  const tune = (e: GameEvent) => hear(e).effects().filter((h) => h.name.startsWith('flute')).length
  assert.equal(tune({ type: 'catch' }), 4); assert.equal(tune({ type: 'splash', pos: { x: 0, y: 0, z: 0 }, water: true }), 0)
})
test('the last of the four friends is heard once', () => {
  const k = desk(), s = createGame(WAY[0].level); k.d.screen('play'); s.rush!.caught = 3; k.frame(s); assert.equal(k.named('goal').length, 0); s.rush!.caught = 4
  for (let i = 0; i < 30; i++) k.frame(s)
  assert.equal(k.named('goal').length, 1)
})
test('a boss sounds like what he does', () => {
  assert.equal(actOf('beaver', 'chewLog').bed, 'beaver.gnaw'); assert.equal(actOf('beaver', 'dizzy').bed, 'beaver.dizzy')
  const s = beside('truck', 'beaver'), k = desk(); s.boss!.mode = 'chew'; k.d.screen('play'); k.frame(s)
  assert.ok(k.beds.get('beaver.gnaw')!.gain > 0); assert.equal(k.d.player.wanted, 'beaver')
  s.boss!.mode = 'run'; for (let i = 0; i < 7; i++) k.frame(s)
  assert.equal(k.beds.get('beaver.gnaw')!.gain, 0); assert.ok(k.beds.get('beaver.run')!.gain > 0)
})
test('screens change the music, a pause keeps it, and nothing of the game sounds in a menu', () => {
  const k = desk(), s = still(level('river', [])), want = () => k.d.player.wanted
  k.d.screen('title'); assert.equal(want(), 'title'); k.d.screen('map'); assert.equal(want(), 'map')
  k.frame(s, [{ type: 'leap' }]); assert.equal(k.named('release').length, 0)
  k.d.screen('play'); k.frame(s); assert.equal(want(), 'river')
  k.d.screen('pause'); assert.equal(want(), 'river'); k.d.event({ type: 'leap' }, s); assert.equal(k.named('release').length, 0)
  k.d.screen('play'); assert.equal(want(), 'river'); k.d.event({ type: 'won' }, s); k.d.screen('result'); assert.equal(want(), 'win')
  for (let i = 0; i < 480; i++) k.frame(null)
  assert.equal(want(), 'after')
})
test('the same level again begins again with its music', () => {
  const k = desk(), l = level('pond', []), s = still(l); k.d.screen('play'); s.time = 40; k.frame(s); k.d.event({ type: 'won' }, s); k.d.screen('result')
  k.d.screen('play'); k.frame(still(l)); assert.equal(k.d.player.wanted, 'pond')
})
test('a boss has a silence, a voice, and then his music', () => {
  const s = still(level('pond', [], 14, 'beaver')), boss = s.boss, k = desk(); s.boss = null; k.d.screen('play'); for (let i = 0; i < 120; i++) k.frame(s)
  assert.equal(k.d.player.playing, 'pond'); s.boss = boss; s.phase = 'bossIntro'; k.hits.length = 0; for (let i = 0; i < 90; i++) k.frame(s)
  assert.equal(k.named('beaver.hello').length, 1); assert.notEqual(k.d.player.playing, 'pond'); for (let i = 0; i < 90; i++) k.frame(s)
  assert.equal(k.d.player.playing, 'beaver')
})
test('whole levels never use more than 24 voices, and warnings leave room for the music', () => {
  const runs = WAY.map(({ level }) => () => { const s = createGame(level), act = person(0.6, 0.1, 5, { knows: true }); return { s, go: () => step(s, act(s as Run, 1 / 60)) } })
  for (const make of runs) {
    const k = desk(), { s, go } = make(); k.d.screen('play'); for (let i = 0; i < 70 * 60; i++) k.frame(s, go())
    assert.ok(k.d.voices.most <= 24, String(k.d.voices.most)); assert.deepEqual([...k.missing], [])
    let loud = 0; for (const h of k.hits) if (h.p.group === 'danger') loud += 1.5
    assert.ok(loud / 70 < 0.5, `${s.level.id}: ${loud} s of 70 are loud warnings`)
  }
})

test('a harmless deflection sounds like a bounce and preserves the clean grab chain', () => {
  const k = desk(), s = createGame(WAY[1].level, 'heavy')
  k.d.screen('play')
  s.rush!.free = true
  const grab = () => {
    k.hits.length = 0
    k.d.event({ type: 'grab', vine: 0, clean: true }, s)
    return k.named('marimba')[0].p.note!
  }
  const before = grab()
  k.d.event({ type: 'bump', hazard: 1 }, s)
  assert.equal(k.named('ball.land').length, 1)
  assert.equal(k.named('me.oof').length, 0)
  assert.ok(grab() > before)
  s.rush!.free = false
  k.d.event({ type: 'bump', hazard: 1 }, s)
  assert.equal(k.named('me.oof').length, 1)
  assert.equal(grab(), before)
})

function approach(sign: string) {
  const level = buildCourse('test', ['.....', '.....', '.....', '.....', '..' + sign + '..', '.....'].join('\n'), 3)
  const s = createGame(level), k = desk()
  k.d.screen('play')
  s.phase = 'swing'
  s.rush!.speed = 9
  s.rush!.z = midOf(4) - 18
  return { k, s, r: s.rush! }
}

test('oncoming threats give one early mono cue for their height, even beyond sound range', () => {
  for (const [sign, name] of [['U', 'over'], ['D', 'under'], ['B', 'across'], ['j', 'over'], ['w', 'across']]) {
    const { k, s, r } = approach(sign)
    r.z -= 4
    k.frame(s)
    assert.equal(k.named('path.').length, 0)
    r.z += 4
    for (let i = 0; i < 100; i++) k.frame(s)
    const hits = k.named('path.')
    assert.equal(hits.length, 1)
    assert.equal(hits[0].name, 'path.' + name)
    assert.equal(hits[0].p.group, 'danger')
    assert.equal(hits[0].p.take, 0)
    assert.equal(hits[0].p.pan, undefined)
  }
})

test('warnings respect the current lane, opened gates and learned moves', () => {
  const { k, s, r } = approach('U')
  r.gadget = { chapter: 'bloom', row: 3, path: 2, target: 4 }
  k.d.update(s)
  r.gadget = undefined
  r.path = 3
  k.d.update(s)
  r.path = 2
  r.free = false
  k.d.update(s)
  assert.equal(k.named('path.').length, 0)
  r.free = true
  s.level.moves = ['left', 'right']
  k.d.update(s)
  assert.equal(k.named('path.across').length, 1)
  const voice = k.named('path.across')[0].voice!
  k.d.screen('pause')
  assert.ok(voice.end - k.clock.t < 0.06)
})

test('changing lanes corrects the warning only when the same row needs a different move', () => {
  const level = WAY.find(({ level }) => level.id === 'rush-lantern-3')!.level
  const row = 9, k = desk(), state = createGame(level), r = state.rush!
  assert.equal(level.course!.rows[row].signs.join(''), 'DUUUD')
  k.d.screen('play')
  state.phase = 'swing'
  r.speed = 8
  const listen = (time: number, lane: number, distance: number) => {
    k.clock.t = time
    r.path = lane
    r.z = midOf(row) - distance
    k.d.update(state)
    return k.named('path.').map(hit => hit.name)
  }
  assert.deepEqual(listen(0, 0, 16), ['path.under'])
  assert.deepEqual(listen(0.5, 1, 12), ['path.under'])
  assert.deepEqual(listen(1.2, 1, 5), ['path.under', 'path.over'])
  assert.deepEqual(listen(2.4, 2, 4), ['path.under', 'path.over'])
})
