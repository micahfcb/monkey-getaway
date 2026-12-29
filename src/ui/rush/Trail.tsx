/** The answer to a finger: stitches where it goes, and an arrow that flies off when a swipe has counted. All pieces are made once and used again. */
import { useImperativeHandle, useRef, type Ref } from 'react'
import type { Move } from '../../game/thumbs.ts'
import { Pic } from '../pic.tsx'

export type TrailHandle = { finger(id: number, x: number, y: number, move: Move | null): void; lift(id: number): void }
/** Degrees of the picture, which points to the right. */
export const TURN: Record<Move, number> = { right: 0, down: 90, left: 180, up: -90 }
const STITCHES = [...Array(18).keys()], ARROWS = [0, 1, 2]
/** Pixels between two stitches, and milliseconds until one is gone. */
const APART = 15, STAYS = 460

export function Trail({ ref }: { ref: Ref<TrailHandle> }) {
  const root = useRef<HTMLDivElement>(null), now = useRef({ last: new Map<number, { x: number; y: number }>(), stitch: 0, arrow: 0, plays: new Map<Element, Animation>() }).current
  const put = (el: HTMLElement, x: number, y: number, turn: number, frames: Keyframe[], duration: number) => {
    el.style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px) rotate(${turn.toFixed(0)}deg)`
    let a = now.plays.get(el); if (!a) now.plays.set(el, a = el.firstElementChild!.animate(frames, { duration, easing: 'ease-out', fill: 'both' }))
    a.currentTime = 0; a.play()
  }
  useImperativeHandle(ref, (): TrailHandle => ({
    finger(id, x, y, move) {
      const pieces = root.current!.children, was = now.last.get(id)
      if (!was) now.last.set(id, { x, y })
      else {
        const dx = x - was.x, dy = y - was.y
        if (Math.hypot(dx, dy) >= APART) { put(pieces[now.stitch++ % STITCHES.length] as HTMLElement, (x + was.x) / 2, (y + was.y) / 2, (Math.atan2(dy, dx) * 180) / Math.PI, [{ opacity: 1, transform: 'scale(1.25)' }, { opacity: 1, transform: 'none', offset: 0.4 }, { opacity: 0, transform: 'scale(.8)' }], STAYS); was.x = x; was.y = y }
      }
      if (move) put(pieces[STITCHES.length + (now.arrow++ % ARROWS.length)] as HTMLElement, x, y, TURN[move], [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'translateX(35%) scale(1.12, 1)', offset: 0.3 }, { opacity: 1, transform: 'translateX(55%)', offset: 0.6 }, { opacity: 0, transform: 'translateX(95%) scale(.9)' }], STAYS)
    },
    lift(id) { now.last.delete(id) },
  }))
  return (
    <div ref={root} className="trail" aria-hidden="true">
      {STITCHES.map((i) => <span key={i} className="dash"><Pic name="stitch" /></span>)}
      {ARROWS.map((i) => <span key={`a${i}`} className="flies-off"><Pic name="swipe" /></span>)}
    </div>
  )
}
