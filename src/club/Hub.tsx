import { lazy, Suspense, useContext, useState, useRef, useEffect, Component, type ReactNode } from 'react'
import { Sounds } from '../ui/parts.tsx'
import knight from '../heroes/art/knight.webp'
import house from '../village/art/house.webp'
import { Pic } from '../ui/pic.tsx'
import type { Progress } from '../game/progress.ts'
import { nextStop } from '../game/progress.ts'
import { WAY } from '../sim/rush/way.ts'
import { nameOf } from '../ui/words.ts'
import { Club } from './Club.tsx'
import type { Mode } from './modes.ts'
import { speak } from '../ui/voice.ts'

const Village = lazy(()=>import('../village/Village.tsx'))
const Heroes = lazy(()=>import('../heroes/Heroes.tsx'))
const Playground = lazy(()=>import('../playground/Playground.tsx'))
const destinations = [
  ['islands','Islands','b-map','#236997'],
  ['village','Village','hoop-1','#368061'],
  ['heroes','Heroes','face-bouncy','#9f4151'],
  ['arcade','Playroom','banana','#b45524'],
  ['playground','Race & build','hoop-turbo-1','#6753a2'],
  ['book','Book','hoop-swings','#376e81'],
] as const
type Place = typeof destinations[number][0]
type Props = {progress:Progress;close():void;travel(i:number):void;start(mode:Mode,i:number):void}

class SafeRoom extends Component<{close():void;children:ReactNode},{broken:boolean}> {
  state={broken:false}
  static getDerivedStateFromError(){return {broken:true}}
  render(){return this.state.broken?<button className="room-back" onClick={this.props.close}>Couldn’t open. Go back</button>:this.props.children}
}
function Full({children,back}:{children:ReactNode;back():void}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const el=ref.current!;el.showModal();return ()=>el.close()},[])
  return <dialog className="full-room" ref={ref} onCancel={e=>{e.preventDefault();back()}}>
    <SafeRoom close={back}><Suspense fallback={<button className="room-back" onClick={back}>Loading… Go back</button>}>{children}</Suspense></SafeRoom>
  </dialog>
}

export function Hub(props:Props) {
  const {progress,close}=props
  const [place,show]=useState<Place>()
  const sound=useContext(Sounds)
  const goBack=()=>{sound('back');show(undefined)}
  const index=Math.min(nextStop(progress),WAY.length-1)
  if(place==='islands'||place==='book'||place==='arcade') return <Club {...props} close={goBack} initial={place}/>
  if(place) return <Full key={place} back={goBack}>
    {place==='village'? <Village progress={progress} close={goBack}/> :
     place==='heroes'? <Heroes progress={progress} close={goBack}/> :
     <Playground progress={progress} close={goBack} ui={sound}/>}
  </Full>
  return <Full back={close}>
    <div className="club hub">
      <header><button aria-label="Back" onClick={close}>‹</button>
        <strong>Clubhouse</strong>
        <button className="resume" onClick={()=>props.travel(index)}><Pic name="go-play"/>{nameOf(WAY[index])}</button>
      </header>
      <main>{destinations.map(([key,text,pic,color])=>
        <button key={key} style={{backgroundColor:color}} onClick={()=>{sound('open');speak(text);show(key)}}>
          {key==='heroes'||key==='village'?<img className="pic" src={key==='heroes'?knight:house} alt=""/>:<Pic name={pic}/>}<span>{text}</span>
        </button>)}</main>
    </div>
  </Full>
}
