/** Choose a monkey: the friends hang from the vine at the left, and the chosen one stands in the world at the right. A tap also tells what he can do better. Behind the saved friends hangs one cover: somebody is still missing, and nobody knows who. */
import { useEffect, useState } from 'react'
import type { MonkeyId } from '../../sim/types.ts'
import { Garland, Hang, Label, Page, Press } from '../parts.tsx'
import { Pic } from '../pic.tsx'
import { MONKEYS } from '../../sim/rush/way.ts'
import { Told, useTold } from '../Told.tsx'
import { GIFT_LINES, MONKEY_NAMES, WORDS } from '../words.ts'

export type PickProps = { saved: MonkeyId[]; monkey: MonkeyId; /** The choice counts at once, so no way out of this page can lose it. */ onLook(who: MonkeyId): void; onPlay(): void; onBack(): void }
/** Where each friend hangs: page units from the left edge, and under the upper one. Two rows, and the lower cords pass between the upper friends. */
const PLACES = [[31, 17], [40.5, 42], [50, 18], [59.5, 43], [69, 17]] as const

export function Pick({ saved, monkey, onLook, onPlay, onBack }: PickProps) {
  const [who, setWho] = useState(monkey), [no, setNo] = useState(0), { told, tell } = useTold(), friends = MONKEYS.filter((m) => saved.includes(m))
  const look = (m: MonkeyId) => { setNo(0); setWho(m); onLook(m); tell(m, GIFT_LINES[m]) }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const by = e.code === 'ArrowRight' ? 1 : e.code === 'ArrowLeft' ? -1 : 0
      if (by) look(friends[(friends.indexOf(who) + by + friends.length) % friends.length])
    }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  })
  return (
    <Page name="pick">
      <Hang x={13} side="left" drop={15} size={15}><Press pic="b-back" label={WORDS.back} sound="back" onTap={onBack} /></Hang>
      {friends.map((m, i) => {
        const [x, drop] = PLACES[i]
        return (
          <Hang key={m} x={x} side="left" drop={drop} size={18.5} late={0.04 * i}>
            <Press pic={`face-${m}`} label={MONKEY_NAMES[m]} className={`friend ${m === who ? 'chosen' : ''}`} onTap={() => look(m)}>
              {m === who && <Pic name="pip-on" className="mark" />}
            </Press>
          </Hang>
        )
      })}
      {friends.length < MONKEYS.length && (
        <Hang x={PLACES[friends.length][0]} side="left" drop={PLACES[friends.length][1]} size={18.5} late={0.04 * friends.length}>
          <Press pic="cover" label={WORDS.secret} className={`friend ${no ? `no${no % 2}` : ''}`} onTap={() => setNo((n) => n + 1)} />
        </Hang>
      )}
      <Garland />
      <Label className="name">{MONKEY_NAMES[who]}</Label>
      <Told told={told} />
      <Press pic="go-play" label={`${WORDS.play} ${MONKEY_NAMES[who]}`} main className="big start" sound="unlock" onTap={onPlay} />
    </Page>
  )
}
