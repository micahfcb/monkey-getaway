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
  comet: {
    sun: { side: -32, up: 31 }, key: [1.10, 1.48, 2.34], fillUp: [.25, .44, .77], fillDown: [.18, .21, .39],
    front: [.49, .49, .66], rim: [1.64, 1.66, 2.66], haze: [.075, .07, .23], hazeKey: [.27, .23, .65],
    skyHigh: [.022, .024, .14], glow: .19,
  },
};

export function sceneryOf({ id, place }: Level): { chapter?: Chapter; light: Light; lay: Lay } {
  const chapter = chapterOf(id), lay = LAY[place];
  if (!chapter) return { light: LIGHT[place], lay };
  const palette = palettes[chapter], hour = id.endsWith("-boss") ? 4 : Number(id.slice(-1)) - 1;
  const sun = { side: palette.sun.side + hour * 4, up: palette.sun.up - hour * 1.8 };
  const light: Light = { ...LIGHT.pond, ...palette, sun, air: [.018, 11, .92], grade: [1.09, 1.07, .2, .97] };
  return { chapter, light, lay };
}
