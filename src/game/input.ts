/**
 * Thumbs and keys become presses for the rules. A swipe may begin anywhere on the glass, with any finger, and it counts before the finger lifts. A tap does nothing.
 * Whoever wants buttons can switch them on in the settings: ui/rush/moves.ts hears those touches first.
 */
import type { Command } from '../sim/types.ts'
import { COMMAND, createSwipe, SWIPE, type Move } from './thumbs.ts'

export type InputHost = {
  /** The element that takes the touches: a layer over the canvas. */
  area: HTMLElement
  onPause(): void
  /** A swipe or a key made this move. */
  onMove(move: Move): void
  /** A finger is here now. `end`: it has lifted, and `moved` says whether it made a move. */
  onFinger?(id: number, x: number, y: number, move: Move | null): void
  onLift?(id: number, moved: boolean): void
}
export type Input = {
  /** Off outside of play. */
  live: boolean
  /** Pixels until a swipe counts. */
  far: number
  /** One of the buttons was touched, see ui/rush/moves.ts. */
  press(move: Move): void
  /** The commands of this step. */
  read(): Command[]
  dispose(): void
}
const KEYS: Record<string, Move> = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', Space: 'up', Enter: 'up', ArrowDown: 'down', KeyS: 'down' }
const NONE: Command[] = []

export function createInput({ area, onPause, onMove, onFinger, onLift }: InputHost): Input {
  let live = false, far = SWIPE.far, todo: Command[] = []; const fingers = new Map<number, { swipe: ReturnType<typeof createSwipe>; moved: boolean }>()
  const want = (m: Move) => { todo.push(COMMAND[m]); onMove(m) }
  const foreign = (e: Event) => !(e.target instanceof Element) || !area.contains(e.target) || !!e.target.closest('button, [data-screen]')
  const down = (e: PointerEvent) => {
    if (!live || (e.type === 'pointerdown' && e.button > 0) || foreign(e)) return
    e.preventDefault(); fingers.set(e.pointerId, { swipe: createSwipe(e.clientX, e.clientY, e.timeStamp, far), moved: false }); onFinger?.(e.pointerId, e.clientX, e.clientY, null)
  }
  const move = (e: PointerEvent) => {
    if (!live) return
    if (e.pointerType === 'mouse' && e.buttons === 0) { up(e); return }
    // A finger that came down before the way began steers, too.
    if (!fingers.has(e.pointerId)) { if (e.buttons > 0 && !e.defaultPrevented) down(e); return }
    const finger = fingers.get(e.pointerId)!
    // The browser may bundle some places of the finger into one event. Each of them counts.
    const all = e.getCoalescedEvents?.() ?? []
    for (const p of all.length ? all : [e]) { const m = finger.swipe(p.clientX, p.clientY, p.timeStamp); if (m) { finger.moved = true; want(m) } onFinger?.(e.pointerId, p.clientX, p.clientY, m) }
  }
  const up = (e: PointerEvent) => { const f = fingers.get(e.pointerId); if (!f) return; fingers.delete(e.pointerId); if (e.type !== 'pointercancel') onLift?.(e.pointerId, f.moved) }
  const key = (e: KeyboardEvent) => {
    const { code } = e
    if (!live || e.metaKey || e.ctrlKey || e.altKey) return
    if (code === 'Escape' || code === 'KeyP') { if (!e.repeat) onPause(); return }
    if (!(code in KEYS)) return
    // A button with focus keeps its own keys.
    if ((code === 'Space' || code === 'Enter') && (e.target as Element).closest?.('button')) return
    e.preventDefault(); if (!e.repeat) want(KEYS[code])
  }
  /** The browser must not take a swipe for itself: no way back at the edge, no new load from above, no scrolling. */
  const keepIt = (e: TouchEvent) => { if (live && e.cancelable && !foreign(e)) e.preventDefault() }
  /** Lets go of everything: pause, a hidden tab, a lost window. */
  const drop = () => { fingers.clear(); todo = [] }

  area.addEventListener('pointerdown', down); area.addEventListener('touchstart', keepIt, { passive: false }); area.addEventListener('touchmove', keepIt, { passive: false })
  // On the window: a thumb that slides off the glass still lets go.
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up)
  addEventListener('keydown', key); addEventListener('blur', drop)
  return {
    get live() { return live },
    set live(on) { if (live && !on) drop(); live = on },
    get far() { return far },
    set far(px) { far = px },
    press(move) { if (live) todo.push(COMMAND[move]) },
    read() { if (!todo.length) return NONE; const out = todo; todo = []; return out },
    dispose() {
      drop(); area.removeEventListener('pointerdown', down); area.removeEventListener('touchstart', keepIt); area.removeEventListener('touchmove', keepIt)
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up)
      removeEventListener('keydown', key); removeEventListener('blur', drop)
    },
  }
}
