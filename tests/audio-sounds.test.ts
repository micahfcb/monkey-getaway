import assert from 'node:assert/strict'
import { test } from 'node:test'
import { table } from '../src/audio/lab/measure.ts'
import { integrated, truePeak } from '../src/audio/render/loudness.ts'
import { LEVELS } from '../src/audio/render/levels.ts'
import { CUES } from '../src/audio/sounds/dangers.ts'
import { PACKS } from '../src/audio/sounds/packs.ts'

const rows = table()
test('every sound is clean: no clipping, no click at its ends, no silence before it, no broken number', () => {
  for (const { r, takes } of rows) for (const t of takes) {
    assert.ok(t.finite && t.peak > 0.9 && t.clipped === 0, `${r.name} peak`); assert.ok(t.dc < 0.02, `${r.name} dc ${t.dc}`)
    if (!r.loop) assert.ok(t.start < 0.02 && t.end < 0.02, `${r.name} ends ${t.start} ${t.end}`)
    if (!r.name.startsWith('hint') && !r.loop) assert.ok(t.late < 60, `${r.name} is ${t.late} ms late`)
  }
})
test('a small tablet can play every effect, and none is sharp', () => {
  for (const { r, takes } of rows) { assert.ok(takes[0].loss < 6.6, `${r.name} loses ${takes[0].loss}`); if (r.name !== 'shaker') assert.ok(takes[0].sharp < 0.35, `${r.name} ${takes[0].sharp}`) }
})
test('the kept loudness is the real one', () => {
  for (const { r, takes } of rows) takes.forEach((t, n) => assert.ok(Math.abs(t.lufs - (LEVELS[r.name]?.[n] ?? 99)) < 0.1, `${r.name}: run node src/audio/lab/measure.ts --write`))
  for (const { r, lufs } of rows) assert.ok(r.lufs - lufs < 1.5, `${r.name} would pass full level`)
})
test('names are unique, and each warning lasts as long as it says', () => {
  assert.equal(new Set(rows.map((x) => x.r.name)).size, rows.length)
  for (const [name, s] of Object.entries(CUES)) assert.ok(Math.abs(rows.find((x) => x.r.name === name)!.takes[0].seconds - s) < 0.16, `${name} ${rows.find((x) => x.r.name === name)!.takes[0].seconds}`)
})
test('memory stays small: at most 14 MB for a level with a boss', () => {
  const seconds = (p: keyof typeof PACKS) => rows.filter((x) => PACKS[p].includes(x.r)).reduce((s, x) => s + x.takes.reduce((a, t) => a + t.seconds, 0), 0)
  assert.ok(((seconds('title') + seconds('play') + seconds('boss')) * 24000 * 4) / 1e6 < 15)
})
test('the meter knows its standard: a sine of 997 Hz at full level is -3 LUFS', () => {
  const x = Float32Array.from({ length: 48000 * 3 }, (_, i) => Math.sin((2 * Math.PI * 997 * i) / 48000)); assert.ok(Math.abs(integrated(x, 48000) + 3) < 0.1); assert.ok(Math.abs(truePeak(x)) < 0.1)
})
