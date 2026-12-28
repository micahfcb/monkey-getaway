/** What is kept between visits. Pure functions, so it can be tested without a page. */
import type { BossId, GameState, Level, MonkeyId, Settings } from '../sim/types.ts'
import { LEVELS } from '../sim/index.ts'
import { clamp } from '../sim/math.ts'
import { createStore } from '../store.js'

export type Goals = GameState['goals']
export type Progress = {
  /** Best result per finished level, by level id. */
  levels: Record<string, { goals: Goals; bananas: number }>
  /** Friends who were saved and can be played. Ya Ya Ya is always there. */
  monkeys: MonkeyId[]
  monkey: MonkeyId
  /** Level that was played last, by its place in LEVELS. */
  last: number
  /** From 0 to 1. It only fades the aim help. */
  skill: number
  settings: Settings
  /** A boss who was met and is not beaten yet, and the stage that was reached. Play can go on right there. */
  stages: Partial<Record<BossId, 1 | 2 | 3>>
  /** Things that a hand has shown once. */
  shown: { pull: boolean; peel: boolean }
}
export const fresh = (): Progress => ({
  levels: {}, monkeys: ['yaya'], monkey: 'yaya', last: 0, skill: 0,
  settings: { music: true, sound: true, reducedMotion: false }, stages: {}, shown: { pull: false, peel: false },
})

const BOSSES: BossId[] = ['beaver', 'loop', 'soccer', 'poop']
const MONKEYS: MonkeyId[] = ['yaya', 'tiny', 'long', 'heavy', 'bouncy']
const things = (x: unknown): Record<string, unknown> => (x && typeof x === 'object' && !Array.isArray(x) ? (x as Record<string, unknown>) : {})
const number = (x: unknown, least: number, most: number, other: number) => (Number.isFinite(x) ? clamp(x as number, least, most) : other)

/** Puts every value right by itself: a save with one broken value loses only that one. */
export function repaired(raw: unknown): Progress {
  const s = things(raw), base = fresh(), settings = things(s.settings), shown = things(s.shown), stages = things(s.stages), levels: Progress['levels'] = {}
  for (const [id, value] of Object.entries(things(s.levels))) {
    const l = things(value), g = things(l.goals)
    levels[id] = { goals: { friends: true, bananas: g.bananas === true, hiddenWay: g.hiddenWay === true }, bananas: number(l.bananas, 0, 9999, 0) }
  }
  const saved = Array.isArray(s.monkeys) ? s.monkeys : [], monkeys = MONKEYS.filter((m) => m === 'yaya' || saved.includes(m))
  const on = (v: unknown, other: boolean) => (typeof v === 'boolean' ? v : other)
  return {
    levels, monkeys, monkey: monkeys.includes(s.monkey as MonkeyId) ? (s.monkey as MonkeyId) : 'yaya',
    last: Math.round(number(s.last, 0, LEVELS.length - 1, 0)), skill: number(s.skill, 0, 1, 0),
    settings: { music: on(settings.music, base.settings.music), sound: on(settings.sound, base.settings.sound), reducedMotion: on(settings.reducedMotion, base.settings.reducedMotion) },
    stages: Object.fromEntries(BOSSES.filter((b) => [1, 2, 3].includes(stages[b] as number)).map((b) => [b, stages[b]])),
    shown: { pull: shown.pull === true, peel: shown.peel === true },
  }
}

const store = createStore(fresh(), { validate: repaired })
export const loadProgress = (): Progress => store.load() as Progress
/** False when the browser could not keep it. The game goes on with the copy in memory. */
export const saveProgress = (p: Progress): boolean => store.save(p)

/** The first level is open, and each finished level opens the next one. A finished level stays open. */
export const isOpen = (p: Progress, index: number, levels: Level[] = LEVELS): boolean =>
  index >= 0 && index < levels.length && (index === 0 || levels[index].id in p.levels || levels[index - 1].id in p.levels)
/** Where the big play button leads: the first level that is open and not finished, or the last one played. */
export const nextLevel = (p: Progress, levels: Level[] = LEVELS): number => {
  const i = levels.findIndex((l, k) => !(l.id in p.levels) && isOpen(p, k, levels))
  return i < 0 ? Math.min(p.last, levels.length - 1) : i
}

/** Call it when a boss appears and after each stage. The same object comes back when nothing is new. */
export function afterStage(p: Progress, { boss }: GameState): Progress {
  return !boss || (p.stages[boss.id] ?? 0) >= boss.stage ? p : { ...p, stages: { ...p.stages, [boss.id]: boss.stage } }
}

/** Share of hops that missed. Fewer misses mean more skill, and less help. */
const LEARN = 0.35, SURE = 0.03, LOST = 0.35
export function afterWin(p: Progress, state: GameState): Progress {
  const { level, goals, bananas, stats } = state, stages = { ...p.stages }, best = p.levels[level.id]
  const missed = stats.misses / Math.max(1, stats.hops), now = clamp((LOST - missed) / (LOST - SURE), 0, 1)
  if (level.boss) delete stages[level.boss]
  return {
    ...p, stages, last: Math.max(0, LEVELS.findIndex((l) => l.id === level.id)),
    levels: {
      ...p.levels,
      [level.id]: {
        goals: { friends: true, bananas: goals.bananas || !!best?.goals.bananas, hiddenWay: goals.hiddenWay || !!best?.goals.hiddenWay },
        bananas: Math.max(bananas, best?.bananas ?? 0),
      },
    },
    // It falls faster than it rises.
    skill: clamp(p.skill + (now - p.skill) * (now > p.skill ? LEARN : 0.6), 0, 1),
  }
}
/** Everything goes, but the switches stay as they are. */
export const erased = (p: Progress): Progress => ({ ...fresh(), settings: p.settings })
