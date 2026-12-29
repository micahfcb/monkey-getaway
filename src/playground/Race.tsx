import { useEffect, useRef, useState } from 'react'
import type { Move, Settings, AudioApi } from '../sim/types.ts'
import { Pic } from '../ui/pic.tsx'
import { badges, line, picture, places } from './cloth.ts'
import { pave, place, SEEN } from './road.ts'
import { Kart, Toy } from './Toys.tsx'
import { advance, steer, keyMove, start, finish, swipe, rows, winner, targetFor, type Driver, type Track } from './rally.ts'

type Props = {
  count: number; world: number; track: Track; settings: Settings
  back(): void; replay(): void; ui?: AudioApi['ui']
}

/** So many rows of trees and flowers take turns beside the road. The last one leaves the glass before it stands on the crest again. */
const BESIDE = 4

/** Stands a row on the road. It rises out of the crest, and its size follows its way. */
function stand(band: HTMLElement, ahead: number) {
  const { y, size } = place(ahead)
  band.style.transform = 'translateY('+y*100+'%)'
  band.style.opacity = String(Math.min(1, (1-ahead/SEEN)*9))
  const row = band.firstElementChild as HTMLElement
  row.style.transform = 'translateY(-50%) scale('+size+')'
}

function draw(view: HTMLDivElement, d: Driver, still: boolean) {
  const [verge, rail, sign, track, lane] = view.children as HTMLCollectionOf<HTMLElement>
  const [shade, kart, reward, jumpHint, duckHint] = lane.children as HTMLCollectionOf<HTMLElement>
  const score = sign.children[3] as HTMLElement, way = still ? 0 : d.distance
  for (let n = 0; n < BESIDE; n++) stand(verge.children[n] as HTMLElement, SEEN - ((way + n) % BESIDE))
  ;(rail.firstElementChild as HTMLElement).style.transform = 'translateX('+(d.distance/finish-1)*100+'%)'
  if (score.textContent !== String(d.fruit)) score.textContent = String(d.fruit)
  // The far row stays legible for over three seconds even at top speed.
  for (let n = 0; n <= rows; n++) {
    const band = track.children[n] as HTMLElement
    const ahead = (n === rows ? finish : n+1) - d.distance
    const visible = ahead < SEEN && n >= d.next
    if (band.hidden === visible) band.hidden = !visible
    if (visible) stand(band, ahead)
  }
  const jump = d.air > 0 ? Math.min(1, d.air*5, (1.2-d.air)*8) : 0
  const high = d.action === 'up' ? jump : 0
  const lean = still ? 0 : (d.lane-d.x)*10
  const wobble = still ? 0 : d.bump > 0 ? 14*Math.sin(d.bump*24) : 1.8*Math.sin(d.elapsed*6)
  lane.style.transform = 'translateX('+(d.x-1)*25+'%)'
  // The shade stays on the road, so a jump shows its height.
  shade.style.transform = 'translate(-50%,-50%) scale('+(1-high*.3)+')'
  shade.style.opacity = String(1-high*.45)
  kart.style.transform = 'translate(-50%,'+(-50-high*57)+'%) rotate('+(lean+wobble)+'deg) scaleY('+(1-(d.action === 'down'?jump*.48:0))+')'
  const speed = d.bump ? 'slow' : d.boost ? 'fast' : ''
  if (kart.dataset.speed !== speed) kart.dataset.speed = speed
  jumpHint.hidden = !(d.bump && d.missed === 'cap')
  duckHint.hidden = !(d.bump && d.missed === 'bee')
  reward.hidden = !d.pop && !d.finished
  if (!reward.hidden) {
    const words = d.finished ? 'Done' : '+'+d.points
    if (reward.textContent !== words) reward.textContent = words
    reward.style.bottom = (still || d.finished ? 46 : 50 - d.pop * 9)+'%'
  }
}

