/** Everything that stands: woods, vine trees, houses, plants. Sewn into slabs along the way, one draw call each, with light twins for the distance. */
import { Euler, Group, Matrix4, Mesh, Quaternion, Vector3, type MeshLambertMaterial, type PerspectiveCamera } from "three";
import { throwsShade, turn, type Kit, type Model } from "../kit.ts";
import type { Placement, Setup } from "../parts.ts";
import { clamp, mix, random } from "../random.ts";
import { findHosts, footOf, isHouse, isMill, type Host } from "./hosts.ts";
import { sew, type Copy, type Dye } from "./sew.ts";

/** Depth of a slab. */
const DEPTH = 8;
/** Which form of the models a slab shows, up to this distance from the camera. Behind the last one it is hidden. */
type Form = "full" | "mid" | "soft" | "light" | "tiny";
const FORMS: Record<Kit["quality"], { big: [Form, number][]; far: [Form, number][]; plants: [Form, number][] }> = {
  low: { big: [["mid", 2], ["soft", 20], ["light", 28], ["tiny", 90]], far: [["light", 9], ["tiny", 90]], plants: [["light", 10]] },
  middle: { big: [["full", 2], ["mid", 12], ["soft", 20], ["light", 30], ["tiny", 130]], far: [["light", 34], ["tiny", 130]], plants: [["full", 1], ["light", 16]] },
  high: { big: [["full", 8], ["mid", 24], ["soft", 36], ["light", 60], ["tiny", 200]], far: [["soft", 26], ["light", 60], ["tiny", 200]], plants: [["full", 3], ["light", 32]] },
};
/** In the rush so many more trees are in the picture, and he passes them so fast, that the finest forms end sooner. The soft one has to stay: without it the crowns look like cut stones. */
const HURRY: Record<Form, number> = { full: 0.5, mid: 0.8, soft: 0.95, light: 0.95, tiny: 1 }, LAST = 85,
  /** The two slabs around the lens would take a fifth of all triangles of the middle tier, for trunks that rush past its edge. So trees never show their finest form there. It still paints the shade. */
  NEVER = -99;
export type Land = { root: Group; frame(camera: PerspectiveCamera): void; clear(): void };
type Size = number | [number, number, number];

const PETALS: Dye[] = [[1.1, 1.06, 1], [1.25, 0.98, 0.42], [1.2, 0.66, 0.5], [0.86, 0.72, 1.2], [1.1, 1.06, 1]];
/** Greens of the wood, from warm to cool. Multiplied with the picture. */
const LEAVES: Dye[] = [[1.2, 1.06, 0.72], [1, 1, 1], [0.86, 1.02, 0.96], [1.12, 1.1, 0.86]];
/** Houses show him their shaded side, so their cloth is a little brighter. */
const WARM: Dye = [1.34, 1.28, 1.2];
const some = <T>(list: T[], k: number): T => list[Math.floor(k * (list.length - 0.01))];
const times = (a: Dye, k: number): Dye => [a[0] * k, a[1] * k, a[2] * k];
/** Leaves: deep below, sunny on top. */
const leafy = (dye: Dye, low = 0.62) => (h: number): Dye => times(dye, mix(low, 1.12, clamp(h * 1.15)));
const BARKS: Dye[] = [[0.80, 0.86, 1.04], [0.70, 0.78, 0.98], [0.92, 0.94, 1.04]];
/** Bark: dark where the crown covers it. */
const barky = (dye: Dye) => (h: number): Dye => times(dye, mix(1.05, 0.6, clamp((h - 0.55) * 2.2)));
const bent = (top: number) => (_x: number, y: number) => clamp(y / top) * 0.55;

