/** Bananas on the vines, exactly as many as he will get, in the air, and on the back of the friend ahead. */
import { Quaternion, Vector3 } from "three";
import { revealed } from "../../sim/rush/gadgets.ts";
import { bendOf } from "../../sim/rush/shape.ts";
import { PATHS } from "../../sim/rush/tuning.ts";
import type { Level } from "../../sim/types.ts";
import type { Frame, Setup } from "../parts.ts";
import { smooth } from "../random.ts";
import type { Rig, Toybox } from "./rig.ts";
import { airborne } from "../floors.ts";
import type { Vines } from "./vines.ts";

/** Height on the vine: above his hand, so that he reaches it with the free one. */
const HIGH = 3.0;
/** So many bananas in the air are drawn, up to so far away. */
export const AIR = 24, LOOT = 5; const FAR = 34;

/** Bananas of the rush that hang on a string, with their path: only at the giant poop, and poopden.ts draws them. */
export function hungUp(level: Level): { i: number; path: number }[] {
  return (level.trail ?? []).flatMap((p, i) => { const row = level.course?.rows[Math.floor(p.z / PATHS.row)], path = Math.round((p.x - bendOf(p.z)) / PATHS.wide + 2); return row?.fruit[path] === "g" ? [{ i, path }] : []; });
}

export function createFruit(box: Toybox, vines: Vines, setup: Setup) {
  const at = new Vector3(), lean = new Quaternion();
  const bunches = setup.level.vines.flatMap((v, i) => {
    if (!v.banana) return []; const many = v.bunch ?? 1, fruit: Rig[] = [];
    for (let k = 0; k < many; k++) { const r = box.make("banana"), a = many === 1 ? 0.5 : ((k + 0.5) / many - 0.5) * Math.min(3.4, many * 1.05) - Math.PI / 2; r.body.position.set(Math.sin(a + Math.PI / 2) * 0.09, 0, Math.cos(a + Math.PI / 2) * 0.09); r.body.rotation.set(0, a, many === 1 ? 0.25 : 0.62, "YXZ"); r.body.scale.setScalar(1.5); fruit.push(r); }
    return [{ id: v.id, index: i, fruit, gone: 0, was: false }];
  });
  /** Bananas in the air. Only the next ones are toys, and each toy takes the next free banana. */
  const trail = setup.level.trail ?? [], air = trail.length ? Array.from({ length: AIR }, () => { const r = box.make("banana"); r.body.scale.setScalar(2.1); r.body.rotation.z = 0.5; return r; }) : [], gone = trail.map(() => 0), hung = new Set(hungUp(setup.level).map((x) => x.i));
  /** The friend ahead has a big bunch on his back. It says why to catch him, and its yellow shows him from far away. */
  const loot = Array.from({ length: trail.length ? LOOT : 0 }, (_, i) => { const r = box.make("banana"), a = (i / (LOOT - 1) - 0.5) * 2.3; r.body.scale.setScalar(2.4); r.body.position.set(Math.sin(a) * 0.34, Math.cos(a) * 0.24, 0); r.body.rotation.z = -a; return r; });
  return {
    frame({ state, dt, time, camera, loot: from }: Frame): void {
      for (const b of bunches) {
        const taken = !!state.taken[b.id]; if (taken && !b.was) b.gone = 1e-3; if (!taken) b.gone = 0; b.was = taken; if (b.gone) b.gone += dt;
        const far = camera.position.z + setup.level.vines[b.index].anchor.z, on = b.gone < 0.22 && far > -4 && far < 38 && vines.whole(b.index); for (const r of b.fruit) r.show(on); if (!on) continue;
        vines.place(b.index, HIGH, at, lean); const size = b.gone ? 1 + 0.35 * smooth(0, 0.07, b.gone) - 1.3 * smooth(0.07, 0.22, b.gone) : 1 + 0.03 * Math.sin(time * 2.6 + b.id);
        for (const r of b.fruit) { r.root.position.copy(at); r.root.quaternion.copy(lean); r.root.scale.setScalar(Math.max(0.001, size)); }
      }
      const eaten = state.rush?.eaten; let used = 0;
      if (eaten) for (let i = 0; i < trail.length && used < air.length; i++) {
        const p = trail[i], far = camera.position.z + p.z; if (far < 0 || hung.has(i)) continue; if (far > FAR) break;
        if (!revealed(setup.level.course?.gadgets, state.rush!, p)) continue;
        gone[i] = eaten[i] ? gone[i] + dt : 0; if (gone[i] > 0.16) continue; const r = air[used++]; r.show(true);
        r.root.position.set(p.x, p.y + airborne(setup.level, p.z) + 0.08 * Math.sin(time * 3 + i), -p.z); r.root.rotation.set(0, time * 2.4 + i * 0.7, 0); r.root.scale.setScalar(Math.max(0.001, smooth(FAR, FAR - 8, far) * (gone[i] ? 1.5 * (1 - gone[i] / 0.16) : 1)));
        // One from the next path flies over into his long arms.
        if (gone[i]) { const k = smooth(0, 0.14, gone[i]), { pos } = state.monkey; r.root.position.lerp(at.set(pos.x, pos.y, -pos.z), k); }
      }
      for (; used < air.length; used++) air[used].show(false);
      for (const r of loot) { r.show(!!from); if (from) { r.root.position.set(from.x, from.y + 1.15, -from.z + 0.15); r.root.rotation.set(-0.25, 0, 0.16 * Math.sin(time * 7)); } }
    },
  };
}
