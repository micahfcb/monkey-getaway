import { useContext, useEffect, useState } from 'react'
import type { Progress } from '../game/progress.ts'
import type { MonkeyId } from '../sim/types.ts'
import { Sounds } from '../ui/parts.tsx'
import { speak } from '../ui/voice.ts'
import { Pic } from '../ui/pic.tsx'
import { MONKEY_NAMES } from '../ui/words.ts'
import { balance, gift, hidden, place, prices, shelf, titles, village, type Home, type Toy } from './home.ts'
import { Round } from '../club/Cloth.tsx'
import check from '../club/art/check.webp'
import minus from '../club/art/minus.webp'
import moon from '../club/art/moon.webp'
import plus from '../club/art/plus.webp'
import star from '../club/art/star.webp'
import './village.css'

const pictures = import.meta.glob<string>('./art/*.webp', { eager: true, import: 'default' })
function ToyPic({ name, className }: { name: string; className?: string }) {
  return <img alt="" draggable={false} className={className} src={pictures['./art/' + name + '.webp']} />
}

/** Shows where a toy can go, or what can be packed away. */
const Marker = ({ off }: { off: boolean }) => <img alt="" draggable={false} className="v-marker" src={off ? minus : plus} />

function Doll({ who, home }: { who: MonkeyId; home: Home }) {
  const pet = home.pets[who], suit = home.dress[who]
  return <span className={'v-doll v-' + who}>
    <ToyPic name={who} />
    {suit && <>
      <ToyPic name={'suit-' + suit} className="v-suit" />
      <ToyPic name={suit} className={'v-hat v-' + suit} />
    </>}
    {pet && <ToyPic name={pet} className="v-pet" />}
  </span>
}

