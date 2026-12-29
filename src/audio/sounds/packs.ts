import { toys, characterSounds } from "./adventure.ts";
import type { PlaceId } from "../../sim/types.ts";
import type { Recipe } from "../render/recipe.ts";
import { band, beaverBand } from "./band.ts";
import { beaverSounds } from "./beaver.ts";
import { dangers } from "./dangers.ts";
import { oceanAir, pondAir, riverAir, volcanoAir } from "./places.ts";
import { screens } from "./screens.ts";
import { swing } from "./swing.ts";
import { throats } from "./throats.ts";

export type PackId = "title" | "play" | `place.${Exclude<PlaceId, "pond">}` | "boss";
/** What is made when: `title` and `play` at once, the others when a level asks for them. */
export const PACKS: Record<PackId, Recipe[]> = {
  title: [...screens, ...band, ...pondAir],
  play: [...toys, ...swing, ...throats, ...dangers],
  "place.river": riverAir,
  "place.ocean": oceanAir,
  "place.volcano": volcanoAir,
  boss: [...characterSounds, ...beaverBand, ...beaverSounds],
};
