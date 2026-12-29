/** The encore reuses the four habitats, with its own light and the dyes of a new quilt. */
import { chapters, type Chapter } from "../../sim/rush/chapters.ts";
import type { Level } from "../../sim/types.ts";
import { LAY, type Lay } from "./lay.ts";
import { LIGHT, type Light } from "./light.ts";

type Palette = { light: Partial<Light>; sky: Partial<Lay["sky"]>; leaves?: number[] };

const PALETTES: Record<Chapter, Palette> = {
  bloom: {
    light: {
      sun: { side: 35, up: 35 }, key: [2.7, 1.75, 1.39], fillUp: [0.34, 0.37, 0.62], front: [0.46, 0.37, 0.39],
      haze: [0.54, 0.48, 0.72], hazeKey: [1.16, 0.65, 0.66], skyHigh: [0.13, 0.24, 0.55],
      greens: [[0.10, 0.23, 0.17], [0.20, 0.33, 0.17], [0.095, 0.17, 0.17], [0.27, 0.28, 0.19], [0.16, 0.18, 0.27]],
      leaf: [0.83, 1.03, 1.37], sand: [0.54, 0.29, 0.33], shallow: [0.08, 0.36, 0.44], deep: [0.04, 0.13, 0.36],
      toy: { side: -25, up: 12, size: 8 },
    },
    sky: { edge: 0.55, clouds: 1.12 }, leaves: [0x79a987, 0xcd7ca1, 0xbcbf83],
  },
  silk: {
    light: {
      sun: { side: -36, up: 31 }, key: [2.05, 1.8, 2.35], fillUp: [0.36, 0.38, 0.66], fillDown: [0.27, 0.26, 0.40], front: [0.44, 0.38, 0.51],
      haze: [0.37, 0.43, 0.68], hazeKey: [0.75, 0.78, 1.2], skyHigh: [0.11, 0.22, 0.56],
      greens: [[0.17, 0.14, 0.28], [0.13, 0.21, 0.33], [0.085, 0.17, 0.26], [0.24, 0.16, 0.31], [0.12, 0.24, 0.26]],
      sand: [0.30, 0.25, 0.40], shallow: [0.075, 0.40, 0.43], deep: [0.018, 0.135, 0.31], toy: { side: -29, up: 14, size: 6 },
    },
    sky: { clouds: 1.28, edge: 0.36 }, leaves: [0xb5a1e2, 0x618cae, 0x88c6b7],
  },
  lantern: {
    light: {
      sun: { side: -25, up: 14 }, key: [2.65, 1.36, 1.22], fillUp: [0.31, 0.32, 0.72], front: [0.52, 0.40, 0.53],
      haze: [0.53, 0.24, 0.40], hazeKey: [1.65, 0.67, 0.33], skyHigh: [0.13, 0.10, 0.37],
      greens: [[0.065, 0.15, 0.15], [0.11, 0.17, 0.14], [0.045, 0.11, 0.14], [0.20, 0.16, 0.13], [0.09, 0.12, 0.18]],
      leaf: [0.93, 0.86, 1.25], sand: [0.56, 0.30, 0.21], shallow: [0.075, 0.31, 0.43], deep: [0.045, 0.073, 0.24],
      toy: { side: -24, up: 9, size: 7 }, glow: 0.19,
    },
    sky: { clouds: 1.15, edge: 0.63, stars: 10, moon: true },
  },
  ember: {
    light: {
      sun: { side: -43, up: 25 }, key: [2.28, 1.14, 0.90], fillUp: [0.30, 0.31, 0.62], fillDown: [0.83, 0.22, 0.12], front: [0.55, 0.37, 0.42],
      haze: [0.43, 0.20, 0.28], hazeKey: [1.28, 0.43, 0.20], skyHigh: [0.15, 0.093, 0.23],
      greens: [[0.18, 0.079, 0.12], [0.24, 0.09, 0.12], [0.13, 0.075, 0.15], [0.31, 0.11, 0.15], [0.105, 0.09, 0.15]],
      sand: [0.39, 0.16, 0.17], shallow: [1, 0.255, 0.044], deep: [0.36, 0.03, 0.065],
      toy: { side: -25, up: 9, size: 10 }, glow: 0.23,
    },
    sky: { clouds: 1.17, edge: 0.65, stars: 12 },
  },
  honey: {
    light: {
      sun: { side: 54, up: 30 }, key: [3.0, 2.2, 1.21], fillUp: [0.27, 0.42, 0.73], front: [0.48, 0.37, 0.31],
      haze: [0.64, 0.54, 0.34], hazeKey: [1.32, 1.02, 0.49], skyHigh: [0.085, 0.42, 0.56],
      greens: [[0.26, 0.22, 0.06], [0.33, 0.28, 0.07], [0.22, 0.15, 0.045], [0.34, 0.20, 0.052], [0.18, 0.26, 0.085]],
      leaf: [1.45, 1, 0.66], sand: [0.53, 0.30, 0.105], shallow: [0.055, 0.34, 0.30], deep: [0.015, 0.14, 0.21],
      toy: { side: 18, up: 11, size: 10 },
    },
    sky: { clouds: 0.92, edge: 0.45 }, leaves: [0xd4a247, 0xc08f39, 0x9b9d50],
  },
  frost: {
    light: {
      sun: { side: 45, up: 30 }, key: [1.72, 2.08, 2.66], fillUp: [0.30, 0.45, 0.69], fillDown: [0.22, 0.37, 0.54], front: [0.43, 0.53, 0.66],
      haze: [0.43, 0.65, 0.83], hazeKey: [0.93, 1.12, 1.30], skyHigh: [0.12, 0.32, 0.55],
      greens: [[0.30, 0.47, 0.56], [0.39, 0.57, 0.65], [0.24, 0.37, 0.48], [0.48, 0.60, 0.68], [0.21, 0.40, 0.48]],
      leaf: [0.74, 1.05, 1.42], sand: [0.44, 0.59, 0.68], shallow: [0.075, 0.36, 0.47], deep: [0.032, 0.13, 0.36],
      toy: { side: 24, up: 14, size: 7 }, grade: [1.04, 1.12, 0.21, 0.96],
    },
    sky: { clouds: 1.54, edge: 0.48, hills: 1.25 }, leaves: [0xd2ecf5, 0x8fb8cf, 0x679caa],
  },
  comet: {
    light: {
      sun: { side: -32, up: 31 }, key: [1.10, 1.48, 2.34], fillUp: [0.25, 0.44, 0.77], fillDown: [0.18, 0.21, 0.39], front: [0.49, 0.49, 0.66],
      haze: [0.19, 0.22, 0.48], hazeKey: [0.52, 0.53, 1.1], skyHigh: [0.035, 0.075, 0.27],
      greens: [[0.045, 0.13, 0.2], [0.065, 0.17, 0.24], [0.04, 0.12, 0.16], [0.11, 0.13, 0.26], [0.055, 0.15, 0.22]],
      leaf: [0.82, 0.95, 1.4], sand: [0.28, 0.26, 0.46], shallow: [0.065, 0.28, 0.43], deep: [0.03, 0.067, 0.27],
      toy: { side: -23, up: 12, size: 11 }, glow: 0.18,
    },
    sky: { clouds: 0.79, edge: 0.72, stars: 21, moon: true, comet: true },
  },
};

export function sceneryOf({ id, place }: Level): { chapter?: Chapter; light: Light; lay: Lay } {
  const key = /^rush-([a-z]+)-(?:[1-4]|boss)$/.exec(id)?.[1];
  const chapter = chapters.find(([name, habitat]) => name === key && habitat === place)?.[0];
  const light = LIGHT[place], lay = LAY[place];
  if (!chapter) return { light, lay };
  const palette = PALETTES[chapter];
  return {
    chapter,
    light: { ...light, ...palette.light },
    lay: { ...lay, sky: { ...lay.sky, ...palette.sky }, floats: { ...lay.floats, leaves: palette.leaves ?? lay.floats.leaves } },
  };
}
