/** What the device can do: how rich the picture starts, when it becomes lighter, a screen that stays awake, and a full screen on Android. */
import type { Quality } from '../sim/types.ts'

export type Step = { quality: Quality; /** The most picture pixels for one page pixel. */ sharp: number }
/** From rich to light. */
export const LADDER: Step[] = [
  { quality: 'high', sharp: 2 }, { quality: 'high', sharp: 1.5 }, { quality: 'middle', sharp: 1.5 }, { quality: 'middle', sharp: 1.2 },
  { quality: 'low', sharp: 1.33 }, { quality: 'low', sharp: 1 }, { quality: 'low', sharp: 0.8 },
]
export function firstStep(d: { memory?: number; cores?: number; touch: boolean }): number {
  if ((d.memory ?? 8) <= 3 || (d.cores ?? 8) <= 4) return 4
  return d.touch ? 2 : 0
}
export const thisDevice = () => ({ memory: (navigator as { deviceMemory?: number }).deviceMemory, cores: navigator.hardwareConcurrency, touch: matchMedia('(pointer: coarse)').matches })

/** Milliseconds for a frame. Two slow seconds in a row, and the picture goes down one step. */
const SLOW = 21, FRAMES = 120
export function createPace(tooSlow: () => void): (dt: number) => void {
  let sum = 0, count = 0, slow = 0
  return (dt) => {
    // A frame that long is a sleeping tab, and no measure of the device.
    if (dt <= 0 || dt >= 0.1) return
    sum += dt; count++
    if (count < FRAMES) return
    slow = (sum / count) * 1000 > SLOW ? slow + 1 : 0
    sum = count = 0
    if (slow >= 2) { slow = 0; tooSlow() }
  }
}

let lock: { release(): Promise<void> } | null = null
export async function stayAwake(on: boolean): Promise<void> {
  try {
    if (!on) { await lock?.release(); lock = null } else if (!lock) lock = await (navigator as { wakeLock?: { request(t: 'screen'): Promise<{ release(): Promise<void> }> } }).wakeLock?.request('screen') ?? null
  } catch { lock = null }
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) lock = null })

/** The bars of an Android browser take a sixth of a small tablet. An iPad puts a cross over the picture instead, so it stays as it is. */
export function fillScreen(): void {
  if (!/Android|Silk|KF[A-Z]{3,}/.test(navigator.userAgent) || document.fullscreenElement || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches) return
  document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => (screen.orientation as { lock?(o: string): Promise<void> }).lock?.('landscape')).catch(() => {})
}
