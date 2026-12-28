/**
 * Pond 2. Here you learn to cross a stretch that the queen cannot see.
 * Vines 0 to 19 are the way to the friends, 20 to 22 the hidden way behind the barns, 23 is only for Tiny.
 * The cliffs between 5 and 7 hide a part of the way that everybody has to take.
 */
import { at, block, bow, build, holeIn, island, walk, type Point, type Spot } from './build.ts'

const way = walk([0, 0], [
  [5.4, -12], [5.5, -34], [5.4, -40], [5.6, -8],
  [5.4, 18], [5.5, 35], [5.4, 38], [5.4, 20],
  [5.5, -22], [5.4, -36], [5.6, -10],
  [5.4, -44], [5.5, -12], [5.4, 14], [5.5, 40], [5.4, 46],
  [5.4, 20], [5.5, -14], [5.4, -33],
])
const behind = bow(way[11], way[16], 3, 6.3, 1)
const small: Point = [-4, 81.5]
const bunches = [0, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 0, 1, 0, 1, 0, 2, 1, 1, 0]
const flags = new Set([0, 4, 8, 11, 16])

export const pond2 = build({
  id: 'pond-2', number: 2, place: 'pond', seed: 22,
  spots: [
    ...way.map((p, i): Spot => ({ at: p, next: i === 11 ? [12, 20] : i === way.length - 1 ? [] : [i + 1], bunch: bunches[i], ...(flags.has(i) && { flag: true }) })),
    { at: behind[0], next: [21], hidden: true, bunch: 4 },
    { at: behind[1], next: [22], hidden: true, bunch: 4 },
    { at: behind[2], next: [16], hidden: true, bunch: 4 },
    { at: small, next: [18], small: true, bunch: 5 },
  ],
  hazards: [
    { kind: 'truck', over: [2, 3], offset: 0 },
    // Inside the hidden stretch: here a miss costs the way back to the flag tree.
    { kind: 'truck', over: [7, 8], offset: 1, away: 2.2, tilt: 0.5 },
    // Two over one gap. Without a peel you wait for the moment when both rest.
    { kind: 'truck', over: [9, 10], offset: 0, away: 3.2 },
    { kind: 'truck', over: [9, 10], offset: 4, away: 3.2, turned: true, height: 3.3 },
    // The last crossing: two rhythms. Wait until both rest, or spend a peel and go now.
    { kind: 'truck', over: [17, 18], offset: 0.5, away: 2.4, tilt: 0.3 },
    { kind: 'truck', over: [17, 18], offset: 3.4, away: 4.1, turned: true, height: 3.4, tilt: 0.5 },
    // Behind the barns the ball gives a shorter sign than on the open way.
    { kind: 'ball', over: [20, 21], offset: 1, sign: 1.1, active: 1.2, away: 1.9, tilt: 0.9, radius: 0.8 },
    { kind: 'truck', over: [22, 16], offset: 2, sign: 1.3, away: 2.3, tilt: 0.8, height: 3.4 },
  ],
  blockers: [
    block('cliff', -11, 28, [5, 8, 8], 0.35),
    block('cliff', -7.4, 34.6, [5, 8, 8], 0.6),
    block('barn', -4, 60.8, [4.6, 6.2, 5]),
    block('farmhouse', -3.6, 66.2, [4.6, 6.4, 4.6]),
    block('bigTree', -2.4, 69.8, [3, 7, 3.2]),
    holeIn(way[16], small, 0.62),
  ],
  islands: [island(-3.5, 64.9, 6.8, 14.6), island(-2.9, 79.4, 2.6, 1.6, -0.5)],
  banks: [
    [-3, -5, 5], [5, -6.6, 4.4], [12, -11.4, 1.8], [19, -13.6, -2.6], [25, -8.4, -1.4], [31, -4.8, 3.6], [38, -4.2, 7], [44, -6.4, 5.4],
    [50, -9.6, 1.8], [56, -13.6, 4.6], [63, -15.2, 7.4], [70, -13.6, 7.6], [76, -7.4, 6.4], [83, -5.2, 6], [90, -8.4, 2.6], [94, -8.4, 1.4],
  ],
  queenPath: [at(-10, 5.4, 4), at(-15, 5.6, 14), at(-18, 5.8, 26), at(-16, 5.8, 38), at(-10, 5.4, 47), at(-12, 5.5, 56), at(-17, 5.8, 66), at(-15, 5.8, 78), at(-9, 5.4, 90), at(-10, 5.4, 102)],
  goal: at(-4.6, 0.4, 97.6),
  bananaGoal: 24,
})
