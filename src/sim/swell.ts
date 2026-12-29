/** The swell of the sea: one big, slow wave after the other. The only place that knows how high the water stands. */
import type { Level } from './types.ts'
import { smooth } from './math.ts'

/** Over this share of the wave a raft is up in the way of the flier. Under the other one the water counts as low. */
export const HIGH = 0.45, LOW = 0.02
/** The sea is calm at the ends of the swell, and it grows over so many metres. */
const SOFT = 9

/** From 0 to 1: how far the wave has lifted the water at z. The waves run toward the player, so he sees each one come. */
export function waveAt(level: Pick<Level, 'swell'>, z: number, time: number): number {
  const { swell } = level
  if (!swell) return 0
  const c = 0.5 + 0.5 * Math.cos(2 * Math.PI * (time / swell.period + z / swell.length))
  return c * c * smooth(swell.from, swell.from + SOFT, z) * smooth(swell.until, swell.until - SOFT, z)
}
/** Height of the open water at z. Near land the picture lets it run out. */
export const swellAt = (level: Pick<Level, 'swell'>, z: number, time: number): number => (level.swell ? level.swell.height * waveAt(level, z, time) : 0)

/** What the wave does with something that swims at z. */
export function beatAt(level: Pick<Level, 'swell'>, z: number, time: number): 'away' | 'sign' | 'active' {
  const now = waveAt(level, z, time)
  return now >= HIGH ? 'active' : now > LOW && waveAt(level, z, time + 0.05) > now ? 'sign' : 'away'
}
