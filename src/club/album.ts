import { type Progress } from '../game/progress.ts'
import { WAY } from '../sim/rush/way.ts'
import { prizeLine } from '../ui/words.ts'

/** Only a collected sticker can offer a return trip. The map handles the actual start. */
export function stickerGoal(progress: Progress, index: number) {
  const stop = WAY[index]
  if (!stop || stop.level.practice) return
  const best = progress.done[stop.level.id]
  if (!best) return
  const kind = !stop.boss && !best.friends ? 'friends' : !best.queens ? 'queens' : 'through'
  const label = kind === 'friends' ? 'Catch all four' : kind === 'queens' ? 'No rescues' : 'All prizes!'
  return { index, kind, label, line: prizeLine(kind,best,stop) } as const
}

/** Show the latest collected page first. A new page never opens full of covers. */
export function lastPage(progress: Progress) {
  for (let i=WAY.length-1; i>0; i--) {
    if (progress.done[WAY[i].level.id]) return Math.floor((i-1)/10)
  }
  return 0
}
