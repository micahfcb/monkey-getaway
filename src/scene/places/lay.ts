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
  /** What swims on the water: share of lilies, and the colours of the leaves. */
  floats: { lilies: number; leaves: number[] };
};
export const LAY: Record<PlaceId, Lay> = { pond: pond.lay, river: river.lay, ocean: ocean.lay, volcano: volcano.lay };
