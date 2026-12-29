/** The map: a walk along one day. Each place hangs from the vine in its own hoop. Only the next one hangs there covered, and as long as more places will come, the walk ends at a hoop that somebody still sews on. */
import { useContext, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { missingStop, onMap, type Progress } from '../../game/progress.ts'
import { WAY } from '../../sim/rush/way.ts'
import { Badge, Hang, hoopOf, Label, Page, Press, prizesOfPlace, s, Sounds, Unwrap } from '../parts.tsx'
import { Pic } from '../pic.tsx'
import { droop } from '../size.ts'
import { Told, useTold } from '../Told.tsx'
import { nameOf, prizeLine, WORDS } from '../words.ts'

/** Page units between two hoops. The vine moves with them, and one picture of it is four hoops long. */
const STEP = 45
/** The height of that vine over stop `i`, in page units under the upper edge. */
const ropeAt = (i: number): number => -3 + droop(((i % 4) + (i % 4 > 2 ? -4 : 0)) / 2) * STEP * 4
/** Seconds until the map goes to a stop that is new, and until its cover opens. The same as in the style sheet. */
const GO = 0.6, UNVEIL = 1.3
export type TripProps = { progress: Progress; /** So many hoops were uncovered when the player saw the map last. */ seen: number; onSeen(clear: number): void; at: number; onAt(i: number): void; onPlay(i: number): void; onBack(): void; onPick(): void; onSettings(): void }

export function Trip({ progress, seen, onSeen, at, onAt, onPlay, onBack, onPick, onSettings }: TripProps) {
  const track = useRef<HTMLDivElement>(null), drag = useRef<{ id: number; x: number; start: number; moved: boolean } | null>(null), [no, setNo] = useState(0)
  const { clear, last } = onMap(progress), stop = at < clear ? WAY[at] : undefined, /** The hoop that somebody still sews on. */ sewn = at === WAY.length && at < clear, best = stop && progress.done[stop.level.id], /** The next run begins at a flag. */ flag = stop && !stop.boss && progress.flags[stop.level.id], { told, tell, hop } = useTold(at)
  const go = (i: number) => { const n = Math.max(0, Math.min(last, i)); if (n !== at) onAt(n) }
  const start = () => { if (stop) onPlay(at); else if (sewn) tell('sewn', WORDS.stillSewing); else setNo((n) => n + 1) }
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.code === 'ArrowRight') go(at + 1); else if (e.code === 'ArrowLeft') go(at - 1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  })
  // Something is new: the map goes there by itself, and the cover opens.
  const play = useContext(Sounds), [old] = useState(seen)
  useEffect(() => {
    onSeen(clear); if (clear <= old) return
    const clocks = [setTimeout(() => { if (at !== clear - 1) onAt(clear - 1) }, GO * 1000), setTimeout(() => play('unlock'), UNVEIL * 1000)]
    return () => clocks.forEach(clearTimeout)
  }, [])
  // The hoops follow the finger. A stop is one step of the vine.
  const unit = () => parseFloat(getComputedStyle(track.current!).width) / STEP
  const shift = (px: number) => track.current!.style.setProperty('--shift', `${px}px`)
  const hold = {
    onPointerDown(e: PointerEvent) { if (!drag.current) drag.current = { id: e.pointerId, x: e.clientX, start: e.timeStamp, moved: false } },
    onPointerMove(e: PointerEvent) { const d = drag.current; if (!d || d.id !== e.pointerId) return; const x = e.clientX - d.x; if (Math.abs(x) > 14) { d.moved = true; track.current!.classList.add('held') } if (d.moved) shift((at === 0 && x > 0) || (at === last && x < 0) ? x * 0.25 : x) },
    onPointerUp(e: PointerEvent) {
      const d = drag.current; if (!d || d.id !== e.pointerId) return
      // A long, quick flick can cross a chapter. Short swipes still move one hoop.
      const x = e.clientX - d.x, distance = x / (unit() * STEP)
      const flick = last >= 16 && Math.abs(distance) >= 1.25 && e.timeStamp - d.start < 350
      const steps = flick ? Math.sign(x) * 5 : d.moved ? Math.round(distance) || (Math.abs(x) > 40 ? Math.sign(x) : 0) : 0
      end(); if (steps) go(at - steps)
      else if (!d.moved) { const n = (document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-stop]') as HTMLElement | null)?.dataset.stop; if (n !== undefined) { if (+n === at) start(); else go(+n) } }
    },
    onPointerCancel() { end() },
  }
  const end = () => { drag.current = null; track.current!.classList.remove('held'); shift(0) }
  return (
    <Page name="trip">
      <div className="hoops" {...hold}>
        <div ref={track} className="track" style={{ width: s(STEP), '--at': at } as CSSProperties}>
          {/* Every other piece is turned around, so that two ends always fit together. */}
          <div className="ropes" style={{ zIndex: 2 }}>{[-1, 0, 1, 2].map((offset) => Math.floor(at / 4) + offset).map((i) => <Pic key={i} name="vine" style={{ left: s(i * STEP * 4 - STEP * 2), width: s(STEP * 4), transform: i % 2 ? 'scaleX(-1)' : undefined }} />)}</div>
          {Array.from({ length: last + 1 }, (_, i) => {
            const far = Math.abs(i - at), lit = i < clear, x = WAY[i]
            return far > 2 ? null : (
              <div key={i} data-stop={i} className={`stop ${far === 0 ? 'now' : far > 1 ? 'far' : ''} ${far === 0 && no ? `no${no % 2}` : ''}`} style={{ left: s(i * STEP), top: s(ropeAt(i)), '--drop': s((far === 0 ? 13 : 12) - ropeAt(i)) } as CSSProperties}>
                <div className="falls"><div className="sway" style={{ '--i': i } as CSSProperties}><Pic name="cord" className="cord" /><Pic name={!lit ? 'cover' : x ? hoopOf(x) : 'sewn'} className="hoop" />{lit && x?.chapter && <span className="chapter-tag" style={{ backgroundColor: x.tint }}>{i}</span>}{lit && i >= old && <Unwrap />}{x && x.level.id in progress.done && far > 0 && <Pic name="goal-through" className="done" />}</div></div>
              </div>
            )
          })}
        </div>
      </div>
      <Label long className="name">{stop ? nameOf(stop) : sewn ? WORDS.sewn : WORDS.secret}</Label>
      <div className="goals">{stop && prizesOfPlace(stop).map((k) => {
        const line = prizeLine(k, best, stop.boss)
        return <Badge key={k} kind={k} got={!!best?.[k]} line={line} hop={hop(k)} onTap={() => tell(k, line)} />
      })}</div>
      <Told told={told} />
      <Hang x={13} side="left" drop={15} size={15}><Press pic="b-back" label={WORDS.back} sound="back" onTap={onBack} /></Hang>
      <Hang x={13} side="right" drop={15} size={15} late={0.08}><Press pic="b-gear" label={WORDS.settings} sound="open" onTap={onSettings} /></Hang>
      <Press pic={`face-${progress.monkey}`} label={WORDS.monkeys} sound="open" className="who" onTap={onPick} />
      {stop ? <Press key="go" pic={flag ? 'go-flag' : 'go-play'} label={`${WORDS.play} ${nameOf(stop)}`} main className="big start" onTap={start} />
        // The end is not a dead end: one tap goes to a place where a prize is still missing.
        : sewn ? <Press key="prizes" pic="go-again" label={WORDS.prizes} main className="big start" onTap={() => go(missingStop(progress))} />
          : <Label className="soon">{WORDS.notYet}</Label>}
      {at > 0 && <Press pic="b-left" label={WORDS.previous} className="turn before" onTap={() => go(at - 1)} />}
      {at < last && <Press pic="b-right" label={WORDS.following} className="turn after" onTap={() => go(at + 1)} />}
    </Page>
  )
}
