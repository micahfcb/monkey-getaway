/** Pause and settings. */
import { useState } from 'react'
import type { Settings } from '../../sim/types.ts'
import { buildId } from '../../shell.js'
import { Garland, Hang, Page, Press } from '../parts.tsx'
import { Pic } from '../pic.tsx'
import { Told, useTold } from '../Told.tsx'
import { countLine, queenLine, WORDS } from '../words.ts'

/** The counter and the crown of the game hang here too, and now there is time to ask what they mean. */
export function Pause({ bananas, goal, sees, onGoOn, onAgain, onMap, onSettings }: { bananas: number; /** None on a visit to a boss. */ goal?: number; sees: boolean; onGoOn(): void; onAgain(): void; onMap(): void; onSettings(): void }) {
  const { told, tell, hop } = useTold(), count = countLine(bananas, goal), queen = queenLine(sees)
  return (
    <Page name="pause">
      <div className="veil" /><Garland />
      <Hang x={0} drop={24} size={38}><Press pic="go-play" label={WORDS.goOn} main onTap={onGoOn} /></Hang>
      <Hang x={-38} drop={33} size={21} late={0.05}><Press pic="b-map" label={WORDS.map} sound="back" onTap={onMap} /></Hang>
      <Hang x={38} drop={33} size={21} late={0.08}><Press pic="b-again" label={WORDS.again} onTap={onAgain} /></Hang>
      <Hang x={13} side="right" drop={15} size={15} late={0.1}><Press pic="b-gear" label={WORDS.settings} sound="open" onTap={onSettings} /></Hang>
      <Hang x={17} side="left" drop={15.5} size={25} late={0.1}><Press pic="tag" label={count} className={`asks ${hop('count')}`} onTap={() => tell('count', count)}><Pic name="banana" className="thing" /><span className="many">{bananas}</span></Press></Hang>
      <Hang x={42} side="left" drop={14.5} size={17} late={0.05}><Press pic={sees ? 'crown-open' : 'crown-shut'} label={queen} className={`asks ${hop('queen')}`} onTap={() => tell('queen', queen)} /></Hang>
      <Told told={told} />
    </Page>
  )
}

const SWITCHES = [['music', 'b-music', WORDS.music], ['sound', 'b-sound', WORDS.sound], ['reducedMotion', 'b-swing', WORDS.calm]] as const
export function Options({ settings, onChange, onErase, onBack }: { settings: Settings; onChange(s: Settings): void; onErase(): void; onBack(): void }) {
  const [sure, setSure] = useState(false)
  return (
    <Page name="options">
      <div className="veil" /><Garland />
      <Hang x={13} side="left" drop={15} size={15}><Press pic="b-back" label={WORDS.back} sound="back" main onTap={onBack} /></Hang>
      <Hang x={0} drop={2.5} size={98} bare>
        <div className="board">
          <Pic name="board" />
          <div className="switches">
            {SWITCHES.map(([key, pic, word]) => (
              <button key={key} type="button" role="switch" aria-checked={settings[key]} className="switch" onClick={() => onChange({ ...settings, [key]: !settings[key] })}>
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
