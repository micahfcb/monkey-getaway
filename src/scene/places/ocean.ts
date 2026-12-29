/** The oceans: sunset. Peach sky, violet shade, the low sun glitters on a wide sea of satin with one big, slow swell. */
import type { Lay } from "./lay.ts";
import type { Light } from "./light.ts";
import * as pond from "./pond.ts";

export const light: Light = {
  ...pond.light,
  sun: { side: 33, up: 14 },
  key: [3.9, 1.62, 0.66], fillUp: [0.27, 0.26, 0.74], fillDown: [0.24, 0.13, 0.26], front: [0.33, 0.25, 0.36], rim: [4.2, 1.7, 0.7],
  haze: [0.66, 0.27, 0.36], hazeKey: [1.35, 0.5, 0.2], air: [0.0055, 26, 0.92], skyHigh: [0.07, 0.075, 0.38],
  shadeTint: [0.95, 0.93, 1.16], lightTint: [1.05, 1, 0.95], grade: [1.12, 1.24, 0.28, 0.98],
  greens: [[0.05, 0.16, 0.085], [0.1, 0.2, 0.075], [0.035, 0.12, 0.09], [0.2, 0.2, 0.07], [0.06, 0.13, 0.12]], leaf: [1.05, 0.92, 1.1], sand: [0.72, 0.47, 0.23],
  shallow: [0.1, 0.4, 0.42], deep: [0.02, 0.085, 0.27],
  toy: { side: 29, up: 7.5, size: 11 }, glow: 0.14,
  // The last coral light lies behind the horizon. Blue hour, soft and near.
  dusk: { key: [0.95, 0.5, 0.62], fillUp: [0.2, 0.24, 0.72], fillDown: [0.13, 0.11, 0.28], front: [0.3, 0.27, 0.42], rim: [1.5, 0.95, 1.7], haze: [0.2, 0.13, 0.37], hazeKey: [0.62, 0.25, 0.33], skyHigh: [0.03, 0.04, 0.25], shallow: [0.07, 0.27, 0.43], deep: [0.018, 0.055, 0.24] },
  lamp: { key: [3.7, 2.15, 0.82], fillUp: [0.25, 0.25, 0.68], fillDown: [0.34, 0.2, 0.18], front: [0.62, 0.43, 0.3], rim: [4, 2.5, 1.1], haze: [0.44, 0.24, 0.42], hazeKey: [1.75, 0.88, 0.3], skyHigh: [0.05, 0.055, 0.32], shallow: [0.12, 0.42, 0.42], deep: [0.025, 0.09, 0.27] },
};

export const lay: Lay = {
  bank: { high: 0, from: 1, to: 3 }, hills: { near: 0.8, far: 3, valley: 7 },
  lighthouse: { aside: 15, behind: 17, size: 30 },
  beach: 6.5, sea: { coast: 13, isle: 2.5, reef: 1 }, sky: { clouds: 1.75, edge: 1, hills: 0.75, stars: 7 },
  flow: 0, stones: 0, falls: false,
  plants: { trees: 0.7, reeds: 0, stones: 0.2, meadow: 0.8 }, floats: { lilies: 0, leaves: [] },
};
