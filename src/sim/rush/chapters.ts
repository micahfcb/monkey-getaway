export const chapters = [
  ['bloom', 'pond', 'beaver', 1, '#ad335a'],
  ['silk', 'river', 'loop', 4, '#6542ab'],
  ['lantern', 'ocean', 'soccer', 7, '#ae491f'],
  ['ember', 'volcano', 'poop', 10, '#a72e2b'],
  ['honey', 'pond', 'beaver', 1, '#91510d'],
  ['frost', 'river', 'loop', 4, '#146288'],
  ['comet', 'ocean', 'soccer', 7, '#43348a'],
  ['dino', 'pond', 'beaver', 1, '#ad335a'],
  ['pirate', 'river', 'loop', 4, '#6542ab'],
  ['egypt', 'ocean', 'soccer', 7, '#ae491f'],
  ['candy', 'volcano', 'poop', 10, '#a72e2b'],
  ['storm', 'pond', 'beaver', 1, '#ad335a'],
  ['robot', 'river', 'loop', 4, '#6542ab'],
  ['ghost', 'ocean', 'soccer', 7, '#ae491f'],
  ['whale', 'volcano', 'poop', 10, '#a72e2b'],
  ['turbo', 'pond', 'beaver', 1, '#ad335a'],
  ['dream', 'river', 'loop', 4, '#6542ab'],
] as const
export type Chapter = typeof chapters[number][0]

const chapterIds = new Map<string, Chapter>(chapters.flatMap(([key]) =>
  [1, 2, 3, 4, 'boss'].map(n => [`rush-${key}-${n}`, key] as const)))
export const chapterOf = (id: string): Chapter | undefined => chapterIds.get(id)

// The save keys predate these worlds and stay stable across releases.
export const titles: Record<Chapter, { world: string; boss: string }> = {
  bloom: { world: 'Garden', boss: 'Gunk' },
  silk: { world: 'Clockwork', boss: 'Bricks' },
  lantern: { world: 'Sky Fair', boss: 'Bounce' },
  ember: { world: 'Bakery', boss: 'Box' },
  honey: { world: 'Bandstand', boss: 'Vacuum' },
  frost: { world: 'Crystal', boss: 'Pee-Pee' },
  comet: { world: 'Star Rail', boss: 'Eyeball' },
  dino: { world: 'Dinosaur Valley', boss: 'King Rex' },
  pirate: { world: 'Pirate Island', boss: 'Captain Crab' },
  egypt: { world: 'Ancient Egypt', boss: 'Mummy Monkey' },
  candy: { world: 'Candy Kingdom', boss: 'Gummy Bear' },
  storm: { world: 'Thunderstorm', boss: 'Thunder Gorilla' },
  robot: { world: 'Robot Factory', boss: 'Mega Bot' },
  ghost: { world: 'Haunted Mansion', boss: 'Ghost King' },
  whale: { world: 'Underwater City', boss: 'Giant Squid' },
  turbo: { world: 'Turbo Raceway', boss: 'Speedy Cheetah' },
  dream: { world: 'Dream Dimension', boss: 'Nightmare Monkey' },
}
