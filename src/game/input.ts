/**
 * Thumbs and keys become presses for the rules.
 * Anywhere on the glass: hold and let go. In the lower left corner two arrows pick. So either thumb can play, and nobody reaches into the middle.
 * A touch that the system takes away never lets the monkey go.
 */
import type { Command, GameState } from '../sim/types.ts'
import { createThumbs } from './thumbs.ts'

export type InputHost = {
  /** The element that takes the touches: a layer over the canvas. */
  area: HTMLElement
  onPause(): void
}
export type Input = {
  /** Off outside of play. Switching it off lets go of everything without a flight. */
  live: boolean
  /** The commands of this step. */
  read(state: GameState, dt: number): Command[]
  dispose(): void
}
const PICK: Record<string, -1 | 1> = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }
const GO = new Set(['Space', 'ArrowDown', 'KeyS', 'Enter'])

export function createInput({ area, onPause }: InputHost): Input {
  const thumbs = createThumbs()
  let live = false, holder: number | null = null
  const down = (e: PointerEvent) => {
    if (!live || e.button > 0) return
    const at = e.target as Element, arrow = at.closest?.('[data-pick]')
    if (arrow) { e.preventDefault(); thumbs.pick(arrow.getAttribute('data-pick') === '-1' ? -1 : 1); return }
    if (!at.closest?.('.go') && at.closest?.('button, [data-play], [data-screen]')) return
    e.preventDefault()
    if (holder !== null) return
    holder = e.pointerId; thumbs.press()
  }
  const move = (e: PointerEvent) => { if (holder === e.pointerId && e.buttons === 0) cancel(e) }
  const up = (e: PointerEvent) => { if (holder === e.pointerId) { holder = null; thumbs.lift() } }
  const cancel = (e: PointerEvent) => { if (holder === e.pointerId) { holder = null; thumbs.drop() } }
  const key = (e: KeyboardEvent) => {
    const { code } = e
    if (e.type === 'keyup') { if (GO.has(code) && holder === -1) { holder = null; thumbs.lift() } return }
    if (!live || e.metaKey || e.ctrlKey || e.altKey) return
    if (code === 'Escape' || code === 'KeyP') { if (!e.repeat) onPause(); return }
    if (!(code in PICK) && !GO.has(code)) return
    // A button with focus keeps its own keys.
    if ((code === 'Space' || code === 'Enter') && (e.target as Element).closest?.('button')) return
    e.preventDefault()
    if (e.repeat) return
    if (code in PICK) thumbs.pick(PICK[code])
    else if (holder === null) { holder = -1; thumbs.press() }
  }
  /** Lets go of everything without a flight: pause, a hidden tab, a lost window. */
  const drop = () => { holder = null; thumbs.drop() }

  area.addEventListener('pointerdown', down)
  // On the window: a thumb that slides off the button still lets go.
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', cancel)
  addEventListener('keydown', key); addEventListener('keyup', key); addEventListener('blur', drop)
  return {
    get live() { return live },
    set live(on) { if (live && !on) drop(); live = on },
    read: (state, dt) => thumbs.read(state, dt),
    dispose() {
      drop()
      area.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel)
      removeEventListener('keydown', key); removeEventListener('keyup', key); removeEventListener('blur', drop)
    },
  }
}
