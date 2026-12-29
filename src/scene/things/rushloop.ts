/**
 * What belongs to Lu the loop in the rush: the caught friend on his swimming cushion, and the swim rings that Lu throws. One draw call.
 * Everything follows from the state. Lu himself, the butterfly and the friend are drawn by cast/loop.ts.
 */
import { Group } from "three";
import type { GameState, Vec3 } from "../../sim/types.ts";
import { cageOfLu, luAt } from "../../sim/rush/levels/loop.ts";
import type { Run } from "../../sim/rush/run.ts";
import { THROWN } from "../../sim/rush/tuning.ts";
import type { Kit, Model } from "../kit.ts";
import type { Part } from "../parts.ts";
import { smooth } from "../random.ts";
import { freed, RAFT } from "./raft.ts";
import { createToybox } from "./rig.ts";
import { movingSkin } from "./skin.ts";

/** Never more swim rings at once than one row, and the row after it. */
const MOST = 7;
/** Size of the cage and of the cushion under it, and where the door hangs: art/world/river.py. */
const CAGE = RAFT.size, CUSHION = 0.85, HINGE = [-0.33, 0, 0.58] as const;
/** From so far away the simple forms do. */
const FINE = { low: 0, middle: 9, high: 13 };

export function createRushLoop(kit: Kit): Part {
  const root = new Group(); let build: ReturnType<typeof make> | null = null;
  function make(river: Model) {
    const skin = movingSkin(kit, river), box = createToybox(river, skin, 60, FINE[kit.quality]), cushion = box.make("raft"), cage = box.make("coop"), door = box.make("coopdoor"), rings = Array.from({ length: MOST }, () => box.make("ring"));
    cushion.root.scale.setScalar(CUSHION); cage.root.scale.setScalar(CAGE); root.add(box.mesh); return { skin, box, cushion, cage, door, rings, open: 0, point: 9, pointed: false, sparks: 0, wet: new Set<number>() };
  }
  type Build = ReturnType<typeof make>;
  const spot: Vec3 = { x: 0, y: 0, z: 0 }, spark: Vec3 = { x: 0, y: 0, z: 0 };

  function swim(b: Build, s: GameState, dt: number, time: number): void {
    cageOfLu(s as Run, spot); const { cushion, cage, door } = b; b.open += ((freed(s) ? 1 : 0) - b.open) * (1 - Math.exp(-6 * dt));
    cushion.root.position.set(spot.x, spot.y - 0.14, -spot.z); cushion.root.rotation.set(0.05 * Math.sin(time * 2.1), 0, 0.05 * Math.sin(time * 1.7 + 1)); cage.root.position.set(spot.x, spot.y, -spot.z);
    // The door hangs on the cage, and the box moves every toy by itself.
    door.root.position.set(spot.x + HINGE[0] * CAGE, spot.y, -spot.z + HINGE[2] * CAGE); door.root.scale.setScalar(CAGE); door.root.rotation.y = -2.2 * b.open; kit.shadeUnder({ x: spot.x, y: 0.1, z: spot.z }, 1.7, 0.9);
  }
  function fling(b: Build, s: GameState): void {
    let n = 0; for (const h of s.hazards) {
      if (h.phase !== "active" || s.level.hazards[h.id].kind !== "thrown") { b.wet.delete(h.id); continue; } if (n >= MOST) break;
      const r = b.rings[n++], low = s.level.course!.dangers[h.id].sign === "l", t = h.phaseTime; r.show(true); r.root.position.set(h.pos.x, h.pos.y - (low ? 0.15 : 0), -h.pos.z); r.root.scale.setScalar(0.8 * (0.25 + 0.75 * smooth(0, 0.25, t)));
      // The low one skims over the water, the high one flies flat. Upright they would look like holes to go through, and only Lu is one.
      r.root.rotation.set(low ? 0.1 * Math.sin(t * 8) : 0.08 * Math.sin(t * 9), t * (low ? 3 : 5), low ? 0.1 * Math.sin(t * 7 + 1) : 0, "XZY");
      if (low && !b.wet.has(h.id) && t > THROWN.time * 0.45) { b.wet.add(h.id); spark.x = h.pos.x; spark.y = 0.2; spark.z = h.pos.z; kit.burst("drop", spark, 6); kit.ripple(h.pos.x, h.pos.z, 0.9); }
    }
    for (; n < MOST; n++) b.rings[n].show(false);
  }
  /** Who gets nowhere sees the friend point once: sparks fly from the cage into the middle of Lu. */
  function point(b: Build, s: GameState, dt: number): void {
    const foe = s.rush!.foe!; if (foe.hint < 1) { b.pointed = false; b.point = 9; } else if (!b.pointed && foe.key >= 0) { b.pointed = true; b.point = 0; }
    if (b.point > 1.3) return; b.point += dt; if ((b.sparks -= dt) > 0) return; b.sparks = 0.05;
    const k = Math.min(1, b.point / 0.9), { middle: to } = luAt(s as Run); cageOfLu(s as Run, spark); spark.y += 1.3; spark.x += (to.x - spark.x) * k; spark.y += (to.y - spark.y) * k + Math.sin(Math.PI * k); spark.z += (to.z - spark.z) * k; kit.burst("gold", spark, k < 1 ? 2 : 4);
  }
  return {
    root,
    async prepare() { build = make(await kit.loadModel("models/world/river")); },
    frame({ state: s, dt, time, camera }) { const b = build; if (!b || !s.boss || !s.rush?.foe) return; swim(b, s, dt, time); fling(b, s); point(b, s, dt); b.box.flush(camera.position); },
    event() {},
    clear() { const b = build; if (!b) return; build = null; b.box.clear(); b.skin.dispose(); root.clear(); },
  };
}
