/** The oceans: sunset. A first draft for its own worker. */
import type { Lay } from "./lay.ts";
import type { Light } from "./light.ts";
import * as pond from "./pond.ts";

export const light: Light = {
  ...pond.light,
  sun: { side: 40, up: 9 }, key: [2.9, 1.4, 0.75], fillUp: [0.5, 0.42, 0.85], fillDown: [0.3, 0.24, 0.34], rim: [2.6, 1.35, 0.8], haze: [0.95, 0.55, 0.5], hazeKey: [1.5, 0.8, 0.42], skyHigh: [0.2, 0.18, 0.55], toy: { side: 22, up: 5, size: 10 }, glow: 0.14,
};

export const lay: Lay = { ...pond.lay };
