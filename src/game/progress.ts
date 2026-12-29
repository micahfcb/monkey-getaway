/** What is kept between visits. Pure functions, so it can be tested without a page. */
import type { GameState, MonkeyId, Settings } from '../sim/types.ts'
import { FRIEND_OF, MONKEYS, MORE, WAY, type Stop } from '../sim/rush/way.ts'
import { flagOf, helpAfter, NO_HELP, type Flag, type Help } from '../sim/rush/help.ts'
import { FRIEND } from '../sim/rush/tuning.ts'
import { createStore } from '../store.js'

/** The three prizes of a place: he got through, he caught all four friends, and no queen had to save him. Each one stays, also when a later run is worse. A boss has no friends to catch. */
export type Prizes = { through: boolean; friends: boolean; queens: boolean }
/** `bananas`: the most of one run. */
export type Best = Prizes & { bananas: number }
export type Progress = {
  /** By level id. Whoever is in here has got through. */
  done: Record<string, Best>
  /** Friends who can be played. Ya Ya Ya is always there. */
  monkeys: MonkeyId[]
  monkey: MonkeyId
  /** By level id: how often he lost there and where he fell. The game gets easier with it, and nobody is told. */
  help: Record<string, Help>
  /** By level id: the last flag that he passed there, or at a boss the hearts that are left. The next run goes on from it. */
  flags: Record<string, Flag>
  /** The map has shown the practice once to a player who had come further before there was one. */
  offered: boolean
  settings: Settings
}
export const fresh = (): Progress => ({ done: {}, monkeys: ['yaya'], monkey: 'yaya', help: {}, flags: {}, offered: false, settings: { music: true, sound: true, reducedMotion: false, buttons: false } })

const things = (x: unknown): Record<string, unknown> => (x && typeof x === 'object' && !Array.isArray(x) ? (x as Record<string, unknown>) : {})
const number = (x: unknown, most: number): number => (Number.isFinite(x) ? Math.min(most, Math.max(0, x as number)) : 0)
/** Puts every value right by itself: a save with one broken value loses only that one. */
export function repaired(raw: unknown): Progress {
  const s = things(raw), base = fresh(), settings = things(s.settings), done: Progress['done'] = {}, saved = Array.isArray(s.monkeys) ? s.monkeys : []
  for (const [id, value] of Object.entries(things(s.done))) { const b = things(value); done[id] = { through: true, friends: b.friends === true, queens: b.queens === true, bananas: number(b.bananas, 9999) } }
  const help: Progress['help'] = {}
  for (const [id, value] of Object.entries(things(s.help))) { const h = things(value); help[id] = { lost: number(h.lost, 99), falls: Array.isArray(h.falls) ? h.falls.filter((x): x is number => Number.isInteger(x) && x >= 0) : [] } }
  const flags: Progress['flags'] = {}
  for (const [id, value] of Object.entries(things(s.flags))) { const f = things(value); flags[id] = { flag: Number.isInteger(f.flag) ? Math.max(-1, f.flag as number) : -1, bananas: number(f.bananas, 9999), caught: number(f.caught, FRIEND.all), misses: number(f.misses, 999), hearts: number(f.hearts, 3) } }
  // A friend whose boss is beaten is free, whatever the list says.
  const monkeys = MONKEYS.filter((m) => m === 'yaya' || saved.includes(m) || WAY.some((x) => x.boss && FRIEND_OF[x.boss] === m && x.level.id in done))
  const on = (key: keyof Settings) => (typeof settings[key] === 'boolean' ? (settings[key] as boolean) : !!base.settings[key])
  return { done, monkeys, monkey: monkeys.find((m) => m === s.monkey) ?? 'yaya', help, flags, offered: s.offered === true, settings: { music: on('music'), sound: on('sound'), reducedMotion: on('reducedMotion'), buttons: on('buttons'), ...(on('shortSwipe') ? {shortSwipe:true} : {}), ...(on('gentle') ? {gentle:true} : {}) } }
}

