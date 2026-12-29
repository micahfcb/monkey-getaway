import { useContext, useState } from 'react'
import type { Progress } from '../game/progress.ts'
import { Sounds } from '../ui/parts.tsx'
import { Pic } from '../ui/pic.tsx'
import { speak } from '../ui/voice.ts'
import { MONKEY_NAMES } from '../ui/words.ts'
import { chooseHero, equipped, finished, heroes, type HeroId } from './gear.ts'
import './heroes.css'

const photos = import.meta.glob<string>('./art/*.webp', { eager: true, import: 'default' })
const photo = (id: HeroId) => photos['./art/' + id + '.webp']
const Goal = ({locked}: {locked: boolean}) =>
  <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    {locked ? <><path d="M9 15V11a7 7 0 0 1 14 0V15"/><rect x="6" y="14" width="20" height="13" rx="3" fill="currentColor"/></> :
      <path d="m5 17 7 7L27 8"/>}
  </svg>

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
      <button className="hero-back" onClick={close} aria-label="Back"><Pic name="b-back"/></button>
      <strong>{seen.name}</strong>
      <button aria-label={'Hear power. ' + seen.power} className="hero-photo" onClick={() => tryOn(seen)}>
        <img src={photo(selected)} alt="" key={selected} draggable={false}/>
      </button>
      <div className="hero-power" aria-live="polite">
        {selected === 'ninja' && <><Pic name="go-up"/><Pic name="go-up"/></>}
        {selected === 'space' && <Pic name="go-up"/>}
        {selected === 'diver' && <Pic name="go-down"/>}
        {selected === 'scout' && <Pic name="queen-crown"/>}
        {(selected === 'bee' || selected === 'wizard') && <Pic name="banana"/>}
        <span>{seen.power}</span>
      </div>
    </div>
    <div className="hero-chest">
      <header><strong>Heroes</strong>
        <span><Pic name={`face-${progress.monkey}`}/>{MONKEY_NAMES[progress.monkey]}</span>
      </header>
      <div className="hero-grid">
        {heroes.map(h => {
          const locked = h.after > count
          return <button aria-label={h.name + (locked ? ', locked' : h.id === wear ? ', wearing' : '')}
            key={h.id} aria-pressed={h.id === selected} onClick={() => tryOn(h)}>
            <img alt="" draggable={false} src={photo(h.id)}/>
            {(locked || h.id === wear) && <i data-locked={locked}><Goal locked={locked}/></i>}
          </button>
        })}
      </div>
      <footer>
        {left > 0 ? <div className="hero-locked">
          <Goal locked/>Finish {left} more {left === 1 ? 'level' : 'levels'}
        </div> : <button className="hero-wear" aria-pressed={on} onClick={wearIt}>
          <Goal locked={false}/>{on ? 'Take off' : 'Wear it'}
        </button>}
        <small>Course powers · Bosses play as usual</small>
      </footer>
    </div>
  </section>
}
