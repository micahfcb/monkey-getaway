import { record } from "./records.ts"
import type { Progress } from '../game/progress.ts'
import { WAY } from '../sim/rush/way.ts'
import { hoopOf, Sounds } from '../ui/parts.tsx'
import { Pill, Round } from './Cloth.tsx'
import { Pic, type PicName } from '../ui/pic.tsx'
import { nameOf } from '../ui/words.ts'
import { available, games, type Mode } from './modes.ts'
import { useContext, useState } from 'react'
const art:Record<Mode,PicName>={free:'hoop-swings',rush:'hoop-beaver',endless:'hoop-3',fruit:'banana'}
export function Arcade({progress,back,start}:{progress:Progress;back():void;start(mode:Mode,index:number):void}){
  const ui=useContext(Sounds)
  const [mode,pick]=useState<Mode>()
  const [at,select]=useState(0)
  const choices=mode?available(mode,progress):[]
  const stop=WAY[choices[at]]
  return <>
    <header><Round pic="b-back" label="Back" sound="back" onTap={()=>mode?pick(undefined):back()}/><strong>{mode?games[mode][0]:'Playroom'}</strong><span/></header>
    {mode ? <div className="arcade-pick">
      <Round pic="b-left" label="Previous" disabled={choices.length<2} onTap={()=>select((at+choices.length-1)%choices.length)}/>
      <button className="pick-place sinks" onClick={()=>{ui('open');start(mode,choices[at])}}><Pic name={hoopOf(stop)}/>{nameOf(stop)}</button>
      <Round pic="b-right" label="Next" disabled={choices.length<2} onTap={()=>select((at+1)%choices.length)}/>
    </div> :
    <div className="island-grid arcade">
      {(Object.keys(games) as Mode[]).map(m=>{
        const open=available(m,progress).length>0
        return <button key={m} className="sewn sinks" disabled={!open} onClick={()=>{ui('open');select(0);pick(m)}}>
          <Pic name={open?art[m]:'cover'}/><strong>{games[m][0]}</strong>
          <small>{open?games[m][1]:m==='rush'?'Reach a boss':'Try practice first'}</small>
        </button>
      })}
    </div>}
    <footer>{mode?<><span>Best {record(mode)}</span><Pill sound="open" onTap={()=>start(mode,choices[at])}><Pic name="go-play"/>Play</Pill></>:<span>Keep your adventure save</span>}</footer>
  </>
}
