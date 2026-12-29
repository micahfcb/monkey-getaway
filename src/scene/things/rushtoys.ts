/** What only some levels of the rush have: the great lily pads that throw him over the trees, and the giant hay rolls that come rolling along the way. One draw call. */
import { BatchedMesh, Object3D } from "three";
import { bendOf, midOf, xOf } from "../../sim/rush/shape.ts";
import { FLING, PATHS } from "../../sim/rush/tuning.ts";
import { throwsShade, type Kit, type Model } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { clamp } from "../random.ts";
import { movingSkin } from "./skin.ts";

/** Width of a pad and of a flower on its edge. A bale of the model is 1 high and 0.88 long. */
const PAD = 2.75, BLOOM = 2.4, BALE = { high: 0.98, long: 0.88, middle: 0.47 };
/** Farther away they are not drawn. */
const SEEN = 60;

export function createRushToys(kit: Kit, scenery: Model, { level }: Setup) {
  const skin = movingSkin(kit, scenery), moulds = ["pad", "bloom", "hay"].map((n) => [n, scenery.geometry(n)] as const), pads = level.course!.marks.filter((m) => m.sign === "^"), rolls = level.hazards.filter((h) => h.rolls);
  const mesh = new BatchedMesh(pads.length * 4 + rolls.length * PATHS.most, moulds.reduce((s, [, g]) => s + g.attributes.position.count, 0), moulds.reduce((s, [, g]) => s + g.index!.count, 0), skin), forms = new Map<string, number>();
  for (const [n, from] of moulds) { const g = from.clone(); for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "aFlag"].includes(k)) g.deleteAttribute(k); forms.set(n, mesh.addGeometry(g)); g.dispose(); }
  mesh.frustumCulled = false; mesh.sortObjects = false; mesh.name = "rush toys"; throwsShade(mesh, true);
  const copy = (n: string) => mesh.addInstance(forms.get(n)!), put = (id: number, o: Object3D) => { o.updateWorldMatrix(true, false); mesh.setMatrixAt(id, o.matrixWorld); };
  const lilies = pads.map(({ row, path }) => {
    const root = new Object3D(), z = midOf(row), leaf = new Object3D(), flowers = [0.7, 2.6, 4.4].map((a, i) => { const o = new Object3D(); o.position.set(Math.sin(a + path) * PAD * 0.47, 0.02, Math.cos(a + path) * PAD * 0.47); o.scale.setScalar(BLOOM * (1 - i * 0.18)); o.position.y -= 0.3 * o.scale.x; root.add(o); return { id: copy("bloom"), o }; });
    root.position.set(xOf(path) + bendOf(z), 0.12, -z); leaf.scale.set(PAD, PAD * 1.6, PAD); leaf.rotation.y = path * 2; root.add(leaf); return { row, path, z, root, leaf: { id: copy("pad"), o: leaf }, flowers, sprung: 9 };
  });
  // One bale for each path, side by side: a single one, pulled over the whole river, was a blur. Each is turned a little further, so that the straw differs.
  const bales = rolls.map((spec) => {
    const root = new Object3D(), k = (spec.radius * 2) / BALE.high, many = Math.max(1, Math.round((spec.rolls! + 0.5) / PATHS.wide)), wide = (spec.rolls! + 0.3) / many; root.rotation.order = "YXZ";
    const parts = Array.from({ length: many }, (_, i) => { const turn = new Object3D(), o = new Object3D(); turn.position.x = (i - (many - 1) / 2) * wide; turn.rotation.x = i * 1.9; o.scale.set(wide / BALE.long, k, k); o.position.y = -BALE.middle * k; turn.add(o); root.add(turn); return { id: copy("hay"), o }; });
    return { spec, root, parts, foam: 0 };
  });
  return {
    root: mesh,
    frame({ state: s, dt, time, camera }: Frame): void {
      const eye = -camera.position.z;
      for (const l of lilies) {
        const on = l.z - eye < SEEN && l.z - eye > -2; for (const x of [l.leaf, ...l.flowers]) mesh.setVisibleAt(x.id, on); if (!on) { l.sprung = 9; continue; }
        // It breathes, sinks under him, and swings out.
        const r = s.rush!, here = r.path === l.path && Math.abs(r.z - l.z) < 3 && r.fling >= 0; if (here && r.fling >= FLING.low && l.sprung > 3) l.sprung = 0; l.sprung += dt;
        const sinks = here && r.fling < FLING.low ? (r.fling / FLING.low) ** 2 : 0, wave = l.sprung < 3 ? Math.exp(-3 * l.sprung) * Math.cos(14 * l.sprung) : 0;
        l.root.position.y = 0.14 + 0.05 * Math.sin(time * 2.3 + l.path) - 0.22 * sinks + 0.3 * wave; const wide = 1 + 0.06 * Math.sin(time * 4.6 + l.path * 0.7) - 0.1 * wave; l.root.scale.set(wide, 1 + 1.5 * wave, wide); for (const x of [l.leaf, ...l.flowers]) put(x.id, x.o);
      }
      bales.forEach((b) => {
        const h = s.hazards[b.spec.id], on = h.phase === "active" && h.pos.z - eye < SEEN && h.pos.z - eye > -4; for (const x of b.parts) mesh.setVisibleAt(x.id, on); if (!on) return;
        // It comes out of the haze small, rolls, and hops a little over the waves.
        const born = clamp(h.phaseTime / 0.35), hop = Math.abs(Math.sin(h.pos.z * 0.55)) * 0.16; b.root.position.set(h.pos.x, h.pos.y + hop - 0.55, -h.pos.z); b.root.scale.setScalar(0.3 + 0.7 * born); b.root.rotation.set(-h.pos.z / b.spec.radius, 0, 0.03 * Math.sin(time * 5)); for (const x of b.parts) put(x.id, x.o); kit.shadeUnder({ x: h.pos.x, y: 0.1, z: h.pos.z }, b.spec.rolls! * 0.55, 0.9);
        if ((b.foam -= dt) <= 0) { b.foam = 0.04; const x = h.pos.x + (Math.random() - 0.5) * b.spec.rolls!; kit.burst("drop", { x, y: 0.2, z: h.pos.z - b.spec.radius * 0.75 }, 4); if (Math.random() < 0.3) kit.ripple(h.pos.x, h.pos.z, 1); }
      });
    },
    clear(): void { mesh.dispose(); skin.dispose(); },
  };
}
