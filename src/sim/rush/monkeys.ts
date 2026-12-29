/** What is special about each monkey who can be played: one small thing that one sees. Ya Ya Ya is the measure for all numbers in tuning.ts. */
import type { MonkeyId } from '../types.ts'
import { FRIENDS } from './course.ts'
import { FRUIT, LEAP, SIDE } from './tuning.ts'

export type Gift = {
  /** Seconds to another path. */
  aside: number
  /** Seconds that a leap lasts, and how much higher it goes. */
  leap: number; high: number
  /** So far to the side he reaches a banana, in metres. The next path is 2.7 away. */
  arms: number
  /** So many bumps on each way only make him bounce. A missing vine is no bump. */
  bounces: number
}
const USUAL: Gift = { aside: SIDE.time, leap: LEAP.time, high: 1, arms: FRUIT.near, bounces: 0 }
export const GIFTS: Record<MonkeyId, Gift> = {
  yaya: USUAL,
  /** Quick: he darts aside. */
  tiny: { ...USUAL, aside: 0.13 },
  /** His arms pick the bananas of the next path, too. */
  long: { ...USUAL, arms: 3.1 },
  /** So thick and soft that the first bump of each way does nothing to him. */
  heavy: { ...USUAL, bounces: 1 },
  /** He leaps higher and longer. */
  bouncy: { ...USUAL, leap: 0.86, high: 1.25 },
}
/** Seconds without another hit after a bounce. */
export const SOFT = 0.8

/** The four whom he chases, in their order. Whoever is played himself leaves his place to Ya Ya Ya. */
const crew = (me: MonkeyId) => FRIENDS.map((x) => (x === me ? 'yaya' : x))
export const CREW: Record<MonkeyId, readonly MonkeyId[]> = { yaya: crew('yaya'), tiny: crew('tiny'), long: crew('long'), heavy: crew('heavy'), bouncy: crew('bouncy') }
