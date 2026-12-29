/** Every level and boss of the rush, by the name that `way.ts` and `scripts/rush.ts` use. One line each: this is the only file that two authors share. */
import type { Level } from '../../types.ts'
import { stretch } from '../stretch.ts'
import { beaver } from './beaver.ts'
import { loop } from './loop.ts'
import { poop } from './poop.ts'
import { pond1 } from './pond1.ts'
import { pond2 } from './pond2.ts'
import { pond3 } from './pond3.ts'
import { swings } from './swings.ts'
import { river1 } from './river1.ts'
import { river2 } from './river2.ts'
import { river3 } from './river3.ts'

export const LEVELS_BY_NAME: Record<string, Level> = {
  stretch,
  swings,
  beaver,
  loop,
  poop,
  pond1,
  pond2,
  pond3,
  river1,
  river2,
  river3,
}
