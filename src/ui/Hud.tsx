/**
 * The display during play. Only the edges: bananas, crown, pause, and the peel button with its peels.
 * It writes to the page by itself, without React, because it runs in every frame. Quiet signs wake up when they change.
 */
import { memo, useImperativeHandle, useRef, type Ref } from 'react'
import type { GameEvent, GameState } from '../sim/types.ts'
import { createCoach, hasTarget, type Help } from './coach.ts'
import { Label, Press } from './parts.tsx'
import { Pic } from './pic.tsx'
import { acrossNow } from './pull.ts'
import { speak } from './voice.ts'
import { WORDS } from './words.ts'

/** The same number as in the rules. */
const MOST_PEELS = 5
/** Seconds that a banana flies to its counter, and that a sign stays awake. */
const TRIP = 0.62, AWAKE = 1.6

export type HudHandle = {
  /** A new level: what the hand has to teach. */
  begin(state: GameState, teach: { pull: boolean; peel: boolean }): void
  event(e: GameEvent, state: GameState): void
  frame(state: GameState, dt: number): void
}
type Props = {
  hidden: boolean
  onPause(): void
  onThrow(): void
  /** A hand has shown this, and the player did it. */
  onLearned(what: 'pull' | 'peel'): void
  /** Is movement switched off? */
  calm(): boolean
}
/** The monkey hangs left of the middle, so a banana starts there. In shares of the screen. */
const FROM = { x: 0.34, y: 0.5 }

