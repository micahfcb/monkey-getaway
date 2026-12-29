import { lazy, Suspense, useContext, useState, useRef, useEffect, Component, type CSSProperties, type ReactNode } from 'react'
import { Sounds } from '../ui/parts.tsx'
import knight from '../heroes/art/knight.webp'
import house from '../village/art/house.webp'
import islands from './art/islands.webp'
import playroom from './art/playroom.webp'
import race from './art/race.webp'
import book from './art/book.webp'
import { Pill, Round } from './Cloth.tsx'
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
  ['islands','Islands',islands,'#2a74a6'],
  ['village','Village',house,'#2c7852'],
  ['heroes','Heroes',knight,'#a8404f'],
  ['arcade','Playroom',playroom,'#b2521f'],
  ['playground','Race & build',race,'#6a54a8'],
  ['book','Book',book,'#2b7486'],
] as const
type Place = typeof destinations[number][0]
type Props = {progress:Progress;close():void;travel(i:number):void;start(mode:Mode,i:number):void}

const Leave = ({close,children}:{close():void;children:ReactNode}) => <div className="room-back"><Pill className="cream" sound={null} onTap={close}><Pic name="b-back"/>{children}</Pill></div>
class SafeRoom extends Component<{close():void;children:ReactNode},{broken:boolean}> {
  state={broken:false}
  static getDerivedStateFromError(){return {broken:true}}
  render(){return this.state.broken?<Leave close={this.props.close}>Couldn’t open. Go back</Leave>:this.props.children}
}
function Full({children,back}:{children:ReactNode;back():void}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const el=ref.current!;el.showModal();return ()=>el.close()},[])
  return <dialog className="full-room" ref={ref} onCancel={e=>{e.preventDefault();back()}}>
    <SafeRoom close={back}><Suspense fallback={<Leave close={back}>Loading… Go back</Leave>}>{children}</Suspense></SafeRoom>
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
    <div className="club hub sewn">
      <header><Round pic="b-back" label="Back" sound="back" onTap={close}/>
        <strong>Clubhouse</strong>
        <Pill onTap={()=>props.travel(index)}><Pic name="go-play"/>{nameOf(WAY[index])}</Pill>
      </header>
      <main>{destinations.map(([key,text,pic,color])=>
        <button key={key} className="sewn sinks" style={{'--dye':color} as CSSProperties} onClick={()=>{sound('open');speak(text);show(key)}}>
          <img className="pic" src={pic} alt="" draggable={false}/><span>{text}</span>
        </button>)}</main>
    </div>
  </Full>
}