/** Everything goes, but the switches stay as they are. */
export const erased = (p: Progress): Progress => ({ ...fresh(), settings: p.settings })
/** The first version was another game. So everybody begins again, and only the switches come along. Its save stays where it is, and nothing else reads it. */
const FIRST_VERSION = 'monkey-getaway:v1'
export const openStore = (storage?: Storage) => createStore(erased(createStore(fresh(), { key: FIRST_VERSION, storage, validate: repaired }).load() as Progress), { storage, validate: repaired })
const store = openStore()
export const loadProgress = (): Progress => store.load() as Progress
/** False when the browser could not keep it. The game goes on with the copy in memory. */
export const saveProgress = (p: Progress): boolean => store.save(p)

/** So many places are open: all that he got through, and the next one. */
export function openStops(p: Progress, way: readonly Stop[] = WAY): number {
  const last = way.reduce((n, x, i) => (x.level.id in p.done ? i + 1 : n), 0)
  return Math.min(way.length, last + 1)
}
/** Whoever came further before there was a practice does not need it. */
const passed = (p: Progress, x: Stop) => x.level.id in p.done || (!!x.level.practice && Object.keys(p.done).length > 0)
/** Where the way goes on: the first place that he has not got through. `way.length` when there is none. */
export const nextStop = (p: Progress, way: readonly Stop[] = WAY): number => { const i = way.findIndex((x) => !passed(p, x)); return i < 0 ? way.length : i }
/** The practice is new to him, although he has come further. The map shows it to him once. */
export const offersPractice = (p: Progress): boolean => !p.offered && !!WAY[0].level.practice && !(WAY[0].level.id in p.done) && Object.keys(p.done).length > 0
/**
 * What hangs on the map, from the first pond on. `clear`: so many are uncovered. `last`: the last one that hangs there. Behind the uncovered ones it is one
 * cover, and nothing says what is under it. As long as more places will come (`more`), the end is a hoop that somebody still sews on.
 */
export function onMap(p: Progress, way: readonly Stop[] = WAY, more = MORE): { clear: number; last: number } {
  const all = way.length + (more ? 1 : 0), clear = Math.min(all, openStops(p, way) + (nextStop(p, way) === way.length ? 1 : 0))
  return { clear, last: Math.min(all - 1, clear) }
}
/** He has got through the whole way, and every friend is free. */
export const allFree = (p: Progress, way: readonly Stop[] = WAY, more = MORE): boolean => !more && nextStop(p, way) === way.length && p.monkeys.length === MONKEYS.length
/** A place where a prize is still missing. He has got through all of them. */
export const missingStop = (p: Progress, way: readonly Stop[] = WAY): number => Math.max(0, way.findIndex((x) => { const b = p.done[x.level.id]; return !x.level.practice && (!b?.queens || (!x.boss && !b.friends)) }))

export const prizesOf = ({ rush, stats }: GameState): Prizes => ({ through: true, friends: rush!.caught === FRIEND.all, queens: stats.misses === 0 })
/** A run has ended, however it ended: what helps him in the next one, and where that one begins. */
export function afterRun(p: Progress, state: GameState): Progress {
  const { id } = state.level, { [id]: was = NO_HELP, ...rest } = p.help, others = Object.fromEntries(Object.entries(p.flags).filter(([k]) => k !== id)), help = helpAfter(was, state)
  const flag = state.phase === 'won' ? null : flagOf(state)
  return { ...p, help: help.lost || help.falls.length ? { ...rest, [id]: help } : rest, flags: flag ? { ...others, [id]: flag } : others }
}
/** The practice counts as done when he skips it, too. */
export const skipped = (p: Progress, id: string): Progress => ({ ...p, done: { ...p.done, [id]: p.done[id] ?? { through: true, friends: false, queens: false, bananas: 0 } } })
/** A level or a boss is won. A boss sets his friend free. */
export function afterWin(p: Progress, state: GameState): Progress {
  const { level } = state, best = p.done[level.id], won = prizesOf(state), friend = level.boss && FRIEND_OF[level.boss]
  return {
    ...p, monkeys: friend ? MONKEYS.filter((m) => m === friend || p.monkeys.includes(m)) : p.monkeys,
    done: { ...p.done, [level.id]: { through: true, friends: won.friends || !!best?.friends, queens: won.queens || !!best?.queens, bananas: Math.max(state.bananas, best?.bananas ?? 0) } },
  }
}
