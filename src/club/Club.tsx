import { Arcade } from './Arcade.tsx'
import type { Mode } from './modes.ts'
import { Book } from './Book.tsx'
import { useContext, useEffect, useRef, useState } from 'react'
import { nextStop, openStops, type Progress } from '../game/progress.ts'
import { WAY } from '../sim/rush/way.ts'
import { nameOf } from '../ui/words.ts'
import { hoopOf, Sounds } from '../ui/parts.tsx'
import { Pic } from '../ui/pic.tsx'
import { Pill, Round } from './Cloth.tsx'
import sticker from './art/book.webp'
import toys from './art/playroom.webp'
import './club.css'

type Props = { initial:"islands"|"arcade"|"book"; start(mode:Mode,index:number):void; progress: Progress; close(): void; travel(i: number): void }
export function Club({ progress, close, travel, start, initial }: Props) {
  const [arcade,play] = useState(initial==='arcade')
  const [book,read] = useState(initial==='book')
  const ui = useContext(Sounds)
  const sheet = useRef<HTMLDialogElement>(null)
  const front = Math.min(nextStop(progress), WAY.length - 1)
  const islands = WAY.map((stop, i) => ({stop, i})).filter(({i,stop}) => i === 0 || stop.number === 1)
  const [page, turn] = useState(() => Math.floor(Math.max(0,islands.filter(x=>x.i<=front).length-1)/8))
  useEffect(() => {
    const el = sheet.current!
    el.showModal()
    return () => el.close()
  }, [])
  return <dialog className="club sewn" ref={sheet} aria-label="Clubhouse" onCancel={e=>{e.preventDefault();close()}}>
    {arcade ? <Arcade progress={progress} back={initial==='arcade'?close:()=>play(false)} start={start}/> : book ? <Book progress={progress} travel={travel} back={initial==='book'?close:()=>read(false)} /> : <>
    <header>
      <Round pic="b-back" label="Back" sound={null} onTap={close}/>
      <strong>My islands</strong>
      <Pill onTap={()=>travel(front)}><Pic name="go-play" />{nameOf(WAY[front])}</Pill>
    </header>
    <div className="island-grid">
      {islands.slice(page*8,page*8+8).map(({i,stop},slot)=>{
        const end = islands[page*8+slot+1]?.i ?? WAY.length
        const locked = i >= openStops(progress)
        const won = WAY.slice(i,end).filter(x=>progress.done[x.level.id]).length
        const title = nameOf(stop).replace(/ 1$/,'')
        return <button key={i} disabled={locked} className={'sewn sinks'+(i<=front && front<end?' here':'')}
          aria-label={locked?'Locked':title} onClick={()=>{ui('tap');travel(i)}}>
          <Pic name={locked?'cover':hoopOf(stop)} />
          {!locked && <span>{title}</span>}
          <span className="dots">{WAY.slice(i,end).map((x,n)=>n<won?<Pic key={n} name="pip-on"/>:<i key={n}/>)}</span>
        </button>
      })}
    </div>
    <footer>
      <Round pic="b-left" label="Earlier islands" disabled={!page} onTap={()=>turn(page-1)}/>
      <span>{page+1} / {Math.ceil(islands.length/8)}</span>
      <Round pic="b-right" label="More islands" disabled={(page+1)*8>=islands.length} onTap={()=>turn(page+1)}/>
      <Pill sound="open" onTap={()=>read(true)}><img src={sticker} alt=""/>Book</Pill>
      <Pill sound="open" onTap={()=>play(true)}><img src={toys} alt=""/>Playroom</Pill>
    </footer></>}
  </dialog>
}
