/** After the last fall: a soft splash, and the way back into the game. The three queens come back at once, so "again" needs no words. */
import type { BossId, MonkeyId } from '../../sim/types.ts'
import { Garland, Page, Press } from '../parts.tsx'
import { Pic, type PicName } from '../pic.tsx'
import { WORDS } from '../words.ts'
import { Queen, QUEENS } from './Display.tsx'
import './rush.css'

/** Seconds until the first queen is sewn on again, and between two of them. */
const FIRST = 0.35, NEXT = 0.22

export const Over = ({ foe, crew, friends, onAgain, onBack }: { /** The boss who won, and laughs. */ foe?: BossId | null; /** The four whom he chases, and per friend: has he caught him? */ crew: readonly MonkeyId[]; friends: readonly boolean[]; onAgain(): void; onBack(): void }) => (
  <Page name="over">
    <div className="veil" /><Garland />
    <div className="queens">{QUEENS.map((i) => <Queen key={i} i={i} state="coming" late={FIRST + i * NEXT} />)}</div>
    <Pic name="splash" className="splash" />
    {foe ? <Pic name={`hoop-${foe}` as PicName} className="giggle boss" /> : crew.map((who, i) => <Pic key={who} name={`face-${who}${friends[i] ? '' : '-off'}` as PicName} className={`giggle at${i}`} />)}
    <Press pic="b-map" label={WORDS.map} sound="back" className="small-back" onTap={onBack} />
    <Press pic="go-again" label={WORDS.again} main className="big-again" onTap={onAgain} />
  </Page>
)
