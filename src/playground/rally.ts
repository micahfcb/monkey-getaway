import type { Move } from '../sim/types.ts'

export const tiles = ['banana', 'star', 'cap', 'bee', 'empty'] as const
export type Tile = typeof tiles[number]
export const titles = ['Honey Hills', 'Peach Pier', 'Star Lagoon']
export const rows = 9
export const lanes = 3
export const key = 'monkey-getaway:playground'
export type Track = Tile[]
export type Book = (Track | null)[]
const legend: Record<string, Tile> = { b: 'banana', s: 'star', n: 'bee', c: 'cap', '.': 'empty' }
export const courses: Track[] = [
  '.b. b.. b.c .sb c.b .b. .cb b.c ..s',
  '.s. cbb sn. .cb bbc .n. .bs nc. s.b',
  'b.b nsc bcc .nb cns snc bcs nnb csc',
].map(s => s.replaceAll(' ', '').split('').map(x => legend[x]))

const pointsFor = (tile:Tile) => tile === 'star' ? 3 : tile === 'empty' ? 0 : 1

/** One pickup per row. Allow missed rows, and leave a drawing with no choices as a free ride. */
export function targetFor(track:Track) {
  let possible = 0, automatic = 0
  for (let i = 0; i < track.length; i += lanes) {
    possible += Math.max(...track.slice(i,i+lanes).map(pointsFor))
    const center = track[i+1]
    if (center === 'star' || center === 'banana') automatic += pointsFor(center)
  }
  return possible > automatic ? Math.max(automatic+1, Math.ceil(possible*.7)) : 0
}

export function loadBook(): Book {
  let saved: unknown
  try { saved = JSON.parse(localStorage.getItem(key) ?? 'null') } catch { /* Private browsing. */ }
  return courses.map((_, i) => {
    const cells = Array.isArray(saved) ? saved[i] : null
    return Array.isArray(cells) && cells.length === rows * lanes && cells.every(x => tiles.includes(x)) ? cells : null
  })
}
export function saveBook(book: Book) {
  try { localStorage.setItem(key, JSON.stringify(book)); return true } catch { return false }
}

export function start() {
  return {
    lane: 1, x: 1, distance: 0, next: 0, fruit: 0, elapsed: 0,
    pending: 0, missed: null as 'cap' | 'bee' | null,
    action: 'up' as 'up'|'down', air: 0, boost: 0, bump: 0, pop: 0, points: 0, finished: false,
  }
}
export type Driver = ReturnType<typeof start>

export function steer(d: Driver, move: Move) {
  if (d.finished) return
  if (move === 'left' || move === 'right') d.lane = Math.max(0, Math.min(2, d.lane + (move === 'left' ? -1 : 1)))
  else { d.action = move; d.air = 1.2 }
}

// Distance in rows. The boost lasts less than one row, including on adjacent stars.
// A move counts on press, even while the kart is still leaning across to the next ribbon.
export const finish = rows + .7
// Both players spend exactly the same time boosted, even when the tablet drops a frame.
const tick = 1 / 60
export function advance(d: Driver, track: Track, dt: number) {
  if (d.finished) return
  d.pending += dt
  let event
  while (d.pending + 1e-10 >= tick && !d.finished) {
    d.pending -= tick
    event = advanceTick(d,track,tick) ?? event
  }
  return event
}

function advanceTick(d: Driver, track: Track, dt: number) {
  if (d.finished) return
  const speed = (d.bump > 0 ? .22 : d.boost > 0 ? 1.48 : 1) / 2.85
  d.x += Math.sign(d.lane - d.x) * Math.min(Math.abs(d.lane - d.x), dt * 6)
  const step = Math.min(dt, (finish - d.distance) / speed)
  d.distance = Math.min(finish, d.distance + step * speed)
  d.elapsed += step
  d.finished = d.distance >= finish
  d.bump = Math.max(0, d.bump - dt)
  d.boost = Math.max(0, d.boost - dt)
  d.air = Math.max(0, d.air - dt)
  d.pop = Math.max(0, d.pop - dt)
  if (d.next === rows || d.distance < d.next + 1) return
  const tile = track[d.next * lanes + d.lane]
  const obstacle = tile === 'cap' || tile === 'bee'
  const dodge = d.air > 0 && d.action === (tile === 'cap' ? 'up' : 'down')
  // Give a late jump, slide or lane change 300 ms. No crash ever ends the race.
  if (obstacle && !dodge && d.distance < d.next + 1 + .3 / 2.85) return
  d.next++
  if (tile === 'empty') return
  if (obstacle && !dodge) {
    d.missed = tile
    d.bump = .9
    return 'bump'
  }
  d.points = pointsFor(tile)
  d.fruit += d.points
  d.boost = tile === 'star' ? 1.4 : .65
  d.pop = .72
  return 'prize'
}

export function keyMove(key: string, count: number): [number, Move] | undefined {
  const arrows = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(key)
  const index = arrows < 0 ? ['a','d','w','s'].indexOf(key.toLowerCase()) : arrows
  if (index !== -1) return [arrows >= 0 ? count - 1 : 0, (['left','right','up','down'] as const)[index]]
}

export function swipe(dx: number, dy: number, short=false): Move | undefined {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < (short ? 12 : 17)) return
  return Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'right' : 'left' : dy > 0 ? 'down' : 'up'
}

export function winner(drivers: Driver[]) {
  const [a, b] = drivers
  if (!b) return 0
  if (a.elapsed.toFixed(2) !== b.elapsed.toFixed(2)) return +(b.elapsed < a.elapsed)
  return a.fruit === b.fruit ? -1 : +(b.fruit > a.fruit)
}
