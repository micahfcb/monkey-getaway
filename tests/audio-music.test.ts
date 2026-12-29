import { islands } from "../src/audio/music/islands.ts"
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BOSS_MUSIC } from '../src/audio/music/bosses.ts'
import { SWING } from '../src/audio/music/motif.ts'
import { after, dance, map, title, win } from '../src/audio/music/pieces.ts'
import { PLACES } from '../src/audio/music/places.ts'
import { calm, chord, type Bar, type Mood, type Score } from '../src/audio/music/score.ts'
import { RECIPES } from './audio-help/desk.ts'

const ALL: Score[] = [...Object.values(islands), title, map, dance, win, after, ...Object.values(PLACES), BOSS_MUSIC.beaver, BOSS_MUSIC.loop]
const zones = (inst: string) => RECIPES.filter((r) => r.name.startsWith(`${inst}.`) && r.note !== undefined).map((r) => r.note!)
const bars = (s: Score, mood: Mood): Bar[] => s.phrases.flatMap((phrase) => Array.from({ length: phrase.bars }, (_, n) => { const names = phrase.chords[n % phrase.chords.length].split(' '); return { chords: names.map((c, i) => ({ beat: (i * 4) / names.length, len: 4 / names.length, chord: chord(c) })), phrase, beats: 4, n, nth: 0, mood, random: () => 0.05 } }))
const moods: Mood[] = [calm(), { ...calm(), progress: 1, danger: 1, stage: 3 }, { ...calm(), hidden: true }, { ...calm(), stage: 2, open: true }]
const heardIn = (s: Score, m: Mood) => s.layers.filter((l) => (l.on ? l.on(m) : 1) > 0)

test('every phrase is as long as its chords and its tunes', () => {
  for (const s of ALL) for (const p of s.phrases) {
    assert.equal(p.bars % p.chords.length, 0, s.id)
    for (const [name, t] of Object.entries(p.tunes ?? {})) for (const n of t) assert.ok(n.beat + n.len <= p.bars * 4 + 1e-6, `${s.id} ${name}`)
  }
})
test('every tune has somebody who plays it', () => {
  for (const s of ALL) for (const p of s.phrases) for (const [name, t] of Object.entries(p.tunes ?? {})) {
    const first = t[0], bar = bars(s, calm()).find((b) => b.phrase === p && b.n === Math.floor(first.beat / 4))!
    assert.ok(s.layers.some((l) => (!p.rest || l.rest) && l.lead !== undefined ? l.play(bar).some((n) => Math.abs(n.beat - (first.beat % 4)) < 1e-6 && (n.midi - first.midi) % 12 === 0) : l.play(bar).some((n) => n.midi === first.midi)), `${s.id} ${name}`)
  }
})
test('instruments exist, and no note is bent far from its recording', () => {
  for (const s of ALL) for (const m of moods) for (const bar of bars(s, m)) for (const l of s.layers) for (const inst of [l.inst].flat()) {
    if (l.drum) { assert.ok(RECIPES.some((r) => r.name === inst), inst); continue }
    const z = zones(inst), key = typeof s.key === 'number' ? s.key : s.key(m); assert.ok(z.length, inst)
    for (const n of l.play(bar)) { const off = Math.min(...z.map((x) => Math.abs(x - n.midi - key))); assert.ok(off <= 9, `${s.id} ${inst} ${n.midi + key} is ${off} away`) }
  }
})
test('strong and long notes of the tunes belong to the chord', () => {
  for (const s of ALL) for (const p of s.phrases) for (const [name, t] of Object.entries(p.tunes ?? {})) {
    let good = 0, all = 0
    for (const n of t) { const names = p.chords[Math.floor(n.beat / 4) % p.chords.length].split(' '), c = chord(names[Math.floor(((n.beat % 4) / 4) * names.length)]); all += n.len; if (c.tones.some((x) => (x - n.midi) % 12 === 0)) good += n.len }
    assert.ok(good / all > 0.6, `${s.id} ${name}: ${(good / all).toFixed(2)}`)
  }
})
test('the way brings the band, hiding sends most of it away, and the evening is slower', () => {
  for (const s of Object.values(PLACES)) {
    const at = (progress: number, hidden = false) => heardIn(s, { ...calm(), progress, hidden }).length
    assert.ok(at(0) < at(0.4) && at(0.4) < at(1), s.id); assert.ok(at(0.5, true) < at(0.5), s.id); assert.ok(at(0.5, true) >= 3, s.id)
    assert.ok(s.phrases.some((p) => p.rest), `${s.id} never rests`)
  }
  const bpm = (s: Score) => s.bpm as number; for (const s of [PLACES.river, PLACES.ocean, PLACES.volcano]) assert.ok(bpm(s) < bpm(PLACES.pond))
})
test('each stage of the beaver brings more hands and is not slower', () => {
  const s = BOSS_MUSIC.beaver, at = (stage: number) => ({ n: heardIn(s, { ...calm(), stage }).length, bpm: (s.bpm as (m: Mood) => number)({ ...calm(), stage }) })
  assert.ok(at(1).n < at(2).n && at(2).n < at(3).n); assert.ok(at(1).bpm <= at(2).bpm && at(2).bpm < at(3).bpm)
})
test('all four places sing the motif', () => {
  for (const s of Object.values(PLACES)) assert.ok(s.phrases.some((p) => Object.values(p.tunes ?? {}).some((t) => SWING.slice(0, 6).every((n, i) => t[i]?.midi === n.midi))), s.id)
})
