/** The volcano: a bright evening. Violet-blue sky with felt stars on threads, warm light from below out of felt and satin lava, and lanterns beside the way. Cosy, never dark. */
import type { Lay } from "./lay.ts";
import type { Light } from "./light.ts";
import * as pond from "./pond.ts";

export const light: Light = {
  ...pond.light,
  sun: { side: 40, up: 34 },
  key: [1.3, 1.1, 1.75], fillUp: [0.27, 0.26, 0.78], fillDown: [0.72, 0.24, 0.1], front: [0.42, 0.34, 0.42], rim: [1.5, 1.2, 2.5],
  haze: [0.3, 0.17, 0.5], hazeKey: [0.62, 0.36, 0.78], air: [0.0075, 18, 0.9], skyHigh: [0.045, 0.05, 0.3],
  shadeTint: [1, 0.94, 1.12], lightTint: [1.05, 0.98, 0.98], grade: [1.14, 1.16, 0.26, 1.06],
  greens: [[0.13, 0.07, 0.22], [0.2, 0.085, 0.21], [0.07, 0.075, 0.2], [0.27, 0.1, 0.16], [0.06, 0.13, 0.19]], leaf: [0.75, 0.62, 1.5], sand: [0.36, 0.17, 0.17],
  shallow: [1, 0.33, 0.035], deep: [0.34, 0.03, 0.036],
  toy: { side: 24, up: 15, size: 8 }, glow: 0.2,
};

export const lay: Lay = {
  bank: { high: 0.8, from: 0.8, to: 3 }, hills: { near: 0.9, far: 4.2, valley: 6 },
  lighthouse: { aside: 13, behind: 30, size: 27 },
  beach: 0.8, lava: 0.22, lanterns: 8.5, sky: { clouds: 0.9, edge: 0.35, hills: 1.05, stars: 26, cone: true, moon: true },
  flow: 0, stones: 0, falls: false,
  plants: { trees: 0.26, reeds: 0, stones: 0.4, meadow: 0.5 }, floats: { lilies: 0, leaves: [] },
};
