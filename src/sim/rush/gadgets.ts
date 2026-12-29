/** Toys on the second trip. Even when a toy is missed, the ordinary path
 * through each row is checked by check.ts and stays open. */
import { smooth } from '../math.ts'
import type { GameEvent, RushState, Vec3 } from '../types.ts'
import type { Chapter } from './chapters.ts'
import type { Run } from './run.ts'
import { midOf, xOf } from './shape.ts'
import { PATHS } from './tuning.ts'

export type Switch = { row: number; lanes: number[]; target: number; push?: -1 | 1; flow?: -1 | 1 }
export type Gadgets = { chapter: Chapter; switches: (Switch | undefined)[]; hidden?: Map<Vec3, { row: number; path: number }> }
/** Replace on change. The picture takes a shallow copy between steps. */
export type Active = Readonly<{
  chapter: Chapter; row: number; path: number; target: number
  flow?: -1 | 1; push?: -1 | 1
  echo?: 'leap' | 'slide'
}>

export function revealed(gadgets: Gadgets | undefined, r: RushState, fruit: Vec3): boolean {
  const light = gadgets?.hidden?.get(fruit)
  return !light || (r.gadget?.row === light.row && r.gadget.path === light.path)
}

/** Never edit rows shared by other runs. The hint, collision check and
 * rendered obstacle all see the same gate, including after a rescue. */
export function opened(r: RushState, row: number, path: number): boolean {
  const g = r.gadget
  if (g?.target !== row) return false
  switch (g.chapter) {
    case 'frost': return true
    case 'bloom': return g.path === path
    case 'dino': return Math.abs(r.path - path) <= 1
    case 'egypt': return Math.abs(g.path - path) <= 1
    case 'robot': return (path - g.path) % 2 === 0
    case 'ghost': return path === 4 - g.path
    default: return false
  }
}

/** At a pad, the arrow of a belt can move him, or a drum can play back a
 * saved move. Neither counts as the player's own swipe for help or flags. */
export function touchToy(s: Run, before: number, events: GameEvent[]): 'leap' | 'slide' | undefined {
  const { rush: r, own } = s
  const { chapter, switches } = s.level.course!.gadgets!
  const current = r.gadget
  if (current) {
    const left = midOf(current.target) - r.z
    const drop = r.move === 'slide' && (chapter === 'lantern' || chapter === 'storm' || chapter === 'candy')
    const escape = chapter === 'whale' && (current.flow === 1 ? r.move === 'slide' : r.move === 'leap')
    if (left < -2 || drop || escape) r.gadget = undefined
    else if (chapter === 'storm' && current.push) {
      // An unsteered funnel drifts a lane on each revolution. A swipe
      // takes the reins for the rest of the flight.
      const travelled = r.z - midOf(current.row)
      for (const turn of [0.4, 2.4]) {
        const at = turn * PATHS.row
        if (left < PATHS.row || travelled < at || before >= midOf(current.row) + at) continue
        const next = r.path + current.push
        if (next < 0 || next >= PATHS.most) continue
        own.from = r.side
        own.over = 0
        r.path = next
      }
    }
    else if (current.echo && left <= r.speed * 0.37) {
      // A fresh swipe wins over the echo. Moving aside also leaves the drum track.
      r.gadget = undefined
      if (current.path === r.path && r.move === 'swing' && own.keep === null) {
        events.push({ type: 'gadget', chapter })
        return current.echo
      }
    }
  }
  const row = Math.floor(r.z / PATHS.row), pad = switches[row]
  if (!pad || !pad.lanes.includes(r.path) || r.gadget?.row === row) return
  const distance = r.z - midOf(row)
  if (chapter === 'frost') {
    // Cut across the line of facets, including either rim of it.
    if (Math.abs(distance) > 2.1 || r.clock - own.left.time > 0.72) return
  } else if (distance < 0 || before >= midOf(row)) return
  const path = r.path
  let echo: Active['echo']
  switch (chapter) {
    case 'egypt':
      if (r.move === 'leap') return
      break
    case 'candy':
    case 'storm':
      if (r.move === 'slide') return
      break
    case 'honey':
      if (r.move === 'swing') return
      echo = r.move
      break
    case 'lantern':
      if (r.move === 'slide') return
      break
    case 'ember':
      if (!pad.push || r.move === 'leap' || own.over < 0.2) return
      own.from = r.side
      own.over = 0
      r.path += pad.push
      break
  }
  r.gadget = { chapter, row, path, target: pad.target, echo, push: pad.push, flow: pad.flow }
  events.push({ type: 'gadget', chapter })
}

/** Pick up a balloon to float until the next obstacle. Down lets go early. */
export function balloon(r: RushState): number {
  const g = r.gadget
  if (g?.chapter !== 'lantern') return 0
  const k = Math.min(1, Math.max(0, (r.z - midOf(g.row)) / 3), Math.max(0, (midOf(g.target) + 2 - r.z) / 1.6))
  return 2 * k * k * (3 - 2 * k)
}

/** Manual swipes always win. The ride heights depend on distance, so
 * slowing after a fall doesn't move the crest past its intended row. */
export function rideHeight(r: RushState): number {
  const g = r.gadget
  if (!g) return r.up
  if (g.chapter === 'lantern') return Math.max(r.up, balloon(r))
  if (r.move !== 'swing') return r.up
  const d = (r.z - midOf(g.row)) / PATHS.row, span = g.target - g.row
  const settle = smooth(0, .22, r.since) * smooth(-2, -.7, (span - d) * PATHS.row)
  let lift = 0
  switch (g.chapter) {
    case 'pirate':
      lift = smooth(0, 1, d) * (2 - 3.1 * smooth(span - 1.4, span - .18, d))
      break
    case 'candy':
      lift = 2 * (1 - (1 - d % 2) ** 2)
      break
    case 'storm':
      lift = smooth(0, .95, d) * (1.86 + .24 * Math.sin(d * Math.PI))
      break
    case 'whale':
      lift = smooth(0, .85, d) * ((g.flow === 1 ? 1.87 : -1) + .22 * Math.sin(d * Math.PI))
      break
    case 'dream': {
      const polarity = Math.cos(Math.PI * (r.side - xOf(g.path)) / PATHS.wide) * g.flow!
      lift = smooth(0, .9, d) * (.45 + 1.55 * polarity)
      break
    }
  }
  return r.up + lift * settle
}

export function rideSpeed(g: Active | undefined): number | undefined {
  switch (g?.chapter) {
    case 'silk': return .62
    case 'dino': return 1.12
    case 'whale': return 1.09
    case 'turbo': return 1.26
  }
}

/** While riding, the body follows its saddle instead of reaching up
 * for a passing vine. The road has a kart from the start. */
export function mount(gadgets: Gadgets | undefined, r: RushState) {
  if (gadgets?.chapter === 'turbo') return 'turbo'
  const key = r.gadget?.chapter
  if (key === 'pirate' || key === 'dino' || key === 'whale' || key === 'storm') return key
}
