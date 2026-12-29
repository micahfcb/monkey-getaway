/** The boss and his hearts, at the top middle. One bursts with each good hit, so everybody sees how far the fight is. */
import { useImperativeHandle, useRef, type Ref } from 'react'
import type { BossId } from '../../sim/types.ts'
import type { Chapter } from '../../sim/rush/chapters.ts'
import { Pic, patchUrl, type PicName } from '../pic.tsx'

export type FoeHandle = { /** `hearts`: how many he still has. `fresh`: without a movement. */ show(who: BossId | null, hearts: number, fresh: boolean, chapter?: Chapter): void }

export function Foe({ ref, calm }: { ref: Ref<FoeHandle>; calm(): boolean }) {
  const root = useRef<HTMLDivElement>(null), fluff = useRef<HTMLSpanElement>(null), face = useRef<HTMLSpanElement>(null), now = useRef({ who: null as BossId | null, left: 3 }).current
  const hop = (el: HTMLElement) => el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18, .9)', offset: 0.25 }, { transform: 'scale(.95, 1.08)', offset: 0.55 }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' })
  /** The seam of a heart bursts, and its stuffing flies out. */
  const burst = (heart: Element) => {
    if (calm()) return
    hop(root.current!)
    const a = root.current!.getBoundingClientRect(), b = heart.getBoundingClientRect(), x = b.left - a.left + b.width / 2, y = b.top - a.top + b.height / 2, far = b.width * 1.7, tufts = [...fluff.current!.children]
    heart.lastElementChild!.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.5, 1.35)', opacity: 1, offset: 0.35 }, { transform: 'scale(1.25, 1.6)', opacity: 1, offset: 0.55 }, { transform: 'scale(1.9)', opacity: 0 }], { duration: 460, easing: 'ease-in' })
    tufts.forEach((tuft, i) => {
      const turn = (i / tufts.length) * Math.PI * 2 + 0.4, at = (k: number, fall: number, size: number, spin: number) => `translate(${x + Math.cos(turn) * far * k}px, ${y - Math.sin(turn) * far * k + fall * b.height}px) translate(-50%, -50%) rotate(${spin}deg) scale(${size})`
      tuft.animate([{ transform: at(0, 0, 0.4, 0), opacity: 1, easing: 'cubic-bezier(.1, .7, .4, 1)' }, { transform: at(1, 0, 1.15, 90), opacity: 1, offset: 0.4, easing: 'ease-in' }, { transform: at(1.25, 1.6, 0.8, 200), opacity: 0 }], { duration: 1150, delay: 300 })
    })
  }
  useImperativeHandle(ref, (): FoeHandle => ({
    show(who, left, fresh, chapter) {
      if (fresh || who !== now.who) {
        now.who = who; root.current!.classList.toggle('show', !!who)
        if (who) for (const child of face.current!.children) {
          const el = child as HTMLElement
          el.hidden = el.dataset.who !== (chapter ? 'adventure' : who)
          if (!el.hidden && chapter) el.querySelector('i')!.style.backgroundImage = `url("${patchUrl(chapter + '-0')}")`
        }
      }
      if (left === now.left) return
      const lost = left < now.left; now.left = left
      const hearts = [...root.current!.querySelectorAll('.heart')]; hearts.forEach((h, i) => h.classList.toggle('gone', i >= left)); root.current!.setAttribute('aria-label', `${left}`)
      if (lost && !fresh && hearts[left]) burst(hearts[left])
    },
  }))
  return (
    <div ref={root} className="foe" role="status">
      <Pic name="tag" className="cloth" />
      <span ref={face}><span data-who="adventure" hidden><span className="pic face" style={{aspectRatio: 1}}><i style={{inset: 0, backgroundSize: 'contain'}} /></span></span>{(['beaver', 'loop', 'soccer', 'poop'] as const).map((who) => <span key={who} data-who={who} hidden><Pic name={`hoop-${who}` as PicName} className="face" /></span>)}</span>
      <span className="hearts">{[0, 1, 2].map((i) => <span key={i} className="heart"><Pic name="heart-off" /><Pic name="heart" /></span>)}</span>
      <span ref={fluff} className="fluff">{[0, 1, 2, 3, 4, 5, 6].map((i) => <Pic key={i} name="fluff" />)}</span>
    </div>
  )
}
