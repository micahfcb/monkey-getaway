export const chapters = [
  ['bloom', 'pond', 'beaver', 1, '#ad335a'],
  ['silk', 'river', 'loop', 4, '#6542ab'],
  ['lantern', 'ocean', 'soccer', 7, '#ae491f'],
  ['ember', 'volcano', 'poop', 10, '#a72e2b'],
  ['honey', 'pond', 'beaver', 1, '#91510d'],
  ['frost', 'river', 'loop', 4, '#146288'],
  ['comet', 'ocean', 'soccer', 7, '#43348a'],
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
}
