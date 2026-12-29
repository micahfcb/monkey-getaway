/** The four moves, and which one a thumb means. The left thumb goes left, the right thumb goes right. No browser code in `moveAt`, so the tests can use it. */

import type { Move } from '../../game/thumbs.ts'
export type { Move }
/** The middle of a button and its radius as one sees it, in CSS px. */
export type Place = { move: Move; x: number; y: number; r: number }

/** The picture of a button has an empty border for its shade: this share of its width is the button. */
export const SEEN = 0.88
/** So far beside a button a touch still counts, in shares of its radius. */
export const REACH = 0.4
/** The middle of the lower half belongs to the flicks: this share of the width. */
export const MIDDLE = 0.2
/** Milliseconds that a new button needs to come in. */
export const COMES = 900

/** The button under a touch, and with two the nearer one. */
export function buttonAt(x: number, y: number, places: readonly Place[], reach = REACH): Move | null {
  let best: Move | null = null, least = Infinity
  for (const p of places) { const d = Math.hypot(x - p.x, y - p.y) / p.r; if (d <= 1 + reach && d < least) { least = d; best = p.move } }
  return best
}
/**
 * What a touch means. A thumb may miss: the whole lower half of the left side is "left", and of the right side "right". Up and down win where they lie.
 * Null: the touch belongs to the picture, where a flick steers.
 */
export function moveAt(x: number, y: number, places: readonly Place[], w: number, h: number): Move | null {
  const on = buttonAt(x, y, places); if (on) return on
  if (y < h / 2 || Math.abs(x / w - 0.5) < MIDDLE / 2) return null
  const side: Move = x < w / 2 ? 'left' : 'right'
  return places.some((p) => p.move === side) ? side : null
}

export type Pad = { /** A button came or went, or the page has another size. */ forget(): void; dispose(): void }
type PadHost = {
  /** The element that gets all touches of the game. The pad hears them first, and keeps its own to itself. */
  area: HTMLElement
  buttons: Record<Move, HTMLElement>
  /** Is this button there? Before its move is taught, it is not. */
  has(move: Move): boolean
  /** Off on every page, in a pause, and while a level opens. */
  live(): boolean
  onMove(move: Move): void
}

/** It answers when the finger comes down, not when it lifts. A thumb that slides over to another button presses that one too. */
export function createPad({ area, buttons, has, live, onMove }: PadHost): Pad {
  const held = new Map<number, Move>()
  let places: Place[] = [], w = 0, h = 0
  const forget = () => { places = [] }
  /** From the layout and not from the picture, because a button that comes in or beats has another size for a moment. */
  const measured = () => {
    if (!places.length) { w = area.clientWidth; h = area.clientHeight; places = (Object.keys(buttons) as Move[]).filter(has).map((move) => { const b = buttons[move], r = b.offsetWidth / 2; return { move, x: b.offsetLeft + r, y: b.offsetTop + r, r: r * SEEN } }) }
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
    if (!live() || e.button > 0 || (e.target as Element).closest?.('.press')) return
    const all = measured(), move = moveAt(e.clientX, e.clientY, all, w, h); if (!move) return
    e.preventDefault(); e.stopPropagation(); hold(e.pointerId, move)
  }
  const slide = (e: PointerEvent) => {
    const now = held.get(e.pointerId); if (!now) return
    if (e.buttons === 0 || !live()) { free(e.pointerId); return }
    const move = buttonAt(e.clientX, e.clientY, measured(), 0)
    if (move && move !== now) { free(e.pointerId); hold(e.pointerId, move) }
  }
  const end = (e: PointerEvent) => free(e.pointerId)
  const drop = () => { for (const id of [...held.keys()]) free(id) }

  area.addEventListener('pointerdown', down, true)
  // On the window: a finger also lifts outside of the game.
  addEventListener('pointermove', slide); addEventListener('pointerup', end); addEventListener('pointercancel', end); addEventListener('blur', drop); addEventListener('resize', forget)
  return {
    forget,
    dispose() {
      drop(); area.removeEventListener('pointerdown', down, true)
      removeEventListener('pointermove', slide); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); removeEventListener('blur', drop); removeEventListener('resize', forget)
    },
  }
}
