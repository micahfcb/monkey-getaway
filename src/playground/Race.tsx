import { useEffect, useRef, useState } from 'react'
import type { Move, Settings, AudioApi } from '../sim/types.ts'
import { Pic } from '../ui/pic.tsx'
import { Island, Kart, Toy } from './Toys.tsx'
import { advance, steer, keyMove, start, finish, swipe, rows, winner, type Driver, type Track } from './rally.ts'

type Props = {
  count: number; world: number; track: Track; settings: Settings
  back(): void; replay(): void; ui?: AudioApi['ui']
}

function draw(view: HTMLDivElement, d: Driver, still: boolean) {
  const [bar, score, track, kart, reward] = view.children as HTMLCollectionOf<HTMLElement>
  const scroll = view.previousElementSibling?.lastElementChild as SVGPathElement
  if (!still) scroll.style.strokeDashoffset = String(-d.distance*25.8)
  bar.style.transform = 'scaleX('+d.distance/finish+')'
  if (score.textContent !== String(d.fruit)) score.textContent = String(d.fruit)
  // The far row stays legible for over three seconds even at top speed.
  for (let n = 0; n <= rows; n++) {
    const band = track.children[n] as HTMLElement
    const ahead = (n === rows ? finish : n+1) - d.distance
    const visible = ahead < 1.9 && n >= d.next
    if (band.hidden === visible) band.hidden = !visible
    if (!visible) continue
    const depth = Math.min(1, ahead / 1.9)
    band.style.transform = 'translateY('+ (66 - depth*49)+'%)'
    band.style.opacity = String(Math.min(1, (1-depth)*9))
    const toys = band.firstElementChild as HTMLElement
    toys.style.transform = 'translateY(-50%) scale('+(1-depth*.58)+')'
  }
  const jump = d.air > 0 ? Math.min(1, d.air*5, (1.2-d.air)*8) : 0
  const lean = still ? 0 : (d.lane-d.x)*10
  const wobble = still ? 0 : d.bump > 0 ? 14*Math.sin(d.bump*24) : 1.8*Math.sin(d.elapsed*6)
  kart.style.left = (50 + (d.x-1)*25)+'%'
  kart.style.transform = 'translate(-50%,'+(-55 - (d.action === 'up'?jump*63:0))+'%) rotate('+(lean+wobble)+'deg) scaleY('+(1-(d.action === 'down'?jump*.48:0))+')'
  kart.dataset.speed = d.bump ? 'slow' : d.boost ? 'fast' : ''
  reward.hidden = !d.pop && !d.bump && !d.finished
  if (!reward.hidden) {
    const words = d.finished ? '✓' : d.bump ? 'Oops' : '+'+d.points
    if (reward.textContent !== words) reward.textContent = words
    reward.style.left = kart.style.left
    reward.style.bottom = (still || d.finished ? 46 : 50 - d.pop * 9)+'%'
  }
}

export function Race({ count, world, track, settings, back, replay, ui }: Props) {
  const [drivers] = useState(() => Array.from({length:count}, start))
  const [pause, setPause] = useState(false)
  const [over, setOver] = useState(false)
  const [light, setLight] = useState(3)
  const clock = useRef(-3)
  const views = useRef<(HTMLDivElement | null)[]>([])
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
      })
      if (drivers.every(d=>d.finished)) {
        setOver(true)
        audio.current?.('unlock')
      } else frame = requestAnimationFrame(tick)
    }
    tick(previous)
    return () => { document.removeEventListener("cancel",cancel,true);
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown',key)
      document.removeEventListener('visibilitychange',hide)
      fingers.current.clear()
    }
  }, [count, drivers, over, pause, settings.gentle, settings.reducedMotion, track])

  const won = winner(drivers)
  return <div className="pg-race">
    {drivers.map((d, i)=><div className="pg-player" key={i} aria-label={'Player '+(i+1)}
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
      <Island world={world}/>
      <div className="pg-sign"><b>{i+1}</b><Pic name="banana" /></div>
      <svg className="pg-road" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path d="M31 20H69L108 103H-8Z" fill="#fcd87d" stroke="#89433e" strokeWidth="1.3"/>
        <path d="M33 20H67L104 103H-4Z" fill="#9c5b5a"/>
        <path d="M33 20H67L104 103H-4Z" fill="url(#pgWeave)"/>
        <path d="M32 20L-5.5 103M68 20L105.5 103" stroke="#fffbdb" strokeWidth="2" strokeDasharray="4 4"/>
        <path d="M44 20L32 103M56 20L68 103" stroke="#ffe9b7" strokeWidth=".8" strokeDasharray="2 2" strokeLinecap="round"/>
      </svg>
      <div className="pg-view" ref={el=>{views.current[i]=el}}>
        <i/><strong aria-label="Bananas">0</strong>
        <div>
          {Array.from({length:rows+1},(_,n)=><div key={n} className="pg-band" hidden>
            {n === rows ? <div className="pg-line"/> : <div>{track.slice(n*3,n*3+3).map((tile,x)=><span key={x}><Toy tile={tile}/></span>)}</div>}
          </div>)}
        </div>
        <div className="pg-kart"><Kart player={i}/></div>
        <b hidden/>
      </div>
      {!!light && <div className="pg-ready"><span>Player {i+1}</span>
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
        <div className="pg-result">
          <strong>{pause ? 'Pit stop' : count===1 ? 'You did it!' : won===-1 ? 'Tie!' : 'Player '+(won+1)+' wins!'}</strong>
          <div>{drivers.map((d,i)=><div className="pg-score" key={i}>
            <Kart player={i}/><span><Pic name="banana"/>{d.fruit}</span><small>{d.elapsed.toFixed(2)} s</small>
          </div>)}</div>
          <div>
            <button className="pg-btn" onClick={back}>Tracks</button>
            <button className="pg-btn pg-go" onClick={replay}><Pic name="go-again"/>Again</button>
            {pause && <button className="pg-btn pg-go" onClick={()=>setPause(false)}><Pic name="go-play"/>Go</button>}
          </div>
        </div>
      </div>}
  </div>
}
