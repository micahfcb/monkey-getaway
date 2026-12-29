import { Arcade } from './Arcade.tsx'
import type { Mode } from './modes.ts'
import { Book } from './Book.tsx'
import { useEffect, useRef, useState } from 'react'
import { nextStop, openStops, type Progress } from '../game/progress.ts'
import { WAY } from '../sim/rush/way.ts'
import { nameOf } from '../ui/words.ts'
import { hoopOf } from '../ui/parts.tsx'
import { Pic } from '../ui/pic.tsx'
import './club.css'

type Props = { initial:"islands"|"arcade"|"book"; start(mode:Mode,index:number):void; progress: Progress; close(): void; travel(i: number): void }
export function Club({ progress, close, travel, start, initial }: Props) {
  const [arcade,play] = useState(initial==='arcade')
  const [book,read] = useState(initial==='book')
  const sheet = useRef<HTMLDialogElement>(null)
  const front = Math.min(nextStop(progress), WAY.length - 1)
  const islands = WAY.map((stop, i) => ({stop, i})).filter(({i,stop}) => i === 0 || stop.number === 1)
  const [page, turn] = useState(() => Math.floor(Math.max(0,islands.filter(x=>x.i<=front).length-1)/8))
  useEffect(() => {
    const el = sheet.current!
    el.showModal()
    return () => el.close()
  }, [])
  return <dialog className="club" ref={sheet} aria-label="Clubhouse" onCancel={e=>{e.preventDefault();close()}}>
    {arcade ? <Arcade progress={progress} back={()=>play(false)} start={start}/> : book ? <Book progress={progress} back={()=>read(false)} /> : <>
    <header>
      <button onClick={close} aria-label="Back">‹</button>
      <strong>My islands</strong>
      <button className="resume" onClick={()=>travel(front)}><Pic name="go-play" />{nameOf(WAY[front])}</button>
    </header>
    <div className="island-grid">
      {islands.slice(page*8,page*8+8).map(({i,stop},slot)=>{
        const end = islands[page*8+slot+1]?.i ?? WAY.length
        const locked = i >= openStops(progress)
        const won = WAY.slice(i,end).filter(x=>progress.done[x.level.id]).length
        const title = nameOf(stop).replace(/ 1$/,'')
        return <button key={i} disabled={locked} className={i<=front && front<end?'here':''}
          aria-label={locked?'Locked':title} onClick={()=>travel(i)}>
          <Pic name={locked?'cover':hoopOf(stop)} />
          <span>{locked?'?':title}</span>
          <span className="dots">{WAY.slice(i,end).map((x,n)=><i key={n} className={n<won?'earned':''}/>)}</span>
        </button>
      })}
    </div>
    <footer>
      <button aria-label="Earlier islands" disabled={!page} onClick={()=>turn(page-1)}>‹</button>
      <span>{page+1} / {Math.ceil(islands.length/8)}</span>
      <button aria-label="More islands" disabled={(page+1)*8>=islands.length} onClick={()=>turn(page+1)}>›</button>
      <button className="book-link" onClick={()=>read(true)}>★ Book</button>
      <button className="book-link" onClick={()=>play(true)}>Playroom</button>
    </footer></>}
  </dialog>
}
