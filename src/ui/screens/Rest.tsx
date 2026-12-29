/** Pause and settings. */
import { useState } from 'react'
import type { Settings } from '../../sim/types.ts'
import { buildId } from '../../shell.js'
import { Garland, Hang, Page, Press } from '../parts.tsx'
import { Pic, type PicName } from '../pic.tsx'
import { Told, useTold } from '../Told.tsx'
import { countLine, friendsLine, queensLine, WORDS } from '../words.ts'

/** What the display counts hangs here too, and now there is time to ask what it means. The way back into the game beats under the right thumb. */
export function Pause({ queens, friends, bananas, onGoOn, onAgain, onMap, onSettings }: { queens: number; /** None at a boss. */ friends: number | null; bananas: number; onGoOn(): void; onAgain(): void; onMap(): void; onSettings(): void }) {
  const { told, tell, hop } = useTold()
  const asks: [string, PicName, string, string][] = [['queens', queens ? 'queen-on' : 'queen-off', String(queens), queensLine(queens)], ['bananas', 'banana', String(bananas), countLine(bananas)]]
  if (friends !== null) asks.splice(1, 0, ['friends', friends ? 'goal-friends' : 'goal-friends-off', `${friends} / 4`, friendsLine(friends)])
  return (
    <Page name="pause">
      <div className="veil" /><Garland />
      {asks.map(([id, pic, many, line], i) => (
        <Hang key={id} x={(i - (asks.length - 1) / 2) * 33 - 6} drop={i % 2 ? 19 : 16} size={29} late={i * 0.05}>
          <Press pic="tag" label={line} className={`asks ${hop(id)}`} onTap={() => tell(id, line)}><Pic name={pic} className="thing" /><span className="many">{many}</span></Press>
        </Hang>
      ))}
      <Hang x={13} side="right" drop={15} size={15} late={0.1}><Press pic="b-gear" label={WORDS.settings} sound="open" onTap={onSettings} /></Hang>
      <Told told={told} />
      <Hang x={13} side="left" drop={15} size={15} late={0.1}><Press pic="b-map" label={WORDS.map} sound="back" onTap={onMap} /></Hang>
      <Press pic="b-again" label={WORDS.again} className="thumb left" onTap={onAgain} />
      <Press pic="go-play" label={WORDS.goOn} main className="thumb right" onTap={onGoOn} />
    </Page>
  )
}

const SWITCHES = [['music', 'b-music', WORDS.music], ['sound', 'b-sound', WORDS.sound], ['reducedMotion', 'b-swing', WORDS.calm], ['buttons', 'go-right', WORDS.buttons]] as const
export function Options({ settings, onChange, onErase, onBack }: { settings: Settings; onChange(s: Settings): void; onErase(): void; onBack(): void }) {
  const [thumb,setThumb] = useState(false)
  const [sure, setSure] = useState(false)
  return (
    <Page name="options">
      <button className="comfort" onClick={()=>setThumb(!thumb)}>{thumb?'Sound & more':'Play help'}</button>
      <div className="veil" /><Garland />
      <Hang x={13} side="left" drop={15} size={15}><Press pic="b-back" label={WORDS.back} sound="back" main onTap={onBack} /></Hang>
      <Hang x={0} drop={2.5} size={98} bare>
        <div className="board">
          <Pic name="board" />
          <div className="switches">
            {thumb ? <>
              <button className="comfort-choice" role="switch" aria-checked={!!settings.gentle} onClick={()=>onChange({...settings,gentle:!settings.gentle})}><Pic name="face-tiny" />Slow play<span>{settings.gentle?'On':'Off'}</span></button>
              <button className="comfort-choice" role="switch" aria-checked={!!settings.shortSwipe} onClick={()=>onChange({...settings,shortSwipe:!settings.shortSwipe})}><Pic name="face-bouncy" />Short swipes<span>{settings.shortSwipe?'On':'Off'}</span></button>
            </> : SWITCHES.map(([key, pic, word]) => (
              <button key={key} type="button" role="switch" aria-checked={!!settings[key]} className="switch" onClick={() => onChange({ ...settings, [key]: !settings[key] })}>
                <Pic name={key === 'sound' && !settings.sound ? 'b-sound-off' : pic} className="what" /><span>{word}</span>
                <span className="slot"><Pic name="slot-off" /><Pic name="slot-on" className="lit" /><Pic name="knob" className="knob" /></span>
              </button>
            ))}
          </div>
          <div className="small">
            {sure ? <><span>{WORDS.reallyStartOver}</span><button type="button" className="text" onClick={() => setSure(false)}>{WORDS.keep}</button><button type="button" className="text" onClick={() => { setSure(false); onErase() }}>{WORDS.startOver}</button></>
              : <><button type="button" className="text" onClick={() => setSure(true)}>{WORDS.startOver}</button><span className="build">Build {buildId()}</span></>}
          </div>
        </div>
      </Hang>
    </Page>
  )
}