export const Hud = memo(function Hud({ hidden, onPause, onThrow, onLearned, calm, ref }: Props & { ref: Ref<HudHandle> }) {
  const root = useRef<HTMLDivElement>(null), count = useRef<HTMLSpanElement>(null), bananas = useRef<HTMLDivElement>(null), crown = useRef<HTMLDivElement>(null), peel = useRef<HTMLButtonElement>(null)
  const pips = useRef<HTMLSpanElement>(null), pull = useRef<HTMLDivElement>(null), point = useRef<HTMLDivElement>(null), flyers = useRef<HTMLDivElement>(null)
  const now = useRef({ bananas: -1, peels: -1, sees: null as boolean | null, quiet: true, across: 0, help: null as Help, coach: createCoach({ pull: false, peel: false }), wake: new Map<HTMLElement, number>(), next: 0 }).current

  const wake = (el: HTMLElement | null, pop = 'pop') => {
    if (!el) return
    el.classList.add('awake'); now.wake.set(el, AWAKE)
    if (calm()) return
    for (const a of el.getAnimations()) if (a.id === 'pop') a.cancel()
    const frames = pop === 'shake' ? [0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })) : [{ transform: 'scale(1)' }, { transform: 'scale(1.18, .90)', offset: 0.25 }, { transform: 'scale(.95, 1.08)', offset: 0.55 }, { transform: 'scale(1)' }]
    el.animate(frames, { duration: pop === 'shake' ? 320 : 380, easing: 'ease-out', id: 'pop' })
  }
  const setBananas = (n: number) => { if (n === now.bananas) return; now.bananas = n; count.current!.textContent = String(n) }
  const setPeels = (n: number) => {
    if (n === now.peels) return
    now.peels = n
    ;[...pips.current!.children].forEach((c, i) => c.classList.toggle('on', i < n))
    peel.current!.classList.toggle('empty', n === 0)
  }
  /** The thing itself flies to its counter, so the number needs no words. */
  const fly = (kind: 0 | 1, to: HTMLElement, late: number, done: () => void) => {
    const el = flyers.current!.children[kind * 2 + (now.next++ % 2)] as HTMLElement, a = root.current!.getBoundingClientRect(), b = to.getBoundingClientRect()
    if (calm()) { done(); return }
    const x0 = a.width * FROM.x, y0 = a.height * FROM.y, x1 = b.left - a.left + b.width / 2, y1 = b.top - a.top + b.height / 2, at = (x: number, y: number, k: number, r: number) => `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${r}deg) scale(${k})`
    for (const old of el.getAnimations()) old.cancel()
    const run = el.animate([
      { transform: at(x0, y0, 0.5, 0), opacity: 0 }, { transform: at(x0 + 10, y0 - a.height * 0.07, 1.25, -14), opacity: 1, offset: 0.22, easing: 'cubic-bezier(.5,0,.8,.5)' },
      { transform: at((x0 + x1) / 2, Math.min(y0, y1) + Math.abs(y1 - y0) * 0.35, 1, 90), opacity: 1, offset: 0.68 }, { transform: at(x1, y1, 0.7, 200), opacity: 1 },
    ], { duration: TRIP * 1000, delay: late * 1000, easing: 'linear' })
    run.onfinish = done
  }
  /** The hand and its line go the way that the finger has to go. */
  const showWay = (across: number) => {
    if (across === now.across) return
    now.across = across
    const { style } = pull.current!
    style.setProperty('--across', `${across}`); style.setProperty('--turn', `${-Math.atan2(across, 1)}rad`); style.setProperty('--long', `${Math.hypot(across, 1)}`)
  }
  const help = (h: Help, state?: GameState) => {
    if (h === 'pull' && state) showWay(acrossNow(state))
    if (h === now.help) return
    now.help = h
    pull.current!.classList.toggle('show', h === 'pull'); point.current!.classList.toggle('show', h === 'peel'); peel.current!.classList.toggle('called', h === 'peel')
    if (h === 'pull') speak(WORDS.pull)
    if (h === 'peel') speak(WORDS.peel)
  }

  useImperativeHandle(ref, (): HudHandle => ({
    begin(state, teach) {
      now.coach = createCoach(teach); help(null)
      setBananas(state.bananas); setPeels(state.peels); now.sees = state.queen.sees; crown.current!.classList.toggle('shut', !now.sees)
      wake(bananas.current); wake(crown.current)
    },
    event(e, state) {
      const learned = now.coach.event(e); if (learned) onLearned(learned)
      if (e.type === 'eat') { const n = e.bananas, p = e.peels; fly(0, bananas.current!, 0, () => { setBananas(n); wake(bananas.current) }); fly(1, peel.current!, 0.25, () => { setPeels(p); wake(peel.current) }) }
      else if (e.type === 'throw') { setPeels(state.peels); wake(peel.current) }
      else if (e.type === 'noPeel') wake(peel.current, 'shake')
      else if (e.type === 'sight' || e.type === 'restart') { now.sees = null; if (e.type === 'restart') { setBananas(state.bananas); setPeels(state.peels) } }
      else if (e.type === 'catch') { setBananas(state.bananas); wake(bananas.current, 'shake'); wake(crown.current) }
    },
    frame(state, dt) {
      if (state.queen.sees !== now.sees) { now.sees = state.queen.sees; crown.current!.classList.toggle('shut', !now.sees); wake(crown.current) }
      // The numbers are always right in the end, also when a picture was still on its way in a pause.
      if (state.bananas < now.bananas) setBananas(state.bananas)
      if (state.peels < now.peels) setPeels(state.peels)
      for (const [el, left] of now.wake) if (left <= dt) { now.wake.delete(el); el.classList.remove('awake') } else now.wake.set(el, left - dt)
      const quiet = now.peels < 1 || !hasTarget(state)
      if (quiet !== now.quiet) { now.quiet = quiet; peel.current!.classList.toggle('quiet', quiet) }
      help(now.coach.frame(state, dt, now.peels), state)
    },
  }))

  return (
    <div ref={root} className={`hud ${hidden ? 'away' : ''}`} aria-hidden={hidden || undefined}>
      <div className="corner">
        <div ref={bananas} className="count" role="status" aria-label={WORDS.bananas}><Pic name="tag" /><Pic name="banana" className="thing" /><span ref={count} className="number">0</span></div>
        <div ref={crown} className="crown"><Pic name="crown-open" className="open" /><Pic name="crown-shut" className="closed" /></div>
      </div>
      <Press pic="b-pause" label={WORDS.pause} onTap={onPause} className="halt" />
      <button ref={peel} type="button" className="peel empty quiet" data-play aria-label={WORDS.throwPeel} tabIndex={-1}
        onPointerDown={(e) => { if (e.button > 0) return; e.preventDefault(); e.currentTarget.classList.add('down'); onThrow() }}
        onPointerUp={(e) => e.currentTarget.classList.remove('down')} onPointerLeave={(e) => e.currentTarget.classList.remove('down')} onPointerCancel={(e) => e.currentTarget.classList.remove('down')}
        onClick={(e) => { if (e.detail === 0) onThrow() }}>
        <Pic name="peel-off" className="none" /><Pic name="peel-on" className="some" />
        <span ref={pips} className="pips">{Array.from({ length: MOST_PEELS }, (_, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}><Pic name="pip-off" /><Pic name="pip-on" /></span>)}</span>
      </button>
      <div ref={pull} className="help pull"><span className="way" /><Pic name="hand" /><Label long>{WORDS.pull}</Label></div>
      <div ref={point} className="help point"><Pic name="hand" /></div>
      <div ref={flyers} className="flyers"><Pic name="banana" /><Pic name="banana" /><Pic name="peel" /><Pic name="peel" /></div>
    </div>
  )
})
