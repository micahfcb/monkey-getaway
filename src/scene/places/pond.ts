/** The ponds: late morning, the sun at the front right, still water in a wide green valley. */
import type { Lay } from "./lay.ts";
import type { Light } from "./light.ts";

export const light: Light = {
  sun: { side: 52, up: 43 },
  key: [2.3, 1.94, 1.36], fillUp: [0.24, 0.38, 0.68], fillDown: [0.2, 0.24, 0.13], front: [0.36, 0.33, 0.29], rim: [2.3, 1.95, 1.35],
  queen: [1.1, 0.62, 0.42],
  haze: [0.32, 0.6, 0.92], hazeKey: [0.8, 0.78, 0.7], air: [0.0082, 17, 0.92], skyHigh: [0.03, 0.24, 0.8],
  shadeTint: [0.94, 0.99, 1.09], lightTint: [1.03, 1, 0.95], grade: [1.16, 1.12, 0.2, 1],
  greens: [[0.085, 0.2, 0.026], [0.125, 0.235, 0.03], [0.055, 0.16, 0.03], [0.175, 0.265, 0.036], [0.07, 0.19, 0.055]], leaf: [1, 1, 1], sand: [0.42, 0.27, 0.125],
  shallow: [0.05, 0.3, 0.42], deep: [0.012, 0.095, 0.36],
  toy: { side: 27, up: 13.5, size: 6.5 }, glow: 0.1,
};


export const lay: Lay = {
  bank: { high: 0, from: 1, to: 3 }, hills: { near: 0.75, far: 3.1, valley: 5.2 },
  lighthouse: { aside: 13, behind: 46, size: 27 },
  beach: 0.74, sky: { clouds: 1, edge: 0, hills: 1, stars: 0 },
  flow: 0, stones: 0, falls: false,
  plants: { trees: 0.75, reeds: 0.3, stones: 0.32, meadow: 1 }, floats: { lilies: 0.62, leaves: [0x4f8a30, 0x7a9c34, 0xc98f30] },
};
