/** What a scripted player does around Lu. It sees only what the screen shows, and has to find the secret by itself. */
import type { GameState } from '../types.ts'
import { PART } from '../bosses/loop.ts'
import { flat, type Rnd } from '../math.ts'
import { BOSS_PART } from '../tuning.ts'
import type { Skill } from './hands.ts'

/** `hold`: he may pull and aim, but he does not let go now. */
type Wish = { throwAt: number | null; hold: boolean }

export function loopPlan(k: Skill, rnd: Rnd): (s: GameState) => Wish {
  let mode = '', since = 0, stage = 0, lesson = false, knows = false, peels = false, thrown = false, patient = false
  return (s) => {
    const { boss } = s, wish: Wish = { throwAt: null, hold: false }
    if (boss?.id !== 'loop') return wish
    since += 1 / 60
    if (boss.mode !== mode) {
      // The butterfly shows the way once, and the old peel does, too. Not everybody looks closely. Each wrong try teaches as well.
      if (lesson && mode === 'wobble') { if (stage === 3) peels = rnd() < k.sharp; else knows ||= rnd() < k.sharp }
      mode = boss.mode; since = 0; stage = boss.stage; lesson = flat(boss.pos, s.level.arena!.center) < 0.1
      if (mode === 'laugh' && !lesson) { knows ||= rnd() < 0.3 + 0.5 * k.sharp; if (stage === 3) peels ||= rnd() < 0.5 }
      // Somebody who flew through once knows it.
      if (mode === 'dizzy') knows = true
      if (mode === 'still') { thrown = rnd() > k.peel + 0.3; patient = rnd() < k.watch }
    }
    const { vine } = s.monkey
    if (vine === null || lesson) return { ...wish, hold: lesson }
    const next = s.level.vines[s.level.vines[vine].next[0]].anchor, here = s.level.vines[vine].anchor
    // Only when he stands in the next gap.
    if (flat(boss.pos, here) + flat(boss.pos, next) > flat(here, next) * 1.7) return wish
    if (stage === 3 && peels && !thrown && boss.parts[PART.middle].on && s.peels && !s.flying.length && since > k.notice) { thrown = true; return { throwAt: BOSS_PART + PART.middle, hold: true } }
    if (!knows) return wish
    // Now he waits for the turning, and whoever is patient also until the ring lights up.
    const turns = (mode === 'turn' || mode === 'slip') && since > k.notice
    return { ...wish, hold: !turns || (patient && s.aim.targetVine === null) }
  }
}
