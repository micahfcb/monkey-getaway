/**
 * River 2. Here you learn to choose your danger, with vines that drift in pairs.
 * Vines 0 to 27 are the way to the friends, 28 to 30 the other open way, 31 to 33 the hidden way with the ferry, 34 is only for Tiny.
 * The new choice, at vine 4: left through quick water, where all vines drift and nothing drives. Or right along still vines, under two
 * jeeps, and one of them has bananas on its roof: the better way for whoever brings a peel. She sees both.
 * Peels pay there, and at the two in a row behind vines 20 and 24.
 * To tell at home: vine 32 is a ferry. You hold on, and it carries you through the dark, all along the cliffs.
 */
import { at, block, bow, build, cliffs, convoy, escort, holeIn, island, screen, stream, walk, type Point, type Spot } from './build.ts'

const way = walk([0, 0], [
  [5.4, 0], [5.4, -20], [5.4, -32], [6, 0],
  // Right of the reeds: still vines and two jeeps.
  [5.4, 22], [6, 4], [6, -4], [5.4, -22],
  // Past the cliffs.
  [5.4, -10], [5.4, -10], [5.4, 0], [6, 0], [5.4, 32], [5.4, 12],
  // The long way around the rocks. The ferry goes straight on.
  [5, 22], [5, 34], [5, 8], [5, -8], [5, -34], [5, -22],
  [6, 0], [5, 45], [5, 0], [5, -45],
  [6, 2], [5.4, 34], [5.4, 14],
])
const quick = bow(way[4], way[8], 3, 5.9, -1), [forkX, forkZ] = way[4], [rockX, rockZ] = way[14], rocks = cliffs(way, 9), wall = screen(way[14], ['cliff', 'cliff'], 4.7, 0.6), end = way[way.length - 1]
const small: Point = [way[21][0] - 2, (way[21][1] + way[24][1]) / 2]
const crates = holeIn(way[21], small, 0.58)
const bunches = [0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 2, 1, 0, 1, 1, 0, 2, 1, 0, 1, 1, 1, 1, 0]
const flags = new Set([0, 4, 8, 14, 20, 26])
const drifts: Record<number, Spot['drift']> = {
  // Two that swim together, and later two that swim against each other.
  1: ['x', 1, 7, 0], 2: ['x', 1, 7, 0], 9: ['z', 0.8, 7, 0], 13: ['x', 1.2, 6.5, 0.2],
  16: ['x', 0.9, 7, 0], 17: ['x', 0.9, 7, 0.5], 22: ['x', 0.9, 6.5, 0], 25: ['x', 1.3, 6.5, 0.4],
}
const spots: Spot[] = [
  ...way.map((p, i): Spot => ({ at: p, next: i === 4 ? [5, 28] : i === 14 ? [15, 31] : i === way.length - 1 ? [] : [i + 1], bunch: bunches[i], ...(flags.has(i) && { flag: true }), ...(drifts[i] && { drift: drifts[i] }) })),
  { at: quick[0], next: [29], bunch: 1, drift: ['x', 0.8, 6, 0] },
  { at: quick[1], next: [30], bunch: 1, drift: ['z', 0.8, 6, 0.25] },
  { at: quick[2], next: [8], bunch: 1, drift: ['x', 0.8, 6, 0.5] },
  { at: [rockX - 4.5, rockZ + 4.6], next: [32], hidden: true, bunch: 5 },
  { at: [rockX - 5.8, rockZ + 13.1], next: [33], hidden: true, bunch: 6, drift: ['z', 3.9, 11, 0.5] },
  { at: [rockX - 3, rockZ + 21.1], next: [20], hidden: true, bunch: 5 },
  { at: small, next: [24], small: true, bunch: 6 },
]

export const river2 = build({
  id: 'river-2', number: 5, place: 'river', seed: 52,
  spots,
  hazards: [
    { kind: 'jeep', over: [3, 4], offset: 0, bridge: true, oneWay: true, active: 1.9, away: 2 },
    // The still way of the choice.
    { kind: 'jeep', over: [5, 6], offset: 1, bridge: true, active: 1.9, away: 2, cargo: 4 },
    { kind: 'jeep', over: [6, 7], offset: 3.4, bridge: true, turned: true, active: 1.9, away: 2 },
    { kind: 'jeep', over: [11, 12], offset: 0, bridge: true, oneWay: true, active: 1.9, away: 2 },
    // Two in a row: a short gap, or one peel for both.
    ...convoy([20, 21]),
    // Here the vine behind them drifts, too.
    ...convoy([24, 25]),
  ],
  blockers: [
    rocks.blocker, ...wall.blockers,
    crates,
  ],
  islands: [island(forkX - 1.2, forkZ + 11.4, 3.2, 12), ...wall.islands, rocks.island, island(crates.pos.x, crates.pos.z, 3.4, 2.2, crates.yaw)],
  banks: stream(spots, [[3, 4], [5, 6], [6, 7], [11, 12], [20, 21], [24, 25]]),
  queenPath: escort(way, 3.6, { 0: -3.6, 1: -3.6, 2: -3.6, 3: -3.6, 4: -3.6, 5: -3.6, 6: -3.6, 7: -3.6, 8: -3.6, ...rocks.queen, 13: 0, 20: 5.5 }),
  goal: at(end[0] - 1, 0.4, end[1] + 6.2),
  bananaGoal: 33,
})
