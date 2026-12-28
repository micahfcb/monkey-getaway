/**
 * Pond 3. Here you learn to save your peels. It is the longest pond, with two hidden stretches and two hidden ways.
 * Vines 0 to 25 are the way to the friends, 26 to 28 and 29 to 32 the hidden ways, 33 is only for Tiny, 34 to 39 are the ring around the beaver.
 * Bananas are rich before a stretch and rare inside it, so whoever throws at everything has empty hands at the double jumps.
 */
import { at, block, bow, build, holeIn, island, ring, walk, type Point, type Spot } from './build.ts'

const way = walk([0, 0], [
  [5.4, 10], [5.5, 30], [5.6, 42], [5.4, 14],
  [5.5, -16], [5.6, -36], [5.4, -44], [5.5, -20], [5.6, 6],
  [5.4, 40], [5.5, 16], [5.4, -10], [5.5, -38],
  [5.5, -24], [5.6, 12], [5.6, 34], [5.5, 44], [5.4, 8],
  [5.5, -44], [5.5, -20], [5.4, 0], [5.5, 22], [5.4, 42],
  [5.6, 14], [5.5, -20],
])
const west = bow(way[9], way[13], 3, 5.8, -1), east = bow(way[18], way[23], 4, 5.8, 1)
const small: Point = [3, 113.1]
/** The beaver's ring, right behind the last vine of the way. */
const boss = ring([5.6, 132.3], 34)
const bunches = [0, 1, 1, 0, 2, 1, 0, 1, 1, 2, 1, 0, 1, 2, 0, 0, 1, 1, 2, 0, 1, 0, 1, 2, 1, 0]
const flags = new Set([0, 4, 9, 13, 18, 23])
const forks: Record<number, number[]> = { 9: [10, 26], 18: [19, 29] }

export const pond3 = build({
  id: 'pond-3', number: 3, place: 'pond', seed: 33,
  spots: [
    ...way.map((p, i): Spot => ({ at: p, next: forks[i] ?? [i === way.length - 1 ? boss.arena.first : i + 1], bunch: bunches[i], ...(flags.has(i) && { flag: true }) })),
    ...west.map((p, i): Spot => ({ at: p, next: [i === 2 ? 13 : 27 + i], hidden: true, bunch: 3 })),
    ...east.map((p, i): Spot => ({ at: p, next: [i === 3 ? 23 : 30 + i], hidden: true, bunch: 4 })),
    { at: small, next: [24], small: true, bunch: 6 },
    ...boss.spots,
  ],
  hazards: [
    { kind: 'truck', over: [2, 3], offset: 0, turned: true },
    // First hidden stretch: the T-rex throws a ball in a steady beat.
    { kind: 'ball', over: [7, 8], tilt: -0.5, offset: 0.6, sign: 1.3, active: 1.2, away: 1.9, radius: 0.8, height: 3.2 },
    { kind: 'truck', over: [10, 11], offset: 1, tilt: 0.3 },
    // Second hidden stretch: the double jump. Bring a peel.
    { kind: 'truck', over: [15, 16], offset: 0, away: 3.2 },
    { kind: 'truck', over: [15, 16], offset: 4, away: 3.2, turned: true, height: 3.3 },
    { kind: 'ball', over: [20, 21], offset: 0, turned: true, sign: 1.3, active: 1.2, away: 1.9, radius: 0.8, height: 3.2 },
    { kind: 'ball', over: [30, 31], offset: 1.5, sign: 1.1, active: 1.2, away: 1.9, radius: 0.8, height: 3.2 },
    { kind: 'truck', over: [30, 31], offset: 2, sign: 1.1, away: 3.2, tilt: -0.5 },
    { kind: 'ball', over: [31, 32], offset: 0.4, sign: 1.1, active: 1.2, away: 2.6, radius: 0.8, height: 3.2, turned: true },
    { kind: 'truck', over: [26, 27], offset: 0.5, sign: 1.1, active: 1.3, away: 2.1, tilt: -0.3 },
    // The last crossing: two rhythms. Wait until both rest, or spend a peel and go now.
    { kind: 'truck', over: [24, 25], offset: 0, away: 2.4 },
    { kind: 'truck', over: [24, 25], offset: 3.4, away: 4.1, turned: true, height: 3.4 },
  ],
  blockers: [
    block('cliff', 12.4, 30.4, [5, 8, 8], -0.35),
    block('cliff', 8, 37, [5, 8, 7], -0.5),
    block('farmhouse', -1.6, 49.5, [3.8, 6.4, 3.4]),
    block('bigTree', -1.9, 55.7, [3.6, 7, 2.8]),
    block('crates', -1, 59.3, [1.6, 4.8, 3.2]),
    block('cliff', 7.4, 73.8, [4.4, 8, 8]),
    block('cliff', 8.4, 79.9, [4, 8, 4.2]),
    block('bigTree', 6.6, 93.2, [3.4, 7, 3.4]),
    block('barn', 6.8, 98, [4, 6.4, 6]),
    block('bigTree', 6.8, 103.3, [3.6, 7, 4]),
    block('crates', 6.75, 107.3, [1.4, 4.8, 3.2]),
    holeIn(way[22], small, 0.62),
  ],
  islands: [island(-1.8, 54.8, 5.8, 15), island(6.8, 99.8, 8.6, 19.4), island(2.8, 110.8, 2.6, 1.6, 0.08)],
  banks: [
    [-3, -5, 5], [5, -4, 6.6], [12, -0.8, 11.6], [19, 3.4, 14], [26, 1.8, 11.4], [33, -5, 5.2], [39, -7, 3.8], [46, -10.4, 7.8], [54, -12, 9.2],
    [61, -9.6, 6.8], [67, -8, 2.4], [74, -6.6, 3], [80, -2.4, 6.4], [87, -1.4, 12.6], [92, -3.6, 15.6], [99, -5.4, 18.2], [105, -4.8, 16.6],
    [111, 0.4, 12.6], [118, 2, 12.6], [122, 1.6, 9.8], [126, 2.8, 8.4], [128, 0.8, 10.4], [130, -0.6, 11.8], [132.3, -1, 12.2], [134.6, -0.6, 11.8], [136.5, 0.8, 10.4],
  ],
  queenPath: [at(9, 5.4, 4), at(16, 5.6, 14), at(19.5, 5.8, 26), at(17.5, 5.8, 38), at(12, 5.6, 48), at(14, 5.8, 60), at(12.5, 5.8, 72), at(15, 5.8, 86), at(6, 6.6, 92), at(-8, 6, 98), at(-10, 5.8, 110), at(-3, 5.6, 118), at(-2.4, 5.4, 134), at(-2, 5.6, 150)],
  boss: 'beaver',
  arena: boss.arena,
  goal: at(5.6, 0.4, 143),
  bananaGoal: 34,
})
