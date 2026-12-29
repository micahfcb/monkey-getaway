/** The rivers: late afternoon. Low gold sun, long soft shade, a quick stream between high banks, hills in gold and green. */
import type { Lay } from "./lay.ts";
import type { Light } from "./light.ts";
import * as pond from "./pond.ts";

export const light: Light = {
  ...pond.light,
  sun: { side: 41, up: 24 },
  key: [3.3, 1.98, 0.78], fillUp: [0.25, 0.33, 0.66], fillDown: [0.3, 0.22, 0.1], front: [0.32, 0.3, 0.33], rim: [3.6, 2.1, 0.8],
  haze: [0.7, 0.52, 0.42], hazeKey: [1.75, 0.92, 0.3], air: [0.0085, 17, 0.88], skyHigh: [0.1, 0.27, 0.66],
  shadeTint: [0.93, 0.97, 1.13], lightTint: [1.06, 1, 0.9], grade: [1.16, 1.2, 0.26, 0.93],
  greens: [[0.26, 0.15, 0.045], [0.16, 0.17, 0.035], [0.085, 0.135, 0.035], [0.31, 0.145, 0.055], [0.12, 0.15, 0.035]], leaf: [1.6, 0.7, 0.42], sand: [0.4, 0.23, 0.1],
  shallow: [0.075, 0.34, 0.33], deep: [0.012, 0.13, 0.2],
  toy: { side: 27, up: 10.5, size: 8 }, glow: 0.13,
};

export const lay: Lay = {
  bank: { high: 1.15, from: 0.75, to: 2.6 }, hills: { near: 1.05, far: 3.6, valley: 6 },
  lighthouse: { aside: 12, behind: 24, size: 29 },
  beach: 0.74, sky: { clouds: 1, edge: 0, hills: 1, stars: 0 },
  flow: 1.15, stones: 1, falls: true,
  plants: { trees: 0.72, reeds: 0.16, stones: 0.5, meadow: 0.9 }, floats: { lilies: 0, leaves: [0xd9982c, 0xc4662a, 0x9a9a30] },
};
