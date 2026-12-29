import { milestone } from '../milestones.ts'
/** The moments between playing: the result, loading, a turned device, and trouble. */
import { useContext, useEffect, useState, type CSSProperties } from 'react'
import type { Best, Prizes } from '../../game/progress.ts'
import { MONKEYS, type Stop } from '../../sim/rush/way.ts'
import type { MonkeyId } from '../../sim/types.ts'
import { Badge, Garland, Hang, Label, Page, Press, prizesOfPlace, Sounds, Unwrap } from '../parts.tsx'
import { Pic, type PicName } from '../pic.tsx'
import { Told, useTold } from '../Told.tsx'
import { speak } from '../voice.ts'
import { GIFT_LINES, MONKEY_NAMES, prizeLine, WORDS } from '../words.ts'

/** Seconds until the first prize is sewn on, between two of them, and until the new friend is unwrapped (the same as in the style sheet). */
const FIRST = 0.35, NEXT = 0.32, FOUND = 1.5
export type ResultProps = {
  stop: Stop
  /** Won in this run, and the best that is saved now. */
  won: Prizes; best: Best
  bananas: number
  /** More than ever before on this way. */
  record: boolean
  /** How many of the four he caught. */
  friends: number
  /** The boss had him in a cage, and now he can be played. */
  newFriend: MonkeyId | null
  onNext(): void; onAgain(): void; onMap(): void
  /** He plays on as this friend. */
  onChoose(who: MonkeyId): void
}
/** Short: what he won, and one big button to the next place. */
export function Result({ stop, won, best, bananas, record, friends, newFriend, onNext, onAgain, onMap, onChoose }: ResultProps) {
  const play = useContext(Sounds), { boss } = stop, kinds = prizesOfPlace(stop), [quick, setQuick] = useState(false), [chosen, setChosen] = useState(false), { told, tell, hop } = useTold()
  useEffect(() => {
    if (quick) return
    const clocks = kinds.flatMap((k, i) => (won[k] ? [setTimeout(() => play('star'), (FIRST + i * NEXT) * 1000 + 160)] : []))
    if (newFriend) clocks.push(setTimeout(() => { play('unlock'); speak(`${WORDS.newFriend} ${MONKEY_NAMES[newFriend]}!`, 0, true) }, FOUND * 1000))
    return () => clocks.forEach(clearTimeout)
  }, [quick])
  // Two prizes of a boss hang wide apart: his friend is between them.
  const wide = newFriend ? 42 : 33
  return (
    <Page name="result" onPointerDown={() => setQuick(true)}>
      <Garland />
      {newFriend && (
        <Hang x={0} drop={9} size={42}>
          <Press pic={`face-${newFriend}`} label={`${WORDS.newFriend} ${MONKEY_NAMES[newFriend]}`} sound="unlock" className={`found ${hop('friend')}`} onTap={() => { setChosen(true); onChoose(newFriend); tell('friend', GIFT_LINES[newFriend]) }}><Unwrap />{chosen && <Pic name="pip-on" className="mark" />}</Press>
          <p className="ribbon"><Pic name="ribbon" /><span>{MONKEY_NAMES[newFriend]}</span></p>
        </Hang>
      )}
      {kinds.map((k, i) => {
        const line = prizeLine(k, best, stop)
        return (
          <Hang key={k} x={(i - (kinds.length - 1) / 2) * wide * (newFriend ? 2 : 1)} drop={kinds.length === 3 && i === 1 ? 16 : 13} size={30} late={i * 0.06}>
            {/* One from an earlier run is there at once. One of this run is sewn on. */}
            <Badge kind={k} got={best[k]} late={!won[k] ? undefined : quick ? 0 : FIRST + i * NEXT} line={line} hop={hop(k)} onTap={() => tell(k, line)} />
            {k === 'through' && !boss && <Label className="tally"><Pic name="banana" className="what" />{bananas}{record && <Pic name="pip-on" className="mark" />}</Label>}
            {k === 'friends' && <Label className="tally">{friends} / 4</Label>}
          </Hang>
        )
      })}
      <Told told={told} />
      <Hang x={13} side="left" drop={15} size={15} late={0.1}><Press pic="b-map" label={WORDS.map} sound="back" onTap={onMap} /></Hang>
      <Press pic="b-again" label={WORDS.again} className="thumb left" onTap={onAgain} />
      <Press pic="go-next" label={WORDS.next} main className="thumb right on" onTap={onNext} />
    </Page>
  )
}

/** Seconds until the first friend hops, and between two of them. */
const HOPS = { first: 0.9, next: 0.28 }
/** The end of the whole way: every monkey hangs from the vine, and behind the page all of them dance. A tap tells what one can do. */
export function End({ stage, onNext }: { stage: number; onNext(): void }) {
  const message = milestone(stage)
  const [greeted, greet] = useState<MonkeyId[]>([])
  const together = greeted.length === MONKEYS.length
  const play = useContext(Sounds), { told, tell, hop } = useTold()
  useEffect(() => {
    const clocks = MONKEYS.map((_, i) => setTimeout(() => play('star'), (HOPS.first + i * HOPS.next) * 1000)); clocks.push(setTimeout(() => { play('unlock'); speak(message, 0, true) }, (HOPS.first + MONKEYS.length * HOPS.next) * 1000))
    return () => clocks.forEach(clearTimeout)
  }, [])
  return (
    <Page name="result end">
      <Garland />
      {MONKEYS.map((m, i) => (
        <Hang key={m} x={(i - 2) * 25} drop={i % 2 ? 17 : 14} size={21} late={0.08 * i}>
          <Press pic={`face-${m}`} label={MONKEY_NAMES[m]} className={`free ${hop(m)}`} style={{ '--when': `${HOPS.first + i * HOPS.next}s` } as CSSProperties} onTap={() => {
            if (!greeted.includes(m)) {
              greet([...greeted, m])
              if (greeted.length + 1 === MONKEYS.length) {
                play('unlock')
                tell(m, 'Together again!')
                return
              }
            }
            tell(m, GIFT_LINES[m])
          }}>{greeted.includes(m) && <Pic name="pip-on" className="mark"/>}</Press>
        </Hang>
      ))}
      <p className="ribbon" style={{visibility:told ? "hidden" : "visible"}}><Pic name="ribbon" /><span>{together ? 'Together again!' : message}</span></p>
      <Told told={told} />
      <Press pic="go-next" label={WORDS.map} main className="thumb right on" onTap={onNext} />
    </Page>
  )
}

const STITCHES = 30
/** A patch is sewn on while the place gets ready. Every stitch is real progress. `opens`: the place is new, so its cover opens here. */
export const Loading = ({ done, pic = 'face-yaya', opens }: { done: number; pic?: PicName; opens?: boolean }) => {
  const n = Math.round(done * STITCHES)
  return (
    <Page name={`loading ${opens ? 'opens' : ''}`} role="progressbar" aria-label={WORDS.loading} aria-valuenow={Math.round(done * 100)}>
      <div className="patch"><Pic key={pic} name={pic} className="what" />{opens && <Unwrap />}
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
