/** Runs one level: fixed steps for the rules, any rate for the picture. It knows neither scene nor sound nor screens. */
import type { Command, GameEvent, GameState } from '../sim/types.ts'
import { copyInto, copyOf, step, STEP } from '../sim/index.ts'

/** A slower device gets a slower game, never a jump. */
export const MOST_STEPS = 4
/** After a pause the clock comes back to full speed in this time. */
const WAKE = 0.7
/** Hit stop: the clock almost stands still for a moment, and the rules stay the same. Seconds. Only hits have one: a grab must not, because he goes on at one speed. */
const STOPS: Partial<Record<GameEvent['type'], number>> = { bump: 0.08, bossHit: 0.1 }
const STOP_SPEED = 0.06
/** After the stop of a hit on a boss everything is slow for so many seconds: it is the best moment of the fight. */
const SLOW = 0.6, SLOW_SPEED = 0.35

export type LoopParts = {
  state: GameState
  /** Commands for the next step, from Input.read. */
  read(dt: number): readonly Command[]
  /** One picture, for SceneApi.render. */
  draw(before: GameState, now: GameState, alpha: number, dt: number): void
  /** Each event, right after its step. For scene, sound and screens. */
  event(event: GameEvent, state: GameState): void
  /** While true the picture goes on and the rules wait: a level opens. */
  hold?(): boolean
  speed?(): number
  /** The page was hidden. The loop has stopped: show the pause screen. */
  onHidden?(): void
}
export type Clock = { now(): number; request(f: (t: number) => void): number; cancel(id: number): void }
const browser: Clock = { now: () => performance.now(), request: (f) => requestAnimationFrame(f), cancel: (id) => cancelAnimationFrame(id) }

export type Loop = {
  readonly running: boolean
  run(on: boolean): void
  /** One frame by hand: the first picture, or a picture while the game rests (dt 0). */
  frame(dt: number): void
  setReducedMotion(on: boolean): void
  dispose(): void
}

export function createLoop({ state, read, draw, event, hold, speed, onHidden }: LoopParts, clock: Clock = browser): Loop {
  const before = copyOf(state)
  let handle = 0, last = 0, rest = 0, running = false, dead = false, awake = WAKE, stop = 0, slow = 0, stops = true

  const frame = (dt: number) => {
    if (dead) return
    if (dt > 0 && !hold?.()) {
      const wake = awake < WAKE ? 0.2 + 0.8 * (awake / WAKE) ** 2 : 1
      awake = Math.min(WAKE, awake + dt)
      const held = Math.min(stop, dt)
      stop -= held
      const slowly = Math.min(slow, dt - held)
      slow -= slowly
      rest += (held * STOP_SPEED + slowly * SLOW_SPEED + (dt - held - slowly)) * wake * (speed?.() ?? 1)
      const steps = Math.min(MOST_STEPS, Math.floor(rest / STEP + 1e-6))
      // What a slow device could not do is forgotten.
      rest = Math.max(0, Math.min(rest - steps * STEP, STEP * 0.999))
      for (let i = 0; i < steps && !dead; i++) {
        copyInto(before, state)
        for (const e of step(state, read(STEP), STEP)) {
          // Stops never add up: the longest one counts.
          if (stops) { stop = Math.max(stop, STOPS[e.type] ?? 0); if (e.type === 'bossHit') slow = SLOW }
          event(e, state)
          // He is somewhere else at once: nothing to blend.
          if (e.type === 'restart') copyInto(before, state)
        }
      }
      if (dead) return
    }
    draw(before, state, rest / STEP, dt)
  }
  const tick = (now: number) => {
    if (!running) return
    handle = clock.request(tick)
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000))
    last = now
    frame(dt)
  }
  const run = (on: boolean) => {
    if (on === running || dead) return
    running = on
    clock.cancel(handle)
    if (on) { last = clock.now(); handle = clock.request(tick) } else awake = 0
  }
  const hidden = () => { if (document.hidden && running) { run(false); onHidden?.() } }
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', hidden)

  return {
    get running() { return running },
    run, frame,
    setReducedMotion(on) { stops = !on; if (on) stop = slow = 0 },
    dispose() {
      running = false; dead = true
      clock.cancel(handle)
      if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', hidden)
    },
  }
}
