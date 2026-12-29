import { useContext, useState } from 'react'
import type { Progress } from '../game/progress.ts'
import { Sounds } from '../ui/parts.tsx'
import { Pic } from '../ui/pic.tsx'
import { speak } from '../ui/voice.ts'
import { MONKEY_NAMES } from '../ui/words.ts'
import { chooseHero, equipped, finished, heroes, type HeroId } from './gear.ts'
import { Round } from '../club/Cloth.tsx'
import check from '../club/art/check.webp'
import lock from '../club/art/lock.webp'
import minus from '../club/art/minus.webp'
import './heroes.css'

const photos = import.meta.glob<string>('./art/*.webp', { eager: true, import: 'default' })
const photo = (id: HeroId) => photos['./art/' + id + '.webp']
/** Small sewn signs, from the same workshop as the buttons. */
const Sign = ({src}: {src: string}) => <img className="hero-sign" src={src} alt="" draggable={false}/>

export default function Heroes({ progress, close }: { progress: Progress; close(): void }) {
  const sound = useContext(Sounds)
  const [wear, setWear] = useState(() => equipped(progress))
  const [selected, select] = useState<HeroId>(wear ?? heroes[0].id)
  const count = finished(progress), seen = heroes.find(h => h.id === selected)!
  const left = seen.after - count, on = selected === wear
  const say = (line: string) => { if (progress.settings.sound) speak(line, 0, true) }
  const tryOn = (h: typeof heroes[number]) => {
    sound('tap')
    select(h.id)
    const more = h.after - count
    say(h.name + '. ' + h.power + (more > 0 ? ' Finish ' + more + ' more ' + (more === 1 ? 'level.' : 'levels.') : ''))
  }
  const wearIt = () => {
    if (left > 0) return
    const next = on ? null : selected
    chooseHero(next, progress)
    setWear(next)
    sound(on ? 'tap' : 'star')
    say(on ? 'Outfit off.' : seen.name + ' is ready!')
  }
  return <section className="heroes" data-calm={progress.settings.reducedMotion} aria-label="Heroes">
    <div className="hero-stage">
      <Round className="hero-back" pic="b-back" label="Back" sound={null} onTap={close}/>
      <strong>{seen.name}</strong>
      <button aria-label={'Hear power. ' + seen.power} className="hero-photo sinks" onClick={() => tryOn(seen)}>
        <img src={photo(selected)} alt="" key={selected} draggable={false}/>
      </button>
      <div className="hero-power" aria-live="polite">
        {selected === 'ninja' && <><Pic name="go-up"/><Pic name="go-up"/></>}
        {(selected === 'space' || selected === 'pirate') && <Pic name="go-up"/>}
        {selected === 'diver' && <Pic name="go-down"/>}
        {selected === 'scout' && <Pic name="queen-crown"/>}
        {(selected === 'bee' || selected === 'wizard' || selected === 'pirate') && <Pic name="banana"/>}
        <span>{seen.power}</span>
      </div>
    </div>
    <div className="hero-chest sewn">
      <header><strong>Heroes</strong>
        <span><Pic name={`face-${progress.monkey}`}/>{MONKEY_NAMES[progress.monkey]}</span>
      </header>
      <div className="hero-grid">
        {heroes.map(h => {
          const locked = h.after > count
          return <button aria-label={h.name + (locked ? ', locked' : h.id === wear ? ', wearing' : '')}
            key={h.id} className="sewn sinks" aria-pressed={h.id === selected} onClick={() => tryOn(h)}>
            <img alt="" draggable={false} src={photo(h.id)}/>
            {(locked || h.id === wear) && <Sign src={locked ? lock : check}/>}
          </button>
        })}
      </div>
      <footer>
        {left > 0 ? <div className="hero-locked">
          <Sign src={lock}/>Finish {left} more {left === 1 ? 'level' : 'levels'}
        </div> : <button className={'hero-wear sewn-pill sinks' + (on ? '' : ' gold')} aria-pressed={on} onClick={wearIt}>
          <Sign src={on ? minus : check}/>{on ? 'Take off' : 'Wear it'}
        </button>}
        <small>Course powers · Bosses play as usual</small>
      </footer>
    </div>
  </section>
}
