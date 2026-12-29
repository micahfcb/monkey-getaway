/** Toys on the second trip. Even when a toy is missed, the ordinary path
 * through each row is checked by check.ts and stays open. */
import type { GameEvent, RushState } from '../types.ts'
import type { Chapter } from './chapters.ts'
import type { Run } from './run.ts'
import { midOf } from './shape.ts'
import { PATHS } from './tuning.ts'

export type Switch = { row: number; lanes: number[]; target: number; push?: -1 | 1 }
export type Gadgets = { chapter: Chapter; switches: (Switch | undefined)[] }
/** Replace on change. The picture takes a shallow copy between steps. */
export type Active = Readonly<{
  chapter: Chapter; row: number; path: number; target: number
  echo?: 'leap' | 'slide'
}>

/** A yellow flower opens only its own lane. A crystal breaks the whole row. */
export function opened(r: RushState, row: number, path: number): boolean {
  const g = r.gadget
  return g?.target === row && (g.chapter === 'frost' || (g.chapter === 'bloom' && g.path === path))
}

/** At a pad, the arrow of a belt can move him, or a drum can play back a
 * saved move. Neither counts as the player's own swipe for help or flags. */
export function touchToy(s: Run, before: number, events: GameEvent[]): 'leap' | 'slide' | undefined {
  const { rush: r, own } = s
  const { chapter, switches } = s.level.course!.gadgets!
  const current = r.gadget
  if (current) {
    const left = midOf(current.target) - r.z
    if (left < -2 || (chapter === 'lantern' && r.move === 'slide')) r.gadget = undefined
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
  r.gadget = { chapter, row, path, target: pad.target, echo }
  events.push({ type: 'gadget', chapter })
}

/** Pick up a balloon to float until the next obstacle. Down lets go early. */
export function balloon(r: RushState): number {
  const g = r.gadget
  if (g?.chapter !== 'lantern') return 0
  const k = Math.min(1, Math.max(0, (r.z - midOf(g.row)) / 3), Math.max(0, (midOf(g.target) + 2 - r.z) / 1.6))
  return 2 * k * k * (3 - 2 * k)
}