type Props = { progress: Progress; close(): void }
type Reaction = { target?: number | MonkeyId; text: string; short?:number; item?: Toy; play?: MonkeyId }
export default function Village({ progress, close }: Props) {
  const [home, update] = useState(village.read)
  const [chosen, choose] = useState<Toy | null>(null)
  const [evening, dim] = useState(false)
  const [reaction, cheer] = useState<Reaction | null>(null)
  const [friend, invite] = useState(progress.monkey)
  const [learning, teach] = useState(true)
  const [sessionOnly, warn] = useState(false)
  const ui = useContext(Sounds)
  const funds = balance(progress, home)
  const build = chosen && shelf.build.some(x => x === chosen)
  const calm = progress.settings.reducedMotion
  const starter = home.owned.includes('house') || funds >= prices.house ? 'house' : 'garden'
  const learn = learning && !reaction && !chosen && !home.owned.includes('house')

  useEffect(() => {
    const timer = setTimeout(() => teach(false), 6500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!reaction) return
    const clock = setTimeout(() => cheer(null), 2000)
    return () => clearTimeout(clock)
  }, [reaction])

  function keep(next: Home) {
    warn(!village.write(next))
    update(next)
  }
  function pick(toy: Toy) {
    teach(false)
    ui('tap')
    choose(null)
    if (hidden(home,toy)) {
      if (progress.settings.sound) speak(toy === 'cap' ? 'Tap the sun!' : 'Put up star lights and tap them!')
      cheer({ text: toy === 'cap' ? 'Tap the sun!' : 'Tap the lights!', item: toy === 'bunny' ? 'lights' : undefined })
    } else if (!home.owned.includes(toy) && prices[toy] > funds) {
      const short = prices[toy] - funds
      if (progress.settings.sound) speak('Get ' + short + ' more on a new path, or beat your banana best!')
      cheer({ text: 'Need ' + short + ' more', short })
    } else {
      cheer(null)
      if (chosen !== toy) {
        choose(toy)
        if (progress.settings.sound) speak(shelf.build.some(t => t === toy) ? 'Tap a spot!' : 'Tap a monkey!')
      }
    }
  }
  function useToy(toy: Toy, target: number | MonkeyId) {
    const next = place(progress,home,toy,target)
    if (next === home) return
    const removed = typeof target === 'number' ? !next.build[target] : next.dress[target] !== toy && next.pets[target] !== toy
    ui(removed ? 'back' : home.owned.includes(toy) ? 'star' : 'unlock')
    keep(next)
    choose(null)
    cheer({ target, text: removed ? 'Packed away!' : titles[toy] + '!', item: toy })
  }
  function visit(spot: number) {
    const toy = home.build[spot]
    if (chosen && build) return useToy(chosen,spot)
    if (chosen) return
    if (!toy) return pick(starter)
    if (toy === 'lights' && hidden(home,'bunny')) {
      ui('unlock')
      keep(gift(home,'bunny'))
      choose('bunny')
      cheer({ target: spot, text: 'You found Bunny!', item: 'bunny' })
      return
    }
    ui('star')
    const words = { house: 'Peekaboo!', slide: 'Wheee!', pool: 'Splash!', garden: 'Smells sweet!', lights: 'Twinkle!' }
    cheer({ target: spot, play: friend, text: words[toy] })
  }
  function visitFriend(id: MonkeyId) {
    invite(id)
    if (chosen && !build) return useToy(chosen,id)
    ui('tap')
    choose(null)
    cheer({ target: id, text: MONKEY_NAMES[id] + '!' })
  }
  function sunlight() {
    ui(hidden(home,'cap') ? 'unlock' : 'tap')
    dim(!evening)
    if (hidden(home,'cap')) {
      keep(gift(home,'cap'))
      choose('cap')
      cheer({text: 'A star suit!', item: 'cap'})
    }
  }

  const show = reaction?.item ?? chosen
  return <section aria-label="My village" className={'village' + (evening ? ' v-dusk' : '') + (calm ? ' v-calm' : '')}>
    <div className="v-valley" />
    <Round className="v-back" pic="b-back" label="Back" sound={null} onTap={close} />
    <div className="v-coins v-label sewn-pill cream" aria-label={funds+' bananas'}><Pic name="banana" />{funds}</div>
    <div className="v-title v-label sewn-pill cream" role="status">
      {show && <ToyPic name={show} />}
      {reaction?.short && <Pic name="banana"/>}
      {reaction?.text ?? (chosen ? build ? 'Tap a spot' : 'Tap a monkey' : 'My village')}
    </div>
    <button className="v-sun sinks" aria-label={evening ? 'Day' : 'Sun'} onClick={sunlight}>
      {evening && <img alt="" className="v-moon" src={moon} />}<img alt="" className="v-glint" src={star} />
    </button>
    <div className="v-plots">
      {home.build.map((toy, i) => {
        const active = reaction?.target === i
        const swap = build && chosen === toy
        return <button key={i} className={'v-plot sinks' + (build ? ' v-ready' : '') + (toy ? ' v-filled' : '')}
          disabled={!build && !!chosen}
          aria-label={build ? (swap ? 'Remove ' : 'Place ') + titles[chosen] + ' ' + (i+1) : toy ? titles[toy] : 'Empty spot'}
          onClick={()=>visit(i)}>
          {!toy && !build && <ToyPic name="scrub" className="v-shrub" />}
          {toy && <span className={'v-prop v-'+toy + (active ? ' v-pop' : '')}>
            <ToyPic name={toy} />
            {active && reaction.play && <span className="v-visitor"><Doll who={reaction.play} home={home}/></span>}
          </span>}
          {build && <Marker off={!!swap} />}
        </button>
      })}
    </div>
    <div className="v-lane">
      {progress.monkeys.map(id => {
        const active = reaction?.target === id
        const ready = chosen && !build
        return <button key={id} aria-label={MONKEY_NAMES[id]} aria-pressed={friend===id} onClick={()=>visitFriend(id)}
          className={'v-friend sinks' + (ready ? ' v-ready' : '') + (active ? ' v-hop' : '') + (id === reaction?.play ? ' v-away' : '')}>
          <Doll who={id} home={home}/>
          {friend===id && !ready && !active && progress.monkeys.length>1 && <img src={check} alt="" className="v-chosen"/>}
          {active && <Pic className="v-heart" name="heart" />}
          {ready && <Marker off={home.dress[id]===chosen || home.pets[id]===chosen} />}
        </button>
      })}
    </div>
    <div className="v-trays">
      {Object.entries(shelf).map(([key,group])=><div key={key} className={'v-tray sewn v-'+key}>
        {group.map(toy=>{
          const secret = hidden(home,toy), have = home.owned.includes(toy)
          const cost = prices[toy]
          return <button key={toy} aria-pressed={chosen === toy} data-owned={have} onClick={()=>pick(toy)}
            className={'v-buy sinks' + (!have && cost>funds ? ' v-short' : '')}
            aria-label={secret ? 'Find a surprise' : titles[toy] + (have ? '' : ', '+cost+' bananas')}>
            {secret ? <Pic name="cover-front"/> : <ToyPic name={toy} />}
            {learn && toy === starter && <Pic name="point" className="v-guide" />}
            {!secret && !have && <span className="v-price"><Pic name="banana" />{cost}</span>}
          </button>
        })}
      </div>)}
    </div>
    {sessionOnly && <div className="v-note sewn-pill" role="status">Saved for this visit</div>}
  </section>
}
