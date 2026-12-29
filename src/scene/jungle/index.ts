/**
 * The jungle along a way of vines. It needs a small plain input (`JungleInput` in plan.ts), the height of the ground, and nothing of the rules.
 *   plan.ts    input, sections, and their mood      grow.ts   where everything stands, and what carries the vines
 *   shapes.ts  wood, cushions, leaves               cloth.ts  the one material, with its threads
 *   shafts.ts  light through the roof                   plot.ts   what the later worlds share: river.ts, ocean.ts, volcano.ts
 * It is sewn into slabs along the way. Each slab has three forms, and only one of them is drawn: one call per slab.
 */
import { Group, Mesh, type PerspectiveCamera } from "three";
import type { Chapter } from "../../sim/rush/chapters.ts";
import { throwsShade, type Kit } from "../kit.ts";
import { jungleCloth } from "./cloth.ts";
import { dressEncore } from "./encore.ts";
import { grow } from "./grow.ts";
import { growOcean } from "./ocean.ts";
import { plotOf } from "./plot.ts";
import { growRiver } from "./river.ts";
import { growVolcano } from "./volcano.ts";
import { kindAt, wayOf, type JungleInput, type Section } from "./plan.ts";
import { Cloth, REACHES, type Fine } from "./shapes.ts";
import { createShafts } from "./shafts.ts";

