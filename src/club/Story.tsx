import { useEffect } from 'react'
import type { Chapter } from '../sim/rush/chapters.ts'
import type { Stop } from '../sim/rush/way.ts'
import { hoopOf } from '../ui/parts.tsx'
import { Pic } from '../ui/pic.tsx'
import { speak } from '../ui/voice.ts'
import { nameOf } from '../ui/words.ts'
import './cloth.css'

// Short enough to hear during the camera move. No extra tap before play.
const story: Record<Chapter,string> = {
  bloom:'Wake the flowers!', silk:'Slow the clocks!', lantern:'Catch a balloon!',
  ember:'Ride the cookie belts!', honey:'Make the drums echo!', frost:'Crack the ice!', comet:'Catch the star train!',
  dino:'Ride the stampede!', pirate:'All aboard!', egypt:'The temple is falling!',
  candy:'Bounce on jelly!', storm:'Ride the wind!', robot:'Wake the machines!',
  ghost:'Find the hidden path!', whale:'Swim with the current!', turbo:'Start your engines!', dream:'Follow the stars home!',
}
export function Story({stop,calm}:{stop:Stop;calm:boolean}) {
  const line = stop.boss ? 'Free your friend!' : story[stop.chapter!]
  useEffect(()=>{speak(line)},[line])
  return <aside className={'story sewn-pill'+(calm?' still':'')}>
    <Pic name={hoopOf(stop)} />
    <div><strong>{nameOf(stop).replace(/ 1$/,'')}</strong><span>{line}</span></div>
    <div className="story-trail">{[0,1,2].map(i=><Pic key={i} name="banana"/>)}</div>
  </aside>
}
