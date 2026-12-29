import savePatch from '../club/art/check.webp'
import erasePatch from '../club/art/minus.webp'
import { useEffect, useRef, useState } from 'react'
import type { Progress } from '../game/progress.ts'
import type { AudioApi } from '../sim/types.ts'
import { Pic, loadSheet } from '../ui/pic.tsx'
import { places, prepare } from './cloth.ts'
import { Kart, Toy } from './Toys.tsx'
import { courses, loadBook, saveBook, tiles, titles, type Tile, type Track } from './rally.ts'
import { Race } from './Race.tsx'
import './playground.css'

const labels = { banana:'Banana', star:'Turbo', cap:'Jump', bee:'Duck', empty:'Erase' }
type Props = {progress:Progress;close():void;ui?:AudioApi['ui']}

function Editor({world,initial,back,save}: {world:number;initial:Track;back():void;save(track:Track):void}) {
  const [brush,pick] = useState<Tile>('banana')
  const [stack,setStack] = useState([initial])
  const course = stack[stack.length-1]
  const [ask,confirmBack] = useState(false)
  const leave = () => course.some((t,i)=>t!==initial[i]) ? confirmBack(true) : back()
  useEffect(()=>{
    const cancel = (e:Event) => {
      e.preventDefault(); e.stopPropagation()
      if (ask) confirmBack(false)
      else leave()
    }
    document.addEventListener('cancel',cancel,true)
    return ()=>document.removeEventListener('cancel',cancel,true)
  })
  const drag = useRef<{id:number; tile:Tile; last:number}|null>(null)
  function stamp(index:number, tile:Tile, continuing=false) {
    setStack(history=>{
      const latest = history[history.length-1]
      const next = latest.map((t,n)=>index===n?tile:t)
      // A swipe across many cells is one stroke. Undo should lift the whole stroke.
      return [...history.slice(-50,continuing ? -1 : undefined),next]
    })
  }
  function paint(track: Track) { setStack(old=>[...old.slice(-50),track]) }
  if(ask) return <div className="pg-discard"><div className="pg-board">
    <strong>Leave without saving?</strong>
    <button autoFocus className="pg-btn pg-go" onClick={()=>confirmBack(false)}>Keep building</button>
    <button className="pg-btn" onClick={back}>Discard changes</button>
  </div></div>
  return <div className={`pg-menu pg-editor pg-world-${world}`}>
    <div className="pg-tools">
      <button aria-label="Cancel" className="pg-return" onClick={leave}><Pic name="b-back"/></button>
      <strong>{titles[world]}</strong>
      <button className="pg-btn" disabled={stack.length===1} onClick={()=>setStack(stack.slice(0,-1))}>Undo</button>
      <button className="pg-btn" onClick={()=>paint(courses[world])}>Reset</button>
      <button className="pg-btn" onClick={()=>paint(course.map(()=>'empty'))}>Clear</button>
      <button className="pg-btn pg-go" disabled={course.every(t=>t==='empty')} onClick={()=>save(course)}><img className="pg-stitch" alt="" src={savePatch}/>Save</button>
    </div>
    <div className="pg-layout"
      onPointerDown={e=>{
        if (drag.current || e.button !== 0) return
        const cell = (e.target as Element).closest<HTMLElement>('.pg-cell')
        if (!cell) return
        e.currentTarget.setPointerCapture(e.pointerId)
        const index = Number(cell.dataset.index)
        drag.current = {id:e.pointerId, tile:brush, last:index}
        stamp(index,brush)
      }}
      onPointerMove={e=>{
        const stroke = drag.current
        if (stroke?.id!==e.pointerId) return
        const cell = document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('.pg-cell')
        if (!cell) return
        const index = Number(cell.dataset.index)
        if (index===stroke.last) return
        stroke.last = index
        stamp(index, stroke.tile, true)
      }}
      onLostPointerCapture={e=>{if (drag.current?.id===e.pointerId) drag.current=null}}>
      {[0,1,2].map(page=><div key={page} className="pg-panel">
        {[2,1,0].map(y=>{
          const row = page*3+y
          return <div key={row}><b>{row+1}</b>
            {course.slice(row*3,row*3+3).map((tile,x)=>{
              const index = row*3+x
              return <button key={index} className={`pg-cell${tile==='empty'?' pg-bare':''}`}
                aria-label={`Row ${row+1} lane ${x+1}, ${tile==='empty'?'empty':labels[tile]}`}
                data-index={index} onClick={e=>{if(!e.detail) stamp(index,brush)}}>
                <Toy tile={tile}/>
              </button>})}
          </div>
        })}
      </div>)}
    </div>
    <div className="pg-palette">{tiles.map(tile=><button key={tile} className="pg-btn"
      aria-pressed={tile===brush} onClick={()=>pick(tile)}>
      {tile==='empty'?<img className="pg-stitch" alt="" src={erasePatch}/>:<Toy tile={tile}/>}{labels[tile]}
    </button>)}</div>
  </div>
}

