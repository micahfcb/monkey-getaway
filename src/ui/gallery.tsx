/** Every page with made-up progress, without the 3D world: /?page=trip&at=3. For pictures and reviews, only on the development server. */
import { useEffect, useRef, useState } from 'react'
import { fresh, type Progress } from '../game/progress.ts'
import { createGame, LEVELS } from '../sim/index.ts'
import type { BossId, MonkeyId } from '../sim/types.ts'
import { Hud, type HudHandle } from './Hud.tsx'
import { loadSheet } from './pic.tsx'
import { Broken, Friend, Loading, Result, Reveal, Turn } from './screens/Moments.tsx'
import { Pick } from './screens/Pick.tsx'
import { Options, Pause } from './screens/Rest.tsx'
import { Testing } from './screens/Testing.tsx'
import { Title } from './screens/Title.tsx'
import { Trip } from './screens/Trip.tsx'
import { measure } from './size.ts'

const ask = new URLSearchParams(location.search), page = ask.get('page')!, value = (k: string, other: string) => ask.get(k) ?? other, no = () => {}
/** `far=1`: all levels are finished, also those that do not exist yet. */
const levels = ask.has('far') ? Array.from({ length: 12 }, (_, i) => ({ ...LEVELS[i % LEVELS.length], id: `x${i}`, boss: ([, , 'beaver', , , 'loop', , , 'soccer', , , 'poop'] as (BossId | undefined)[])[i] })) : LEVELS
const some: Progress = { ...fresh(), monkeys: ask.has('far') ? ['yaya', 'tiny', 'long', 'heavy', 'bouncy'] : ['yaya', 'tiny'], levels: Object.fromEntries(levels.slice(0, ask.has('far') ? 12 : 1).map((l, i) => [l.id, { goals: { friends: true, bananas: i % 3 !== 1, hiddenWay: i % 2 === 0 }, bananas: 14 }])) }

export function Gallery() {
  const [ready, setReady] = useState(false), [at, setAt] = useState(+value('at', '1')), [settings, setSettings] = useState({ music: true, sound: false, reducedMotion: false }), hud = useRef<HudHandle>(null)
  useEffect(() => {
    const fit = () => { const u = measure(); document.documentElement.style.setProperty('--u', `${u.hand}px`); document.documentElement.style.setProperty('--s', `${u.page}px`) }
    fit(); addEventListener('resize', fit); void Promise.all([loadSheet('play'), loadSheet('menu'), loadSheet('trip'), loadSheet('test')]).then(() => setReady(true)); return () => removeEventListener('resize', fit)
  }, [])
  useEffect(() => {
    if (!ready || page !== 'hud') return
    const s = createGame(LEVELS[0]); s.bananas = +value('bananas', '7'); s.peels = +value('peels', '3'); s.queen.sees = value('sees', '1') === '1'
    hud.current!.begin(s, { pull: value('help', '') === 'pull', peel: value('help', '') === 'peel' })
    if (ask.has('help')) { s.hazards[0].phase = 'sign'; s.hazards[0].pos.z = s.monkey.pos.z + 3; hud.current!.frame(s, 2) }
    Object.assign(window, { hud: hud.current, state: s })
  }, [ready])
  if (!ready) return null
  return (
    <div className="stage" style={{ background: 'linear-gradient(#7cc0ea, #cfe9f2 48%, #86b85e 50%, #6fa24a 68%, #4f93c4 70%)' }}>
      {page === 'title' && <Title sound onPlay={no} onTesting={no} onSettings={no} onSound={no} />}
      {page === 'testing' && <Testing onOpen={no} onBack={no} />}
      {page === 'trip' && <Trip progress={some} levels={levels} at={at} onAt={setAt} onPlay={no} onBack={no} onPick={no} onSettings={no} />}
      {page === 'pick' && <Pick saved={some.monkeys} monkey={value('who', 'yaya') as MonkeyId} onLook={no} onPlay={no} onBack={no} />}
      {(page === 'hud' || page === 'pause') && <Hud ref={hud} hidden={page !== 'hud'} onPause={no} onLearned={no} calm={() => false} />}
      {page === 'pause' && <Pause bananas={+value('bananas', '7')} goal={17} sees={value('sees', '1') === '1'} onGoOn={no} onAgain={no} onMap={no} onSettings={no} />}
      {page === 'options' && <Options settings={settings} onChange={setSettings} onErase={no} onBack={no} />}
      {page === 'result' && <Result goals={{ friends: true, bananas: true, hiddenWay: false }} bananas={17} best={19} goal={16} onNext={no} onAgain={no} onMap={no} />}
      {page === 'friend' && <Friend who={value('who', 'tiny') as MonkeyId} onPlay={no} onNext={no} />}
      {page === 'reveal' && <Reveal boss={value('boss', 'beaver') as BossId} onSkip={no} />}
      {page === 'loading' && <Loading done={+value('done', '.6')} />}
      {page === 'broken' && <Broken onAgain={no} />}
      <Turn />
    </div>
  )
}
