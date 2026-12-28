/**
 * Fingers and keys become commands for the rules.
 * Each finger is followed by its own id: one pulls, and another one can throw at the same time.
 * A touch that the system takes away never lets the monkey go.
 */
import type { Command } from '../sim/types.ts'
import { gesture } from '../sim/gesture.ts'

/** A full pull in CSS px, made for the thumb of a small hand that also holds the tablet: about 15 mm on the 8 inch tablet. */
const FULL = 76
/** On a low screen a full pull gets shorter, but never under this. A thumb that starts too low gets its start moved up, so it always has the room. */
const SHORTEST = 54, SHARE = 0.24, EDGE = 10
/** Up to here a touch is a tap, in px and ms. */
const TAP = 9, TAP_TIME = 320
/** Keys: radians per second and pulls per second. */
const KEY_TURN = 1.1, KEY_PULL = 2.4

const TURN: Record<string, number> = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }
const PULL: Record<string, number> = { ArrowDown: 1, KeyS: 1 }
const FORWARD = new Set(['ArrowUp', 'KeyW'])

export type InputHost = {
  /** The element that takes the touches: the canvas or a layer over it. */
  area: HTMLElement
  /** The hazard under a point of the area, from SceneApi.pick. */
  pick(x: number, y: number): number | null
  onPause(): void
}
export type Input = {
  /** Off outside of play. Switching it off lets go of everything without a flight. */
  live: boolean
  /** For the peel button. Call it on pointerdown. A single thumb throws when it lifts, because it may pull from there. */
  throwPeel(): void
  /** The commands since the last step. */
  read(dt: number): Command[]
  dispose(): void
}

export function createInput({ area, pick, onPause }: InputHost): Input {
  let live = false, queue: Command[] = [], spare: Command[] = []
  /** The finger that pulls. The start follows it when it goes past an end, so turning back answers at once. */
  let puller: { id: number; startX: number; startY: number; full: number; moved: boolean } | null = null
  /** The thumb that came down on the peel button: a tap throws, and a pull from there is a pull. */
  let onPeel: number | null = null
  const taps = new Map<number, { x: number; y: number; at: number }>()
  const keys = new Set<string>()
  let keyed: { pull: number; yaw: number } | null = null

  const local = (e: PointerEvent): [number, number, DOMRect] => { const r = area.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r] }
  const down = (e: PointerEvent) => {
    const peel = !!(e.target as Element).closest?.('.peel')
    if (!live || e.button > 0 || (!peel && (e.target as Element).closest?.('button, [data-play], [data-screen]'))) return
    if (peel && (puller || keyed)) return // the other thumb pulls already, so this one throws at once
    e.preventDefault()
    const [x, y, r] = local(e)
    taps.set(e.pointerId, { x, y, at: e.timeStamp })
    if (peel) onPeel = e.pointerId
    else try { area.setPointerCapture(e.pointerId) } catch { /* the finger is already gone */ }
    if (puller || keyed) return
    const full = Math.max(SHORTEST, Math.min(FULL, r.height * SHARE))
    puller = { id: e.pointerId, startX: x, startY: Math.min(y, r.height - EDGE - full), full, moved: false }
  }
  const move = (e: PointerEvent) => {
    const [x, y] = local(e), tap = taps.get(e.pointerId)
    if (tap && Math.hypot(x - tap.x, y - tap.y) > TAP) taps.delete(e.pointerId)
    if (puller?.id !== e.pointerId) return
    if (e.buttons === 0) { cancel(e); return } // a mouse that was let go outside of the window
    if (!puller.moved && taps.has(e.pointerId)) return
    puller.moved = true
    puller.startY = Math.min(Math.max(puller.startY, y - puller.full * 1.12), y + puller.full * 0.08)
    queue.push({ type: 'aim', ...gesture((x - puller.startX) / puller.full, (y - puller.startY) / puller.full) })
  }
  const up = (e: PointerEvent) => {
    const tap = taps.get(e.pointerId), peel = onPeel === e.pointerId
    taps.delete(e.pointerId)
    if (peel) { onPeel = null; if (!puller?.moved) queue.push({ type: 'throw' }) }
    if (puller?.id === e.pointerId) {
      if (puller.moved) queue.push({ type: 'release' })
      puller = null
    }
    if (peel || !tap || e.timeStamp - tap.at > TAP_TIME) return
    const hazard = pick(tap.x, tap.y)
    if (hazard !== null) queue.push({ type: 'throw', hazard })
  }
  const cancel = (e: PointerEvent) => {
    taps.delete(e.pointerId)
    if (onPeel === e.pointerId) onPeel = null
    if (puller?.id !== e.pointerId) return
    if (puller.moved) queue.push({ type: 'cancel' })
    puller = null
  }

  const key = (e: KeyboardEvent) => {
    const { code } = e
    if (e.type === 'keyup') {
      keys.delete(code)
      if (PULL[code] && keyed) { queue.push({ type: 'release' }); keyed = null }
      return
    }
    if (!live || e.metaKey || e.ctrlKey || e.altKey) return
    if (code === 'Escape' || code === 'KeyP') { if (!e.repeat) onPause(); return }
    if (!(code in TURN) && !(code in PULL) && !FORWARD.has(code) && code !== 'Space') return
    // A button with focus keeps its own Space.
    if (code === 'Space' && (e.target as Element).closest?.('button')) return
    e.preventDefault()
    if (e.repeat) return
    if (code === 'Space') { queue.push({ type: 'throw' }); return }
    keys.add(code)
    if ((code in PULL || code in TURN) && !keyed && !puller) keyed = { pull: 0, yaw: 0 }
  }
  const readKeys = (dt: number) => {
    if (!keyed) return
    let turn = 0, pull = 0
    for (const k of keys) { turn += TURN[k] ?? 0; pull += PULL[k] ?? 0; if (FORWARD.has(k)) pull -= 1.6 }
    if (!turn && !pull) return
    keyed.yaw = Math.max(-1.2, Math.min(1.2, keyed.yaw + turn * KEY_TURN * dt))
    keyed.pull = Math.max(0, Math.min(1, keyed.pull + pull * KEY_PULL * dt))
    if (keyed.pull > 0) queue.push({ type: 'aim', pull: keyed.pull, yaw: keyed.yaw })
  }
  /** Lets go of everything without a flight: pause, a hidden tab, a lost window. */
  const drop = () => {
    if (puller?.moved || keyed) queue.push({ type: 'cancel' })
    puller = keyed = null; onPeel = null
    taps.clear(); keys.clear()
  }

  area.addEventListener('pointerdown', down)
  area.addEventListener('pointermove', move)
  area.addEventListener('pointerup', up)
  area.addEventListener('pointercancel', cancel)
  area.addEventListener('lostpointercapture', cancel)
  addEventListener('keydown', key)
  addEventListener('keyup', key)
  addEventListener('blur', drop)

  return {
    get live() { return live },
    set live(on) { if (live && !on) drop(); live = on },
    throwPeel() { if (live && onPeel === null) queue.push({ type: 'throw' }) },
    read(dt) {
      readKeys(dt)
      const now = queue
      queue = spare; queue.length = 0; spare = now
      return now
    },
    dispose() {
      drop()
      area.removeEventListener('pointerdown', down)
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerup', up)
      area.removeEventListener('pointercancel', cancel)
      area.removeEventListener('lostpointercapture', cancel)
      removeEventListener('keydown', key)
      removeEventListener('keyup', key)
      removeEventListener('blur', drop)
    },
  }
}
