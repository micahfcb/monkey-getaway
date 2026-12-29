import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { buttonAt, moveAt, SEEN, type Move, type Place } from '../src/ui/rush/moves.ts'
import { unitsFor } from '../src/ui/size.ts'

/** The places of the buttons, read from the style sheet itself. */
const css = readFileSync('src/ui/rush/rush.css', 'utf8'), ALL: Move[] = ['left', 'right', 'up', 'down']
const placesOn = (w: number, h: number, fine = false): Place[] => ALL.map((move) => {
  const [, wide, side, x, y] = css.match(new RegExp(`data-move="${move}"\\] \\{ width: calc\\(var\\(--u\\) \\* ([\\d.]+)\\); (left|right): calc\\(var\\(--u\\) \\* ([\\d.]+).*?bottom: calc\\(var\\(--u\\) \\* ([\\d.]+)`))!, u = unitsFor(w, h, fine).hand, half = Number(wide) / 2
  return { move, x: side === 'left' ? (Number(x) + half) * u : w - (Number(x) + half) * u, y: h - (Number(y) + half) * u, r: half * u * SEEN }
})
const SCREENS: [string, number, number, boolean][] = [['8 inch tablet', 960, 600, false], ['10 inch tablet', 1280, 800, true], ['phone', 844, 390, true], ['small phone', 667, 375, true], ['large tablet', 1180, 820, true]]

for (const [name, w, h, fine] of SCREENS) test(`the buttons: ${name}`, () => {
  const places = placesOn(w, h, fine), [left, right, up, down] = places
  for (const p of places) {
    assert.ok(p.y - p.r > 0 && p.y + p.r < h && p.x - p.r > 0 && p.x + p.r < w, `${p.move} is in the picture`)
    assert.ok(p.x + p.r < w / 3 || p.x - p.r > (w * 2) / 3, `${p.move} leaves the middle third free`)
    assert.equal(moveAt(p.x, p.y, places, w, h), p.move)
    for (const q of places) if (q !== p) assert.ok(Math.hypot(p.x - q.x, p.y - q.y) > p.r + q.r, `${p.move} and ${q.move} do not touch`)
  }
  assert.ok(left.x < w / 2 && down.x < w / 2 && right.x > w / 2 && up.x > w / 2, 'left and down for the left thumb, right and up for the right thumb')
  if (w >= 900) for (const p of [left, right]) assert.ok(p.r * 2 >= 150, `${p.move} is ${p.r * 2} px`)
  for (const [a, b] of [[left, down], [right, up]]) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) <= (w > 960 ? 180 : 170), 'the thumb rolls from one to the other')
  // Beside every button the lower half of a side is that side. The upper half and the middle belong to the flicks.
  assert.equal(moveAt(w * 0.38, h * 0.97, places, w, h), 'left'); assert.equal(moveAt(2, h * 0.99, places, w, h), 'left'); assert.equal(moveAt(w * 0.62, h * 0.97, places, w, h), 'right')
  assert.equal(moveAt(w / 2, h * 0.75, places, w, h), null); assert.equal(moveAt(w * 0.3, h * 0.2, places, w, h), null)
  // A near miss of up or down is still that button, also where it lies in the lower half.
  assert.equal(moveAt(up.x + up.r * 1.2, up.y, places, w, h), 'up'); assert.equal(moveAt(down.x - down.r * 1.2, down.y, places, w, h), 'down')
  // Before a move is taught, its place belongs to the side.
  assert.equal(moveAt(up.x, h * 0.55, [left, right], w, h), 'right'); assert.equal(moveAt(w * 0.1, h * 0.9, [right], w, h), null)
  assert.equal(buttonAt(left.x + left.r * 1.1, left.y, places, 0), null, 'a slide needs the button itself')
})
