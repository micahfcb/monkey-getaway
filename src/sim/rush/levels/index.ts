/** Every level and boss of the rush, by the name that `way.ts` and `scripts/rush.ts` use. One line each: this is the only file that two authors share. */
import type { Level } from '../../types.ts'
import { stretch } from '../stretch.ts'
import { encoreCourses } from './encore.ts'
import { encoreBosses } from './encoreBosses.ts'
import { ball } from './ball.ts'
import { beaver } from './beaver.ts'
import { loop } from './loop.ts'
import { ocean1 } from './ocean1.ts'
import { ocean2 } from './ocean2.ts'
import { ocean3 } from './ocean3.ts'
import { poop } from './poop.ts'
import { pond1 } from './pond1.ts'
import { pond2 } from './pond2.ts'
import { pond3 } from './pond3.ts'
import { swings } from './swings.ts'
import { river1 } from './river1.ts'
import { river2 } from './river2.ts'
import { river3 } from './river3.ts'
import { volcano1 } from './volcano1.ts'
import { volcano2 } from './volcano2.ts'

export const LEVELS_BY_NAME: Record<string, Level> = {
  ...encoreCourses,
  ...encoreBosses,
  stretch,
  swings,
  beaver,
  loop,
  ball,
  poop,
  pond1,
  pond2,
  pond3,
  river1,
  river2,
  river3,
  ocean1,
  ocean2,
  ocean3,
  volcano1,
  volcano2,
}
