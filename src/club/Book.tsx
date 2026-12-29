import { useState } from 'react'
import type { Progress } from '../game/progress.ts'
import { WAY } from '../sim/rush/way.ts'
import { Pic, type PicName } from '../ui/pic.tsx'
import { hoopOf } from '../ui/parts.tsx'
import { nameOf } from '../ui/words.ts'
import { speak } from '../ui/voice.ts'
import { Pill, Round } from './Cloth.tsx'
import { lastPage, stickerGoal } from './album.ts'
import stickers from './art/book.webp'

// Only the four published gallery items. No private scans travel with a save.
const sketches = [
  ['65038d62326be52a','A big idea','face-yaya'],
  ['772e18c68d27e993','The jungle','hoop-1'],
  ['838060ef1e73423f','Monster trucks','hoop-4'],
  ['2c7e0722f5e05350','The beach','hoop-7'],
] as const
function Sketch({id, title, art}:{id:string;title:string;art:PicName}) {
  const [failed,fail] = useState(false)
  return <div className="scrap sewn">
    <div>{failed ? <Pic name="face-yaya"/> : <img alt={title} src={'../games/covers/monkey-getaway-drawing-'+id+'.webp'} onError={()=>fail(true)}/>}
      <span>{failed?'Sketch offline':title}</span></div>
    <button className="sinks" onClick={()=>speak(title,0,true)}>
      {art === 'hoop-4' ? <Truck/> : <Pic name={art}/>}
      <span>In the game</span>
    </button>
  </div>
}
function Truck(){
  const [failed,fail] = useState(false)
  return failed ? <Pic name="hoop-4"/> : <img src="../games/covers/monkey-getaway-3c836910.webp" onError={()=>fail(true)} alt="A red monster truck"/>
}

export function Book({progress,back,travel}:{progress:Progress;back():void;travel(index:number):void}){
  const latest = lastPage(progress)
  const [page,turn] = useState(latest)
  const [selected,pick] = useState<number>()
  const goal = selected === undefined ? undefined : stickerGoal(progress,selected)
  const total = latest+1
  const set = (page:number) => { turn(page); pick(undefined) }
  const stops = WAY.slice(page*10+1,page*10+11)
  const sketch = sketches[page-total]
  const earned = WAY.slice(1).filter(s=>progress.done[s.level.id]).length
  return <>
    <header><Round pic="b-back" label="Back" sound="back" onTap={back}/><strong>{sketch?'From paper to play':'Sticker book'}</strong>
      <Pill onTap={()=>set(sketch?latest:total)}>{sketch?<img src={stickers} alt=""/>:<Pic name="face-yaya"/>}{sketch?'Stickers':'Sketches'}</Pill></header>
    {sketch ? <Sketch key={sketch[0]} id={sketch[0]} title={sketch[1]} art={sketch[2]}/> :
      <div className="stickers sewn">{stops.map((stop,k)=>{
        const best = progress.done[stop.level.id]
        const index = page*10+k+1
        const target = stickerGoal(progress,index)
        return <button key={stop.name} className="sinks" disabled={!best} aria-pressed={selected===index}
          aria-label={target ? nameOf(stop)+'. '+target.line : 'Not collected'}
          onClick={()=>{
            if (!target) return
            pick(index)
            speak(nameOf(stop)+'. '+target.line,0,true)
          }}>
          <Pic name={best?hoopOf(stop):'cover'}/>
          <span className="won">{index}
            {best && !stop.boss && <Pic name={best.friends?'goal-friends':'goal-friends-off'}/>}
            {best && <Pic name={best.queens?'goal-queens':'goal-queens-off'}/>}</span>
        </button>
      })}</div>}
    <footer><Round pic="b-left" label="Previous page" disabled={!page} onTap={()=>set(page-1)}/>
      {goal ? <Pill sound="open" onTap={()=>travel(goal.index)}>
        <Pic name={`goal-${goal.kind}`}/>{goal.label}<Pic name="go-play"/>Map {goal.index}
      </Pill> : <span>{sketch? (page-total+1)+' / '+sketches.length : earned+' of '+(WAY.length-1)}</span>}
      <Round pic="b-right" label="Next page" disabled={page>=total+sketches.length-1} onTap={()=>set(page+1)}/></footer>
  </>
}
