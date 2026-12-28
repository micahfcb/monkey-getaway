/** Three big cards, one for each test game. They hang low, because the thumbs wait in the lower corners. */
import { useState } from 'react'
import { Garland, Hang, Label, Page, Press, usePageHeight } from '../parts.tsx'
import { Pic } from '../pic.tsx'
import { TESTS, type TestGame } from '../tests.ts'
import { WORDS } from '../words.ts'

/** Page units: the width of a card, from middle to middle, its height with the room under it, and the least and most room above. */
const CARD = 50, STEP = 50.5, ROOM = 57.5, LEAST = 32, MOST = 46

export function Testing({ onOpen, onBack }: { onOpen(id: TestGame['id']): void; onBack(): void }) {
  const [no, setNo] = useState({ id: '', n: 0 }), [going, setGoing] = useState(false), drop = Math.min(MOST, Math.max(LEAST, usePageHeight() - ROOM)), first = TESTS.findIndex((t) => t.ready)
  const tap = (t: TestGame) => {
    if (going) return
    if (!t.ready) { setNo(({ n }) => ({ id: t.id, n: n + 1 })); return }
    setGoing(true); setTimeout(() => onOpen(t.id), 260) // so the tap is heard and seen
  }
  return (
    <Page name="testing">
      <div className="veil" />
      <Hang x={13} side="left" drop={15} size={15}><Press pic="b-back" label={WORDS.back} sound="back" main={first < 0} onTap={() => { if (!going) onBack() }} /></Hang>
      {TESTS.map((t, i) => (
        <Hang key={t.id} x={(i - 1) * STEP} drop={drop} size={CARD} late={0.05 * i}>
          <Press pic={t.ready ? t.pic : t.off} label={t.ready ? t.name : `${t.name}: ${WORDS.sewing}`} main={i === first} sound={t.ready ? 'open' : null} className={`card ${no.id === t.id ? `no${no.n % 2}` : ''}`} onTap={() => tap(t)}>
            {!t.ready && <Pic name="needle" className="sews" />}
            <Label className="title">{t.ready ? t.name : WORDS.sewing}</Label>
          </Press>
        </Hang>
      ))}
      <Garland />
    </Page>
  )
}
