/** The stops of the trip: 12 levels, and a boss after every third one. The map, the result, and the way to the next level read it here. */
import { isOpen, type Goals, type Progress } from '../game/progress.ts'
import type { BossId, Level, MonkeyId, PlaceId } from '../sim/types.ts'
import type { PicName } from './pic.tsx'

export type Stop = {
  place: PlaceId
  /** 1 to 3 inside its place. A boss has none. */
  number: number
  boss?: BossId
  /** Place of its level in LEVELS. The boss waits at the end of the third level of his place. */
  level: number
  pic: PicName; picOff: PicName
}
const PLACES: PlaceId[] = ['pond', 'river', 'ocean', 'volcano'], BOSSES: BossId[] = ['beaver', 'loop', 'soccer', 'poop']
export const STOPS: Stop[] = PLACES.flatMap((place, p) => [
  ...[1, 2, 3].map((number): Stop => { const n = p * 3 + number; return { place, number, level: n - 1, pic: `hoop-${n}` as PicName, picOff: `hoop-${n}-off` as PicName } }),
  { place, number: 0, boss: BOSSES[p], level: p * 3 + 2, pic: `hoop-${BOSSES[p]}`, picOff: `hoop-${BOSSES[p]}-off` },
])

/** The friend who comes along after each boss. */
export const FRIEND_OF: Record<BossId, MonkeyId> = { beaver: 'tiny', loop: 'long', soccer: 'heavy', poop: 'bouncy' }
export const MONKEYS: MonkeyId[] = ['yaya', 'tiny', 'long', 'heavy', 'bouncy']

/** A stop can be played. A boss can be visited again after his level was finished once: before that, he is met at its end. */
export function isStopOpen(p: Progress, stop: Stop, levels: readonly Level[]): boolean {
  const level = levels[stop.level]
  if (!level) return false
  return stop.boss ? level.boss === stop.boss && level.id in p.levels : isOpen(p, stop.level, levels as Level[])
}
export const isStopDone = (p: Progress, stop: Stop, levels: readonly Level[]): boolean => isStopOpen(p, stop, levels) && levels[stop.level].id in p.levels
export const goalsOf = (p: Progress, stop: Stop, levels: readonly Level[]): Goals | null => (stop.boss ? null : (p.levels[levels[stop.level]?.id ?? '']?.goals ?? null))
/** Where the map opens for a level. */
export const stopOf = (level: number): number => Math.max(0, STOPS.findIndex((x) => x.level === level && !x.boss))

/** Saves the friend of a beaten boss. The same progress comes back when the friend is already there. */
export function withFriend(p: Progress, boss: BossId): Progress {
  const friend = FRIEND_OF[boss]
  return p.monkeys.includes(friend) ? p : { ...p, monkeys: MONKEYS.filter((m) => m === friend || p.monkeys.includes(m)) }
}
