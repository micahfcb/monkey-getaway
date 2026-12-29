/** The end of the whole way: a level that he has just got through with every friend, so all five dance on its bank. No run, only the last moment of one. */
import type { Level, MonkeyId } from '../types.ts'
import { createRun, stepRun, type Run } from './run.ts'
import { FRIEND, PATHS } from './tuning.ts'

/** Rows before the end where he hangs at first. Nothing stands on them, and at most so many steps take him to the bank. */
const LAST = 1.5, STEPS = 1800
export function partyOf(level: Level, monkey: MonkeyId): Run {
  const s = createRun(level, monkey, true), { rows, good } = level.course!, path = good[rows.length - 1]
  s.rush.z = (rows.length - LAST) * PATHS.row; s.rush.path = path; s.rush.caught = FRIEND.all
  for (let i = 0; i < STEPS && s.phase !== 'won'; i++) stepRun(s, [], 1 / 60)
  return s
}
