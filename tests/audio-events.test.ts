import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ALL, beside, KINDS, level, still, Walk } from '../src/audio/lab/script.ts'
import { TELL } from '../src/audio/events.ts'
import { actOf } from '../src/audio/boss.ts'
import { createGame, LEVELS, step } from '../src/sim/index.ts'
import { createPlayer } from '../src/sim/players/hands.ts'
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
  for (const n of ['release', 'takeoff', 'grab.clean', 'grab.rough', 'eat', 'throw', 'bump', 'pull.stitch']) assert.ok(takes(n) >= 4, n)
  for (const n of ['pull.start', 'splash', 'catch', 'slip', 'truck.land', 'ui.tap', 'peel.none']) assert.ok(takes(n) >= 3, n)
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
test('a stronger pull lets go louder and higher', () => {
  const play = (power: number) => hear({ type: 'release', power }).named('release')[0].p
  const real = Math.random; Math.random = () => 0.5
  try { assert.ok(play(1).gain! > play(0.4).gain! * 1.2 && play(1).rate! > play(0.4).rate! * 1.1) } finally { Math.random = real }
})
test('the pull sounds tighter and tighter, knocks once when it is far enough, and stops with the finger', () => {
  const k = desk(), s = still(level('pond', [])); k.d.screen('play'); k.frame(s)
  s.phase = 'pull'; const rates: number[] = []
  for (let i = 0; i <= 60; i++) { s.aim.pull = i / 60; s.aim.ready = s.aim.pull > 0.35; k.frame(s); rates.push(k.beds.get('pull.bed')!.rate) }
  assert.ok(rates[60] > rates[0] * 1.5); assert.equal(k.named('pull.ready').length, 1); assert.ok(k.named('pull.stitch').length >= 5)
  s.phase = 'hang'; for (let i = 0; i < 6; i++) k.frame(s)
  assert.equal(k.beds.get('pull.bed')!.gain, 0)
})
test('a warning ends when the danger begins, and a peel silences it', () => {
  for (const kind of KINDS) {
    const s = beside(kind), k = desk(); k.d.screen('play'); k.frame(s); k.d.event({ type: 'sign', hazard: 0 }, s)
    const cue = k.named(`${kind}.warn`)[0]; assert.equal(cue.p.group, 'danger')
    assert.ok(Math.abs(cue.voice!.end - k.clock.t - s.level.hazards[0].sign) < 0.12, `${kind} ${cue.voice!.end - k.clock.t}`)
    k.d.event({ type: 'slip', hazard: 0 }, s); assert.ok(cue.voice!.end - k.clock.t < 0.1, kind)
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
test('flowers open upward and shut downward', () => {
  const notes = (sees: boolean) => hear({ type: 'sight', sees }).effects().filter((h) => h.name.startsWith('flute')).map((h) => h.p.note!)
  const [a, b] = notes(true), [c, d] = notes(false); assert.ok(b > a && d < c)
})
test('a picture goal is heard once', () => {
  const k = desk(), s = still(level('pond', [])); k.d.screen('play'); k.frame(s); s.goals.bananas = true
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
  k.frame(s, [{ type: 'throw' }]); assert.equal(k.named('throw').length, 0)
  k.d.screen('play'); k.frame(s); assert.equal(want(), 'river')
  k.d.screen('pause'); assert.equal(want(), 'river'); k.d.event({ type: 'throw' }, s); assert.equal(k.named('throw').length, 0)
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
  const runs = [...(['pond', 'river', 'ocean', 'volcano'] as const).map((p) => () => { const w = new Walk(level(p, ['truck', 'jeep', 'pig', 'trex'])); return { s: w.state, go: () => w.step(1 / 60) } }),
    ...LEVELS.slice(0, 3).map((l) => () => { const s = createGame(l), act = createPlayer('beginner', 5); return { s, go: () => step(s, act(s)) } })]
  for (const make of runs) {
    const k = desk(), { s, go } = make(); k.d.screen('play'); for (let i = 0; i < 70 * 60; i++) k.frame(s, go())
    assert.ok(k.d.voices.most <= 24, String(k.d.voices.most)); assert.deepEqual([...k.missing], [])
    let loud = 0; for (const h of k.hits) if (h.p.group === 'danger') loud += 1.5
    assert.ok(loud / 70 < 0.5, `${s.level.id}: ${loud} s of 70 are loud warnings`)
  }
})
