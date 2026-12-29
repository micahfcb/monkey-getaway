import { record } from "./records.ts"
import type { Progress } from '../game/progress.ts'
import { WAY } from '../sim/rush/way.ts'
import { hoopOf } from '../ui/parts.tsx'
import { Pic, type PicName } from '../ui/pic.tsx'
import { nameOf } from '../ui/words.ts'
import { available, games, type Mode } from './modes.ts'
import { useState } from 'react'
const art:Record<Mode,PicName>={free:'hoop-swings',rush:'hoop-beaver',endless:'hoop-3',fruit:'banana'}
export function Arcade({progress,back,start}:{progress:Progress;back():void;start(mode:Mode,index:number):void}){
  const [mode,pick]=useState<Mode>()
  const [at,select]=useState(0)
  const choices=mode?available(mode,progress):[]
  const stop=WAY[choices[at]]
  return <>
    <header><button aria-label="Back" onClick={()=>mode?pick(undefined):back()}>‹</button><strong>{mode?games[mode][0]:'Playroom'}</strong><span/></header>
    {mode ? <div className="arcade-pick">
      <button aria-label="Previous" onClick={()=>select((at+choices.length-1)%choices.length)}>‹</button>
      <button onClick={()=>start(mode,choices[at])}><Pic name={hoopOf(stop)}/>{nameOf(stop)}</button>
      <button aria-label="Next" onClick={()=>select((at+1)%choices.length)}>›</button>
    </div> :
    <div className="island-grid arcade">
      {(Object.keys(games) as Mode[]).map(m=>{
        const open=available(m,progress).length>0
        return <button key={m} disabled={!open} onClick={()=>{select(0);pick(m)}}>
          <Pic name={open?art[m]:'cover'}/><strong>{games[m][0]}</strong>
          <small>{open?games[m][1]:m==='rush'?'Reach Beaver':'Try practice first'}</small>
        </button>
      })}
    </div>}
    <footer>{mode?<><span>Best {record(mode)}</span><button className="book-link" onClick={()=>start(mode,choices[at])} >▶ Play</button></>:<span>Keep your adventure save</span>}</footer>
  </>
}
