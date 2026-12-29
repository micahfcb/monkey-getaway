/** The shape of a place, as data. A new place needs one file with `light` and `lay`, and no new code. */
import type { PlaceId } from "../../sim/types.ts";
import * as ocean from "./ocean.ts";
import * as pond from "./pond.ts";
import * as river from "./river.ts";
import * as volcano from "./volcano.ts";

export type Lay = {
  /** The bank behind the hem: its height, and where the slope begins and ends, in metres from the water. */
  bank: { high: number; from: number; to: number };
  /** Size of the round hills beside the water and far away, and how high the whole valley rises. */
  hills: { near: number; far: number; valley: number };
  /** The lighthouse, from the friends: metres to the right, metres behind them, height. */
  lighthouse: { aside: number; behind: number; size: number };
  /** Speed of the stream in metres per second. 0: the water lies still, with diamonds sewn into it. */
  flow: number;
  /** Stones in the water. 1 is about one every five metres. */
  stones: number;
  /** A small waterfall comes down from the bank, once in each level. */
  falls: boolean;
  /** Share of each kind of plant, 0 to 1. */
  plants: { trees: number; reeds: number; stones: number; meadow: number };
  /** Sand along the water, in metres. The patchwork begins behind it. */
  beach: number;
  /** Open sea to the right and ahead, as far as one sees. The coast lies so many metres beside the bank of the rules, and ends in a headland behind the friends. Small isles of sand carry the palms. */
  sea?: { coast: number; isle: number; /** How much coral and shells lie around, 1 is normal. */ reef: number };
  /** Warm felt and satin that glow, in place of water. It creeps along so many metres in a second. */
  lava?: number;
  /** Lanterns on poles beside the way: metres from one to the next. */
  lanterns?: number;
  /** `clouds`: size, and how much the sun lights their edges. `hills`: height of the far hills. `stars`: how many felt stars hang there on threads. `cone`: the great volcano stands on the horizon. */
  sky: { clouds: number; edge: number; hills: number; stars: number; cone?: true; /** A round moon in place of the sun with its rays. */ moon?: true; comet?: true };
  /** What swims on the water: share of lilies, and the colours of the leaves. */
  floats: { lilies: number; leaves: number[] };
};
export const LAY: Record<PlaceId, Lay> = { pond: pond.lay, river: river.lay, ocean: ocean.lay, volcano: volcano.lay };
