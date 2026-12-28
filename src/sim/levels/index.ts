/** All levels in the order of the trip. */
import type { Level } from '../types.ts'
import { pond1 } from './pond1.ts'
import { pond2 } from './pond2.ts'
import { pond3 } from './pond3.ts'
import { river1 } from './river1.ts'
import { river2 } from './river2.ts'
import { river3 } from './river3.ts'

/** Open to players. A level joins when it is drawn, because each win opens the next one of this list. */
export const LEVELS: Level[] = [pond1, pond2, pond3]
/** Every level whose rules are ready, for tests, the balance table, and the pages of `src/dev`. */
export const ALL_LEVELS: Level[] = [...LEVELS, river1, river2, river3]
