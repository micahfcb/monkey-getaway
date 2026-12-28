/** The volcano: a bright violet evening. A first draft for its own worker. */
import type { Lay } from "./lay.ts";
import type { Light } from "./light.ts";
import * as pond from "./pond.ts";

export const light: Light = {
  ...pond.light,
  sun: { side: -40, up: 38 }, key: [0.7, 0.72, 1.35], fillUp: [0.42, 0.34, 0.95], fillDown: [0.6, 0.24, 0.12], rim: [1.0, 0.9, 1.7], haze: [0.3, 0.2, 0.62], hazeKey: [0.5, 0.36, 0.8], skyHigh: [0.07, 0.05, 0.32], toy: { side: -24, up: 13, size: 7 }, glow: 0.2,
};

export const lay: Lay = { ...pond.lay };
