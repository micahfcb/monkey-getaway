import { useState, type CSSProperties } from 'react'
import { Garland, Hang, Label, Page, Press, s, usePageWidth } from '../parts.tsx'
import { Pic, type PicName } from '../pic.tsx'
import { droop, vineAt } from '../size.ts'
import { TITLE, WORDS } from '../words.ts'

/** Picture, width of the letter, and the place of its cord inside of it: the same numbers as in art/ui/title.py. */
type Letter = [PicName, number, number]
const MONKEY: Letter[] = [['title-M', 1.6, 0.8], ['title-o', 1.36, 0.68], ['title-n', 1, 0.5], ['title-k', 0.98, 0.18], ['title-e', 1.1, 0.55], ['title-y', 1.06, 0.18]]
const GETAWAY: Letter[] = [['title-G2', 1.46, 0.74], ['title-e2', 1.1, 0.55], ['title-t2', 0.84, 0.36], ['title-a2', 1.04, 0.84], ['title-w2', 1.4, 0.18], ['title-a2', 1.04, 0.84], ['title-y2', 1.06, 0.18]]
const PICTURE = 2.6, GAP = 0.05
/** The lettering in page units: its left edge, the size of the small letters, and where the pictures of the letters begin. */
const LEFT = 9, BIG = { size: 9.8, top: 9.5 }, SMALL = { size: 7.7, top: 34, left: 7 }, BAR = { left: -3, top: 25, width: 80 }

/** A row of letters. `vine`: how high the vine hangs over a place of the row, both in page units. Each letter swings on its own cord. */
function Row({ letters, size, top, left = 0, late, vine }: { letters: Letter[]; size: number; top: number; left?: number; late: number; vine(x: number): number }) {
  let pen = 0
  const wide = letters.reduce((w, [, l]) => w + l + GAP, -GAP)
  return (
    <span className="letters" style={{ left: s(left), top: s(top), width: s(wide * size) }}>
      {letters.map(([pic, w, hook], i) => {
        const x = pen + hook - PICTURE / 2, sag = Math.sin(((pen + hook) / wide) * Math.PI) * 0.12, up = top + sag * size - vine(left + (pen + hook) * size)
        pen += w + GAP
        return <span key={i} className="letter" style={{ left: s(x * size), top: s(sag * size), width: s(PICTURE * size), '--late': `${late + i * 0.07}s`, '--i': i, '--up': s(up) } as CSSProperties}><span className="swings"><span className="more"><Pic name="cord" /></span><Pic name={pic} /></span></span>
      })}
    </span>
  )
}

export function Title({ sound, onPlay, onTesting, onSettings, onSound }: { sound: boolean; onPlay(): void; onTesting(): void; onSettings(): void; onSound(): void }) {
  const [leaving, setLeaving] = useState(false), wide = usePageWidth()
  return (
    <Page name={`title ${leaving ? 'leaving' : ''}`}>
      <h1 className="logo" aria-label={TITLE}>
        <span className="bar" style={{ left: s(BAR.left), top: s(BAR.top), width: s(BAR.width) }}>
          {[BAR.left + 1.5, BAR.left + BAR.width - 1.5].map((x) => <span key={x} className="tie" style={{ left: s(x - BAR.left), height: s(BAR.top + 1.4 - vineAt(LEFT + x - wide / 2, wide)) }}><Pic name="cord" /></span>)}<Pic name="vine" />
        </span>
        <Row letters={MONKEY} {...BIG} late={0.1} vine={(x) => vineAt(LEFT + x - wide / 2, wide)} />
        <Row letters={GETAWAY} {...SMALL} late={0.45} vine={(x) => BAR.top + droop(((x - BAR.left) / BAR.width) * 2 - 1) * BAR.width} />
      </h1>
      <Press pic="go-play" label={WORDS.play} main className="big start" onTap={() => { setLeaving(true); setTimeout(onPlay, 260) }} />
      <Press pic="go-testing" label={WORDS.testing} sound="open" className="tries" onTap={() => { setLeaving(true); setTimeout(onTesting, 260) }}><Label className="title">{WORDS.testing}</Label></Press>
      <Hang x={13} side="right" drop={15} size={15} late={0.5}><Press pic="b-gear" label={WORDS.settings} sound="open" onTap={onSettings} /></Hang>
      <Hang x={31} side="right" drop={18} size={15} late={0.4}><Press pic={sound ? 'b-sound' : 'b-sound-off'} label={WORDS.sound} onTap={onSound} /></Hang>
      <Garland />
    </Page>
  )
}
