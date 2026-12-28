/**
 * Pond 1. Here you learn: pull, let go, fly. An S-shaped pond with one farm island.
 * Vines 0 to 13 are the open way (vine 1 of the design is number 0), 14 to 17 the hidden way behind the farm, 18 is only for Tiny.
 */
import { at, block, build, holeIn, island } from './build.ts'

export const pond1 = build({
  id: 'pond-1', number: 1, place: 'pond', seed: 11,
  spots: [
    // Calm water, all straight ahead: pull down and let go, and nothing else.
    { at: [4, -1], next: [1], flag: true },
    { at: [4.1, 4.4], next: [2], bunch: 1 },
    { at: [4.4, 9.8], next: [3], bunch: 1 },
    // The fork. Here a straight pull is not enough: the first diagonal one. The first truck comes after it.
    { at: [5, 15.2], next: [4, 14], flag: true, bunch: 2 },
    { at: [8.6, 19.2], next: [5], bunch: 1 },
    { at: [11.2, 24.1], next: [6] },
    { at: [10.4, 29.6], next: [7], bunch: 1 },
    { at: [9, 34.7], next: [8] },
    { at: [7.1, 39.5], next: [9], bunch: 1 },
    // Both ways meet at the flag tree. Then two trucks take turns.
    { at: [3.4, 43.4], next: [10], flag: true, bunch: 2 },
    { at: [0.3, 47.8], next: [11], bunch: 2 },
    { at: [-2.4, 52.5], next: [12], bunch: 1 },
    { at: [-2.7, 58], next: [13], bunch: 2 },
    { at: [-0.6, 63.1], next: [] },
    // Behind the farm: longer hops, no queen, ten bananas.
    { at: [0.6, 19.8], next: [15], hidden: true, bunch: 2 },
    { at: [-1.2, 25.7], next: [16], hidden: true, bunch: 3 },
    { at: [-1.6, 31.7], next: [17], hidden: true, bunch: 2 },
    { at: [-0.2, 37.6], next: [9], hidden: true, bunch: 3 },
    // Beside the way, behind crates with a small hole.
    { at: [14, 29.8], next: [7], small: true, bunch: 4 },
  ],
  hazards: [
    { kind: 'truck', over: [4, 5], offset: 0, turned: true, sign: 1.7, active: 1.6, away: 1.9, tilt: -0.8, back: -0.5 },
    { kind: 'truck', over: [10, 11], offset: 0, turned: true, tilt: 0.1 },
    // A driver who takes a nap in the way. Wait until he wakes up, or throw a peel and go now.
    { kind: 'truck', over: [11, 12], offset: 0, parks: 5, away: 4.5 },
    // Before the bananas behind the farm. This one never moves without a peel.
    { kind: 'truck', over: [3, 14], offset: 0, parks: Infinity },
  ],
  blockers: [
    block('farmhouse', 4.6, 24.6, [4.6, 6.2, 5.6]),
    block('barn', 4.4, 31.6, [4.8, 6, 7]),
    block('bigTree', 3.9, 37.2, [3.6, 7, 3.6]),
    holeIn([11.2, 24.1], [14, 29.8]),
  ],
  islands: [island(4.4, 30.2, 7.6, 21.5), island(13.2, 28.1, 2.6, 1.6, 0.46)],
  banks: [
    [-4, -1, 9], [3, -1.2, 9.4], [10, -2.6, 10.6], [15, -4.6, 13.4], [20, -6, 15.8], [30, -7.4, 17], [38, -6.6, 15.4],
    [44, -5.8, 9.4], [50, -7.6, 5], [56, -8.6, 3.6], [62, -6.6, 4.6], [66, -4.6, 5.2],
  ],
  queenPath: [at(11.5, 5.4, 4), at(13.5, 5.6, 16), at(18.6, 5.8, 26), at(18.6, 5.8, 36), at(6, 6.5, 50), at(4.6, 5.4, 58), at(4.6, 5.4, 72)],
  goal: at(1.6, 0.4, 69.4),
  bananaGoal: 17,
})
