import { chapters } from './chapters.ts'
/**
 * The way through the game, in order. This is the only list of the places. A place is there as soon as its level is in levels/index.ts, under the
 * name that is written here. The way ends before the first place that is not there yet: the map shows then that somebody still sews on it.
 */
import type { BossId, Level, MonkeyId, PlaceId } from '../types.ts'
import { LEVELS_BY_NAME } from './levels/index.ts'

export type Place = { name: string; place: PlaceId; chapter?: string; tint?: string; /** 1 to 4. The practice and a boss have none. */ number: number; boss?: BossId; /** Its picture on the map: hoop-<pic>. */ pic: string }
const way = (place: PlaceId, first: number, many: number, boss: BossId, name: string = boss): Place[] => [
  ...Array.from({ length: many }, (_, i) => ({ name: `${place}${i + 1}`, place, number: i + 1, pic: `${first + i}` })),
  { name, place, number: 0, boss, pic: boss },
]
const firstTrip: Place[] = [{ name: 'swings', place: 'pond', number: 0, pic: 'swings' }, ...way('pond', 1, 3, 'beaver'), ...way('river', 4, 3, 'loop'), ...way('ocean', 7, 3, 'soccer', 'ball'), ...way('volcano', 10, 2, 'poop')]

// Keep the first trip in order so existing saves open the new adventure at Bloom.
export const FIRST_END = firstTrip.length
export const PLACES: readonly Place[] = [...firstTrip, ...chapters.flatMap(([key, place, boss, first, tint]) =>
  Array.from({ length: 5 }, (_, i): Place => ({
    chapter: key[0].toUpperCase() + key.slice(1), tint, place,
    name: key + (i === 4 ? 'Boss' : i + 1), number: i === 4 ? 0 : i + 1,
    boss: i === 4 ? boss : undefined,
    pic: i === 4 ? boss : String(first + i % (place === 'volcano' ? 2 : 3)),
  })),
)]

export type Stop = Place & { level: Level }
/** The places that are there. */
export function stopsOf(levels: Record<string, Level>, places: readonly Place[] = PLACES): Stop[] {
  const end = places.findIndex((p) => !levels[p.name])
  return places.slice(0, end < 0 ? places.length : end).map((p) => ({ ...p, level: levels[p.name] }))
}
export const WAY: readonly Stop[] = stopsOf(LEVELS_BY_NAME)
/** More places will come after the last one that is there. */
export const MORE = WAY.length < PLACES.length

/** The friend whom each boss holds in his cage. Whoever beats him can play that friend. */
export const FRIEND_OF: Record<BossId, MonkeyId> = { beaver: 'tiny', loop: 'long', soccer: 'heavy', poop: 'bouncy' }
export const MONKEYS: readonly MonkeyId[] = ['yaya', 'tiny', 'long', 'heavy', 'bouncy']