export default function Playground({progress,close,ui}: Props) {
  const [book, setBook] = useState(loadBook)
  const [world, choose] = useState(0)
  const [custom, useMine] = useState(!!book[0])
  const [editing, edit] = useState(false)
  const [count, play] = useState(0)
  const [game, setGame] = useState(0)
  const [temporary, warn] = useState(false)
  useEffect(()=>{ for (const id of ['play','rush','foe'] as const) void loadSheet(id) },[])
  useEffect(()=>prepare(world),[world])
  const track = custom && book[world] || courses[world]
  function save(track:Track) {
    const copies = [...book]
    copies[world] = track
    warn(!saveBook(copies))
    setBook(copies)
    useMine(true)
    edit(false)
  }
  return <div className={'pg'+(progress.settings.reducedMotion?' pg-still':'')} onClick={e=>{
    if ((e.target as Element).closest('button')) ui?.('tap')
  }}>
    {count ? <Race key={game} count={count} world={world} track={track} ui={ui} settings={progress.settings}
      back={()=>play(0)} replay={()=>setGame(game+1)}/> :
      editing ? <Editor world={world} initial={track} save={save} back={()=>edit(false)}/> :
      <div className="pg-menu">
        <div className="pg-tools">
          <button className="pg-return" aria-label="Back to club" onClick={close}><Pic name="b-back"/></button>
          <strong>Banana Rally</strong>
          <button className="pg-btn" onClick={()=>edit(true)}>Build a track</button>
        </div>
        <div className="pg-cards">
          {titles.map((title,index)=><button key={index} aria-pressed={world===index} onClick={()=>{choose(index);useMine(!!book[index])}}>
            <div><img src={places[index].card} alt="" draggable={false}/></div>
            <strong>{title}</strong>
            {book[index] && <b><Toy tile="star"/></b>}
          </button>)}
        </div>
        <div className="pg-start">
          <div className="pg-tips">
            {book[world] ? <>
              <button aria-pressed={!custom} className="pg-btn" onClick={()=>useMine(false)}>Original</button>
              <button aria-pressed={custom} className="pg-btn" onClick={()=>useMine(true)}><Toy tile="star"/>Mine</button>
              {temporary && <small>Until you leave</small>}
            </> : <>
              <Toy tile="star"/>Turbo <Toy tile="cap"/>Jump <Toy tile="bee"/>Duck
            </>}
          </div>
          <div className="pg-racers">
            <button aria-label="1 player" className="pg-btn" onClick={()=>play(1)}><Kart player={0}/>1 player</button>
            <button aria-label="2 players" className="pg-btn pg-go" onClick={()=>play(2)}><Kart player={0}/><Kart player={1}/>2 players</button>
          </div>
        </div>
      </div>}
  </div>
}
