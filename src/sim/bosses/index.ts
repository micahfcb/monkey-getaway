/** The one door between the rules of the trip and the bosses. */
import type { BossId, GameEvent, Vec3 } from '../types.ts'
import { enter, onVine } from '../monkey.ts'
import { restHazards } from '../hazards.ts'
import type { Sim } from '../state.ts'
import { BOSS, BOSS_PART } from '../tuning.ts'
import { beaver } from './beaver.ts'
import { tend, type BossRules, type Stage } from './frame.ts'
import { loop } from './loop.ts'

/** The others come with their places. */
const BOSSES: Partial<Record<BossId, BossRules>> = { beaver, loop }
const rulesOf = (s: Sim) => BOSSES[s.level.boss!]!

/** He appears, and for a moment nobody can do anything. */
export function meetBoss(s: Sim, stage: Stage = 1): void {
  s.down = s.level.vines.map(() => false)
  s.boss = rulesOf(s).start(s, stage)
  s.own.finger.down = false
  restHazards(s)
  s.hint = null
  enter(s, 'bossIntro')
}

export function moveBoss(s: Sim, dt: number, events: GameEvent[]): void {
  const { boss } = s
  if (!boss) return
  if (s.phase === 'bossIntro') {
    if (s.phaseTime >= BOSS.intro) enter(s, 'hang')
    return
  }
  boss.modeTime += dt
  rulesOf(s).move(s, boss, dt, events)
  tend(s, dt)
  if (s.own.won && s.phase !== 'bossWon' && onVine(s) && boss.dizzy === 0) {
    s.goals.friends = true; s.goals.bananas = s.bananas >= s.level.bananaGoal
    // A finger that is still down would start a pull, and the win would begin again in every step.
    s.own.finger.down = false
    enter(s, 'bossWon'); events.push({ type: 'bossWon' })
  }
}

/** The part of the boss that this throw goes to, as a target number. */
export function bossTarget(s: Sim, wanted: number | undefined): number | null {
  const part = rulesOf(s).mark(s, s.boss!, wanted === undefined || wanted < BOSS_PART ? undefined : wanted - BOSS_PART)
  return part === null ? null : part + BOSS_PART
}
export const bossSpot = (s: Sim, target: number) => rulesOf(s).spot(s, s.boss!, target - BOSS_PART)
export const bossPeel = (s: Sim, target: number, events: GameEvent[]) => rulesOf(s).peel(s, s.boss!, target - BOSS_PART, events)
export const bossBlocks = (s: Sim, pos: Vec3, ahead: number): boolean => !!s.boss && !!rulesOf(s).blocks?.(s, s.boss, pos, ahead)
export const bossSnap = (s: Sim, events: GameEvent[]): void => rulesOf(s).bumped?.(s, s.boss!, events)
export const bossNudges = (s: Sim): boolean => !!rulesOf(s).nudges?.(s, s.boss!)
