/** Where the camera rests behind the pages of the menu. The lettering of the title stands in the calm sky at the upper left. */
import type { Level, SceneApi } from "../sim/types.ts";
import type { Still } from "./camera.ts";

export type Page = Exclude<Parameters<NonNullable<SceneApi["screen"]>>[0], "pause" | "result">;

/** `stop`: level 1 to 12 on the map. Null: the camera follows the hero. */
export function viewOf(page: Page, level: Level, stop: number): Still | null {
  const open = level.vines.filter((v) => v.way === "main"), first = open[0].anchor, hand = first.y - open[0].length;
  if (page === "title") return { eye: { x: first.x - 3.4, y: 2.1, z: first.z - 5.4 }, at: { x: first.x - 1.2, y: 4.1, z: first.z + 6 }, fov: 50 };
  if (page === "pick") return { eye: { x: first.x + 0.75, y: hand - 0.55, z: first.z + 3.1 }, at: { x: first.x + 0.75, y: hand - 0.7, z: first.z }, fov: 40 };
  if (page === "map") {
    // High over the way, a little farther along with each stop.
    const k = (stop - 1) / 11, a = open[Math.floor(k * (open.length - 1) * 0.6)].anchor; return { eye: { x: a.x - 3, y: 17, z: a.z - 13 }, at: { x: a.x + 1, y: 0, z: a.z + 11 }, fov: 50 };
  }
  return null;
}
