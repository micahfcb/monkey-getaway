/**
 * The door to the two other folders of the picture.
 *   cast/index.ts    exports `createCast(kit: Kit): Cast`      monkeys, friends, queen
 *   things/index.ts  exports `createThings(kit: Kit): Things`  vines, trees, buildings, hazards, bananas, lighthouse, planet, small plants
 *
 * Life of a part: `create` -> `prepare(setup)` -> many `frame` and `event` -> `clear()` -> maybe `prepare` again for the next level.
 * A part only reads the state and never keeps it: the scene reuses the same object for every frame.
 */
import type { Object3D, PerspectiveCamera, Vector3 } from "three";
import type { BossId, GameEvent, GameState, Level, MonkeyId, Vec3 } from "../sim/types.ts";
import { chapterOf } from "../sim/rush/chapters.ts";
import { asset } from "../asset.ts";
import type { Figure } from "./cast/figure.ts";
import type { Kit } from "./kit.ts";

export type Frame = {
  /** The rush: where the friend is whom he chases, in the axes of the rules. */
  loot?: Vec3 | null;
  /** Seconds since the last frame, at most 0.1. In a hit stop it is close to 0. */
  dt: number;
  /** Clock of the picture in seconds. */
  time: number;
  /** The state between the two latest steps, already blended. Read only. */
  state: GameState;
  camera: PerspectiveCamera;
  /** Where the planet hangs now, in the axes of the rules: always above the right way. */
  planet: Vec3;
};

/** One small thing on the ground. The scene decides where things stand, `things/` decides how they look. */
export type Placement = {
  kind: "treeRound" | "treeTall" | "treeWide" | "tuft" | "flower" | "reed" | "stone" | "fence" | "hay" | "bush" | "vehicle";
  /** Place in the axes of the rules. `y` is on the ground already. */
  x: number; y: number; z: number;
  /** Heading as in the rules. */
  yaw: number;
  /** 1 is the normal size. */
  size: number;
  /** 0 to 1, for small differences of colour or shape. */
  mix: number;
};

export type Setup = {
  level: Level;
  monkey: MonkeyId;
  hero?: import("../heroes/gear.ts").HeroId | null;
  /** Where small things and far trees stand. Blockers, vines and hazards are in `level`. */
  placements: Placement[];
  /** Landmarks on the horizon, in the axes of the rules. `size`: height in units. The planet moves, see `Frame`. */
  lighthouse: Vec3 & { size: number };
  planet: { size: number };
};

export type Part = {
  root: Object3D;
  /** Builds everything for one level below `root`, also what will show later. A vine's `id` is not always its place in the list. */
  prepare(setup: Setup): Promise<void>;
  frame(f: Frame): void;
  event(event: GameEvent, state: GameState): void;
  /** Frees everything of the level, and empties `root`. */
  clear(): void;
};

export type Cast = Part & {
  /** Middle of the body of the hero as it is drawn, in renderer axes. The camera and the shade follow it. */
  body(out: Vector3): Vector3;
  /** For the page where the player picks a monkey: shows this one instead of the hero, at the place of the hero, with its face to the camera. `null`: back to the hero of the level. */
  pick?(monkey: MonkeyId | null): void;
  /** The friends who stand at the goal by now, and how many there will be. For the opening of a level, which borrows them: view/opening.ts. */
  friends?(): { readonly here: readonly { figure: Figure; name: MonkeyId }[]; readonly due: number };
};
export type Things = Part;

const cast = import.meta.glob<{ createCast(kit: Kit): Cast }>("./cast/index.ts"), things = import.meta.glob<{ createThings(kit: Kit): Things }>("./things/index.ts"), CAST = "./cast/index.ts", THINGS = "./things/index.ts";
/** Asks for the code of both folders early, so it comes while the picture starts. */
export function fetchParts(): void { for (const get of [cast[CAST], things[THINGS]]) get().catch(() => {}); }
export const makeCast = async (kit: Kit): Promise<Cast> => (await cast[CAST]()).createCast(kit);
export const makeThings = async (kit: Kit): Promise<Things> => (await things[THINGS]()).createThings(kit);

/** The place of a boss. Only his own level asks for its code. While a file is missing, his place stays empty. */
const dens = import.meta.glob<Record<string, (kit: Kit) => Part>>(["./things/rushden.ts", "./things/rushloop.ts", "./things/ballden.ts", "./things/poopden.ts"]);
const DEN: Record<BossId, [file: string, make: string]> = {
  beaver: ["./things/rushden.ts", "createRushDen"], loop: ["./things/rushloop.ts", "createRushLoop"], soccer: ["./things/ballden.ts", "createBallDen"], poop: ["./things/poopden.ts", "createPoopDen"],
};
const FILES: Record<BossId, string[]> = { beaver: ["world/dam", "cast/beaver"], loop: ["world/river", "cast/loop"], soccer: ["world/soccer", "cast/soccer"], poop: ["world/poop", "cast/poop"] };
/** Fetches what this place needs and the others do not have, while the result of the one before is still on the screen. The browser keeps it. */
export function expect({ id, boss, place }: Level): void {
  if (chapterOf(id)) {
    if (boss) void import("./cast/toys/index.ts").catch(() => {});
    return;
  }
  if (boss) void dens[DEN[boss][0]]?.().catch(() => {});
  for (const f of boss ? FILES[boss] : place === "river" ? ["world/river"] : place === "ocean" ? ["world/ocean", "world/surf"] : []) for (const end of [".bin", "-color.webp", "-relief.webp"]) void fetch(asset(`models/${f}${end}`)).catch(() => {});
}
export async function makeDen(kit: Kit, { boss, id }: Level): Promise<Part | null> { if (!boss || chapterOf(id)) return null; const [file, make] = DEN[boss]; return (await dens[file]?.())?.[make]?.(kit) ?? null; }
