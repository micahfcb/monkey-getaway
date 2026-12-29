/** Three hearts and a short approach are shared. Each toy owns what a swipe does to it. */
import type { Command, GameEvent, Move } from '../../types.ts'
import { clamp } from '../../math.ts'
import { away, bendAt, follow, hit, leadTo, marksOf, miss, modeTo, type FoeRules } from '../foe.ts'
import type { Run } from '../run.ts'
import { midOf, zOf } from '../shape.ts'
import { THROWN } from '../tuning.ts'

export type Puzzle = {
  /** Where the prop enters, and which way it faces. */
  row: number; origin: number; side: -1 | 1
  /** Current interaction, time since it started and its progress. */
  beat: number; elapsed: number; fill: number
  /** A gesture still belongs to the monkey. The toy can see it too, just once. */
  gesture: Move | null
}
export type PuzzleRules = {
  /** Pose between the throw and the interaction. */
  pose: string
  /** First pose in reach, and time before the mark when the interaction can start. */
  start: string; early: number
  /** What the prop offers. The picture and scripted players read this too. */
  ask(s: Run, p: Puzzle): Move | null
  play(s: Run, p: Puzzle, dt: number, events: GameEvent[]): void
}

export const toward = (from: number, to: number) => from === to ? null : from < to ? 'right' : 'left'
export const puzzleOf = (s: Run) => s.rush.foe!.puzzle!
const swipe = (c: Command): Move => c.type === 'lane' ? c.way === 1 ? 'right' : 'left' : c.type
const command = (m: Move): Command => m === 'left' || m === 'right' ? { type: 'lane', way: m === 'left' ? -1 : 1 } : { type: m }
export function change(s: Run, events: GameEvent[], mode: string) {
  const p = puzzleOf(s)
  p.elapsed = 0
  p.beat++
  modeTo(s, mode, events)
}
export function fail(s: Run, events: GameEvent[]) {
  miss(s, events)
  modeTo(s, 'giggle', events)
}
export function score(s: Run, events: GameEvent[], mode: string) {
  hit(s, events)
  modeTo(s, mode, events)
}

const REVEAL = 19
export function puzzleRules(toy: PuzzleRules): FoeRules {
  function ask(s: Run) {
    const f = s.rush.foe!, p = f.puzzle!
    return f.ride >= 0 ? toy.ask(s, p) : null
  }
  return {
    lead: 12, reach: REVEAL, stand: 0.22, patient: { after: 0.35, slow: 0.42 },
    begin(s) {
      const f = s.rush.foe!, bend = bendAt(s)
      const key = marksOf(s).findIndex(m => m.row >= bend.from && m.sign === '*')
      const { row, path } = marksOf(s)[key]
      f.puzzle = { row, origin: path, side: path < 2 ? -1 : 1, beat: 0, elapsed: 0, fill: 0, gesture: null }
      f.side = -f.puzzle.side * 2.8
      f.lead = bend.stage ? 12 : 18
      f.z = s.rush.z + f.lead
    },
    step(s, dt, events) {
      const r = s.rush, f = r.foe!, p = f.puzzle!, b = s.boss!, bend = bendAt(s)
      if (f.struck >= 0) {
        leadTo(s, 7, 3, dt)
        follow(s, r.path + away(r.path) * 1.36, 0.85, dt)
        b.dizzy = 1 - clamp(f.struck / 2, 0, 1)
        return
      }
      if (!bend.stage) {
        leadTo(s, 8.5, 1.5, dt)
        follow(s, 2 - p.side * (1 + 0.55 * Math.sin(s.time * 1.8)), 0.7, dt)
        modeTo(s, 'show', events)
        return
      }
      const left = midOf(p.row) - r.z
      leadTo(s, f.ride >= 0 ? 9 : 12.5, 2.4, dt)
      // Keep the hoops and high sockets clear of the actor's eyes.
      const aside = left > REVEAL ? 1.08 : toy.pose === 'pass' ? 1.66 : toy.pose === 'nightfall' ? 1.97 : 1.08
      follow(s, 2 - p.side * (aside + 0.16 * Math.cos(s.time * 1.9)), 0.65, dt)
      if (b.mode === 'giggle') return
      if (f.ride < 0) {
        const danger = s.level.course!.dangers.find(d => d.row >= bend.from && d.row < bend.to && midOf(d.row) > r.z - 1)
        const throwIn = danger ? (midOf(danger.row) - r.z) / r.speed - THROWN.time : Infinity
        if (left > REVEAL) {
          modeTo(s, throwIn < -0.45 ? 'coast' : throwIn < 0 ? 'fling' : throwIn < 0.8 ? 'wind' : 'run', events)
          return
        }
        modeTo(s, toy.pose, events)
        if (f.key < 0) f.key = marksOf(s).findIndex(m => m.row === p.row && m.sign === '*')
        if (left < -1.6) return fail(s, events)
        if (r.path !== p.origin) {
          if (left < 12) s.own.brake = Math.min(s.own.brake, 0.65)
          return
        }
        if (left > toy.early * r.speed) return
        f.ride = 0
        modeTo(s, toy.start, events)
      }
      f.ride = clamp(1 - (zOf(bend.to) - r.z) / 32, 0, 1)
      p.elapsed += dt
      toy.play(s, p, dt, events)
      p.gesture = null
      if (f.ride >= 0 && r.z > zOf(bend.to) - r.speed * 0.85) fail(s, events)
    },
    key(s) {
      const f = s.rush.foe!
      return f.key < 0 || f.ride >= 0 ? null : marksOf(s)[f.key]
    },
    now(s) {
      const m = ask(s)
      return m && command(m)
    },
    takes(s, c) {
      if (s.rush.foe!.ride >= 0) puzzleOf(s).gesture = swipe(c)
      return false
    },
    teach(s) {
      const f = s.rush.foe!, p = f.puzzle!
      if (f.key < 0 || f.hint === 0) return null
      const wants = f.ride >= 0 ? ask(s) : toward(s.rush.path, p.origin)
      return wants && { wants, step: f.ride < 0 ? 0 : p.beat + 1, of: 4, far: f.ride >= 0 ? 0 : midOf(p.row) - s.rush.z - 2 }
    },
  }
}
