/**
 * River 1. Here you learn to aim while a vine drifts. The water is calm, and the queen sees the first ones.
 * Vines 0 to 23 are the way to the friends, 24 to 27 the hidden way behind the mill, 28 is only for Tiny.
 * A drift across comes first, then along, then a drift behind a bridge with a jeep. Each new thing hangs straight ahead.
 * Peels pay: the jeep at vine 11 carries a load of bananas, and at vine 21 two in a row leave only a short gap, and one peel sends both into the water.
 * To tell at home: a jeep that slips off its bridge swims beside you like a boat.
 */
import { at, behind, block, build, cliffs, convoy, escort, holeIn, island, screen, stream, walk, type Point, type Spot } from './build.ts'

const way = walk([0, 0], [
  // Still water: the first two that drift, with a still one between them. Then the first bridge.
  [5.4, 0], [5.4, 3], [5.4, 0], [5.4, 6], [5.4, 12], [6, 0],
  [5.4, -24], [5.4, -36], [5.4, -10],
  // Around the island, on its right.
  [5.4, 18], [5.4, 8], [6, 0], [5.4, -8], [5.4, -18],
  // Past the cliffs.
  [6, 0], [5.4, -10], [5.4, 8],
  // Around the crates, where only Tiny goes straight on.
  [5, 45], [5, 0], [5, -45],
  [5.4, 24], [6, 0], [5.4, -26],
])
const west = behind(way[9]), mill = screen(way[9], ['farmhouse', 'barn']), rocks = cliffs(way, 15)
const small: Point = [way[17][0] - 2, (way[17][1] + way[20][1]) / 2], end = way[way.length - 1]
const crates = holeIn(way[17], small, 0.58)
const bunches = [0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 2, 0, 1, 1, 1, 1, 1, 1, 1, 0]
const flags = new Set([0, 5, 9, 14, 20])
const drifts: Record<number, Spot['drift']> = {
  2: ['x', 0.8, 7, 0], 4: ['x', 1.2, 7, 0.5], 7: ['z', 0.8, 6.5, 0], 10: ['x', 0.9, 7, 0.25], 13: ['x', 0.9, 6.5, 0], 18: ['x', 0.9, 6.5, 0.3], 19: ['z', 0.6, 6.5, 0], 22: ['x', 1.3, 6.5, 0],
}
const spots: Spot[] = [
  ...way.map((p, i): Spot => ({ at: p, next: i === 9 ? [10, 24] : i === way.length - 1 ? [] : [i + 1], bunch: bunches[i], ...(flags.has(i) && { flag: true }), ...(drifts[i] && { drift: drifts[i] }) })),
  ...west.map((p, i): Spot => ({ at: p, next: [i === 3 ? 14 : 25 + i], hidden: true, bunch: [3, 4, 4, 3][i], ...(i === 1 && { drift: ['z', 0.6, 7, 0] as Spot['drift'] }) })),
  { at: small, next: [20], small: true, bunch: 5 },
]

export const river1 = build({
  id: 'river-1', number: 4, place: 'river', seed: 41,
  spots,
  hazards: [
    // The first jeep, slow and alone, between two vines that hang still.
    { kind: 'jeep', over: [5, 6], offset: 0, bridge: true, oneWay: true, sign: 1.7, active: 2, away: 2.6 },
    // This one carries bananas on its roof. A peel makes it drop them.
    { kind: 'jeep', over: [11, 12], offset: 2, bridge: true, turned: true, active: 2, away: 2.4, cargo: 4 },
    { kind: 'jeep', over: [14, 15], offset: 0, bridge: true, oneWay: true, active: 2, away: 2.6 },
    // Two in a row leave a short gap. Wait for it, or spend one peel: the second runs into the first. And the vine behind them drifts.
    ...convoy([21, 22]),
  ],
  blockers: [
    ...mill.blockers,
    rocks.blocker,
    crates,
  ],
  islands: [...mill.islands, rocks.island, island(crates.pos.x, crates.pos.z, 3.4, 2.2, crates.yaw)],
  banks: stream(spots, [[5, 6], [11, 12], [14, 15], [21, 22]]),
  queenPath: escort(way, 3.6, { 14: 5.5, ...rocks.queen, 18: 3.6 }),
  goal: at(end[0] + 1, 0.4, end[1] + 6.2),
  bananaGoal: 27,
})
