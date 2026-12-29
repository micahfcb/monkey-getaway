import { useEffect } from 'react'
import { retryCue } from '../milestones.ts'
import { speak } from '../voice.ts'
/** After the last fall: a soft splash, and the way back into the game. The queens come back at once, so "again" needs no words. */
import type { Flag } from '../../sim/rush/help.ts'
import type { BossId, MonkeyId } from '../../sim/types.ts'
import { Garland, Hang, Page, Press } from '../parts.tsx'
import { Pic, type PicName } from '../pic.tsx'
import { WORDS } from '../words.ts'
import { Queen, QUEENS } from './Display.tsx'
import './rush.css'

/** Seconds until the first queen is sewn on again, and between two of them. */
const FIRST = 0.35, NEXT = 0.22

function RetryCue({ flag }: { flag?: Flag }) {
  const cue = retryCue(flag)
  useEffect(() => {
    const timer = setTimeout(() => speak(cue, 0, true), 740)
    return () => clearTimeout(timer)
  }, [cue])
  return <span className="retry-cue">{cue}</span>
}

export const Over = ({ foe, portrait, queens, crew, friends, flag, onGoOn, onAgain, onBack }: { /** The boss who won, and laughs. */ foe?: BossId | null; portrait: PicName; /** So many come back. */ queens: number; /** The four whom he chases, and per friend: has he caught him? */ crew: readonly MonkeyId[]; friends: readonly boolean[]; /** Where he goes on: at a flag, or with the hearts that the boss has left. Without it he begins again. */ flag?: Flag; onGoOn(): void; onAgain(): void; onBack(): void }) => (
  <Page name="over">
    <div className="veil" /><Garland /><RetryCue flag={flag}/>
    <div className="queens" data-seats={queens}>{QUEENS.slice(0, queens).map((i) => <Queen key={i} i={i} state="coming" late={FIRST + i * NEXT} />)}</div>
    <Pic name="splash" className="splash" />
    {foe ? <Pic name={portrait} className="giggle boss" /> : crew.map((who, i) => <Pic key={who} name={`face-${who}${friends[i] ? '' : '-off'}` as PicName} className={`giggle at${i}`} />)}
    <Hang x={13} side="left" drop={15} size={15}><Press pic="b-map" label={WORDS.map} sound="back" onTap={onBack} /></Hang>
    {foe && <div className="left-hearts">{[0, 1, 2].map((i) => <Pic key={i} name={i < (flag?.hearts ?? 3) ? 'heart' : 'heart-off'} />)}</div>}
    {/* The big button goes on. To begin again is a small one, far from the thumbs. */}
    {flag && <Hang x={31} side="left" drop={18} size={15} late={0.08}><Press pic="b-again" label={WORDS.again} onTap={onAgain} /></Hang>}
    <Press pic={!flag ? 'go-again' : foe ? 'go-play' : 'go-flag'} label={!flag ? WORDS.again : foe ? WORDS.goOn : WORDS.fromFlag} main className="big-again" onTap={flag ? onGoOn : onAgain} />
  </Page>
)