/** Depth of a slab, and up to which distance each form is drawn: fine, middle, light. */
const SLAB = 12, REACH = { low: [0, 0.1, 62], middle: [0, 14, 92], high: [0.5, 20, 104] };
/** The slabs of the first metres are complete before he starts. The others get so many milliseconds in each picture. */
const START = 12, STEP = 1;
/** True for a plant of the ordinary land that the jungle covers or replaces: `shore` metres from the water. */
export const hides = (sections: Section[], o: { kind: string; z: number; mix: number }, shore: number): boolean => {
  const open = kindAt(sections, o.z) === "clearing"; if (o.kind.startsWith("tree")) return !open || shore < 21;
  return o.kind === "bush" || (o.kind === "tuft" || o.kind === "flower" || o.kind === "stone") && (shore > (open ? 9 : 4) || shore > 1.5 && o.mix > 0.35);
};
export type Jungle = { root: Group; frame(camera: PerspectiveCamera): void; /** True once: all of it stands now, so its shade can be drawn. */ grown(): boolean; dispose(): void };
export async function createJungle(input: JungleInput, kit: Pick<Kit, "quality" | "amount" | "height">, rest: () => Promise<void>, chapter?: Chapter): Promise<Jungle> {
  const { quality, amount } = kit, way = wayOf(input), { place } = input;
  const pond = !place || place === "pond", plants = pond ? grow(input, way, kit.height, amount) : [];
  if (!pond || chapter) {
    const plot = plotOf(input, way, kit.height, amount);
    if (place === "river") growRiver(plot, chapter);
    else if (place === "ocean") growOcean(plot);
    else if (place === "volcano") growVolcano(plot);
    if (chapter) dressEncore(plot, chapter);
    plants.push(...plot.out);
  }
  const skin = jungleCloth(quality, !pond), root = new Group(), reach = REACH[quality], slabs = new Map<number, typeof plants>();
  for (const p of plants) { const k = Math.floor(p.z / SLAB); let l = slabs.get(k); if (!l) slabs.set(k, (l = [])); l.push(p); }
  // The camera stays over the way. The opening looks back at the first metres, so those keep all their sides.
  const seen = new Map<number, [number, number, number, number]>(), eyes = (at: number): [number, number, number, number] => { const z = Math.round(at), old = seen.get(z); if (old) return old; let a = Infinity, b = -Infinity; for (let i = 0; i <= 90; i += 10) { const m = way.middle(z - i), h = way.half(z - i); a = Math.min(a, m - h); b = Math.max(b, m + h); } const all: [number, number, number, number] = [a, b, 3.5, 7.5]; seen.set(z, all); return all; };
  // The height of the ground is dear. One answer every 2 m is enough, and between them it is mixed. It decides only what is buried.
  const known = new Map<number, number>(), corner = (i: number, j: number): number => { const k = (i + 500) * 10000 + j + 1000; let y = known.get(k); if (y === undefined) known.set(k, (y = kit.height(i * 2, j * 2))); return y; };
  const ground = (x: number, z: number): number => { const i = Math.floor(x / 2), j = Math.floor(z / 2), u = x / 2 - i, v = z / 2 - j; return (corner(i, j) * (1 - u) + corner(i + 1, j) * u) * (1 - v) + (corner(i, j + 1) * (1 - u) + corner(i + 1, j + 1) * u) * v; };
  type Slab = { from: number; list: typeof plants; forms: { mesh: Mesh; till: number }[] };
  /** Sews one form of a slab, in small steps. */
  function* sew(slab: Slab, fine: Fine): Generator<void> {
    const c = new Cloth(slab.from < input.line[0].z + 40 ? null : eyes, ground, Math.max(0.5, (fine < 2 ? reach[1 - fine] : 0) - 3), reach[2 - fine] + SLAB + 6); for (const p of slab.list) if (p.from <= fine) { p.draw(c, fine); yield; }
    const z = slab.from + SLAB / 2, x = way.middle(z), mesh = new Mesh(yield* c.pack(x, 7, -z), skin); mesh.position.set(x, 7, -z); mesh.scale.setScalar(REACHES); mesh.updateMatrix(); mesh.matrixAutoUpdate = false; mesh.visible = false; mesh.name = "jungle"; mesh.userData.fine = fine; root.add(mesh); slab.forms.push({ mesh, till: reach[2 - fine] }); slab.forms.sort((a, b) => a.till - b.till);
  }
  const all: Slab[] = [...slabs].map(([k, list]) => ({ from: k * SLAB, list, forms: [] })).sort((a, b) => a.from - b.from), fines = ([0, 1, 2] as Fine[]).filter((f) => reach[2 - f]);
  const early = (slab: Slab, f: Fine) => reach[2 - f] > 4 && slab.from < input.line[0].z + START;
  const start = input.line[0].z, soon = (slab: Slab) => slab.from < start + reach[2] + 26, light = (slab: Slab) => throwsShade(slab.forms[slab.forms.length - 1].mesh);
  // While he waits: the light form of every slab that he can see soon, and the fine ones where he starts.
  for (const slab of all) if (soon(slab)) { await rest(); for (const f of fines) if (!f || early(slab, f)) for (const _ of sew(slab, f)); light(slab); }
  // All others come while he already plays, a little in each picture: fine ones near him, light ones far away, and then the other fine ones. Until then the light form stands there.
  let stands = false, told = false, sewing = true; const near = (slab: Slab) => slab.from < start + 48;
  const after = (function* () {
    for (const slab of all) if (near(slab)) for (const f of fines) if (f && !early(slab, f)) yield* sew(slab, f);
    for (const slab of all) if (!soon(slab)) { yield* sew(slab, 0); light(slab); } stands = true;
    for (const slab of all) if (!near(slab)) for (const f of fines) if (f) yield* sew(slab, f);
  })();
  const shafts = createShafts(way, input.seed, amount, input.dangers); if (!input.place || input.place === "pond" || input.place === "river") root.add(shafts.mesh); root.name = "jungle";
  return {
    root,
    frame(camera) {
      if (sewing) { const until = performance.now() + STEP; do sewing = !after.next().done; while (sewing && performance.now() < until); }
      const z = -camera.position.z, ahead = camera.matrixWorld.elements[10] > 0.7;
      for (const { from, forms } of all) { const gap = Math.max(from - z, z - from - SLAB, 0); let done = ahead && from + SLAB < z + 1.5; for (const f of forms) { f.mesh.visible = !done && gap <= f.till; done ||= f.mesh.visible; } }
    },
    grown() { const yes = stands && !told; told ||= yes; return yes; },
    dispose() { for (const { forms } of all) for (const { mesh } of forms) mesh.geometry.dispose(); shafts.dispose(); skin.dispose(); root.clear(); },
  };
}
