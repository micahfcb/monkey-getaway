/**
 * The display during play: the drawn parts of ui/rush, and a hand that shows a thumb what it can do. It gets the state in every picture,
 * and writes to the page by itself, without React.
 */
import { memo, useImperativeHandle, useRef, type Ref } from 'react'
import type { Move } from '../game/thumbs.ts'
import type { GameEvent, GameState, MonkeyId } from '../sim/types.ts'
import { displayOf } from '../sim/rush/run.ts'
import { createCoach, type Help } from './coach.ts'
import { Label } from './parts.tsx'
import { Display, type DisplayHandle } from './rush/Display.tsx'
import { speak } from './voice.ts'
import { WORDS } from './words.ts'

/** Where something of the world is on the page, in px. */
export type Spot = { x: number; y: number }
export type HudHandle = { begin(state: GameState): void; event(e: GameEvent, state: GameState): void; frame(state: GameState, dt: number): void; answer(move: Move): void }
type Props = { hidden: boolean; /** The four whom he chases. */ crew: readonly MonkeyId[]; onMove(move: Move): void; onPause(): void; /** Is movement switched off? */ calm(): boolean; /** The queen who comes now, or the monkey when a queen comes back. */ spot(who: 'queen' | 'monkey'): Spot | null }

export const Hud = memo(function Hud({ hidden, crew, onMove, onPause, calm, spot, ref }: Props & { ref: Ref<HudHandle> }) {
  const root = useRef<HTMLDivElement>(null), says = useRef<HTMLSpanElement>(null), point = useRef<HTMLDivElement>(null), display = useRef<DisplayHandle>(null)
  // The coach remembers over all tries of this visit what the thumbs know already.
  const now = useRef({ help: null as Help, said: false, coach: createCoach(), queens: 3 }).current
  const help = (h: Help) => {
    const said = h !== null && (h === 'key' || h === 'way' || now.coach.words())
    if (h === now.help && said === now.said) return
    now.help = h; now.said = said
    for (const b of root.current!.querySelectorAll('[data-move]')) b.classList.toggle('called', (b as HTMLElement).dataset.move === h)
    point.current!.classList.toggle('show', said)
    point.current!.classList.toggle('much', !!h && WORDS[h].length > 16)
    if (h && said) { says.current!.textContent = WORDS[h]; speak(WORDS[h]) }
  }
  useImperativeHandle(ref, (): HudHandle => ({
    begin(state) { now.coach.again(); help(null); now.queens = displayOf(state).queens; display.current!.begin(displayOf(state)) },
    event(e) { now.coach.event(e); if (e.type === 'crown' && e.back) speak(WORDS.queenBack, 0, true) },
    frame(state, dt) {
      const d = displayOf(state)
      if (d.queens !== now.queens) {
        // One queen, one way: her picture leaves the corner and flies to where she glides in the world. She turns into her there, and it is she who dives.
        const at = spot(d.queens < now.queens ? 'queen' : 'monkey'), el = root.current!.querySelector<HTMLElement>('.display')!
        if (at) { el.style.setProperty('--monkey-x', `${at.x.toFixed(0)}px`); el.style.setProperty('--monkey-y', `${at.y.toFixed(0)}px`) }
        now.queens = d.queens
      }
      display.current!.show(d); help(now.coach.frame(state, dt))
    },
    answer(move) { display.current!.answer(move) },
  }))
  return (
    <div ref={root} className="hud-root">
      <Display ref={display} hidden={hidden} crew={crew} onMove={onMove} onPause={onPause} calm={calm} />
      <div ref={point} className={`help point ${hidden ? 'away' : ''}`}><Label long><span ref={says} /></Label></div>
    </div>
  )
})
