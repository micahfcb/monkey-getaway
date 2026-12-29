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