export function createLand(kit: Kit, model: Model, skin: MeshLambertMaterial, setup: Setup): Land {
  const root = new Group(), rnd = random(setup.level.seed * 31 + 5), e = new Euler(), q = new Quaternion(), p = new Vector3(), s = new Vector3();
  type Slab = { big: Copy[]; /** Trees behind the walls of a section: more than 20 m away, so light forms are enough. */ far: Copy[]; plants: Copy[] };
  // Under the jungle little is left of the land, so its slabs are longer.
  const SLAB = setup.level.sections ? DEPTH * 2 : DEPTH;
  /** True while the wood behind the walls of a section is planted. */
  let behind = false;
  const slabs = new Map<number, Slab>(), slab = (z: number): Slab => { const k = Math.floor(z / SLAB); let l = slabs.get(k); if (!l) slabs.set(k, (l = { big: [], far: [], plants: [] })); return l; };
  /** A model at a place of the rules. */
  const at = (x: number, y: number, z: number, yaw: number, size: Size, lean = 0) => new Matrix4().compose(p.set(x, y, -z), q.setFromEuler(e.set(0, yaw, lean, "YZX")), typeof size === "number" ? s.setScalar(size) : s.set(...size));
  const put = (z: number, name: string, copy: Omit<Copy, "name">) => { slab(z)[behind ? "far" : "big"].push({ ...copy, name }); };
  const plant = (z: number, name: string, copy: Omit<Copy, "name">) => { slab(z).plants.push({ ...copy, name }); };

  function wood(o: Placement): void {
    const dye = some(LEAVES, o.mix), k = o.size, yaw = turn(o.yaw), c = Math.cos(yaw), n = Math.sin(yaw);
    const foot = (tall: number, thick: number) => put(o.z, "stem", { matrix: at(o.x, o.y, o.z, yaw, [k * thick, k * tall, k * thick]), dye: barky(some(BARKS, 1 - o.mix)) });
    const part = (name: string, x: number, y: number, z: number, size: Size, sway: number, tone = 1, low = 0.62, lean = 0) =>
      put(o.z, name, { matrix: at(o.x + (x * c + z * n) * k, o.y + y * k, o.z - (z * c - x * n) * k, yaw + x * 2.1 + y, typeof size === "number" ? size * k : [size[0] * k, size[1] * k, size[2] * k], lean), dye: leafy(times(dye, tone), low), sway: () => sway });
    if (o.kind === "treeRound") {
      // Five cushions, each leaning another way, so that their seams never run in parallel.
      foot(0.86, 1); part("puff", 0.05, 3.5, 0, [1.12, 1.02, 1.12], 0.24, 1.06, 0.72, 0.5); part("puff", 0.98, 2.78, 0.3, [0.92, 0.8, 0.92], 0.16, 0.92, 0.6, -0.7); part("puff", -0.92, 2.92, 0.28, [0.84, 0.76, 0.84], 0.18, 1, 0.6, 0.9);
      part("puff", 0.1, 2.72, -0.86, [0.88, 0.74, 0.88], 0.16, 0.9, 0.6, 0.6); part("puff", 0.12, 2.62, 0.92, [0.78, 0.66, 0.78], 0.16, 0.97, 0.6, -0.5);
    }
    else if (o.kind === "treeWide") { foot(0.84, 1.15); part("crown", 0, 2.95, 0, [0.92, 1, 0.92], 0.2); if (o.mix < 0.6) part("crown", 0.35, 3.62, -0.1, [0.62, 0.56, 0.62], 0.28, 1.08, 0.85); }
    else { foot(0.6, 0.95); [[0.95, 1.5, 1.35], [1.75, 1.24, 1.3], [2.5, 0.98, 1.25], [3.12, 0.74, 1.25], [3.6, 0.48, 1.4]].forEach(([y, r, t], i) => part("skirt", 0, y, 0, [r, r * t, r], 0.05 + i * 0.05, 0.86 + i * 0.07, 0.55)); }
  }

  /** A tall tree whose branches reach over the water. The vines hang from them. */
  function vineTree(h: Host): void {
    const tall = (h.top + 2 - h.y) / 8.6, yaw = rnd() * 6.283, dye = some(LEAVES, rnd()), bark = some(BARKS, rnd());
    put(h.z, "trunk", { matrix: at(h.x, h.y, h.z, yaw, [0.82, tall, 0.82]), dye: barky(bark) });
    put(h.z, "crown", { matrix: at(h.x, h.top + 2.2, h.z, yaw, [1.5, 1.25, 1.5]), dye: leafy(dye, 0.55), sway: () => 0.3 });
    put(h.z, "crown", { matrix: at(h.x + 0.8, h.top + 3.3, h.z, yaw + 2, [1.05, 0.95, 1.05]), dye: leafy(dye, 0.8), sway: () => 0.4 });
    for (const b of h.branches) {
      const dx = b.x - h.x, dz = b.z - h.z, far = Math.hypot(dx, dz), turned = Math.atan2(dz, dx), thick = mix(0.8, 1.1, clamp(far / 10));
      put(b.z, "arm", { matrix: at(h.x, b.y + 0.12, h.z, turned, [far / 5, thick, thick]), dye: (v) => times(bark, mix(0.8, 1.1, v)) });
      // Leaves on the branch. They stay above it, so that nothing hangs before the next vine.
      for (const [t, size, side] of [[0.36, 0.42, 0.04], [0.62, 0.32, -0.03], [0.86, 0.22, 0.02]]) put(b.z, "leaves", { matrix: at(h.x + dx * t - dz * side, b.y + 0.42 + size * 1.0, h.z + dz * t + dx * side, t * 9 + turned, [size, size * 0.9, size]), dye: leafy(times(dye, 0.94 + t * 0.16), 0.66), sway: () => 0.25 });
    }
    // The flag leans out of the trunk toward the water, where he sees it from far away.
    if (h.flag) { const right = h.branches[0].x > h.x; put(h.z, "flag", { matrix: at(h.x + (right ? 0.35 : -0.35), h.top - 3.2, h.z - 0.45, right ? 0 : Math.PI, 1.15, -0.42), flutter: (x) => (x > 0.07 ? (x - 0.05) / 1.75 : 0) }); }
  }

  function blockers(): void {
    for (const b of setup.level.blockers) {
      const { x, z } = b.pos, { y, tall } = footOf(b, kit.height), yaw = turn(b.yaw), fit = (w: number, h: number, d: number): Size => [b.size.x / w, tall / h, b.size.z / d];
      if (isMill(setup.level, b)) continue;
      if (b.kind === "farmhouse" && setup.level.place !== "river") put(z, "farmhouse", { matrix: at(x, y, z, yaw, fit(4.6, 6.2, 5.6)), dye: () => WARM });
      else if (isHouse(b)) put(z, "barn", { matrix: at(x, y, z, yaw, fit(4.8, 6, 7)), dye: () => WARM });
      else if (b.kind === "cliff") put(z, "cliff", { sinks: !!setup.level.course, matrix: at(x, y, z, yaw, fit(4.9, 7.9, 7.9)), dye: (h) => times([1, 1, 1], mix(0.72, 1.06, clamp(h * 1.6))) });
      else if (b.hole) put(z, "gate", { matrix: at(x, y, z, yaw, fit(2.4, 5.6, 0.7)) });
      else if (b.kind === "branch") {
        // A thick bough lies across the path, high up, and from it hang curtains of moss and a beehive: they reach down to where he swings, and there is room to slide below.
        const c = Math.cos(yaw), n = Math.sin(yaw), dye = some(LEAVES, rnd()), wide = b.size.x, high = b.size.y + 0.95, hive = Math.round(z / 6 + x) % 2 === 0;
        put(z, "stem", { matrix: at(x + (wide / 2) * c, high, z - (wide / 2) * n, yaw, [0.62, wide / 2.9, 0.62], Math.PI / 2), dye: () => times(BARKS[0], 1.1) });
        for (const [u, size] of [[-0.36, 0.34], [0.02, 0.4], [0.36, 0.32]]) put(z, "leaves", { matrix: at(x + u * wide * c, high + 0.3 + size, z - u * wide * n, yaw + u * 7, [size * 1.5, size, size * 1.3]), dye: leafy(times(dye, 1.05), 0.66), sway: () => 0.12 });
        // The moss: long skirts, wide at the bough and ragged below.
        for (const [u, long, w] of hive ? [[-0.4, 1.3, 0.34], [0.4, 1.4, 0.34]] : [[-0.4, 1.3, 0.34], [-0.13, 1.55, 0.36], [0.14, 1.35, 0.34], [0.4, 1.5, 0.34]]) put(z, "skirt", { matrix: at(x + u * wide * c, high + 0.05, z - u * wide * n, yaw + u * 5, [w * 1.25, long, w], Math.PI), dye: (h) => times([1.5, 1.25, 0.6], mix(0.72, 1.1, h)), sway: () => 0.1 });
        // The hive: honey cloth in rolls, one below the other, and a dark door that looks at him.
        if (hive) { for (const [up, w] of [[-0.3, 0.66], [-0.64, 0.98], [-1.0, 1.1], [-1.34, 0.84]]) put(z, "hay", { matrix: at(x + 0.47 * w, high + up, z, 0, [0.46, w, w], Math.PI / 2), dye: () => [1.25, 1.1, 0.75], sway: () => 0.06 }); put(z, "puff", { matrix: at(x, high - 1.12, z - 0.5, 0, [0.19, 0.19, 0.12]), dye: () => [0.24, 0.1, 0.05], round: true, sway: () => 0.06 }); }
      }
      else if (b.kind === "bigTree") {
        put(z, "trunk", { matrix: at(x, y, z, 1, [1.15, (b.size.y * 0.7) / 8.6, 1.15]), dye: barky(BARKS[0]) });
        const w = b.size.x / 3.6, h = b.size.y / 7, d = b.size.z / 3.6;
        for (const [px, up, pz, r] of [[0, 5.5, 0, 1.75], [1.1, 4.5, 0.5, 1.2], [-1.15, 4.4, 0.3, 1.25], [0.2, 4.2, -1.1, 1.15], [-0.2, 3.7, 1.2, 0.95], [0.5, 2.6, 0.9, 0.95], [-0.8, 2.4, 0.7, 0.9]]) put(z, "puff", { matrix: at(x + px * w, y + up * h, z - pz * d, px * 3, [r * w, r * h, r * d]), dye: leafy(LEAVES[0], 0.6), sway: () => 0.2 });
      } else {
        const n = Math.max(1, Math.round(b.size.x / 1.3)), m = Math.max(1, Math.round(b.size.z / 1.3)), up = Math.max(1, Math.round(b.size.y / 1.25)), c = Math.cos(yaw), t = Math.sin(yaw);
        for (let j = 0; j < up; j++) for (let i = 0; i < n; i++) for (let l = 0; l < m; l++) { const u = ((i + 0.5) / n - 0.5) * b.size.x, v = ((l + 0.5) / m - 0.5) * b.size.z; put(z, "crate", { matrix: at(x + u * c + v * t, y + (j * tall) / up, z + u * t - v * c, yaw + (rnd() - 0.5) * 0.16, fit(1.26 * n, 1.24 * up, 1.26 * m)) }); }
      }
    }
  }

  function plants(o: Placement): void {
    const yaw = turn(o.yaw), matrix = at(o.x, o.y, o.z, yaw, o.size), tone = mix(0.86, 1.14, o.mix);
    if (o.kind === "bush") put(o.z, "bush", { matrix, dye: leafy(some(LEAVES, o.mix), 0.6), sway: (_x, y) => y * 0.15 });
    else if (o.kind === "fence") put(o.z, "fence", { matrix });
    else if (o.kind === "hay") put(o.z, "hay", { matrix, dye: () => [tone, tone, tone] });
    else if (o.kind === "stone") plant(o.z, "stone", { matrix: at(o.x, o.y, o.z, yaw, [o.size, o.size * mix(0.75, 1.15, o.mix), o.size * 0.9]), dye: (h) => times([1.02, 1, 0.98 + o.mix * 0.08], mix(0.7, 1.08, h)) });
    else if (o.kind === "tuft") plant(o.z, "tuft", { matrix, dye: (h) => times([1 + o.mix * 0.15, 1, 0.9], mix(0.7, 1.15, h)), sway: bent(0.5) });
    else if (o.kind === "flower") { const dye = some(PETALS, o.mix); plant(o.z, "sprig", { matrix, sway: bent(0.4) }); plant(o.z, "bloom", { matrix, dye: () => dye, sway: () => 0.55 }); }
    else if (o.kind === "reed") {
      plant(o.z, "reed", { matrix, sway: bent(1.5), dye: (h) => times([1, 1, 1], mix(0.7, 1.12, h)) });
      // Lily pads float where the reeds end.
      if (o.mix > 0.62) for (let i = 0; i < 2; i++) { const a = rnd() * 6.283, r = 1 + rnd() * 1.3, x = o.x + Math.sin(a) * r, z = o.z + Math.cos(a) * r; if (kit.height(x, z) < -0.35) plant(z, "pad", { matrix: at(x, 0.05, z, rnd() * 6.283, 0.7 + rnd() * 0.6), dye: () => [tone * 0.42, tone * 0.6, 0.66] }); }
    }
  }

  const hosts = setup.level.sections ? [] : findHosts(setup.level, kit.height), clear = (x: number, z: number) => hosts.every((h) => Math.hypot(h.x - x, h.z - z) > 3);
  hosts.forEach(vineTree); blockers();
  // On weak tablets the wood is a third thinner.
  behind = !!setup.level.sections; setup.placements.forEach((o, i) => { if (!o.kind.startsWith("tree")) plants(o); else if (clear(o.x, o.z) && (kit.quality !== "low" || i % 3 !== 2)) wood(o); });

  /** The model in this form, or in the next finer one that exists. Only crowns have a soft form, because their outline shows most: all else is light by then. */
  const inForm = (name: string, form: Form): string => { const finer = ["mid", "light", "tiny"], has = (f: string) => model.meshes.has(`${name}.${f}`); if (form === "soft" && has("soft")) return `${name}.soft`; for (let i = finer.indexOf(form === "soft" ? "light" : form); i >= 0; i--) if (has(finer[i])) return `${name}.${finer[i]}`; return name; };
  const all = [...slabs].flatMap(([k, l]) => (["big", "far", "plants"] as const).filter((kind) => l[kind].length).map((kind) => ({ from: k * SLAB, forms: FORMS[kit.quality][kind].map(([form, reach], i) => { const till = setup.level.course ? Math.min(LAST, kit.quality === "middle" && kind === "big" && form === "full" ? NEVER : reach * HURRY[form]) : reach;
    const m = new Mesh(sew(model, l[kind].map((c) => { const name = inForm(c.name, form); return { ...c, name, round: /(crown|puff)\.(soft|light|tiny)|leaves/.test(name) }; })), skin); m.matrixAutoUpdate = false; m.name = `${kind} ${form}`; root.add(m); if (i === 0) throwsShade(m); return { m, till };
  }) })));
  return {
    root,
    frame(camera) {
      // While the camera looks along the way, a slab behind it can never be in the picture. The usual test does not see that: slabs are wide, so their spheres reach far.
      const z = -camera.position.z, ahead = camera.matrixWorld.elements[10] > 0.7;
      for (const a of all) { const gap = Math.max(a.from - z, z - a.from - SLAB); let shown = ahead && a.from + SLAB < z - 1; for (const f of a.forms) { f.m.visible = !shown && gap < f.till; shown ||= f.m.visible; } }
    },
    clear() { for (const a of all) for (const { m } of a.forms) m.geometry.dispose(); root.clear(); },
  };
}
