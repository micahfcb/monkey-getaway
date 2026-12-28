/**
 * River 3. Here you put it all together: drifts, jeeps, hidden stretches, and a ferry that everybody takes. Then comes Lu.
 * Vines 0 to 32 are the way, 33 to 36 the hidden way behind the mill, 37 to 40 the one behind the rocks, 41 is only for Tiny,
 * 42 to 47 are the ring around Lu.
 * Peels pay at the jeep with the bananas behind vine 3, at the one behind vine 22, and at the two in a row behind vine 29.
 * To tell at home: at vine 9 no jeep comes over the bridge, but Lu himself, rolling like a wheel. You can fly through his middle, and
 * he is so surprised that he drops his bananas. Who does that has already found the secret of the fight.
 */
import { at, behind, block, build, cliffs, convoy, escort, holeIn, island, ring, screen, stream, walk, type Point, type Spot } from './build.ts'

const before = walk([0, 0], [
  [5.4, 0], [5.4, 24], [5.4, 38], [6, 0],
  // Past the cliffs.
  [5.4, -12], [5.4, -10], [5.4, 0], [6, 0],
  // Lu's bridge, and more cliffs right behind it.
  [5.4, 22], [6.2, 0], [5.4, -10], [5.4, 0],
  // Around the mill, on its right.
  [5.4, 18], [5.4, 8], [6, 0], [5.4, -8], [5.4, -18],
])
const last = before[before.length - 1]
/** Its middle. It comes as near as a short hop to both sides. */
const ferry: Point = [last[0], last[1] + 8.8]
const after = walk([ferry[0], ferry[1] + 8.8], [
  // Around the rocks, on their right.
  [5.4, -30], [5.4, 18], [5.4, 8], [6, 0], [5.4, -8], [5.4, -18],
  // Around the crates.
  [5.4, -2], [5, 45], [5, 0], [5, -45],
  // The last bridge, and past the last cliffs to Lu.
  [6, 0], [5.4, -10], [5.4, 0],
])
const way = [...before, ferry, ...after]
const west = behind(way[12]), isle = behind(way[20])
const mill = screen(way[12], ['barn', 'farmhouse']), wall = screen(way[20], ['cliff', 'cliff']), rocks = cliffs(way, 5), ledge = cliffs(way, 10), gate = cliffs(way, 30)
const small: Point = [way[26][0] - 2, (way[26][1] + way[29][1]) / 2]
const end = way[way.length - 1], middle: Point = [end[0], end[1] + 5.4 + 5.5]
/** Lu is big, so his ring is a little wider. */
const boss = ring(middle, 42, 5.5)
const crates = holeIn(way[26], small, 0.58)
const bunches = [0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 2, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0]
const flags = new Set([0, 4, 8, 12, 17, 20, 26])
const forks: Record<number, number[]> = { 12: [13, 33], 20: [21, 37] }
const drifts: Record<number, Spot['drift']> = {
  1: ['x', 1.1, 6.5, 0], 2: ['z', 0.8, 6.5, 0.25], 6: ['x', 0.9, 6.5, 0], 11: ['x', 1.2, 6.5, 0.3], 13: ['x', 0.9, 6.5, 0], 16: ['x', 0.9, 6.5, 0.5],
  18: ['z', 3.6, 11, 0.5], 21: ['x', 0.9, 6.5, 0], 24: ['x', 0.9, 6.5, 0.5], 27: ['x', 0.9, 6.5, 0], 30: ['x', 1.2, 6.5, 0.2],
}
const spots: Spot[] = [
  ...way.map((p, i): Spot => ({ at: p, next: forks[i] ?? [i === way.length - 1 ? boss.arena.first : i + 1], bunch: bunches[i], ...(flags.has(i) && { flag: true }), ...(drifts[i] && { drift: drifts[i] }) })),
  ...west.map((p, i): Spot => ({ at: p, next: [i === 3 ? 17 : 34 + i], hidden: true, bunch: 4, ...(i === 1 && { drift: ['z', 0.6, 6.5, 0] as Spot['drift'] }) })),
  ...isle.map((p, i): Spot => ({ at: p, next: [i === 3 ? 25 : 38 + i], hidden: true, bunch: 4, ...(i === 2 && { drift: ['z', 0.6, 6.5, 0] as Spot['drift'] }) })),
  { at: small, next: [29], small: true, bunch: 6 },
]

export const river3 = build({
  id: 'river-3', number: 6, place: 'river', seed: 63,
  spots: [...spots, ...boss.spots],
  hazards: [
    { kind: 'jeep', over: [3, 4], offset: 0, bridge: true, oneWay: true, active: 1.9, away: 1.8, cargo: 3 },
    { kind: 'jeep', over: [7, 8], offset: 1, bridge: true, oneWay: true, active: 1.9, away: 1.8 },
    // Lu rolls by, on a low bridge. Between his rounds there is time enough for everybody.
    { kind: 'jeep', guest: 'loop', over: [9, 10], offset: 1, bridge: true, height: 1.2, radius: 2.6, hole: 2.05, sign: 1.8, active: 3.2, away: 2.4 },
    { kind: 'jeep', over: [14, 15], offset: 0, bridge: true, active: 1.9, away: 1.8 },
    { kind: 'jeep', over: [22, 23], offset: 0, bridge: true, turned: true, active: 1.9, away: 1.8, cargo: 4 },
    // The last bridge: two in a row, and the vine behind them drifts.
    ...convoy([29, 30]),
  ],
  blockers: [
    rocks.blocker, ledge.blocker, gate.blocker,
    ...mill.blockers, ...wall.blockers,
    crates,
  ],
  islands: [...mill.islands, ...wall.islands, rocks.island, ledge.island, gate.island, island(crates.pos.x, crates.pos.z, 3.4, 2.2, crates.yaw)],
  banks: [
    ...stream(spots, [[3, 4], [7, 8], [9, 10], [14, 15], [22, 23], [29, 30]]),
    ...([[-7, 7.5], [-3, 10], [1, 10.8], [5, 10], [9, 7.5]] as const).map(([z, half]): [number, number, number] => [middle[1] + z, middle[0] - half, middle[0] + half]),
  ],
  queenPath: escort(way, 3.6, { ...rocks.queen, 9: 0, ...ledge.queen, ...gate.queen, 17: 5.5, 25: 5.5 }),
  boss: 'loop',
  arena: boss.arena,
  goal: at(middle[0], 0.4, middle[1] + 15),
  bananaGoal: 42,
})
