/**
 * The display during play: the drawn parts of ui/rush, and a sewn hand that shows a finger what it can do. It gets the state in every picture,
 * and writes to the page by itself, without React.
 */
import { memo, useImperativeHandle, useRef, type Ref } from 'react'
import { ALL_MOVES } from '../sim/rush/help.ts'
import type { GameEvent, GameState, MonkeyId, Move } from '../sim/types.ts'
import { chapterOf } from '../sim/rush/chapters.ts'
import { displayOf } from '../sim/rush/run.ts'
import { tipOf, type Tip } from './coach.ts'
import { Label, Press } from './parts.tsx'
import { Pic } from './pic.tsx'
import { Display, type DisplayHandle, type RushView } from './rush/Display.tsx'
import { Trail, type TrailHandle } from './rush/Trail.tsx'
import { speak } from './voice.ts'
import { PRESSES, WORDS } from './words.ts'

/** Where something of the world is on the page, in px. */
export type Spot = { x: number; y: number }
/** `known`: he has been here before, so every button is there from the start. */
export type HudHandle = { begin(state: GameState, known: boolean): void; event(e: GameEvent, state: GameState): void; frame(state: GameState, dt: number): void; answer(move: Move): void; /** A finger is here, and with this place it has made this move. */ finger(id: number, x: number, y: number, move: Move | null): void; /** `moved`: it was a swipe, and no tap. */ lift(id: number, moved: boolean): void }
type Props = { hidden: boolean; /** Four buttons instead of swipes. */ buttons: boolean; /** The four whom he chases. */ crew: readonly MonkeyId[]; onMove(move: Move): void; onPause(): void; /** Only in the practice. */ onSkip?(): void; /** Is movement switched off? */ calm(): boolean; /** The queen who comes now, or the monkey when a queen comes back. */ spot(who: 'queen' | 'monkey'): Spot | null }

/** Seconds that the last little button of a lesson stays after it has been sewn on. */
const STAYS = 1.4
const viewOf = (s: GameState): RushView => ({ ...displayOf(s), chapter: chapterOf(s.level.id), seats: s.rush!.queens.length, flags: s.level.course!.flags.length, passed: s.rush!.flag + 1 })

