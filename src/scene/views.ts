/** Where the camera rests behind the pages of the menu. The lettering of the title stands in the calm sky at the upper left. */
import { bendOf } from "../sim/rush/shape.ts";
import type { Level, SceneApi } from "../sim/types.ts";
import type { Still } from "./camera.ts";

export type Page = Exclude<Parameters<NonNullable<SceneApi["screen"]>>[0], "pause" | "result">;

/** `stop`: 1 to 12 on the map. A null view follows the hero. */
export function viewOf(page: Page, level: Level, stop: number): Still | null {
  // He waits on the middle path, at the first vine.
  const { anchor, length } = level.vines[0], x = bendOf(anchor.z), hand = anchor.y - length;
  if (page === "title") return { eye: { x: x - 3.4, y: 2.1, z: anchor.z - 5.4 }, at: { x: x - 1.2, y: 4.1, z: anchor.z + 6 }, fov: 50 };
  if (page === "pick") return { eye: { x: x + 0.75, y: hand - 0.55, z: anchor.z + 3.1 }, at: { x: x + 0.75, y: hand - 0.7, z: anchor.z }, fov: 40 };
  if (page === "map") {
    const at = Math.max(1, Math.min(12, stop));
    if (level.place === "pond") {
      // Stay high over the first stretch, where the tree crowns are built to be seen from above.
      const z = -20 + (at - 1) * 2, mid = bendOf(z + 20);
      return { eye: { x: mid, y: 35, z }, at: { x: mid, y: 0, z: z + 22 }, fov: 38 };
    }
    // The open routes have landmarks along their length, so the camera travels with the map.
    const z = ((at - 1) / 11) * level.goal.z * 0.6, mid = bendOf(z);
    return { eye: { x: mid, y: 24, z: z - 17 }, at: { x: mid, y: 0, z: z + 8 }, fov: 46 };
  }
  return null;
}
