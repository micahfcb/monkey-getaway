/**
 * Thumbs and keys become presses for the rules. Two ways, both always on: the four buttons in the lower corners (ui/rush/moves.ts hears them first),
 * and a flick anywhere else on the glass, which counts before the finger lifts.
 */
import type { Command } from '../sim/types.ts'
import { COMMAND, createFlick, type Move } from './thumbs.ts'

export type InputHost = {
  /** The element that takes the touches: a layer over the canvas. */
  area: HTMLElement
  onPause(): void
  /** A flick or a key made this move: its button lights up. */
  onMove(move: Move): void
}
export type Input = {
  /** Off outside of play. */
  live: boolean
  /** One of the four buttons was touched, see ui/rush/moves.ts. */
  press(move: Move): void
  /** The commands of this step. */
  read(): Command[]
  dispose(): void
}
const KEYS: Record<string, Move> = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', Space: 'up', Enter: 'up', ArrowDown: 'down', KeyS: 'down' }
const NONE: Command[] = []

export function createInput({ area, onPause, onMove }: InputHost): Input {
  let live = false, todo: Command[] = []; const fingers = new Map<number, ReturnType<typeof createFlick>>()
  const want = (m: Move) => { todo.push(COMMAND[m]); onMove(m) }
  const down = (e: PointerEvent) => {
    if (!live || e.button > 0 || (e.target as Element).closest?.('button, [data-screen]')) return
    e.preventDefault(); fingers.set(e.pointerId, createFlick(e.clientX, e.clientY, e.timeStamp))
  }
  const move = (e: PointerEvent) => {
    const flick = fingers.get(e.pointerId); if (!flick || !live) return
    if (e.pointerType === 'mouse' && e.buttons === 0) { up(e); return }
    // The browser may bundle some places of the finger into one event. Each of them counts.
    const all = e.getCoalescedEvents?.() ?? []
    for (const p of all.length ? all : [e]) { const m = flick(p.clientX, p.clientY, p.timeStamp); if (m) want(m) }
  }
  const up = (e: PointerEvent) => { fingers.delete(e.pointerId) }
  const key = (e: KeyboardEvent) => {
    const { code } = e
    if (!live || e.metaKey || e.ctrlKey || e.altKey) return
    if (code === 'Escape' || code === 'KeyP') { if (!e.repeat) onPause(); return }
    if (!(code in KEYS)) return
    // A button with focus keeps its own keys.
    if ((code === 'Space' || code === 'Enter') && (e.target as Element).closest?.('button')) return
    e.preventDefault(); if (!e.repeat) want(KEYS[code])
  }
  /** Lets go of everything: pause, a hidden tab, a lost window. */
  const drop = () => { fingers.clear(); todo = [] }

  area.addEventListener('pointerdown', down)
  // On the window: a thumb that slides off the button still lets go.
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up)
  addEventListener('keydown', key); addEventListener('blur', drop)
  return {
    get live() { return live },
    set live(on) { if (live && !on) drop(); live = on },
    press(move) { if (live) todo.push(COMMAND[move]) },
    read() { if (!todo.length) return NONE; const out = todo; todo = []; return out },
    dispose() {
      drop(); area.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up)
      removeEventListener('keydown', key); removeEventListener('blur', drop)
    },
  }
}
