import { SideScore } from './club/SideScore.tsx'
import clubhouse from './village/art/house.webp'
import bestStar from './club/art/star.webp'
import { record, resetRecords } from "./club/records.ts"
import { village } from './village/home.ts'
import { clearHero, dress, equipped } from './heroes/gear.ts'
import { SideGame, games } from './club/modes.ts'
import { Story } from "./club/Story.tsx"
/** The way through the game: title, map, play, result. It joins rules, scene, sound, and pages, and each of them knows only itself. */
import { useCallback, useEffect, useRef, useState } from 'react'
import { createInput, type Input } from './game/input.ts'
import { createLoop, type Loop } from './game/loop.ts'
import { afterRun, afterWin, allFree, erased, loadProgress, nextStop, offersPractice, onMap, openStops, prizesOf, skipped, saveProgress, type Progress } from './game/progress.ts'
import type { Move } from './game/thumbs.ts'
import { createGame, NO_HELP, partyOf } from './sim/index.ts'
import { queensFor } from './sim/rush/help.ts'
import { CREW } from './sim/rush/monkeys.ts'
import { displayOf } from './sim/rush/run.ts'
import { FIRST_END, MORE, WAY } from './sim/rush/way.ts'
import type { AudioApi, GameEvent, GameState, MonkeyId, Quality, SceneApi, Settings } from './sim/types.ts'
import { createBack } from './ui/back.ts'
import { createPace, fillScreen, firstStep, LADDER, stayAwake, thisDevice } from './ui/device.ts'
import { Hud, type HudHandle } from './ui/Hud.tsx'
import { hoopOf, Label, Sounds, type UiSound } from './ui/parts.tsx'
import { Hub } from './club/Hub.tsx'
import { Pic, loadSheet } from './ui/pic.tsx'
import { Over } from './ui/rush/Over.tsx'
import { Broken, End, Loading, Result, Turn, type ResultProps } from './ui/screens/Moments.tsx'
import { Pick as Picker } from './ui/screens/Pick.tsx'
import { Options, Pause } from './ui/screens/Rest.tsx'
import { Title } from './ui/screens/Title.tsx'
import { Trip } from './ui/screens/Trip.tsx'
import { isUpright, measure } from './ui/size.ts'
import { allowVoice, hush } from './ui/voice.ts'

export type AppProps = { makeScene(canvas: HTMLCanvasElement, quality: Quality): Promise<SceneApi>; makeAudio(): Promise<AudioApi> }
type Won = Pick<ResultProps, 'won' | 'bananas' | 'record' | 'friends' | 'newFriend'>
type View = { at: 'end'; stage: number } | { at: 'loading'; /** The place is new, and its cover opens. */ opens?: boolean } | { at: 'title' | 'trip' | 'pick' | 'play' | 'pause' | 'broken' } | ({ at: 'result' } & Won) | { at: 'lost'; friends: boolean[] }
type ScreenName = Parameters<AudioApi['screen']>[0]
type Start = {
  /** Not the first time in a row: without the opening, and at a boss without the way to him. */ again?: boolean
  /** The way goes on to a place that he sees for the first time. */ fresh?: boolean
  /** Not from the last flag, and at a boss with all of his hearts. */ over?: boolean
}

/** Millimetres until a swipe counts: short enough for a small thumb, and too far for a tap. */
const SWIPES = 3.3
/** Seconds of dancing with the friends before the page with the prizes comes. */
const SHOW_WIN = 1.2
/** The sound hears the state this often, in seconds. */
const LISTEN = 0.1
/** Seconds that a new place needs to come out of its cover. */
const UNVEIL = 1.5
/** After a pause it counts from here to one before the game goes on, and one number takes so many seconds. */
const COUNT = 3, BEAT = 0.6
/** The end of the map, where somebody still sews: behind the last place. */
const END = WAY.length
/** Seconds on the clock of a level that has no opening: the scene opens it only at zero. */
const NO_OPENING = 0.001
/** The place of the last dance, and how many pictures its guests need to get there. */
const PARTY = WAY.findIndex((x) => x.name === 'pond1'), GUESTS = 12
/** Which of the four times of the day a place has. */
const PLACE = { pond: 0, river: 1, ocean: 2, volcano: 3 } as const
const seconds = (n: number) => new Promise<void>((done) => setTimeout(done, n * 1000))
/** The world behind the title and the map. A boss stays a surprise, so it is never his place. */
const homeOf = (p: Progress): number => { let i = Math.min(nextStop(p), END - 1); while (WAY[i].boss) i--; return i }
/** Where the map opens. */
const goalOf = (p: Progress): number => Math.min(nextStop(p), MORE ? END : END - 1)

