import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { moveAt, SEEN, type Move, type Place } from '../src/ui/rush/moves.ts'
import { unitsFor } from '../src/ui/size.ts'

/** The places of the buttons, read from the style sheet itself. */
const css = readFileSync('src/ui/rush/rush.css', 'utf8'), wide = Number(css.match(/\.move \{.*?width: calc\(var\(--u\) \* ([\d.]+)\)/)![1])
const placesOn = (w: number, h: number, fine = false): Place[] => (['left', 'right', 'up', 'down'] as Move[]).map((move) => {
  const [, side, x, y] = css.match(new RegExp(`data-move="${move}"\\] \\{ (left|right): calc\\(var\\(--u\\) \\* ([\\d.]+).*?bottom: calc\\(var\\(--u\\) \\* ([\\d.]+)`))!, u = unitsFor(w, h, fine).hand, half = wide / 2
  return { move, x: side === 'left' ? (Number(x) + half) * u : w - (Number(x) + half) * u, y: h - (Number(y) + half) * u, r: half * u * SEEN }
})
const SCREENS: [string, number, number, boolean][] = [['8 inch tablet', 960, 600, false], ['10 inch tablet', 1280, 800, false], ['phone', 844, 390, true], ['small phone', 667, 375, true], ['large tablet', 1180, 820, true]]

for (const [name, w, h, fine] of SCREENS) test(`the four buttons: ${name}`, () => {
  const places = placesOn(w, h, fine)
  for (const p of places) {
    assert.ok(p.r * 2 >= 96 || w < 900, `${p.move} is ${p.r * 2} px`)
    assert.ok(p.y - p.r > 0 && p.y + p.r < h && p.x - p.r > 0 && p.x + p.r < w, `${p.move} is in the picture`)
    assert.ok(w < 900 || p.x + p.r < w / 3 || p.x - p.r > (w * 2) / 3, `${p.move} leaves the middle third free`)
    assert.equal(moveAt(p.x, p.y, places), p.move)
    for (const q of places) if (q !== p) assert.ok(Math.hypot(p.x - q.x, p.y - q.y) > p.r + q.r, `${p.move} and ${q.move} do not touch`)
  }
  // Between two neighbors there is no hole, and the nearer one gets the touch.
  for (const [a, b] of [[0, 1], [2, 3]]) for (let t = 0; t <= 1; t += 0.05) {
    if (Math.abs(t - 0.5) < 0.01) continue
    const p = places[a], q = places[b]; assert.equal(moveAt(p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, places), t < 0.5 ? p.move : q.move)
  }
  assert.equal(moveAt(w / 2, h * 0.75, places), null, 'the middle belongs to the flicks')
})
