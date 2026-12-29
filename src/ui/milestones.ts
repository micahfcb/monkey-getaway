import type { Flag } from '../sim/rush/help.ts'

export function milestone(stage: number) {
  if (stage === 100) return 'All 100 won!'
  if (stage === 50) return 'Halfway home!'
  return 'All friends are free!'
}

export function retryCue(flag?: Flag) {
  if (!flag) return 'Queens are back!'
  if (flag.flag >= 0) return 'Start at your flag!'
  return flag.hearts === 1 ? 'One heart left!' : 'Two hearts left!'
}
