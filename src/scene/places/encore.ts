/** A second day, from a clear garden morning to the cool light of the stars.
 * Each track keeps the same light on the friends, the track and the sky. */
import { chapterOf, type Chapter } from "../../sim/rush/chapters.ts";
import type { Level } from "../../sim/types.ts";
import { LAY, type Lay } from "./lay.ts";
import { LIGHT, type Light } from "./light.ts";

type Palette = Pick<Light, "sun" | "key" | "fillUp" | "fillDown" | "front" | "rim" | "haze" | "hazeKey" | "skyHigh" | "glow">;

const palettes: Record<Chapter, Palette> = {
  bloom: {
    sun: { side: 38, up: 43 }, key: [2.48, 2.02, 1.48], fillUp: [.28, .42, .67], fillDown: [.22, .3, .16],
    front: [.42, .36, .33], rim: [2.22, 1.82, 1.53], haze: [.36, .72, .84], hazeKey: [1.28, .89, .62],
    skyHigh: [.035, .29, .84], glow: .1,
  },
  silk: {
    sun: { side: -43, up: 39 }, key: [2.42, 1.79, 1.45], fillUp: [.33, .32, .63], fillDown: [.32, .2, .23],
    front: [.48, .42, .51], rim: [2.4, 1.85, 1.33], haze: [.31, .26, .47], hazeKey: [.94, .61, .42],
    skyHigh: [.18, .09, .24], glow: .13,
  },
  lantern: {
    sun: { side: -31, up: 25 }, key: [2.63, 1.68, 1.37], fillUp: [.33, .36, .66], fillDown: [.39, .24, .37],
    front: [.49, .42, .52], rim: [2.35, 1.59, 1.18], haze: [.77, .39, .5], hazeKey: [1.31, .73, .39],
    skyHigh: [.16, .25, .69], glow: .18,
  },
  ember: {
    sun: { side: -43, up: 26 }, key: [2.28, 1.21, .86], fillUp: [.31, .32, .62], fillDown: [.62, .24, .14],
    front: [.54, .42, .46], rim: [2.5, 1.43, .94], haze: [.46, .2, .28], hazeKey: [1.18, .49, .22],
    skyHigh: [.29, .1, .19], glow: .18,
  },
  honey: {
    sun: { side: 54, up: 23 }, key: [2.27, 1.65, 1.27], fillUp: [.22, .36, .57], fillDown: [.24, .32, .32],
    front: [.46, .42, .46], rim: [2.38, 1.78, 1.27], haze: [.24, .36, .44], hazeKey: [1.15, .67, .34],
    skyHigh: [.08, .14, .37], glow: .16,
  },
  frost: {
    sun: { side: 45, up: 32 }, key: [1.72, 2.08, 2.66], fillUp: [.3, .45, .69], fillDown: [.22, .37, .54],
    front: [.43, .53, .66], rim: [1.4, 2.2, 2.68], haze: [.25, .48, .69], hazeKey: [.77, .94, 1.2],
    skyHigh: [.036, .068, .31], glow: .14,
  },
  dino: {
    sun: { side: -38, up: 48 }, key: [2.58, 2.18, 1.52], fillUp: [.26, .46, .63], fillDown: [.19, .36, .17],
    front: [.46, .38, .35], rim: [2.15, 1.99, 1.38], haze: [.35, .72, .62], hazeKey: [1.34, .98, .47],
    skyHigh: [.06, .44, .7], glow: .13,
  },
  pirate: {
    sun: { side: 37, up: 34 }, key: [2.68, 2.18, 1.64], fillUp: [.25, .48, .73], fillDown: [.17, .37, .44],
    front: [.49, .43, .39], rim: [2.34, 1.79, 1.44], haze: [.37, .79, .94], hazeKey: [1.42, 1.01, .77],
    skyHigh: [.044, .26, .9], glow: .11,
  },
  egypt: {
    sun: { side: -46, up: 27 }, key: [2.68, 1.83, 1.18], fillUp: [.33, .42, .67], fillDown: [.48, .26, .15],
    front: [.48, .4, .38], rim: [2.37, 1.87, 1.43], haze: [.91, .54, .28], hazeKey: [1.62, 1.06, .48],
    skyHigh: [.12, .41, .66], glow: .16,
  },
  candy: {
    sun: { side: 46, up: 39 }, key: [2.39, 1.97, 1.81], fillUp: [.36, .42, .67], fillDown: [.48, .21, .33],
    front: [.48, .39, .46], rim: [2.43, 1.65, 1.78], haze: [.87, .49, .73], hazeKey: [1.39, .86, .69],
    skyHigh: [.24, .36, .89], glow: .15,
  },
  storm: {
    sun: { side: -37, up: 41 }, key: [1.88, 1.99, 2.65], fillUp: [.29, .42, .79], fillDown: [.26, .25, .44],
    front: [.49, .45, .57], rim: [1.57, 2.19, 2.87], haze: [.28, .38, .64], hazeKey: [.79, .74, .97],
    skyHigh: [.054, .065, .25], glow: .16,
  },
  robot: {
    sun: { side: 42, up: 43 }, key: [2.37, 1.85, 1.46], fillUp: [.21, .49, .7], fillDown: [.21, .27, .37],
    front: [.51, .45, .45], rim: [1.64, 2.23, 2.42], haze: [.12, .35, .48], hazeKey: [.96, .58, .32],
    skyHigh: [.04, .11, .26], glow: .13,
  },
  ghost: {
    sun: { side: -42, up: 31 }, key: [2.21, 1.54, 1.32], fillUp: [.38, .39, .78], fillDown: [.31, .21, .32],
    front: [.54, .45, .52], rim: [1.77, 1.85, 2.79], haze: [.26, .18, .47], hazeKey: [.75, .44, .47],
    skyHigh: [.067, .038, .21], glow: .2,
  },
  whale: {
    sun: { side: -30, up: 62 }, key: [1.71, 2.34, 2.65], fillUp: [.19, .54, .82], fillDown: [.14, .36, .53],
    front: [.51, .52, .56], rim: [1.46, 2.66, 2.81], haze: [.06, .4, .64], hazeKey: [.28, .85, .89],
    skyHigh: [.17, .84, .86], glow: .18,
  },
  turbo: {
    sun: { side: 33, up: 43 }, key: [2.49, 2.18, 1.83], fillUp: [.28, .44, .76], fillDown: [.26, .25, .34],
    front: [.47, .44, .45], rim: [2.36, 1.97, 1.54], haze: [.47, .66, .85], hazeKey: [1.4, .96, .64],
    skyHigh: [.055, .28, .92], glow: .12,
  },
  dream: {
    sun: { side: -45, up: 31 }, key: [1.98, 1.68, 2.41], fillUp: [.35, .38, .77], fillDown: [.31, .21, .44],
    front: [.49, .48, .55], rim: [2.39, 1.66, 2.78], haze: [.39, .22, .63], hazeKey: [.96, .56, .79],
    skyHigh: [.057, .039, .26], glow: .18,
  },
  comet: {
    sun: { side: -32, up: 31 }, key: [1.10, 1.48, 2.34], fillUp: [.25, .44, .77], fillDown: [.18, .21, .39],
    front: [.49, .49, .66], rim: [1.64, 1.66, 2.66], haze: [.075, .07, .23], hazeKey: [.27, .23, .65],
    skyHigh: [.022, .024, .14], glow: .19,
  },
};

const arenaHaze: Partial<Record<Chapter, Light["haze"]>> = {
  dino: [.22, .46, .66], egypt: [.38, .35, .56], candy: [.34, .55, .82],
};

export function sceneryOf({ id, place }: Level): { chapter?: Chapter; light: Light; lay: Lay } {
  const chapter = chapterOf(id), lay = LAY[place];
  if (!chapter) return { light: LIGHT[place], lay };
  const palette = palettes[chapter], hour = id.endsWith("-boss") ? 4 : Number(id.slice(-1)) - 1;
  const sun = { side: palette.sun.side + hour * 4, up: palette.sun.up - hour * 1.8 };
  const light: Light = { ...LIGHT.pond, ...palette, sun, air: [.018, 11, .92], grade: [1.09, 1.07, .2, .97] };
  if (hour === 4) light.haze = arenaHaze[chapter] ?? light.haze;
  return { chapter, light, lay };
}
