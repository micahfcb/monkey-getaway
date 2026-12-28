/** The way through the game: title, map, play, result. It joins rules, scene, sound, and pages, and each of them knows only itself. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createInput, type Input } from './game/input.ts'
import { createLoop, type Loop } from './game/loop.ts'
import { afterStage, afterWin, erased, loadProgress, nextLevel, saveProgress, type Goals, type Progress } from './game/progress.ts'
import { createGame, LEVELS } from './sim/index.ts'
import type { AudioApi, BossId, GameEvent, GameState, MonkeyId, Quality, SceneApi, Settings } from './sim/types.ts'
import { createBack } from './ui/back.ts'
import { createPace, fillScreen, firstStep, LADDER, stayAwake, thisDevice } from './ui/device.ts'
import { Hud, type HudHandle } from './ui/Hud.tsx'
import { Sounds, type UiSound } from './ui/parts.tsx'
import { loadSheet } from './ui/pic.tsx'
import { Broken, Friend, Loading, Result, Reveal, Turn } from './ui/screens/Moments.tsx'
import { Pick } from './ui/screens/Pick.tsx'
import { Options, Pause } from './ui/screens/Rest.tsx'
import { Testing } from './ui/screens/Testing.tsx'
import { Title } from './ui/screens/Title.tsx'
import { Trip } from './ui/screens/Trip.tsx'
import { isUpright, measure } from './ui/size.ts'
import { addressOf, asksForTests, rememberTests, type TestGame } from './ui/tests.ts'
import { firstStop, FRIEND_OF, isStopOpen, STOPS, stopOf, withFriend } from './ui/trip.ts'
import { allowVoice, hush } from './ui/voice.ts'

export type AppProps = { makeScene(canvas: HTMLCanvasElement, quality: Quality): Promise<SceneApi>; makeAudio(): Promise<AudioApi> }
type View = { at: 'loading' | 'title' | 'test' | 'trip' | 'pick' | 'play' | 'pause' | 'broken' } | { at: 'result'; goals: Goals; bananas: number; visit: boolean } | { at: 'friend'; who: MonkeyId }
type ScreenName = Parameters<AudioApi['screen']>[0]

/** Seconds of dancing with the friends before the page with the badges comes. */
const SHOW_WIN = 1.6
/** The sound hears the state this often, in seconds. */
const LISTEN = 0.1
/** How long the name of a boss stays at most, in seconds. */
const REVEAL = 3

