/** The moments between playing: the result, a new friend, the boss who shows himself, loading, a turned device, and trouble. */
import { useContext, useEffect, useState, type CSSProperties } from 'react'
import type { Goals } from '../../game/progress.ts'
import type { BossId, MonkeyId } from '../../sim/types.ts'
import { Badge, Garland, GOALS, Hang, Label, Page, Press, Sounds } from '../parts.tsx'
import { Pic, type PicName } from '../pic.tsx'
import { Told, useTold } from '../Told.tsx'
import { BOSS_NAMES, goalLine, MONKEY_NAMES, WORDS } from '../words.ts'

/** Seconds until the first badge is sewn on, and between two of them. */
const FIRST = 0.75, NEXT = 0.55
export function Result({ goals, bananas, best, goal, visit, onNext, onAgain, onMap }: { goals: Goals; bananas: number; best: number; goal: number; /** Only the boss was visited: there was no way with bananas to win badges on. */ visit?: boolean; onNext(): void; onAgain(): void; onMap(): void }) {
  const play = useContext(Sounds), kinds = visit ? GOALS.slice(0, 1) : GOALS, got = kinds.map((k) => (k === 'friends' ? goals.friends : k === 'bananas' ? goals.bananas : goals.hiddenWay)), [quick, setQuick] = useState(false), { told, tell, hop } = useTold()
  useEffect(() => {
    if (quick) return
    const clocks = got.flatMap((g, i) => (g ? [setTimeout(() => play('star'), (FIRST + i * NEXT) * 1000 + 160)] : []))
    return () => clocks.forEach(clearTimeout)
  }, [quick])
  return (
    <Page name="result" onPointerDown={() => setQuick(true)}>
      <Garland />
      {kinds.map((k, i) => { const line = goalLine(k, got[i], goal, best); return <Hang key={k} x={visit ? 0 : (i - 1) * 33} drop={i === 1 || visit ? 16 : 13} size={30} late={i * 0.08}><Badge kind={k} got={got[i]} late={quick ? 0 : FIRST + i * NEXT} line={line} hop={hop(k)} onTap={() => tell(k, line)} />{k === 'bananas' && <Label className="tally">{bananas} / {goal}</Label>}</Hang> })}
      <Told told={told} />
      <Press pic="go-next" label={WORDS.next} main className="big start" onTap={onNext} />
      <Press pic="b-map" label={WORDS.map} sound="back" className="low one" onTap={onMap} /><Press pic="b-again" label={WORDS.again} className="low two" onTap={onAgain} />
    </Page>
  )
}

export function Friend({ who, onPlay, onNext }: { who: MonkeyId; onPlay(): void; onNext(): void }) {
  const play = useContext(Sounds)
  useEffect(() => { const c = setTimeout(() => play('unlock'), 900); return () => clearTimeout(c) }, [play])
  return (
    <Page name="friend-page">
      <div className="veil" /><Garland />
      <Hang x={0} drop={9} size={48}><span className="badge"><Pic name={`face-${who}-off` as PicName} /><Pic name={`face-${who}`} className="on lands" style={{ animationDelay: '.9s' }} /></span></Hang>
      <p className="ribbon"><Pic name="ribbon" /><span>{WORDS.newFriend}</span></p>
      <Label long className="name">{MONKEY_NAMES[who]}</Label>
      <Press pic="go-play" label={`${WORDS.play} ${MONKEY_NAMES[who]}`} main className="big start" onTap={onPlay} />
      <Press pic="b-map" label={WORDS.map} className="low one" onTap={onNext} />
    </Page>
  )
}

export const Reveal = ({ boss, onSkip }: { boss: BossId; onSkip(): void }) => (
  <Page name="reveal" onPointerDown={onSkip}>
    <div className="banner"><Pic name={`hoop-${boss}`} className="hoop" /><p className="ribbon"><Pic name="ribbon" /><span>{BOSS_NAMES[boss]}</span></p></div>
  </Page>
)

const STITCHES = 30
/** A patch is sewn on while the place gets ready. Every stitch is real progress. */
export const Loading = ({ done, pic = 'face-yaya', clear }: { done: number; pic?: PicName; /** The world is behind it already. */ clear?: boolean }) => {
  const n = Math.round(done * STITCHES)
  return (
    <Page name={`loading ${clear ? 'clear' : ''}`} role="progressbar" aria-label={WORDS.loading} aria-valuenow={Math.round(done * 100)}>
      <div className="patch"><Pic name={pic} className="what" />
        {Array.from({ length: STITCHES }, (_, i) => <span key={i} className={`stitch ${i < n ? 'on' : ''}`} style={{ '--a': `${(i * 360) / STITCHES}deg` } as CSSProperties}><Pic name="stitch" /></span>)}
        <span className="needle" style={{ '--a': `${(n * 360) / STITCHES}deg` } as CSSProperties}><Pic name="needle" /></span>
      </div>
    </Page>
  )
}

/** The style sheet shows it whenever the screen is higher than wide. */
export const Turn = () => <div className="page turn" role="alert" aria-label={WORDS.turn}><Pic name="tablet" /></div>

export const Broken = ({ onAgain }: { onAgain(): void }) => (
  <Page name="broken"><Pic name="face-yaya" className="what" /><Label long>{WORDS.broken}</Label><Press pic="b-again" label={WORDS.again} main size={24} onTap={onAgain} /></Page>
)
