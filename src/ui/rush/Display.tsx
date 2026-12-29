/**
 * The display of the rush. The queens at the top left are his lives. He is steered by swipes, so the rest stays free. Whoever switches them on has four buttons in the lower corners.
 * It gets one small state in every picture, compares it with the last one, and touches the page only where something has changed.
 * A state of a queen is one word on her element. Each of them ends as a still picture, so nothing here needs a clock.
 */
import { memo, useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import type { BossId, MonkeyId } from '../../sim/types.ts'
import { Press } from '../parts.tsx'
import { Pic, type PicName } from '../pic.tsx'
import { speak } from '../voice.ts'
import { PRESSES, WORDS } from '../words.ts'
import { Foe, type FoeHandle } from './Foe.tsx'
import { COMES, createPad, type Move, type Pad } from './moves.ts'
import './rush.css'

export type RushView = {
  /** How many queens still watch over him, and how many there are in this run: three to five. */
  queens: number; seats: number
  /** Nobody catches him any more. */
  last: boolean
  /** Per friend of the crew: has he caught up with them? */
  friends: readonly boolean[]
  bananas: number
  /** Flags on this way, and how many of them he has passed. */
  flags: number; passed: number
  /** The boss of this level and the hearts that he still has. Then there are no friends to catch. */
  chapter?: import('../../sim/rush/chapters.ts').Chapter
  foe: { who: BossId; hearts: number } | null
}
export type DisplayHandle = {
  /** A new run: everything stands there at once, and nothing moves. */
  begin(view: RushView): void
  /** Call it in every picture. */
  show(view: RushView): void
  /** A flick or a key made this move: its button answers too, so the player learns that they are the same. */
  answer(move: Move): void
  /** These buttons are there. `fresh`: at once. Else a new one comes in with a bounce. */
  moves(which: readonly Move[], fresh: boolean): void
}
/** `leaving` ends as `gone` and `coming` as `there`. The other two are for a new run, without a movement. */
type QueenState = 'there' | 'leaving' | 'gone' | 'coming'

/** The most that there can be. */
export const QUEENS = [0, 1, 2, 3, 4]
export const Queen = ({ i, state, late = 0 }: { i: number; state?: QueenState; /** Seconds until she comes. */ late?: number }) => (
  <span className="queen" data-state={state} style={{ '--i': i, '--late': `${late}s` } as React.CSSProperties}>
    <Pic name="queen-off" className="raw" /><Pic name="queen-on" className="whole" /><Pic name="queen-crown" className="crowned" />
    <span className="dive"><Pic name="queen-dive" /></span>
  </span>
)
/** The most flags of one way. */
const FLAGS = [0, 1, 2]
const MOVES: [Move, string][] = [['left', PRESSES.left], ['right', PRESSES.right], ['up', PRESSES.up], ['down', PRESSES.down]]

type Props = {
  hidden: boolean
  /** Four buttons instead of swipes. */
  buttons: boolean
  /** The four whom he chases. */
  crew: readonly MonkeyId[]
  onMove(move: Move): void
  onPause(): void
  /** Is movement switched off? */
  calm(): boolean
}
export const Display = memo(function Display({ ref, hidden, buttons: pressed, crew, onMove, onPause, calm }: Props & { ref: Ref<DisplayHandle> }) {
  const root = useRef<HTMLDivElement>(null), queens = useRef<HTMLDivElement>(null), friends = useRef<HTMLDivElement>(null), number = useRef<HTMLSpanElement>(null), count = useRef<HTMLDivElement>(null), foe = useRef<FoeHandle>(null), flags = useRef<HTMLDivElement>(null)
  const buttons = useRef({} as Record<Move, HTMLButtonElement>).current, pad = useRef<Pad>(null)
  const now = useRef({ queens: -1, seats: 0, flags: -1, passed: -1, moves: new Set<Move>(), last: false, friends: crew.map(() => false), bananas: -1, hops: new Map<HTMLElement, Animation>() }).current
  const props = useRef({ hidden, pressed, onMove }); props.current = { hidden, pressed, onMove }

  /** One small hop. It is made once for each element, and then only started again. */
  const hop = (el: HTMLElement) => {
    if (calm()) return
    let a = now.hops.get(el)
    if (!a) now.hops.set(el, a = el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2, .88)', offset: 0.25 }, { transform: 'scale(.95, 1.09)', offset: 0.55 }, { transform: 'scale(1)' }], { duration: 340, easing: 'ease-out' }))
    a.currentTime = 0; a.play()
  }
  const answer = (move: Move) => {
    const el = buttons[move]; let a = now.hops.get(el)
    // It begins pressed: a tap that is shorter than one picture still shows.
    if (!a) now.hops.set(el, a = el.animate([{ transform: 'scale(.84)' }, { transform: 'scale(.84)', offset: 0.3 }, { transform: 'scale(1.07)', offset: 0.65 }, { transform: 'scale(1)' }], { duration: 260 }))
    a.currentTime = 0; a.play()
  }

  const moves = (which: readonly Move[], fresh: boolean) => {
    let other = false
    for (const [m] of MOVES) {
      const here = which.includes(m), el = buttons[m]; if (here === now.moves.has(m)) continue
      other = true; el.classList.toggle('absent', !here); if (here) now.moves.add(m); else now.moves.delete(m)
      if (here && !fresh && !calm()) el.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.32, 1.24)', offset: 0.3 }, { transform: 'scale(.86, .92)', offset: 0.5 }, { transform: 'scale(1.12, 1.08)', offset: 0.7 }, { transform: 'scale(.97)', offset: 0.86 }, { transform: 'none' }], { duration: COMES, easing: 'ease-out' })
    }
    if (other) pad.current?.forget()
  }

  const paint = (v: RushView, fresh: boolean) => {
    if (v.seats !== now.seats) { now.seats = v.seats; queens.current!.dataset.seats = String(v.seats); for (const i of QUEENS) (queens.current!.children[i] as HTMLElement).hidden = i >= v.seats }
    if (v.flags !== now.flags || v.passed !== now.passed) {
      const more = v.passed > now.passed && !fresh; now.flags = v.flags; now.passed = v.passed
      for (const i of FLAGS) { const el = flags.current!.children[i] as HTMLElement; el.hidden = i >= v.flags; el.classList.toggle('on', i < v.passed); if (more && i === v.passed - 1) hop(el) }
    }
    if (v.queens !== now.queens) {
      const had = now.queens; now.queens = v.queens
      for (const i of QUEENS) {
        const here = i < v.queens; if (!fresh && here === i < had) continue
        const state: QueenState = here ? (fresh ? 'there' : 'coming') : fresh ? 'gone' : 'leaving'; (queens.current!.children[i] as HTMLElement).dataset.state = state
      }
      queens.current!.setAttribute('aria-label', `${WORDS.queens}: ${v.queens}`)
    }
    foe.current!.show(v.foe?.who ?? null, v.foe?.hearts ?? 3, fresh, v.chapter); if (fresh) friends.current!.hidden = !!v.foe
    if (v.last !== now.last) { now.last = v.last; root.current!.classList.toggle('last', v.last); if (v.last && !fresh) speak(WORDS.careful, 0, true) }
    if (v.bananas !== now.bananas) { const more = v.bananas > now.bananas; now.bananas = v.bananas; number.current!.textContent = String(v.bananas); if (more && !fresh) hop(count.current!) }
    for (let i = 0; i < now.friends.length; i++) if (v.friends[i] !== now.friends[i]) { const got = now.friends[i] = !!v.friends[i], el = friends.current!.children[i] as HTMLElement; el.classList.toggle('on', got); if (got && !fresh) hop(el) }
  }
  useImperativeHandle(ref, (): DisplayHandle => ({ begin: (v) => paint(v, true), show: (v) => paint(v, false), answer, moves }))

  useEffect(() => {
    const it = pad.current = createPad({ area: root.current!.closest<HTMLElement>('.stage')!, buttons, has: (m) => props.current.pressed && now.moves.has(m), live: () => !props.current.hidden, onMove(move) { answer(move); props.current.onMove(move) } })
    return () => { it.dispose(); for (const a of now.hops.values()) a.cancel(); now.hops.clear() }
  }, [])

  // Without buttons they have no size, and with them they need one.
  useEffect(() => pad.current?.forget(), [pressed])

  return (
    <div ref={root} className={`display ${hidden ? 'away' : ''}`} aria-hidden={hidden || undefined}>
      <div className="dusk"><i /><i /><i /><i /></div>
      <div ref={queens} className="queens" role="status">{QUEENS.map((i) => <Queen key={i} i={i} />)}</div>
      <div ref={flags} className="flags" aria-hidden="true">{FLAGS.map((i) => <span key={i}><Pic name="flag-off" /><Pic name="flag-on" /></span>)}</div>
      <Foe ref={foe} calm={calm} />
      <div className="extras">
        <div ref={friends} className="friends">{crew.map((who, i) => <span key={i}><Pic name={`face-${who}-off` as PicName} /><Pic name={`face-${who}` as PicName} /></span>)}</div>
        <div ref={count} className="bananas" role="status" aria-label={WORDS.bananas}><Pic name="tag" /><Pic name="banana" className="thing" /><span ref={number}>0</span></div>
      </div>
      <Press pic="b-pause" label={WORDS.pause} onTap={onPause} className="halt" />
      {MOVES.map(([move, label]) => (
        <button key={move} ref={(el) => { if (el) buttons[move] = el }} type="button" className="move absent" data-move={move} aria-label={label} tabIndex={-1} onClick={(e) => { if (e.detail === 0 && !hidden) { answer(move); onMove(move) } /* a helper program */ }}><Pic name={`go-${move}`} /></button>
      ))}
    </div>
  )
})
