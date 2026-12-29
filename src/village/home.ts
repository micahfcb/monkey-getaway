import type { Progress } from '../game/progress.ts'
import type { MonkeyId } from '../sim/types.ts'
import { MONKEYS } from '../sim/rush/way.ts'

export const shelf = {
  build: ['house', 'slide', 'pool', 'garden', 'lights'],
  pets: ['pup', 'kitten', 'bunny'],
  dress: ['bow', 'crown', 'cap'],
} as const
export type Shelf = keyof typeof shelf
export type Toy = typeof shelf[Shelf][number]
export const titles: Record<Toy, string> = {
  house: 'Treehouse', slide: 'Playground', pool: 'Pool', garden: 'Flowers', lights: 'Star lights',
  pup: 'Puppy', kitten: 'Kitten', bunny: 'Bunny', bow: 'Dancer', crown: 'Royal robe', cap: 'Star suit',
}
export const prices: Record<Toy, number> = {
  house: 8, slide: 18, pool: 36, garden: 0, lights: 24,
  pup: 10, kitten: 32, bunny: 0, bow: 6, crown: 48, cap: 0,
}
const toys = Object.values(shelf).flat()
const gifts = ['cap', 'bunny'] as const
export type Gift = typeof gifts[number]
export type Home = {
  owned: Toy[]
  build: (typeof shelf.build[number] | null)[]
  pets: Partial<Record<MonkeyId, typeof shelf.pets[number]>>
  dress: Partial<Record<MonkeyId, typeof shelf.dress[number]>>
}
export function newHome(): Home {
  return { owned: ['garden'], build: [null, null, 'garden', null, null], pets: {}, dress: {} }
}

export const hidden = (home: Home, toy: Toy) => gifts.some(g => g === toy) && !home.owned.includes(toy)
export const gift = (home: Home, toy: Gift): Home => hidden(home, toy) ? { ...home, owned: [...home.owned, toy] } : home

/** Each monkey brings a welcome bunch. A first purchase unlocks as many copies as the player wants. */
export function balance(p: Progress, home: Home) {
  const harvest = Object.values(p.done).reduce((sum,b) => sum + Math.floor(b.bananas), 0)
  const spent = home.owned.reduce((sum,t) => sum + prices[t], 0)
  return Math.max(0, harvest + 8 * p.monkeys.length - spent)
}

export function place(p: Progress, h: Home, toy: Toy, target: number | MonkeyId): Home {
  if (hidden(h,toy) || (!h.owned.includes(toy) && balance(p,h) < prices[toy])) return h
  const owned = h.owned.includes(toy) ? h.owned : [...h.owned, toy]
  if (typeof target === 'number') {
    const item = shelf.build.find(x => x === toy)
    if (!item || !Number.isInteger(target) || target < 0 || target >= h.build.length) return h
    const build = h.build.slice()
    build[target] = build[target] === item ? null : item
    return {...h, owned, build}
  }
  if (!p.monkeys.includes(target)) return h
  const pet = shelf.pets.find(x => x === toy)
  const suit = shelf.dress.find(x => x === toy)
  if (pet) return {...h, owned, pets: {...h.pets, [target]: h.pets[target] === pet ? undefined : pet}}
  if (suit) return {...h, owned, dress: {...h.dress, [target]: h.dress[target] === suit ? undefined : suit}}
  return h
}

function restore(raw: string | null): Home {
  const h = newHome()
  if (!raw) return h
  const data = JSON.parse(raw)
  if (!Array.isArray(data?.owned)) return h
  h.owned = toys.filter(t => t === 'garden' || data.owned.includes(t))
  if (Array.isArray(data.build)) {
    h.build = h.build.map((_,i) => shelf.build.find(t => data.build[i] === t && h.owned.includes(t)) ?? null)
  }
  for (const id of MONKEYS) {
    h.pets[id] = shelf.pets.find(t => data.pets?.[id] === t && h.owned.includes(t))
    h.dress[id] = shelf.dress.find(t => data.dress?.[id] === t && h.owned.includes(t))
  }
  return h
}

const key = 'monkey-getaway:village'
export function openVillage(storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>) {
  // If quota fills after a successful save, the old disk copy must not replace the current session.
  let session: Home | undefined
  return {
    read() {
      if (session) return session
      try { return restore((storage ?? globalThis.localStorage).getItem(key)) }
      catch { return newHome() }
    },
    clear() {
      try {
        (storage ?? globalThis.localStorage).removeItem(key)
        session = undefined
      } catch { session = newHome() }
    },
    write(h: Home) {
      try {
        (storage ?? globalThis.localStorage).setItem(key, JSON.stringify(h))
        session = undefined
        return true
      } catch {
        session = h
        return false
      }
    },
  }
}
export const village = openVillage()