const motionQuery = '(prefers-reduced-motion: reduce)'
const reduceMotion = () => matchMedia(motionQuery).matches

export function App({ makeScene, makeAudio }: AppProps) {
  const canvas = useRef<HTMLCanvasElement>(null), stage = useRef<HTMLDivElement>(null), hud = useRef<HudHandle>(null)
  // A device preference applies immediately, without writing it to the child's save.
  const [deviceCalm, setDeviceCalm] = useState(reduceMotion)
  useEffect(() => {
    const query = matchMedia(motionQuery)
    const update = () => setDeviceCalm(query.matches)
    query.addEventListener?.('change', update)
    return () => query.removeEventListener?.('change', update)
  }, [])
  const [progress, setProgress] = useState(loadProgress), now = useRef(progress)
  const [view, setView] = useState<View>({ at: 'loading' }), viewNow = useRef(view); viewNow.current = view
  const side = useRef<SideGame|null>(null)
  const [score, setScore] = useState(0)
  const [club, setClub] = useState(false)
  const [options, setOptions] = useState(false), [opening, setOpening] = useState(false), [done, setDone] = useState(0)
  const [count, setCount] = useState(0)
  const [at, setAt] = useState(() => goalOf(progress)), seen = useRef(onMap(progress).clear)
  const g = useRef({
    scene: null as SceneApi | null, audio: null as AudioApi | null, input: null as Input | null, loop: null as Loop | null,
    /** The world behind the title and the map: a level that waits. */
    idle: null as GameState | null, state: null as GameState | null,
    /** The place of the world that is built. */
    index: homeOf(progress), loaded: '', asked: 0, step: firstStep(thisDevice()), listen: 0,
    /** What the page after a win will show, and how long he dances already. */
    won: null as Won | null, wonFor: 0,
    /** He is on his way to another page or place. */ going: false,
    /** This run is in the help for the next one. */ counted: true, clock: 0,
  }).current

  const keep = useCallback((p: Progress) => { if (p === now.current) return; now.current = p; setProgress(p); saveProgress(p) }, [])
  const ui = useCallback((kind: UiSound) => g.audio?.ui(kind), [g])
  const tell = useCallback((name: ScreenName | 'pick', extra?: { stop?: number; monkey?: MonkeyId }) => { g.audio?.screen(name === 'pick' ? 'map' : name); g.scene?.screen?.(name, extra) }, [g])

  /** The light behind the map belongs to the place in the middle. Behind a cover it stays at the last open one, so it gives nothing away. */
  const showStop = useCallback((i: number) => { const x = WAY[Math.min(i, openStops(now.current) - 1)]; tell('map', { stop: PLACE[x.place] * 3 + Math.min(3, x.number || 3) }) }, [tell])

  const fit = useCallback(() => {
    const u = measure(), root = document.documentElement.style
    root.setProperty('--u', `${u.hand}px`); root.setProperty('--s', `${u.page}px`); if (g.input) g.input.far = u.hand * (now.current.settings.shortSwipe ? 2.35 : SWIPES)
    g.scene?.resize(innerWidth, innerHeight, Math.min(devicePixelRatio || 1, LADDER[g.step].sharp))
    // A new size empties the picture, and in a pause nobody draws the next one.
    if (g.loop && !g.loop.running) g.loop.frame(0)
  }, [g])
  const lighter = useCallback(() => { if (g.step >= LADDER.length - 1) return; g.step++; g.scene?.setQuality(LADDER[g.step].quality); fit() }, [fit, g])

  /** Two quick taps are one: while he is on his way somewhere, no other button sends him anywhere. */
  const go = useCallback((where: () => Promise<unknown> | void) => {
    if (g.going) return
    g.going = true; void Promise.resolve(where()).finally(() => { g.going = false })
  }, [g])
  /** Builds the world of a place, unless it stands there already. False when another wish came in between. */
  const build = useCallback(async (index: number, monkey: MonkeyId): Promise<boolean> => {
    const mine = ++g.asked, { level } = WAY[index], key = `${level.id} ${monkey} ${equipped(now.current) ?? ""}`
    if (g.loaded === key) return true
    g.loaded = ''; setDone(0)
    // The scene stops a load with an error when another one comes in between. That is no failure.
    try { await g.scene!.load(level, monkey, (d) => { if (mine === g.asked) setDone(d) }, equipped(now.current)) } catch (e) { if (mine === g.asked) throw e }
    if (mine !== g.asked) return false
    g.loaded = key; setDone(1)
    return true
  }, [g])

  const ended = useCallback((state: GameState) => { if (!g.counted) { g.counted = true; if (!side.current) keep(afterRun(now.current, state)) } }, [g, keep])
  const stopCount = useCallback(() => { clearInterval(g.clock); g.clock = 0; setCount(0) }, [g])
  const stopGame = useCallback(() => { stopCount(); if (g.state) ended(g.state); g.loop?.dispose(); g.loop = null; g.state = g.won = null; if (g.input) g.input.live = false; hush(); void stayAwake(false) }, [ended, g, stopCount])
  /** After a game the world behind the pages is as fresh as before it. */
  const calmWorld = useCallback(() => { if (!g.idle) return; g.idle = createGame(g.idle.level, g.idle.monkey.id); g.scene?.event({ type: 'restart', vine: 0 }, g.idle) }, [g])
  const rest = useCallback(() => {
    if (viewNow.current.at !== 'play') return
    stopCount(); g.loop?.run(false); g.input!.live = false; hush(); void stayAwake(false); tell('pause'); setView({ at: 'pause' })
  }, [g, stopCount, tell])
  /** Three, two, one: the thumbs find their places first. */
  const goOn = useCallback(() => {
    let n = COUNT; stopCount(); setView({ at: 'play' }); tell('play'); setCount(n)
    g.clock = window.setInterval(() => {
      if (--n > 0) { setCount(n); return }
      stopCount(); if (document.hidden) { rest(); return }
      g.input!.live = true; g.loop?.run(true); void stayAwake(true)
    }, BEAT * 1000)
  }, [g, rest, stopCount, tell])

  const onEvent = useCallback((e: GameEvent, state: GameState) => {
    if (side.current) {
      side.current.event(e,state)
      if(e.type==="won" || e.type==="lost") record(side.current.mode,side.current.total)
      if (e.type==='snack' || e.type==='won') setScore(side.current.total)
    }
    g.scene!.event(e, state); g.audio?.event(e, state); hud.current?.event(e, state)
    if (e.type === 'arrive' || e.type === 'bossWon') g.input!.live = false
    if (e.type === 'lost') { ended(state); g.loop?.run(false); g.input!.live = false; void stayAwake(false); setView({ at: 'lost', friends: displayOf(state).friends }) }
    // The progress is saved before the page with the prizes comes: whoever closes the game now loses nothing.
    if (e.type === 'tag') void loadSheet('trip').then(() => loadSheet('foe')) // the way is half done: the map will be next
    if (e.type === 'arrive' || e.type === 'bossWon') { void loadSheet('trip'); if (WAY[g.index + 1]) g.scene!.expect?.(WAY[g.index + 1].level) }
    if (e.type === 'won') {
      const was = now.current, best = was.done[state.level.id]; ended(state); if (!side.current) keep(afterWin(now.current, state))
      g.won = { won: prizesOf(state), bananas: state.bananas, record: !!best && state.bananas > best.bananas, friends: state.rush!.caught, newFriend: now.current.monkeys.find((m) => !was.monkeys.includes(m)) ?? null }; g.wonFor = 0
    }
  }, [ended, g, keep])

  const play = useCallback(async (index: number, { again = false, fresh = false, over = false }: Start = {}) => {
    const { monkey, settings } = now.current, { level } = WAY[index]
    stopGame(); fillScreen(); g.index = index; setAt(index)
    if (g.loaded !== `${level.id} ${monkey} ${equipped(now.current) ?? ""}`) setView({ at: 'loading', opens: fresh })
    try {
      const [mine] = await Promise.all([build(index, monkey), loadSheet('menu'), level.boss || settings.buttons ? loadSheet('foe') : null, fresh ? seconds(UNVEIL) : null])
      if (!mine) return
    } catch (e) { console.warn('This level could not be built', e); setView({ at: 'broken' }); return }
    const from = over || side.current ? null : now.current.flags[level.id] ?? null, been = again || !!from || level.id in now.current.done, state = createGame(level, monkey, { known: !!level.boss && been, help: side.current ? NO_HELP : now.current.help[level.id] ?? NO_HELP, from }), scene = g.scene!, pace = createPace(lighter)
    dress(state,equipped(now.current))
    side.current?.start(state); setScore(side.current?.total ?? 0)
    if (again) state.time = NO_OPENING
    // The same level again keeps its world, so nothing else tells the camera that the monkey is back at the start.
    scene.event({ type: 'restart', vine: 0 }, state)
    g.state = g.idle = state; g.counted = false; g.listen = 0
    g.loop = createLoop({
      state, speed: () => now.current.settings.gentle ? .78 : 1, read: () => g.input!.read(), event: onEvent, hold: () => scene.opening?.() ?? false, onHidden: rest,
      draw(before, s, alpha, dt) {
        scene.render(before, s, alpha, dt); pace(dt)
        // While the level opens, there is no display and no helping hand. The next picture after it has both.
        const opens = scene.opening?.() ?? false; setOpening(opens); if (!opens) hud.current?.frame(s, dt)
        if ((g.listen += dt) >= LISTEN) { g.listen = 0; g.audio?.update(s) }
        if (g.won && (g.wonFor += dt) > SHOW_WIN) { tell('result'); setView({ at: 'result', ...g.won }); g.won = null }
      },
    })
    g.loop.setReducedMotion(settings.reducedMotion || reduceMotion())
    hud.current?.begin(state, been)
    setView({ at: 'play' }); tell('play')
    if (document.hidden) { g.loop.frame(0); setView({ at: 'pause' }) } else { g.input!.live = true; g.loop.run(true); void stayAwake(true) }
  }, [build, g, lighter, onEvent, rest, stopGame, tell])

  const toTrip = useCallback((i: number) => {
    stopGame(); side.current=null; calmWorld(); setAt(i); setView({ at: 'loading' }); setDone(1)
    return Promise.all([loadSheet('menu'), loadSheet('trip'), loadSheet('foe')]).then(() => { setView({ at: 'trip' }); showStop(i) })
  }, [calmWorld, showStop, stopGame])
  const toTitle = useCallback(() => { setView({ at: 'title' }); tell('title') }, [tell])
  /** The first time there is nothing to choose, so the first vine is one tap away. */
  const start = useCallback(() => {
    const p = now.current; if (!Object.keys(p.done).length) return play(0)
    if (!offersPractice(p)) return toTrip(goalOf(p))
    keep({ ...p, offered: true }); return toTrip(0)
  }, [keep, play, toTrip])
  /** The end of the way: at the first pond, where it began, all friends dance together. The map opens there too, because that world stands now. */
  const party = useCallback(async (stage: number) => {
    const { monkey } = now.current; stopGame(); g.index = PARTY; setAt(PARTY); setView({ at: 'loading' })
    try { if (!(await build(PARTY, monkey))) return } catch (e) { console.warn('This level could not be built', e); setView({ at: 'broken' }); return }
    const s = g.idle = partyOf(WAY[PARTY].level, monkey), scene = g.scene!
    scene.event({ type: 'restart', vine: 0 }, s); scene.event({ type: 'arrive' }, s); tell('result')
    // Behind the page of the needle his friends come to the bank, one in each picture.
    for (let i = 0; i < GUESTS; i++) { scene.render(s, s, 1, 0.6); await seconds(0.12) }
    setView({ at: 'end', stage })
  }, [build, g, stopGame, tell])
  /** Straight to the next place. Behind the last one all friends dance, or the map shows that somebody still sews. */
  const next = useCallback(() => {
    if(side.current){
      const session = side.current
      if (session.final) return toTrip(g.index)
      session.advance(g.state!)
      return play(session.index)
    }
    // Whoever only practised again goes back to where he was.
    const i = g.index + 1
    if (i === FIRST_END || i === 51 || (i >= END && allFree(now.current))) return party(g.index)
    if (i >= END || (WAY[g.index].level.practice && WAY[i].level.id in now.current.done)) return toTrip(goalOf(now.current))
    const fresh = i >= seen.current; seen.current = Math.max(seen.current, i + 1)
    return loadSheet(WAY[i].boss ? 'foe' : 'trip').then(() => play(i, { fresh }))
  }, [g, party, play, toTrip])

  /** Everything is as on the first day. A level that still waits behind the pause must not write its end into the new save. */
  const startOver = useCallback(() => { g.counted = true; stopGame(); side.current=null; calmWorld(); clearHero(); resetRecords(); village.clear()
    keep(erased(now.current)); setAt(0); seen.current = 1; setOptions(false); toTitle() }, [calmWorld, g, keep, stopGame, toTitle])
  const skip = useCallback(() => { const { id } = WAY[g.index].level; stopGame(); keep(skipped(now.current, id)); return next() }, [g, keep, next, stopGame])

  // The picture and the sound come after the first page, because they are the biggest part of the code.
  useEffect(() => {
    let gone = false
    // For checks in a hidden tab, where the clock must be stepped by hand. It works on this computer only.
    if (location.hostname === '127.0.0.1') Object.assign(window, { game: g })
    g.input = createInput({ area: stage.current!, onPause: rest, onMove: (m) => hud.current?.answer(m), onFinger: (id, x, y, m) => hud.current?.finger(id, x, y, m), onLift: (id, moved) => hud.current?.lift(id, moved) })
    fit(); addEventListener('resize', fit)
    void (async () => {
      try {
        const [scene] = await Promise.all([makeScene(canvas.current!, LADDER[g.step].quality), loadSheet('play'), loadSheet('rush')])
        if (gone) { scene.dispose(); return }
        g.scene = scene; scene.setReducedMotion(now.current.settings.reducedMotion || reduceMotion()); fit()
        if (!(await build(g.index, now.current.monkey)) || gone) return
        g.idle = createGame(WAY[g.index].level, now.current.monkey)
        setView({ at: 'title' }); tell('title')
      } catch (e) { if (gone) return; console.warn('The world could not be built', e); setView({ at: 'broken' }) }
      // The map is not needed before the first place is done: its pictures wait, so that the first start stays small.
      void loadSheet('menu').then(() => { if (Object.keys(now.current.done).length) void loadSheet('trip').then(() => loadSheet('foe')) })
    })()
    makeAudio().then((a) => { if (gone) { a.dispose(); return } g.audio = a; a.settings(now.current.settings); a.screen(viewNow.current.at === 'play' ? 'play' : 'title') }).catch((e) => console.warn('No sound', e))
    return () => { gone = true; removeEventListener('resize', fit); stopGame(); g.input?.dispose(); g.scene?.dispose(); g.scene = null; g.audio?.dispose(); g.audio = null }
  }, [build, fit, g, makeAudio, makeScene, rest, stopGame, tell])

  // Behind the title, the map, and the monkeys the world is alive. In a level the loop draws.
  const alive = !club && !options && ['title','trip','pick','end'].includes(view.at)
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
    if (g.input) g.input.far = measure().hand * (x.shortSwipe ? 2.35 : SWIPES)
    g.audio?.settings(x); allowVoice(x.sound); g.scene?.setReducedMotion(x.reducedMotion || deviceCalm); g.loop?.setReducedMotion(x.reducedMotion || deviceCalm)
    document.documentElement.classList.toggle('calm', x.reducedMotion || deviceCalm)
  }, [g, progress, deviceCalm])
  const onMove = useCallback((m: Move) => g.input?.press(m), [g]), spot = useCallback((who: 'queen' | 'monkey') => g.scene?.spot?.(who) ?? null, [g])
  const calm = useCallback(() => document.documentElement.classList.contains('calm'), [])

  const backToTrip = () => { setView({ at: 'trip' }); showStop(at) }
  /** The back button of the browser: pause in a level, one page back everywhere else. False on the title: there the browser may leave. */
  const back = useRef<() => boolean>(() => false)
  back.current = () => {
    if (club) {
      const dialog = document.querySelector('dialog[open]')
      if (dialog) dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
      else setClub(false)
      return true
    }
    if (g.going) return true
    if (options) { setOptions(false); return true }
    if (view.at === 'title' || view.at === 'broken') return false
    if (view.at === 'play') rest(); else if (view.at === 'pause') goOn(); else if (view.at === 'trip') toTitle(); else if (view.at === 'pick') backToTrip(); else if (view.at !== 'loading') go(() => toTrip(g.index))
    return true
  }
  useEffect(() => {
    const steps = createBack(() => back.current()), wake = () => { void g.audio?.unlock() }
    // It hears the key before the game does and keeps it to itself. Otherwise one press would end a pause and begin the next one.
    const esc = (e: KeyboardEvent) => { if (e.code === 'Escape' && !e.repeat && !g.input?.live) { if (document.querySelector('dialog[open]')) return; e.stopImmediatePropagation(); back.current() } }
    const turned = () => { if (isUpright()) rest() }, still = (e: Event) => e.preventDefault()
    addEventListener('pointerdown', wake, true); addEventListener('pointerup', wake, true); addEventListener('keydown', wake, true); addEventListener('keydown', esc, true); addEventListener('blur', rest); addEventListener('resize', turned)
    // Both thumbs belong to the game. So the page never zooms, and a long press opens no menu.
    for (const t of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart', 'dragstart']) document.addEventListener(t, still, { passive: false })
    const pinch = (e: TouchEvent) => { if (e.touches.length > 1) e.preventDefault() }; document.addEventListener('touchmove', pinch, { passive: false })
    return () => {
      steps.dispose(); removeEventListener('pointerdown', wake, true); removeEventListener('pointerup', wake, true); removeEventListener('keydown', wake, true); removeEventListener('keydown', esc, true); removeEventListener('blur', rest); removeEventListener('resize', turned)
      for (const t of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart', 'dragstart']) document.removeEventListener(t, still); document.removeEventListener('touchmove', pinch)
    }
  }, [g, rest])

  const openOptions = () => { void loadSheet('foe'); setOptions(true) }, again = () => go(() => play(g.index, { again: true, over: true })), map = () => go(() => toTrip(g.index))
  const { boss, level } = WAY[g.index], crew = CREW[progress.monkey], { settings } = progress, shown = g.state && view.at === 'pause' ? displayOf(g.state) : null
  return (
    <Sounds.Provider value={ui}>
      <div ref={stage} className="stage"><canvas ref={canvas} /><Hud ref={hud} hidden={view.at !== 'play' || opening} buttons={!!progress.settings.buttons} crew={crew} onMove={onMove} onPause={rest} onSkip={WAY[g.index].level.practice && view.at === 'play' ? () => go(skip) : undefined} calm={calm} spot={spot} /></div>
      {(view.at === 'title' || view.at === 'trip') && !options && <button className="club-open" onClick={()=>{if (!g.going) { ui('open'); void loadSheet('trip'); void loadSheet('foe'); setClub(true) }}}><img className="pic" src={clubhouse} alt=""/>Clubhouse</button>}
      {club && <Hub progress={deviceCalm ? {...progress, settings:{...settings, reducedMotion:true}} : progress} start={(mode,i)=>go(()=>{setClub(false);side.current=new SideGame(mode,now.current,i);return play(i)})} close={()=>setClub(false)} travel={i=>{setClub(false);go(()=>toTrip(i))}} />}
      {opening && view.at === "play" && WAY[g.index].chapter && (boss || WAY[g.index].number === 1) && <Story stop={WAY[g.index]} calm={settings.reducedMotion || deviceCalm} />}
      {count > 0 && <Label key={count} className="count">{count}</Label>}
      {view.at === 'loading' && <Loading done={done} opens={view.opens} pic={view.opens || (g.idle && at < END && at < seen.current) ? hoopOf(WAY[at]) : 'face-yaya'} />}
      {view.at === 'title' && !options && <Title sound={settings.sound || settings.music} onPlay={() => go(start)} onSettings={openOptions} onSound={() => { const on = !(settings.sound || settings.music); change({ ...settings, sound: on, music: on }) }} />}
      {view.at === 'trip' && !options && <Trip progress={progress} seen={seen.current} onSeen={(n) => { seen.current = n }} at={at} onAt={(i) => { setAt(i); ui('tap'); showStop(i) }} onPlay={(i) => go(() => play(i))} onBack={() => go(toTitle)} onPick={() => go(() => { setView({ at: 'pick' }); tell('pick', { monkey: progress.monkey }) })} onSettings={openOptions} />}
      {view.at === 'pick' && <Picker saved={progress.monkeys} monkey={progress.monkey} onLook={(monkey) => { keep({ ...now.current, monkey }); tell('pick', { monkey }) }} onPlay={() => go(() => play(Math.min(at, openStops(progress) - 1)))} onBack={() => go(backToTrip)} />}
      {shown && !options && <Pause queens={shown.queens} friends={boss ? null : shown.friends.filter(Boolean).length} bananas={shown.bananas} onGoOn={() => go(goOn)} onAgain={again} onMap={map} onSettings={openOptions} />}
      {side.current && view.at==='play' && !opening && <SideScore session={side.current} score={score} state={g.state!}/>}
      {side.current && (view.at==='result'||view.at==='lost') && <div className="club-summary" data-screen="side">
        <strong>{view.at==='lost'?'Nice try!':side.current.final?'You did it!':'Keep going!'}</strong>
        <span>{games[side.current.mode][0]} · {side.current.round+1}</span><span className="round-best"><img alt="" src={bestStar}/> {score} · Best {record(side.current.mode)}</span>
        <div><button aria-label="Map" onClick={map}><Pic name="b-map"/></button>
        <button aria-label="Again" onClick={()=>{if (view.at==='lost' && side.current?.mode==='endless') side.current=new SideGame('endless',now.current,g.index);again()}}><Pic name="b-again"/></button>
        {view.at==='result' && <button aria-label="Next" onClick={()=>go(next)}><Pic name="go-next"/></button>}</div></div>}
      {view.at === 'result' && !side.current && <Result stop={WAY[g.index]} {...view} best={progress.done[level.id]} onNext={() => go(next)} onAgain={again} onMap={map} onChoose={(monkey) => keep({ ...now.current, monkey })} />}
      {view.at === 'end' && <End stage={view.stage} onNext={() => go(() => toTrip(goalOf(progress)))} />}
      {view.at === 'lost' && !side.current && <Over foe={boss} portrait={hoopOf(WAY[g.index])} queens={queensFor(progress.help[level.id] ?? NO_HELP)} crew={crew} friends={view.friends} flag={progress.flags[level.id]} onGoOn={() => go(() => play(g.index, { again: true }))} onAgain={again} onBack={map} />}
      {options && <Options settings={settings} onChange={(x) => { change(x); ui('tap') }} onErase={() => go(startOver)} onBack={() => setOptions(false)} />}
      {view.at === 'broken' && <Broken onAgain={() => location.reload()} />}
      <Turn />
    </Sounds.Provider>
  )
}