export function App({ makeScene, makeAudio }: AppProps) {
  const canvas = useRef<HTMLCanvasElement>(null), stage = useRef<HTMLDivElement>(null), hud = useRef<HudHandle>(null)
  const [progress, setProgress] = useState(loadProgress), now = useRef(progress)
  const [view, setView] = useState<View>({ at: 'loading' }), viewNow = useRef(view); viewNow.current = view
  const [options, setOptions] = useState(false), [opening, setOpening] = useState(false), [done, setDone] = useState(0), [boss, setBoss] = useState<BossId | null>(null)
  const [at, setAt] = useState(() => firstStop(progress, LEVELS))
  const g = useRef({
    scene: null as SceneApi | null, audio: null as AudioApi | null, input: null as Input | null, loop: null as Loop | null,
    /** The world behind the title and the map: a level that waits. */
    idle: null as GameState | null, state: null as GameState | null,
    index: nextLevel(progress, LEVELS), loaded: '', asked: 0, step: firstStep(thisDevice()), friend: null as MonkeyId | null, revealed: 0, listen: 0, wonFor: -1,
    /** Only the boss is played, without the way to him. */
    visit: false,
    /** The world could not be built. */
    lost: false,
    /** This page is on its way to a test game. */
    left: false,
  }).current

  const keep = useCallback((p: Progress) => { if (p === now.current) return; now.current = p; setProgress(p); saveProgress(p) }, [])
  const ui = useCallback((kind: UiSound) => g.audio?.ui(kind), [g])
  const tell = useCallback((name: ScreenName | 'pick', extra?: { stop?: number; monkey?: MonkeyId }) => { g.audio?.screen(name === 'pick' ? 'map' : name); g.scene?.screen?.(name, extra) }, [g])

  const fit = useCallback(() => {
    const u = measure(), root = document.documentElement.style
    root.setProperty('--u', `${u.hand}px`); root.setProperty('--s', `${u.page}px`)
    g.scene?.resize(innerWidth, innerHeight, Math.min(devicePixelRatio || 1, LADDER[g.step].sharp))
  }, [g])
  const lighter = useCallback(() => { if (g.step >= LADDER.length - 1) return; g.step++; g.scene?.setQuality(LADDER[g.step].quality); fit() }, [fit, g])

  /** Builds the world of a level, unless it stands there already. False when another wish came in between. */
  const build = useCallback(async (index: number, monkey: MonkeyId): Promise<boolean> => {
    const mine = ++g.asked, key = `${LEVELS[index].id} ${monkey}`
    if (g.loaded === key) return true
    g.loaded = ''; setDone(0)
    await g.scene!.load(LEVELS[index], monkey, (d) => { if (mine === g.asked) setDone(d) })
    if (mine !== g.asked) return false
    g.loaded = key; setDone(1)
    return true
  }, [g])

  const stopGame = useCallback(() => { g.loop?.dispose(); g.loop = null; g.state = null; g.revealed = 0; if (g.input) g.input.live = false; hush(); setBoss(null); void stayAwake(false) }, [g])
  /** After a game the world behind the pages is as fresh as before it. */
  const calmWorld = useCallback(() => { if (g.idle) g.idle = createGame(g.idle.level, g.idle.monkey.id, now.current.skill) }, [g])
  const rest = useCallback(() => {
    if (viewNow.current.at !== 'play') return
    g.loop?.run(false); g.input!.live = false; hush(); void stayAwake(false); tell('pause'); setView({ at: 'pause' })
  }, [g, tell])
  const goOn = useCallback(() => { setView({ at: 'play' }); tell('play'); g.input!.live = true; g.loop?.run(true); void stayAwake(true) }, [g, tell])

  const onEvent = useCallback((e: GameEvent, state: GameState) => {
    g.scene!.event(e, state); g.audio?.event(e, state); hud.current?.event(e, state)
    if (e.type === 'arrive' || e.type === 'bossWon') g.input!.live = false
    if (e.type === 'bossWon' && state.boss) { const p = withFriend(now.current, state.boss.id); if (p !== now.current) { g.friend = FRIEND_OF[state.boss.id]; keep(p) } }
    // Whoever stops at the boss comes back to the boss.
    if (e.type === 'bossMode' || e.type === 'bossHit') keep(afterStage(now.current, state))
    // The progress is saved before the page with the badges comes: whoever closes the game now loses nothing.
    if (e.type === 'won') { keep(afterWin(now.current, state)); g.wonFor = 0 }
  }, [g, keep])

  /** `stage`: begin right at the boss of this level. */
  const play = useCallback(async (index: number, monkey: MonkeyId = now.current.monkey, stage?: 1 | 2 | 3) => {
    stopGame(); fillScreen(); g.index = index; setAt(stopOf(index)); void loadSheet('menu')
    if (g.loaded !== `${LEVELS[index].id} ${monkey}`) setView({ at: 'loading' })
    try { if (!(await build(index, monkey))) return } catch (e) { console.warn('This level could not be built', e); setView({ at: 'broken' }); return }
    const p = now.current, state = createGame(LEVELS[index], monkey, p.skill, stage), scene = g.scene!, pace = createPace(lighter)
    // The same level again keeps its world, so nothing else tells the camera that the monkey is back at the start.
    scene.event({ type: 'restart', vine: 0 }, state)
    g.state = g.idle = state; g.wonFor = -1; g.listen = 0; g.friend = null; g.visit = !!stage
    g.loop = createLoop({
      state, read: (dt) => g.input!.read(state, dt), event: onEvent, hold: () => scene.opening?.() ?? false, onHidden: rest,
      draw(before, s, alpha, dt) {
        scene.render(before, s, alpha, dt); pace(dt)
        // While the level opens, there is no display and no helping hand. The next picture after it has both.
        const opens = scene.opening?.() ?? false; setOpening(opens); if (!opens) hud.current?.frame(s, dt)
        if ((g.listen += dt) >= LISTEN) { g.listen = 0; g.audio?.update(s) }
        if (s.phase === 'bossIntro' && g.revealed === 0 && s.boss) { g.revealed = dt || 0.001; setBoss(s.boss.id) } else if (g.revealed > 0 && (g.revealed += dt) > REVEAL) { g.revealed = -1; setBoss(null) }
        if (g.wonFor >= 0 && (g.wonFor += dt) > SHOW_WIN) { g.wonFor = -1; tell('result'); setView({ at: 'result', goals: now.current.levels[s.level.id].goals, bananas: s.bananas, visit: !!stage }) }
      },
    })
    g.loop.setReducedMotion(p.settings.reducedMotion)
    hud.current?.begin(state, { pull: !p.shown.pull, peel: !p.shown.peel })
    setView({ at: 'play' }); tell('play')
    if (document.hidden) { g.loop.frame(0); setView({ at: 'pause' }) } else { g.input!.live = true; g.loop.run(true); void stayAwake(true) }
  }, [build, g, lighter, onEvent, rest, stopGame, tell])

  const toTrip = useCallback((i?: number) => {
    stopGame(); calmWorld(); if (i !== undefined) setAt(i)
    setView({ at: 'loading' }); setDone(1)
    void Promise.all([loadSheet('menu'), loadSheet('trip')]).then(() => { setView({ at: 'trip' }); tell('map', { stop: STOPS[i ?? stopOf(g.index)].level + 1 }) })
  }, [calmWorld, g, stopGame, tell])
  /** The cards of the test games may be open before the world stands. Then the title waits for it. */
  const toTitle = useCallback(() => { rememberTests(false); stopGame(); calmWorld(); setView({ at: g.lost ? 'broken' : g.idle ? 'title' : 'loading' }); tell('title') }, [calmWorld, g, stopGame, tell])
  /** A test game is another page. The small tablet has no memory for two worlds, so this one goes first. */
  const openTest = useCallback((id: TestGame['id']) => {
    rememberTests(true); g.left = true; setDone(0); setView({ at: 'loading' })
    g.scene?.dispose(); g.scene = null; g.audio?.dispose(); g.audio = null
    location.assign(addressOf(id))
  }, [g])
  /** The first time there is nothing to choose, so the first vine is one tap away. */
  const start = useCallback(() => { if (Object.keys(now.current.levels).length) toTrip(); else void play(0) }, [play, toTrip])
  const next = useCallback(() => { const i = g.index + 1; if (i < LEVELS.length) void play(i); else toTrip(stopOf(g.index)) }, [g, play, toTrip])

  // The picture and the sound come after the first page, because they are the biggest part of the code.
  useEffect(() => {
    let gone = false
    // For checks in a hidden tab, where the clock must be stepped by hand. Not in the published game.
    if (import.meta.env.DEV) Object.assign(window, { game: g })
    g.input = createInput({ area: stage.current!, onPause: rest })
    fit(); addEventListener('resize', fit)
    const cards = asksForTests() && Promise.all([loadSheet('play'), loadSheet('test')]).then(() => { if (!gone) setView({ at: 'test' }) })
    void (async () => {
      try {
        const [scene] = await Promise.all([makeScene(canvas.current!, LADDER[g.step].quality), loadSheet('play'), loadSheet('test'), cards])
        if (gone || g.left) { scene.dispose(); return }
        g.scene = scene; scene.setReducedMotion(now.current.settings.reducedMotion); fit()
        if (!(await build(g.index, now.current.monkey)) || gone || g.left) return
        g.idle = createGame(LEVELS[g.index], now.current.monkey, now.current.skill)
        setView((v) => (v.at === 'test' ? v : { at: 'title' })); tell('title')
      } catch (e) { if (gone || g.left) return; console.warn('The world could not be built', e); g.lost = true; setView((v) => (v.at === 'test' ? v : { at: 'broken' })) }
      void loadSheet('menu').then(() => loadSheet('trip'))
    })()
    makeAudio().then((a) => { if (gone || g.left) { a.dispose(); return } g.audio = a; a.settings(now.current.settings); a.screen(viewNow.current.at === 'play' ? 'play' : 'title') }).catch((e) => console.warn('No sound', e))
    return () => { gone = true; removeEventListener('resize', fit); stopGame(); g.input?.dispose(); g.scene?.dispose(); g.scene = null; g.audio?.dispose(); g.audio = null }
  }, [build, fit, g, makeAudio, makeScene, rest, stopGame, tell])

  // Behind the title, the cards, the map, and the monkeys the world is alive. In a level the loop draws.
  const alive = view.at === 'title' || view.at === 'test' || view.at === 'trip' || view.at === 'pick'
  useEffect(() => {
    if (!alive) return
    let id = 0, last = performance.now()
    const tick = (t: number) => {
      id = requestAnimationFrame(tick)
      const dt = Math.min(0.1, Math.max(0, (t - last) / 1000)); last = t
      const s = g.idle; if (!s || !g.scene) return
      s.time += dt; s.phaseTime += dt; g.scene.render(s, s, 1, dt)
      if ((g.listen += dt) >= LISTEN) { g.listen = 0; g.audio?.update(s) }
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [alive, g])

  const change = useCallback((settings: Settings) => keep({ ...now.current, settings }), [keep])
  useEffect(() => {
    const { settings: x } = progress
    g.audio?.settings(x); allowVoice(x.sound); g.scene?.setReducedMotion(x.reducedMotion); g.loop?.setReducedMotion(x.reducedMotion)
    document.documentElement.classList.toggle('calm', x.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [g, progress])
  const calm = useCallback(() => document.documentElement.classList.contains('calm'), [])

  const backToTrip = () => { setView({ at: 'trip' }); tell('map', { stop: STOPS[at].level + 1 }) }

  /** The back button of the browser: pause in a level, one page back everywhere else. False on the title: there the browser may leave. */
  const back = useRef<() => boolean>(() => false)
  back.current = () => {
    if (options) { setOptions(false); return true }
    if (view.at === 'title' || view.at === 'broken') return false
    if (view.at === 'play') rest(); else if (view.at === 'pause') goOn(); else if (view.at === 'trip' || view.at === 'test') toTitle(); else if (view.at === 'pick') { backToTrip() } else if (view.at !== 'loading') toTrip(stopOf(g.index))
    return true
  }
  useEffect(() => {
    const steps = createBack(() => back.current()), wake = () => { void g.audio?.unlock() }
    // It hears the key before the game does and keeps it to itself. Otherwise one press would end a pause and begin the next one.
    const esc = (e: KeyboardEvent) => { if (e.code === 'Escape' && !e.repeat && !g.input?.live) { e.stopImmediatePropagation(); back.current() } }
    // The browser may show this page again as it was left, but its world is gone.
    const shown = (e: PageTransitionEvent) => { if (e.persisted && g.left) location.reload() }
    const turned = () => { if (isUpright()) rest() }, still = (e: Event) => e.preventDefault()
    addEventListener('pageshow', shown); addEventListener('pointerdown', wake, true); addEventListener('pointerup', wake, true); addEventListener('keydown', wake, true); addEventListener('keydown', esc, true); addEventListener('blur', rest); addEventListener('resize', turned)
    // Two fingers belong to the game: one pulls, one throws. So the page never zooms, and a long press opens no menu.
    for (const t of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart', 'dragstart']) document.addEventListener(t, still, { passive: false })
    const pinch = (e: TouchEvent) => { if (e.touches.length > 1) e.preventDefault() }; document.addEventListener('touchmove', pinch, { passive: false })
    return () => {
      steps.dispose(); removeEventListener('pageshow', shown); removeEventListener('pointerdown', wake, true); removeEventListener('pointerup', wake, true); removeEventListener('keydown', wake, true); removeEventListener('keydown', esc, true); removeEventListener('blur', rest); removeEventListener('resize', turned)
      for (const t of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart', 'dragstart']) document.removeEventListener(t, still); document.removeEventListener('touchmove', pinch)
    }
  }, [g, rest])

  const inLevel = view.at === 'play' || view.at === 'pause' || view.at === 'result' || view.at === 'friend', openOptions = () => setOptions(true)
  const playStop = (i: number) => { const { level, boss } = STOPS[i]; void play(level, undefined, boss && (progress.stages[boss] ?? 1)) }
  const hudParts = useMemo(() => ({ onLearned: (what: 'pull' | 'peel') => keep({ ...now.current, shown: { ...now.current.shown, [what]: true } }) }), [g, keep])
  return (
    <Sounds.Provider value={ui}>
      <div ref={stage} className="stage"><canvas ref={canvas} /><Hud ref={hud} hidden={view.at !== 'play' || !!boss || opening} onPause={rest} calm={calm} {...hudParts} /></div>
      {view.at === 'loading' && <Loading done={done} pic={inLevel || g.index === 0 || !g.scene ? 'face-yaya' : STOPS[at].pic} />}
      {view.at === 'title' && !options && <Title sound={progress.settings.sound || progress.settings.music} onPlay={start} onTesting={() => setView({ at: 'test' })} onSettings={openOptions} onSound={() => { const on = !(progress.settings.sound || progress.settings.music); change({ ...progress.settings, sound: on, music: on }) }} />}
      {view.at === 'test' && <Testing onOpen={openTest} onBack={toTitle} />}
      {view.at === 'trip' && !options && <Trip progress={progress} levels={LEVELS} at={at} onAt={(i) => { setAt(i); ui('tap'); tell('map', { stop: STOPS[i].level + 1 }) }} onPlay={playStop} onBack={toTitle} onPick={() => { setView({ at: 'pick' }); tell('pick', { monkey: progress.monkey }) }} onSettings={openOptions} />}
      {view.at === 'pick' && <Pick saved={progress.monkeys} monkey={progress.monkey} onLook={(monkey) => { keep({ ...now.current, monkey }); tell('pick', { monkey }) }} onPlay={() => playStop(isStopOpen(progress, STOPS[at], LEVELS) ? at : firstStop(progress, LEVELS))} onBack={backToTrip} />}
      {view.at === 'play' && boss && <Reveal boss={boss} onSkip={() => { g.revealed = -1; setBoss(null) }} />}
      {view.at === 'pause' && !options && <Pause bananas={g.state?.bananas ?? 0} goal={g.visit ? undefined : LEVELS[g.index].bananaGoal} sees={!!g.state?.queen.sees} onGoOn={goOn} onAgain={() => void play(g.index, undefined, g.state?.boss?.stage)} onMap={() => toTrip(stopOf(g.index, !!g.state?.boss))} onSettings={openOptions} />}
      {view.at === 'result' && <Result visit={view.visit} goals={view.goals} bananas={view.bananas} best={progress.levels[LEVELS[g.index].id]?.bananas ?? view.bananas} goal={LEVELS[g.index].bananaGoal} onNext={() => { if (g.friend) setView({ at: 'friend', who: g.friend }); else next() }} onAgain={() => void play(g.index)} onMap={() => toTrip(stopOf(g.index))} />}
      {view.at === 'friend' && <Friend who={view.who} onPlay={() => { keep({ ...now.current, monkey: view.who }); next() }} onNext={() => toTrip(stopOf(g.index))} />}
      {options && <Options settings={progress.settings} onChange={(x) => { change(x); ui('tap') }} onErase={() => { keep(erased(now.current)); setAt(0); g.index = 0 }} onBack={() => setOptions(false)} />}
      {view.at === 'broken' && <Broken onAgain={() => location.reload()} />}
      <Turn />
    </Sounds.Provider>
  )
}
