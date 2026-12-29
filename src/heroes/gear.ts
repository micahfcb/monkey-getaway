import type { Progress } from '../game/progress.ts'
import type { GameState } from '../sim/types.ts'
import { WAY } from '../sim/rush/way.ts'

export const heroes = [
  { id: 'knight', name: 'Knight', after: 0, power: 'Your shield stops one hit.' },
  { id: 'ninja', name: 'Ninja', after: 1, power: 'Swipe up twice to jump again!' },
  { id: 'bee', name: 'Honeybee', after: 2, power: 'Dodge close for extra bananas.' },
  { id: 'baby', name: 'Baby', after: 3, power: 'Ride a duck over low bumps.' },
  { id: 'pirate', name: 'Pirate', after: 4, power: 'Hook fruit and cross gaps.' },
  { id: 'diver', name: 'Diver', after: 6, power: 'Swipe down for a long dive.' },
  { id: 'scout', name: 'Scout', after: 8, power: 'Catch crowns one lane away.' },
  { id: 'space', name: 'Space', after: 10, power: 'Swipe up for a rocket flight!' },
  { id: 'clock', name: 'Timekeeper', after: 12, power: 'Time slows near danger.' },
  { id: 'wizard', name: 'Wizard', after: 15, power: 'Turn a toy into bananas!' },
] as const
export type HeroId = (typeof heroes)[number]['id']
export const titleOf = (id: HeroId) => heroes.find(h => h.id === id)!.name
export const finished = (p: Progress) => WAY.filter(x => !x.level.practice && p.done[x.level.id]?.through).length
const key = 'monkey-getaway:hero'
let memory: HeroId | null | undefined
export function equipped(p: Progress): HeroId | null {
  if (memory !== undefined) return valid(memory, p)
  try { return valid(localStorage.getItem(key), p) } catch { return null }
}
function valid(value: unknown, p: Progress) {
  const hero = heroes.find(h => h.id === value)
  return hero && hero.after <= finished(p) ? hero.id : null
}
export function chooseHero(id: HeroId | null, p: Progress) {
  if (id && !valid(id, p)) return
  memory = id
  try {
    if (id) localStorage.setItem(key, id)
    else localStorage.removeItem(key)
    memory = undefined
  } catch { /* Private browsing can still use the outfit for this visit. */ }
}
export function clearHero() {
  memory = null
  try { localStorage.removeItem(key); memory = undefined } catch { /* No storage. */ }
}

/** Each run starts with fresh equipment. Lessons and riddles keep their original rules. */
export function dress(state: GameState, id: HeroId | null) {
  const r = state.rush
  if (r) r.hero = id && !state.level.practice && !state.level.boss && !r.foe
    ? { id, pulse: -10, doubled: false, converted: -1 }
    : undefined
}
