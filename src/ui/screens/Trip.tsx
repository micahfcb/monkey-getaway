/** The map: a walk along one day. Each stop hangs from the vine in its own hoop, from the first pond in the morning to the volcano in the evening. */
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import type { Progress } from '../../game/progress.ts'
import type { Level } from '../../sim/types.ts'
import { Badge, Garland, GOALS, Hang, Label, Page, Press, s } from '../parts.tsx'
import { Pic } from '../pic.tsx'
import { droop } from '../size.ts'
import { goalsOf, isStopDone, isStopOpen, secretStop, STOPS } from '../trip.ts'
import { Told, useTold } from '../Told.tsx'
import { goalLine, nameOf, WORDS } from '../words.ts'

/** Page units between two hoops. The vine moves with them, and one picture of it is four hoops long. */
const STEP = 45
/** The height of that vine over stop `i`, in page units under the upper edge. */
const ropeAt = (i: number): number => -3 + droop(((i % 4) + (i % 4 > 2 ? -4 : 0)) / 2) * STEP * 4
export type TripProps = { progress: Progress; levels: readonly Level[]; at: number; onAt(i: number): void; onPlay(i: number): void; onBack(): void; onPick(): void; onSettings(): void }

export function Trip({ progress, levels, at, onAt, onPlay, onBack, onPick, onSettings }: TripProps) {
  const track = useRef<HTMLDivElement>(null), drag = useRef<{ id: number; x: number; moved: boolean } | null>(null), [no, setNo] = useState(0)
  const stop = STOPS[at], open = isStopOpen(progress, stop, levels), goals = goalsOf(progress, stop, levels), last = secretStop(progress, levels), { told, tell, hop } = useTold(at)
  const go = (i: number) => { const n = Math.max(0, Math.min(last, i)); if (n !== at) onAt(n) }
  const start = () => { if (open) onPlay(at); else setNo((n) => n + 1) }
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.code === 'ArrowRight') go(at + 1); else if (e.code === 'ArrowLeft') go(at - 1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  })
  // The hoops follow the finger. A stop is one step of the vine.
  const unit = () => parseFloat(getComputedStyle(track.current!).width) / STEP
  const shift = (px: number) => track.current!.style.setProperty('--shift', `${px}px`)
  const hold = {
    onPointerDown(e: PointerEvent) { if (!drag.current) drag.current = { id: e.pointerId, x: e.clientX, moved: false } },
    onPointerMove(e: PointerEvent) { const d = drag.current; if (!d || d.id !== e.pointerId) return; const x = e.clientX - d.x; if (Math.abs(x) > 14) { d.moved = true; track.current!.classList.add('held') } if (d.moved) shift((at === 0 && x > 0) || (at === last && x < 0) ? x * 0.25 : x) },
    onPointerUp(e: PointerEvent) {
      const d = drag.current; if (!d || d.id !== e.pointerId) return
      const x = e.clientX - d.x, steps = d.moved ? Math.round(x / (unit() * STEP)) || (Math.abs(x) > 40 ? Math.sign(x) : 0) : 0
      end(); if (steps) go(at - steps)
      else if (!d.moved) { const n = (document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-stop]') as HTMLElement | null)?.dataset.stop; if (n !== undefined) { if (+n === at) start(); else go(+n) } }
    },
    onPointerCancel() { end() },
  }
  const end = () => { drag.current = null; track.current!.classList.remove('held'); shift(0) }
  return (
    <Page name="trip" data-place={STOPS[open ? at : Math.max(0, at - 1)].place}>
      <div className="hoops" {...hold}>
        <div ref={track} className="track" style={{ width: s(STEP), '--at': at } as CSSProperties}>
          <div className="ropes" style={{ zIndex: 2 }}>{[-1, 0, 1, 2, 3, 4].map((i) => <Pic key={i} name="vine" style={{ left: s(i * STEP * 4 - STEP * 2), width: s(STEP * 4) }} />)}</div>
          {STOPS.map((x, i) => {
            const far = Math.abs(i - at), lit = isStopOpen(progress, x, levels)
            return far > 2 || i > last ? null : (
              <div key={i} data-stop={i} className={`stop ${far === 0 ? 'now' : far > 1 ? 'far' : ''} ${far === 0 && no ? `no${no % 2}` : ''}`} style={{ left: s(i * STEP), top: s(ropeAt(i)), '--drop': s((far === 0 ? 13 : 12) - ropeAt(i)) } as CSSProperties}>
                <div className="falls"><div className="sway" style={{ '--i': i } as CSSProperties}><Pic name="cord" className="cord" />{lit ? <Pic name={x.pic} className="hoop" /> : <span className="hoop secret" aria-hidden="true"><b>?</b></span>}{isStopDone(progress, x, levels) && far > 0 && <Pic name="goal-friends" className="done" />}</div></div>
              </div>
            )
          })}
        </div>
      </div>
      <Label long className="name">{open ? nameOf(stop) : WORDS.secret}</Label>
      <div className="goals">{open && !stop.boss && GOALS.map((k) => {
        const got = !!goals && (k === 'friends' ? goals.friends : k === 'bananas' ? goals.bananas : goals.hiddenWay), level = levels[stop.level], line = goalLine(k, got, level.bananaGoal, progress.levels[level.id]?.bananas)
        return <Badge key={k} kind={k} got={got} line={line} hop={hop(k)} onTap={() => tell(k, line)} />
      })}</div>
      <Told told={told} />
      <Hang x={13} side="left" drop={15} size={15}><Press pic="b-back" label={WORDS.back} sound="back" onTap={onBack} /></Hang>
      <Hang x={13} side="right" drop={15} size={15} late={0.08}><Press pic="b-gear" label={WORDS.settings} sound="open" onTap={onSettings} /></Hang>
      <Press pic={`face-${progress.monkey}`} label={WORDS.monkeys} sound="open" className="who" onTap={onPick} />
      {open ? <Press key="go" pic="go-play" label={`${WORDS.play} ${nameOf(stop)}`} main className="big start" onTap={start} /> : <Label className="soon">{WORDS.notYet}</Label>}
      {at > 0 && <Press pic="b-left" label={WORDS.previous} className="turn before" onTap={() => go(at - 1)} />}
      {at < last && <Press pic="b-right" label={WORDS.following} className="turn after" onTap={() => go(at + 1)} />}
    </Page>
  )
}
