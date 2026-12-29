/** The four moves, and which button a thumb means. No browser code in `moveAt`, so the tests can use it. */

import type { Move } from '../../game/thumbs.ts'
export type { Move }
/** The middle of a button and its radius as one sees it, in CSS px. */
export type Place = { move: Move; x: number; y: number; r: number }

/** The picture of a button has an empty border for its shade: this share of its width is the button. */
export const SEEN = 0.88
/** So far beside a button a touch still counts, in shares of its radius. Two neighbors stand closer than that, so between them there is no hole. */
export const REACH = 0.55

/** The button that a touch means: between two neighbors the nearer one. Null: the touch belongs to the picture, where a flick steers too. */
export function moveAt(x: number, y: number, places: readonly Place[], reach = REACH): Move | null {
  let best: Move | null = null, least = Infinity
  for (const p of places) { const d = Math.hypot(x - p.x, y - p.y) / p.r; if (d <= 1 + reach && d < least) { least = d; best = p.move } }
  return best
}

export type Pad = { dispose(): void }
type PadHost = {
  /** The element that gets all touches of the game. The pad hears them first, and keeps its own to itself. */
  area: HTMLElement
  buttons: Record<Move, HTMLElement>
  /** Off on every page, in a pause, and while a level opens. */
  live(): boolean
  onMove(move: Move): void
}

/** It answers when the finger comes down, not when it lifts. A thumb that slides over to the neighbor presses that one too. */
export function createPad({ area, buttons, live, onMove }: PadHost): Pad {
  const held = new Map<number, Move>()
  let places: Place[] = []
  const forget = () => { places = [] }
  const measured = () => {
    if (!places.length) places = (Object.keys(buttons) as Move[]).map((move) => { const b = buttons[move].getBoundingClientRect(); return { move, x: b.left + b.width / 2, y: b.top + b.height / 2, r: (b.width / 2) * SEEN } })
    return places
  }
  const hold = (id: number, move: Move) => { held.set(id, move); buttons[move].classList.add('held'); onMove(move) }
  const free = (id: number) => {
    const move = held.get(id); if (!move) return
    held.delete(id)
    for (const other of held.values()) if (other === move) return
    buttons[move].classList.remove('held')
  }
  const down = (e: PointerEvent) => {
    if (!live() || e.button > 0) return
    const move = moveAt(e.clientX, e.clientY, measured()); if (!move) return
    e.preventDefault(); e.stopPropagation(); hold(e.pointerId, move)
  }
  const slide = (e: PointerEvent) => {
    const now = held.get(e.pointerId); if (!now) return
    if (e.buttons === 0 || !live()) { free(e.pointerId); return }
    const move = moveAt(e.clientX, e.clientY, measured(), 0)
    if (move && move !== now) { free(e.pointerId); hold(e.pointerId, move) }
  }
  const end = (e: PointerEvent) => free(e.pointerId)
  const drop = () => { for (const id of [...held.keys()]) free(id) }

  area.addEventListener('pointerdown', down, true)
  // On the window: a finger also lifts outside of the game.
  addEventListener('pointermove', slide); addEventListener('pointerup', end); addEventListener('pointercancel', end); addEventListener('blur', drop); addEventListener('resize', forget)
  return {
    dispose() {
      drop(); area.removeEventListener('pointerdown', down, true)
      removeEventListener('pointermove', slide); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); removeEventListener('blur', drop); removeEventListener('resize', forget)
    },
  }
}