export function Race({ count, world, track, settings, back, replay, ui }: Props) {
  const goal = count===1 ? targetFor(track) : 0
  const [drivers] = useState(() => Array.from({length:count}, start))
  const [pause, setPause] = useState(false)
  const [over, setOver] = useState(false)
  const [light, setLight] = useState(3)
  const clock = useRef(-3)
  const views = useRef<(HTMLDivElement | null)[]>([])
  const roads = useRef<(HTMLCanvasElement | null)[]>([])
  const { land, road, beside } = places[world]
  const fingers = useRef(new Map<number, {x:number;y:number;who:number}>())
  const audio = useRef(ui)
  useEffect(() => { audio.current = ui }, [ui])
  useEffect(() => {
    if (over || pause) return
    const key = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return
      const pair = keyMove(e.key, count)
      if (!pair) return
      e.preventDefault()
      if (!e.repeat) steer(drivers[pair[0]], pair[1])
    }
    const cancel = (e:Event)=>{ e.preventDefault(); e.stopPropagation(); setPause(true) }
    document.addEventListener('cancel',cancel,true)
    const hide = () => { if (document.hidden) setPause(true) }
    window.addEventListener('keydown',key)
    document.addEventListener('visibilitychange',hide)
    const paved = drivers.map((_, i) => pave(roads.current[i]!, picture(road)))
    let previous = performance.now(), frame = 0, signal = -1
    function tick(now:number) {
      const dt = Math.max(0,Math.min(.1, (now-previous)/1000))
      previous = now
      clock.current += dt
      if (signal !== Math.max(0,Math.ceil(-clock.current))) {
        signal = Math.max(0,Math.ceil(-clock.current))
        setLight(signal)
        audio.current?.(signal ? 'tap' : 'open')
      }
      drivers.forEach((d,i)=>{
        const event = advance(d, track, Math.max(0,Math.min(dt,clock.current)) * (settings.gentle ? .78 : 1))
        if (event) audio.current?.(event === 'bump' ? 'back' : 'star')
        draw(views.current[i]!, d, settings.reducedMotion)
        paved[i].draw(settings.reducedMotion ? 0 : d.distance)
      })
      if (drivers.every(d=>d.finished)) {
        setOver(true)
        audio.current?.(count===1 && (!goal || drivers[0].fruit < goal) ? 'open' : 'unlock')
      } else frame = requestAnimationFrame(tick)
    }
    tick(previous)
    return () => { document.removeEventListener("cancel",cancel,true);
      cancelAnimationFrame(frame)
      for (const p of paved) p.stop()
      window.removeEventListener('keydown',key)
      document.removeEventListener('visibilitychange',hide)
      fingers.current.clear()
    }
  }, [count, drivers, over, pause, settings.gentle, settings.reducedMotion, track, road, goal])

  const won = winner(drivers)
  const solo = drivers[0]
  const hint = solo.missed ?? (track.includes('star') ? 'star' : track.find(t=>t!=='empty') ?? 'banana')
  const hints = {cap:'Jump over caps', bee:'Duck under bees', star:'Stars give three!', banana:'Follow the bananas!'}
  const result = !goal ? 'Finish line!' : solo.fruit>=goal ? 'You filled the basket!' : hints[hint]
  return <div className="pg-race">
    {drivers.map((d, i)=><div className="pg-player" key={i} aria-label={'Player '+(i+1)} style={{backgroundImage:`url("${land}")`}}
      onPointerDown={e=>{
        if (pause || over || (e.target as Element).closest('button')) return
        e.currentTarget.setPointerCapture(e.pointerId)
        fingers.current.set(e.pointerId, {x:e.clientX,y:e.clientY,who:i})
      }}
      onPointerMove={e=>{
        const p = fingers.current.get(e.pointerId)
        if (!p || p.who !== i) return
        const move = swipe(e.clientX-p.x, e.clientY-p.y,settings.shortSwipe)
        if (!move) return
        steer(d, move)
        fingers.current.delete(e.pointerId)
      }}
      onPointerUp={e=>fingers.current.delete(e.pointerId)}
      onLostPointerCapture={e=>fingers.current.delete(e.pointerId)}>
      <canvas className="pg-road" ref={el=>{roads.current[i]=el}} aria-hidden/>
      <div className="pg-view" ref={el=>{views.current[i]=el}}>
        <div aria-hidden>{Array.from({length:BESIDE},(_,n)=><div key={n} className="pg-band pg-beside">
          <div>{[0,1].map(side=><img key={side} src={beside[(n+side)%2]} alt="" draggable={false}/>)}</div>
        </div>)}</div>
        <div className="pg-rail"><i/></div>
        <div className={goal ? "pg-sign pg-goal" : "pg-sign"}><Pic name="tag"/><img src={badges[i]} alt="" draggable={false}/><Pic name="banana"/><strong aria-label="Bananas">0</strong>{!!goal && <small> / {goal}</small>}</div>
        <div>
          {Array.from({length:rows+1},(_,n)=><div key={n} className="pg-band" hidden>
            {n === rows ? <div><img className="pg-line" src={line} alt="" draggable={false}/></div> : <div>{track.slice(n*3,n*3+3).map((tile,x)=><span key={x}><Toy tile={tile}/></span>)}</div>}
          </div>)}
        </div>
        <div className="pg-lane"><i/><div className="pg-kart"><Kart player={i}/></div><b hidden/>
          <b hidden><Toy tile="cap"/><Pic name="go-up"/></b>
          <b hidden><Toy tile="bee"/><Pic name="go-down"/></b>
        </div>
      </div>
      {!!light && <div className="pg-ready pg-board">{goal ? <span><Pic name="banana"/>Get {goal}</span> : <span>Player {i+1}</span>}
        <strong>{light}</strong>
        <span><Pic name="swipe"/> Swipe <small>{i ? '← ↑ ↓ →' : 'W A S D'}</small></span>
      </div>}
      {settings.buttons && !pause && !over && <div className="pg-arrows">
        {(['left','up','down','right'] as const).map((move: Move) =>
          <button key={move} aria-label={'Player '+(i+1)+' '+move} onPointerDown={()=>steer(d,move)}
            onClick={e=>{if (!e.detail) steer(d,move)}}><Pic name={'go-'+move as `go-${Move}`}/></button>)}
      </div>}
    </div>)}
    {!pause && !over ? <button className="pg-pause" aria-label="Pause" onClick={()=>setPause(true)}><Pic name="b-pause"/></button> :
      <div className="pg-shade">
        <div className="pg-result pg-board">
          <strong>{pause ? 'Pit stop' : count===1 ? result : won===-1 ? 'Tie!' : 'Player '+(won+1)+' wins!'}</strong>
          <div>{drivers.map((d,i)=><div className="pg-score" key={i}>
            <Kart player={i}/><span><Pic name="banana"/>{d.fruit}{!!goal && ' / '+goal}</span><small>{d.elapsed.toFixed(2)} s</small>
          </div>)}</div>
          {!pause && goal>0 && solo.fruit<goal && <div className="pg-lesson">
            <Toy tile={hint}/>
            {hint==='star' ? <><Pic name="banana"/>×3</> : <Pic name={hint==='cap'?'go-up':hint==='bee'?'go-down':'swipe'}/>}
          </div>}
          <div>
            <button className="pg-btn" onClick={back}>Tracks</button>
            <button className="pg-btn pg-go" onClick={replay}><Pic name="go-again"/>Again</button>
            {pause && <button className="pg-btn pg-go" onClick={()=>setPause(false)}><Pic name="go-play"/>Go</button>}
          </div>
        </div>
      </div>}
  </div>
}
