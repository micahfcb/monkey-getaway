/** Pictures of the interface: photographs of sewn cloth, made by `art/ui`, on three sheets. */
import { memo, type CSSProperties } from 'react'
import { asset } from '../asset.ts'
import { CUTS, SHEETS, type Cut, type PicName as PackedName, type Sheet } from './sheet.ts'

import type { Chapter } from '../sim/rush/chapters.ts'

export type PicName = PackedName | `hoop-${Chapter}-${0 | 1 | 2 | 3 | 4}`
const packed = (name: PicName): name is PackedName => name in CUTS
export const patchUrl = (id: string) => asset(`ui/patch/${id}.webp`)

const pc = (n: number) => `${+(n * 100).toFixed(4)}%`
/** Shows one cut of a sheet at any size, and keeps the empty border that the full picture had. */
function cutStyle([sheet, x, y, w, h, left, top, fullW, fullH]: Cut): CSSProperties {
  const [W, H] = SHEETS[sheet]
  return {
    left: pc(left / fullW), top: pc(top / fullH), width: pc(w / fullW), height: pc(h / fullH),
    backgroundImage: `var(--sheet-${sheet})`, backgroundSize: `${pc(W / w)} ${pc(H / h)}`, backgroundPosition: `${pc(x / (W - w))} ${pc(y / (H - h))}`,
  }
}
const styles = Object.fromEntries(Object.entries(CUTS).map(([n, c]) => [n, cutStyle(c)])) as Record<PackedName, CSSProperties>
export const ratioOf = (name: PicName): number => packed(name) ? CUTS[name][7] / CUTS[name][8] : 1

export const Pic = memo(function Pic({ name, className = '', style }: { name: PicName; className?: string; style?: CSSProperties }) {
  return <span className={`pic ${className}`} style={{ aspectRatio: ratioOf(name), ...style }} aria-hidden="true"><i style={packed(name) ? styles[name] : { inset: 0, backgroundSize: 'contain', backgroundImage: `url("${patchUrl(name.slice(5))}")` }} /></span>
})

const wanted = new Map<Sheet, Promise<void>>()
/** Downloads and decodes a sheet before a page needs it, so nothing pops in. It never fails: a lost picture must not stop the game. */
export function loadSheet(sheet: Sheet): Promise<void> {
  let p = wanted.get(sheet)
  if (!p) {
    const img = new Image(), url = asset(`ui/${sheet}.webp`)
    p = new Promise<void>((done) => {
      let tries = 0
      const finish = () => { document.documentElement.style.setProperty(`--sheet-${sheet}`, `url("${url}")`); done() }
      // Decoding may wait for the next drawn frame, and a covered tab draws none.
      img.onload = () => { const clock = setTimeout(finish, 400); img.decode().catch(() => {}).then(() => { clearTimeout(clock); finish() }) }
      img.onerror = () => { if (++tries < 4) setTimeout(() => { img.src = `${url}${url.includes('?') ? '&' : '?'}try=${tries}` }, 600 * tries); else { wanted.delete(sheet); done() } }
      img.src = url
    })
    wanted.set(sheet, p); keep.push(img)
  }
  return p
}
const keep: HTMLImageElement[] = []