export const Hud = memo(function Hud({ hidden, buttons, crew, onMove, onPause, onSkip, calm, spot, ref }: Props & { ref: Ref<HudHandle> }) {
  const root = useRef<HTMLDivElement>(null), says = useRef<HTMLSpanElement>(null), point = useRef<HTMLDivElement>(null), hand = useRef<HTMLDivElement>(null), pips = useRef<HTMLDivElement>(null), display = useRef<DisplayHandle>(null), trail = useRef<TrailHandle>(null), clock = useRef(0)
  const now = useRef({ tip: { glow: null, hand: null, words: null } as Tip, queens: 3, moves: [] as Move[], /** Successes of this lesson, and seconds until they go. */ got: -1, of: 0, taught: null as Move | null, left: 0 }).current
  const button = (m: Move) => root.current!.querySelector(`[data-move="${m}"]`)!
  /** The word for it, as he plays. */
  const wordOf = (w: NonNullable<Tip['words']>) => (buttons && w in PRESSES ? PRESSES[w as Move] : WORDS[w])
  /** A tap or the wrong way: the hand shows it again from the start, and larger. */
  const again = () => {
    const el = hand.current!; if (!now.tip.hand && !now.tip.glow) return
    el.classList.add('larger'); clearTimeout(clock.current); clock.current = window.setTimeout(() => el.classList.remove('larger'), 2600)
    if (!calm()) for (const a of el.getAnimations({ subtree: true })) if (a instanceof CSSAnimation) a.currentTime = 0
  }
  const show = (tip: Tip) => {
    // With swipes there is no button that could glow: the hand shows the way instead.
    if (!buttons) tip.hand ??= tip.glow
    const was = now.tip; now.tip = tip
    if (tip.glow !== was.glow) for (const m of ALL_MOVES) button(m).classList.toggle('called', m === tip.glow)
    if (tip.hand !== was.hand) {
      for (const m of ALL_MOVES) button(m).classList.toggle('shown', m === tip.hand)
      hand.current!.classList.toggle('show', !!tip.hand); if (tip.hand) hand.current!.dataset.at = tip.hand
    }
    if (tip.words !== was.words) {
      point.current!.classList.toggle('show', !!tip.words); point.current!.classList.toggle('much', !!tip.words && wordOf(tip.words).length > 16)
      if (tip.words) { says.current!.textContent = wordOf(tip.words); speak(wordOf(tip.words)) }
    }
  }
  const count = (got: number, of: number, move: Move | null) => {
    if (got === now.got && of === now.of && move === now.taught) return
    now.got = got; now.of = of; now.taught = move; if (move) pips.current!.dataset.at = move; pips.current!.classList.toggle('show', got >= 0)
    if (got >= 0) [...pips.current!.children].forEach((el, i) => { (el as HTMLElement).hidden = i >= of; el.classList.toggle('on', i < got) })
  }
  useImperativeHandle(ref, (): HudHandle => ({
    begin(state, known) {
      const { moves = ALL_MOVES, teaches = [] } = state.level, v = viewOf(state)
      show({ glow: null, hand: null, words: null }); count(-1, 0, null); now.queens = v.queens
      // A button is not there before its move is taught.
      now.moves = known ? [...moves] : moves.filter((m) => !teaches.includes(m)); display.current!.moves(now.moves, true); display.current!.begin(v)
    },
    event(e) {
      if (e.type === 'crown' && e.back) speak(WORDS.queenBack, 0, true)
      else if (e.type === 'flag') speak(WORDS.flag, 0, true)
      else if (e.type === 'learned') { count(e.got, e.of, e.move); now.left = STAYS; if (e.got === e.of) speak(WORDS.learned, 0, true) }
      else if (e.type === 'nope') again()
    },
    frame(state, dt) {
      const d = viewOf(state), { lesson, glow } = state.rush!
      if (d.queens !== now.queens) {
        // One queen, one way: her picture leaves the corner and flies to where she glides in the world. She turns into her there, and it is she who dives.
        const at = spot(d.queens < now.queens ? 'queen' : 'monkey'), el = root.current!.querySelector<HTMLElement>('.display')!
        if (at) { el.style.setProperty('--monkey-x', `${at.x.toFixed(0)}px`); el.style.setProperty('--monkey-y', `${at.y.toFixed(0)}px`) }
        now.queens = d.queens
      }
      for (const m of [lesson?.wants, glow]) if (m && !now.moves.includes(m)) { now.moves.push(m); display.current!.moves(now.moves, false) }
      if (now.left > 0) now.left -= dt; else if (lesson) count(lesson.got, lesson.of, lesson.wants); else count(-1, 0, null)
      display.current!.show(d); show(tipOf(state))
    },
    answer(move) { display.current!.answer(move) },
    finger(id, x, y, move) { trail.current!.finger(id, x, y, move) },
    lift(id, moved) { trail.current!.lift(id); if (!moved) again() },
  }))
  return (
    <div ref={root} className={`hud-root ${buttons ? 'pressed' : 'swiped'} ${hidden ? 'away' : ''}`}>
      <Trail ref={trail} />
      <Display ref={display} hidden={hidden} buttons={buttons} crew={crew} onMove={onMove} onPause={onPause} calm={calm} />
      <div ref={hand} className="hand" aria-hidden="true"><div className="arrow"><Pic name="swipe" /></div><span><Pic name="point" /></span></div>
      <div ref={pips} className="pips" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i}><Pic name="pip-on" /></span>)}</div>
      <div ref={point} className="help point"><Label long><span ref={says} /></Label></div>
      {onSkip && !hidden && <Press pic="tag" label={WORDS.skip} className="skip" onTap={onSkip}><span>{WORDS.skip}</span><Pic name="b-right" className="what" /></Press>}
    </div>
  )
})
