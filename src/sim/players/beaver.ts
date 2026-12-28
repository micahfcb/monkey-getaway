/** What a scripted player does around the beaver. It sees only what the screen shows, and has to find the secret by itself. */
import type { GameState } from '../types.ts'
import { PART } from '../bosses/beaver.ts'
import { flat, type Rnd } from '../math.ts'
import { BOSS_PART } from '../tuning.ts'
import type { Skill } from './hands.ts'

/** `stay`: no hop now. */
type Wish = { throwAt: number | null; stay: boolean }
const FREE: Wish = { throwAt: null, stay: false }, STAY: Wish = { throwAt: null, stay: true }

export function beaverPlan(k: Skill, rnd: Rnd): (s: GameState) => Wish {
  let knows = false, stage = 0, failed = 0, mode = '', since = 0, falls = 0, leaves = false, wants: 'log' | 'belly' | null = null, late = false, right = true, thrown = false, idle = 0, caught = false
  const plan = () => {
    // Each failed round teaches something, each hit too, and after the first real failure the ghost of a peel shows the place.
    const seen = Math.min(1, k.sharp + 0.25 * failed)
    wants = rnd() < (knows ? 0.85 + 0.15 * k.sharp : k.curious + 0.15 * failed + (failed ? 0.3 : 0)) ? 'log' : rnd() < 0.5 ? 'belly' : null
    right = stage !== 2 || rnd() < 0.5 + 0.5 * seen
    late = stage === 3 && rnd() < seen
    thrown = false
  }
  return (s) => {
    const { boss } = s
    if (!boss || s.phase === 'bossIntro' || s.phase === 'bossWon') return boss ? STAY : FREE
    since += 1 / 60
    if (boss.stage !== stage) { if (stage) knows = true; stage = boss.stage; failed = 0 }
    if (boss.mode !== mode) {
      mode = boss.mode; since = 0
      if (mode === 'laugh') failed++
      if (mode === 'warn') leaves = rnd() < Math.min(1, k.flee + 0.15 * falls)
      if (mode === 'crack') plan()
    }
    if (s.phase === 'caught' && !caught) falls++
    caught = s.phase === 'caught'
    const { vine } = s.monkey, logs = [0, 1, 2, 3, 4, 5].filter((i) => boss.parts[PART.log + i].on)
    if (logs.length && since > k.notice && !thrown && s.peels && !s.flying.length && (mode === 'run' || (!late && (mode === 'proud' || mode === 'look')))) {
      thrown = true
      if (wants === 'belly') return { throwAt: BOSS_PART + PART.belly, stay: true }
      const near = [...logs].sort((a, b) => flat(boss.parts[PART.tree + a].pos, boss.pos) - flat(boss.parts[PART.tree + b].pos, boss.pos))
      if (wants === 'log') return { throwAt: BOSS_PART + PART.log + (right ? near[0] : near[near.length - 1]), stay: true }
    }
    if (vine === null) { idle = 0; return FREE }
    // He gnaws at the tree of this vine: away. Otherwise only for a peel.
    const mine = flat(boss.pos, boss.parts[PART.tree + vine - s.level.arena!.first].pos) < 1.5 && (mode === 'warn' || mode === 'gnaw' || mode === 'chew')
    if (mine) return leaves && since > (mode === 'warn' ? k.notice : 0) ? FREE : STAY
    const next = s.level.vines[vine].next[0]
    idle += 1 / 60
    return s.peels < 2 && !s.taken[next] && !s.down?.[next] && idle > k.think && mode !== 'run' ? FREE : STAY
  }
}
