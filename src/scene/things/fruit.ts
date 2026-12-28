/** Bananas on the vines, exactly as many as he will get, and the peels that he throws. */
import { Object3D, Quaternion, Vector3 } from "three";
import type { Frame, Setup } from "../parts.ts";
import { clamp, smooth } from "../random.ts";
import type { Rig, Toybox } from "./rig.ts";
import type { Vines } from "./vines.ts";

/** Height on the vine: above his hand, so that he reaches it with the free one. */
const HIGH = 3.0, PEELS = 5;

export function createFruit(box: Toybox, vines: Vines, setup: Setup) {
  const at = new Vector3(), lean = new Quaternion(), helper = new Object3D();
  const bunches = setup.level.vines.flatMap((v, i) => {
    if (!v.banana) return []; const many = v.bunch ?? 1, fruit: Rig[] = [];
    for (let k = 0; k < many; k++) { const r = box.make("banana"), a = many === 1 ? 0.5 : ((k + 0.5) / many - 0.5) * Math.min(3.4, many * 1.05) - Math.PI / 2; r.body.position.set(Math.sin(a + Math.PI / 2) * 0.09, 0, Math.cos(a + Math.PI / 2) * 0.09); r.body.rotation.set(0, a, many === 1 ? 0.25 : 0.62, "YXZ"); r.body.scale.setScalar(1.5); fruit.push(r); }
    return [{ id: v.id, index: i, fruit, gone: 0, was: false }];
  });
  const peels = Array.from({ length: PEELS }, () => box.make("peel")); /** Peels that lie on something of a boss, as on the logs of the beaver. */
  const laid = setup.level.boss ? [box.make("peel"), box.make("peel")] : []; for (const p of [...peels, ...laid]) p.show(false);
  return {
    frame({ state, dt, time, camera }: Frame): void {
      let n = 0; if (state.boss) for (const p of state.boss.parts) if (p.id.startsWith("peel") && laid[n]) { const r = laid[n++]; r.show(p.on); if (p.on) { r.root.position.set(p.pos.x, p.pos.y + 0.02, -p.pos.z); r.root.scale.setScalar(1.6); } }
      for (const b of bunches) {
        const taken = !!state.taken[b.id]; if (taken && !b.was) b.gone = 1e-3; if (!taken) b.gone = 0; b.was = taken; if (b.gone) b.gone += dt;
        const far = camera.position.z + setup.level.vines[b.index].anchor.z, on = b.gone < 0.22 && far > -4 && far < 38 && vines.whole(b.index); for (const r of b.fruit) r.show(on); if (!on) continue;
        vines.place(b.index, HIGH, at, lean); const size = b.gone ? 1 + 0.35 * smooth(0, 0.07, b.gone) - 1.3 * smooth(0.07, 0.22, b.gone) : 1 + 0.03 * Math.sin(time * 2.6 + b.id);
        for (const r of b.fruit) { r.root.position.copy(at); r.root.quaternion.copy(lean); r.root.scale.setScalar(Math.max(0.001, size)); }
      }
      for (let i = 0; i < peels.length; i++) {
        const f = state.flying[i], r = peels[i]; r.show(!!f); if (!f) continue;
        r.root.position.set(f.pos.x, f.pos.y, -f.pos.z); r.root.scale.setScalar(1.6); if (f.landed) { r.root.quaternion.identity(); continue; }
        // It spins like a thrown hat, with its arms open.
        helper.rotation.set(clamp(-f.vel.y * 0.04, -0.6, 0.6), f.id + time * 17, 0.5); r.root.quaternion.copy(helper.quaternion);
      }
    },
  };
}
