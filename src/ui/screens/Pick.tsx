/** Choose a monkey: the friends hang from the vine at the left, and the chosen one stands in the world at the right. A friend who is not saved yet is still a drawing on the cloth. */
import { useEffect, useState } from 'react'
import type { MonkeyId } from '../../sim/types.ts'
import { Garland, Hang, Label, Page, Press } from '../parts.tsx'
import { Pic, type PicName } from '../pic.tsx'
import { MONKEYS } from '../trip.ts'
import { MONKEY_NAMES, WORDS } from '../words.ts'

export type PickProps = { saved: MonkeyId[]; monkey: MonkeyId; /** The choice counts at once, so no way out of this page can lose it. */ onLook(who: MonkeyId): void; onPlay(): void; onBack(): void }
/** Where each friend hangs: page units from the left edge, and under the upper one. Two rows, and the lower cords pass between the upper friends. */
const PLACES = [[31, 17], [40.5, 42], [50, 18], [59.5, 43], [69, 17]] as const

export function Pick({ saved, monkey, onLook, onPlay, onBack }: PickProps) {
  const [who, setWho] = useState(monkey), [no, setNo] = useState<{ who: MonkeyId; n: number } | null>(null)
  const look = (m: MonkeyId) => { if (saved.includes(m)) { setNo(null); setWho(m); onLook(m) } else setNo((x) => ({ who: m, n: (x?.n ?? 0) + 1 })) }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const by = e.code === 'ArrowRight' ? 1 : e.code === 'ArrowLeft' ? -1 : 0
      if (by) look(saved[(saved.indexOf(who) + by + saved.length) % saved.length])
    }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  })
  return (
    <Page name="pick">
      <Hang x={13} side="left" drop={15} size={15}><Press pic="b-back" label={WORDS.back} sound="back" onTap={onBack} /></Hang>
      {MONKEYS.map((m, i) => {
        const have = saved.includes(m), [x, drop] = PLACES[i]
        return (
          <Hang key={m} x={x} side="left" drop={drop} size={18.5} late={0.04 * i}>
            <Press pic={`face-${m}${have ? '' : '-off'}` as PicName} label={have ? MONKEY_NAMES[m] : `${MONKEY_NAMES[m]}: ${WORDS.notYet}`} className={`friend ${m === who ? 'chosen' : ''} ${no?.who === m ? `no${no.n % 2}` : ''}`} onTap={() => look(m)}>
              {m === who && <Pic name="pip-on" className="mark" />}
            </Press>
          </Hang>
        )
      })}
      <Garland />
      <Label className="name">{MONKEY_NAMES[who]}</Label>
      <Press pic="go-play" label={`${WORDS.play} ${MONKEY_NAMES[who]}`} main className="big start" sound="unlock" onTap={onPlay} />
    </Page>
  )
}
