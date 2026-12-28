/**
 * The place of the beaver: his dam, the cage beside it, the six trees of the ring and the logs they become. Only a level with this boss loads it.
 * What happens here follows from `boss.mode` and `boss.parts`, see src/sim/bosses/beaver.ts and src/sim/README.md. The peels on the logs are in fruit.ts,
 * the vines that drop in vines.ts, the beaver and Tiny in cast/. The wood is one draw call, the crowns are one, the pale peel is one.
 */
import { BatchedMesh, BufferAttribute, Color, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, Object3D, Quaternion, Vector3, type BufferGeometry } from "three";
import type { Vec3 } from "../../sim/types.ts";
import { finish, throwsShade, turn, type Kit, type Model } from "../kit.ts";
import type { Frame, Part, Setup } from "../parts.ts";
import { clamp, mix, smooth } from "../random.ts";
import { CAGE } from "./cages.ts";
import { createChips } from "./chips.ts";
import { PART, TREES, busyTree, headingOf } from "./ring.ts";
import { sew, type Copy, type Dye } from "./sew.ts";
import { standingSkin, woodSkin } from "./skin.ts";

/** Heading of each third of the dam. The cage stands on the last one that breaks. */
const THIRDS = [Math.PI / 3, -Math.PI / 3, Math.PI];
/** Metres from the middle, as in the rules. The bitten point of a log reaches a little farther out than the place where he stands. */
const TREE = 7.4, ROOT = 6.9, LID = 1;
/** art/world/dam.py: length of the trunk, height of the cut, bare wood on each side of it. A standing trunk is stretched up to the vine. */
const LONG = 5, CUT = 1.3, BITE = 0.6, TALL = 1.26, LYING = 1.1, WET = 0.13;
/** Seconds: a tree falls (as in the rules), a log sinks, a new tree grows, a third of the dam falls apart. */
const TIME = { crack: 0.9, sink: 0.9, grow: 1.3, ruin: 1.1 };
/** Nobody sees the place from farther away. Beyond `light` the crowns show their light form. */
const SEEN = 75, LIGHT = 24;

/** Marks the points that a bite reaches: bare wood (felt) beside the cut. */
function withBites(from: BufferGeometry, name: string): BufferGeometry {
  const g = from.clone(), { position: p, aFlag } = g.attributes, bite = new Float32Array(p.count * 2);
  if (name === "log" || name === "stump") for (let i = 0; i < p.count; i++) {
    const h = name === "log" ? 1 - p.getY(i) / BITE : 1 - (CUT - p.getY(i)) / BITE, bare = Math.round(aFlag.getW(i) * 8) === 3 && h > -0.02;
    if (bare) { bite[i * 2] = clamp(h); bite[i * 2 + 1] = 1; }
  }
  g.setAttribute("aBite", new BufferAttribute(bite, 2)); return g;
}

/** Crown, branch and leaves of a tree in the ring. 0 is the top of the trunk, +x looks at the dam. `reach`: from there to the knot of the vine. */
function topOf(kit: Kit, scenery: Model, reach: Vector3, light: boolean): BufferGeometry {
  const form = (name: string, ...forms: string[]) => { const f = forms.find((x) => scenery.meshes.has(`${name}.${x}`)); return f ? `${name}.${f}` : name; }, forms = light ? ["tiny", "light"] : kit.quality === "high" ? [] : ["mid"];
  const at = (x: number, y: number, z: number, yaw: number, size: [number, number, number]) => new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(0, yaw, 0)), new Vector3(...size));
  const leafy = (tone: number, low: number) => (h: number): Dye => { const k = mix(low, 1.12, clamp(h * 1.15)) * tone; return [k, k, k * 0.96]; };
  const crown = form("crown", ...(light ? ["light"] : forms)), far = Math.hypot(reach.x, reach.z), yaw = Math.atan2(-reach.z, reach.x), copies: Copy[] = [
    { name: crown, matrix: at(-0.25, 0.75, 0, 0.6, [0.86, 0.82, 0.86]), dye: leafy(1, 0.58), sway: () => 0.22 },
    { name: crown, matrix: at(-0.1, 1.55, 0.25, 2.5, [0.58, 0.60, 0.58]), dye: leafy(1.05, 0.8), sway: () => 0.3 },
    { name: form("arm", ...forms), matrix: at(0, reach.y + 0.02, 0, yaw, [far / 5, 0.9, 0.9]), dye: () => [0.84, 0.9, 1.04] },
  ];
  for (const [t, size] of [[0.5, 0.34], [0.8, 0.22]]) copies.push({ name: form("leaves", ...(light ? ["tiny"] : [])), matrix: at(reach.x * t, reach.y + 0.36 + size, reach.z * t, t * 9, [size, size * 0.9, size]), dye: leafy(1, 0.66), sway: () => 0.2 });
  return sew(scenery, copies.map((c) => ({ ...c, round: /\.(light|tiny)/.test(c.name) })));
}

type Tree = { at: Object3D; trunk: Object3D; top: Object3D; log: Object3D; ids: { stump: number; trunk: number; log: number }; heading: number; foot: number; standing: boolean; lying: boolean; grown: number; sunk: number; bitten: number; hit: boolean };

export { CAGE };
export function createDen(kit: Kit): Part {
  const root = new Group(); let build: Den | null = null;

  function make({ level }: Setup, scenery: Model, toys: Model, dam: Model) {
    const { center, first } = level.arena!, middle = new Vector3(center.x, 0, -center.z), skins = [woodSkin(kit, dam), standingSkin(kit, scenery, true), finish(new MeshLambertMaterial({ color: 0xfff2b8, transparent: true, opacity: 0.8, depthWrite: false }), { kind: "felt", rim: 1.4 })];
    // ---- wood: everything from the dam file in one batch
    const moulds = [...dam.meshes].map(([name, m]) => [name, withBites(m.geometry, name)] as const), sum = (f: (g: BufferGeometry) => number) => moulds.reduce((s, [, g]) => s + f(g), 0), chipCount = kit.quality === "low" ? 8 : 14;
    const wood = new BatchedMesh(TREES * 3 + THIRDS.length + 4 + chipCount, sum((g) => g.attributes.position.count), sum((g) => g.index!.count), skins[0]), forms = new Map<string, number>(), dye = new Color(0, 1, 0); wood.sortObjects = false; wood.frustumCulled = false;
    for (const [name, g] of moulds) { forms.set(name, wood.addGeometry(g)); g.dispose(); }
    const copy = (name: string): number => { const id = wood.addInstance(forms.get(name)!); wood.setColorAt(id, dye); return id; }, put = (id: number, o: Object3D) => { o.updateWorldMatrix(true, false); wood.setMatrixAt(id, o.matrixWorld); }, bite = (id: number, k: number, solid: boolean) => wood.setColorAt(id, dye.setRGB(k, solid ? 1 : 0, 0)), show = (id: number, on: boolean) => wood.setVisibleAt(id, on);
    // ---- trees
    const knot = level.vines.find((v) => v.id === first)!.anchor, height = (heading: number) => clamp(kit.height(center.x + Math.sin(heading) * TREE, center.z + Math.cos(heading) * TREE), 0, 0.35);
    const trees: Tree[] = Array.from({ length: TREES }, (_, i) => {
      const heading = headingOf(i), foot = height(heading), at = new Object3D(), trunk = new Object3D(), top = new Object3D(), log = new Object3D(); at.position.set(middle.x + Math.sin(heading) * TREE, foot, middle.z - Math.cos(heading) * TREE);
      // +x of a tree looks at the dam.
      at.rotation.y = turn(heading) + Math.PI / 2; at.add(trunk, top, log); trunk.rotation.order = "ZXY";
      return { at, trunk, top, log, ids: { stump: copy("stump"), trunk: copy("log"), log: copy("log") }, heading, foot, standing: true, lying: false, grown: 1, sunk: 1, bitten: 0, hit: false };
    });
    const t0 = trees[0], reach = new Vector3(knot.x, knot.y, -knot.z); t0.at.updateMatrixWorld(); t0.at.worldToLocal(reach); reach.y -= CUT + LONG * TALL;
    const tops = [false, true].map((light) => { const m = new InstancedMesh(topOf(kit, scenery, reach, light), skins[1], TREES); m.frustumCulled = false; return m; });
    // ---- dam and cage
    const stand = (o: Object3D, x: number, y: number, z: number, yaw = 0) => { o.position.set(middle.x + x, y, middle.z + z); o.rotation.y = yaw; return o; };
    const piles = THIRDS.map((heading) => ({ id: copy("pile"), o: stand(new Object3D(), 0, 0, 0, turn(heading)), heading, broken: 0, was: true })), tub = copy("tub"), lid = { id: copy("lid"), o: stand(new Object3D(), 0, LID, 0), off: 0 }, cage = { id: copy("cage"), o: stand(new Object3D(), CAGE.x, CAGE.y, -CAGE.z), shake: 0 }, door = { id: copy("door"), o: new Object3D(), open: 0 };
    put(tub, stand(new Object3D(), 0, 0, 0)); door.o.position.set(-0.26, 0.23, 0.40); cage.o.add(door.o);
    const chips = createChips(chipCount, () => copy("chip"), put, show);
    const hint = new Mesh(toys.geometry("peel"), skins[2]); hint.renderOrder = 3; hint.visible = false; hint.frustumCulled = false;
    const all = new Group(); all.add(wood, ...tops, hint); throwsShade(wood); throwsShade(tops[0]); root.add(all);
    return { all, wood, tops, skins, middle, trees, piles, lid, cage, door, chips, hint, put, bite, show, fresh: true };
  }
  type Den = ReturnType<typeof make>;

  function moveTree(b: Den, i: number, f: Moment, busy: number): void {
    const t = b.trees[i], { boss } = f.state, { dt, time } = f, standing = boss ? boss.parts[PART.tree + i].on : true, lying = boss ? boss.parts[PART.log + i].on : false, calm = kit.reducedMotion ? 0.35 : 1;
    if (b.fresh) { t.standing = standing; t.lying = lying; t.grown = standing ? 1 : 0; t.sunk = lying ? 0 : 1; t.bitten = standing ? 0 : 1; }
    if (standing && !t.standing) { t.grown = 0; t.bitten = 0; t.hit = false; } t.standing = standing; t.lying = lying;
    if (standing) t.grown = Math.min(1, t.grown + dt / TIME.grow); t.sunk = lying ? 0 : Math.min(1, t.sunk + dt / TIME.sink);
    const chewed = i === busy && boss!.mode === "chew", falls = !standing && !lying && boss?.mode === "crack" && i === busy ? clamp(boss.modeTime / TIME.crack) : -1;
    if (chewed) t.bitten = Math.max(t.bitten, 1 - Math.exp(-1.3 * boss!.modeTime)); else if (!standing) t.bitten = 1;

    // The stump stays. A new trunk grows out of it, over the old bite.
    const fresh = standing ? t.grown : 0, up = smooth(0, 0.7, fresh), pop = smooth(0.45, 1, fresh) * (1 + 0.22 * Math.sin(Math.PI * smooth(0.45, 1, fresh))), whole = standing && fresh > 0.02;
    b.put(t.ids.stump, t.at); b.bite(t.ids.stump, t.bitten, false); b.bite(t.ids.trunk, t.bitten, falls >= 0); b.show(t.ids.trunk, whole || falls >= 0);
    const { trunk, top, log } = t; let crown = 0;
    if (whole) {
      const shake = (chewed ? 0.012 + 0.016 * t.bitten : i === busy ? 0.006 : 0) * calm;
      trunk.position.set(0, CUT, 0); trunk.rotation.set(shake * Math.sin(time * 27 + 1), 0, shake * Math.sin(time * 33)); trunk.scale.set(1, TALL * (0.04 + 0.96 * up), 1); crown = pop;
    } else if (falls >= 0) {
      // It leans back a little, then the weight takes it, and it bounces once on the water.
      const down = clamp((falls - 0.12) / 0.7), lean = falls < 0.12 ? -0.03 * Math.sin((falls / 0.12) * Math.PI) : down ** 2.3 * (Math.PI / 2), bounce = falls > 0.82 ? 0.07 * Math.sin(((falls - 0.82) / 0.18) * Math.PI) : 0, slide = smooth(0.1, 0.82, falls);
      trunk.position.set((TREE - ROOT) * slide, mix(CUT, WET - t.foot, slide ** 1.5), 0); trunk.rotation.set(0, 0, -(lean - bounce)); trunk.scale.set(1, mix(TALL, LYING, slide), 1); crown = 1 - smooth(0.8, 1, falls);
      if (down >= 1 && !t.hit) { t.hit = true; splash(t, b.middle); }
    }
    if (whole || falls >= 0) b.put(t.ids.trunk, trunk);
    top.position.set(0, LONG, 0); trunk.add(top); top.scale.set(Math.max(0.001, crown), Math.max(0.001, crown) / trunk.scale.y, Math.max(0.001, crown)); if (falls > 0.5) top.scale.y *= 1 - 0.5 * smooth(0.5, 0.9, falls);
    top.updateWorldMatrix(true, false); for (const m of b.tops) m.setMatrixAt(i, top.matrixWorld);

    const afloat = t.sunk < 1; b.show(t.ids.log, afloat); if (!afloat) return;
    b.bite(t.ids.log, 1, true); const swim = lying ? 0.012 * Math.sin(time * 1.7 + i * 2) * calm : 0;
    // The upper end is thinner. A small slope makes the top of the log level, where the peel lies and he runs.
    log.position.set(TREE - ROOT, WET - t.foot + swim - 1.1 * t.sunk * t.sunk, 0); log.rotation.set(0, 0, -Math.PI / 2 + 0.015); log.scale.set(1, LYING, 1); b.put(t.ids.log, log);
    if (lying) for (const far of [5.4, 3.6, 2.1]) kit.shadeUnder(spot(t.heading, far, 0.2, b.middle), 0.75, 0.8);
  }
  const place: Vec3 = { x: 0, y: 0, z: 0 };
  function spot(heading: number, far: number, y: number, middle: Vector3): Vec3 { place.x = middle.x + Math.sin(heading) * far; place.y = y; place.z = -middle.z + Math.cos(heading) * far; return place; }
  function splash(t: Tree, middle: Vector3): void {
    for (const far of [5.6, 3.6, 1.8]) { const p = spot(t.heading, far, 0.25, middle); kit.ripple(p.x, p.z, 0.9); kit.burst("drop", p, 5); }
    kit.burst("leaf", spot(t.heading, 1.6, 1, middle), 16); kit.burst("cotton", spot(t.heading, 2.4, 0.8, middle), 6);
  }

  function moveDam(b: Den, { state: { boss }, dt, time }: Moment): void {
    const { piles, lid, cage, door, middle } = b, calm = kit.reducedMotion ? 0.3 : 1;
    piles.forEach((p, i) => {
      const whole = boss ? boss.parts[PART.dam + i].on : true; if (b.fresh) p.broken = whole ? 0 : 1;
      if (p.was && !whole && !b.fresh) { kit.burst("cotton", spot(p.heading, 1.5, 0.6, middle), 12); kit.burst("drop", spot(p.heading, 1.8, 0.2, middle), 14); kit.ripple(place.x, place.z, 1.2); } p.was = whole;
      p.broken = whole ? 0 : Math.min(1, p.broken + dt / TIME.ruin); const k = p.broken; b.show(p.id, k < 1); if (k >= 1) return;
      // It hops, tips outward and goes down.
      const out = 1.2 * smooth(0, 0.8, k), y = 0.9 * Math.sin(Math.min(1, k * 1.9) * Math.PI) * (k < 0.53 ? 1 : 0) - 1.9 * smooth(0.45, 1, k); p.o.position.set(middle.x + Math.sin(p.heading) * out, y * calm - (1 - calm) * k, middle.z - Math.cos(p.heading) * out); p.o.rotation.set(0.7 * smooth(0, 1, k), turn(p.heading), 0, "YXZ"); b.put(p.id, p.o);
    });
    // The lid: he stands on it, and falls through when he slips.
    const hole = boss?.mode === "dizzy" || boss?.mode === "bow", way = 1 - Math.exp(-(hole ? 13 : 6) * dt); lid.off = b.fresh ? +hole : lid.off + ((hole ? 1 : 0) - lid.off) * way; const k = lid.off;
    lid.o.position.set(middle.x + 1.12 * k, LID + 0.9 * Math.sin(k * Math.PI) * calm - 0.42 * k, middle.z - 0.35 * k); lid.o.rotation.set(0, 0.3 * k, -1.15 * k); b.put(lid.id, lid.o);
    const laugh = boss?.mode === "laugh" ? 0.05 : hole && boss!.modeTime < 0.5 ? 0.12 * (1 - boss!.modeTime * 2) : 0; cage.shake += (laugh - cage.shake) * (1 - Math.exp(-12 * dt)); cage.o.rotation.z = cage.shake * Math.sin(time * 24) * calm; b.put(cage.id, cage.o);
    const open = boss && !boss.parts[PART.tiny].on ? 1 : 0; door.open = b.fresh ? open : door.open + (open - door.open) * (1 - Math.exp(-5 * dt)); door.o.rotation.y = -2.1 * door.open; b.put(door.id, door.o);
  }

  type Moment = Pick<Frame, "dt" | "time" | "state">;
  function pose(b: Den, f: Moment): void { const busy = busyTree(f.state); for (let i = 0; i < TREES; i++) moveTree(b, i, f, busy); moveDam(b, f); for (const m of b.tops) m.instanceMatrix.needsUpdate = true; }

  return {
    root,
    async prepare(setup) {
      const [scenery, toys, dam] = await Promise.all(["scenery", "toys", "dam"].map((name) => kit.loadModel(`models/world/${name}`))); build = make(setup, scenery, toys, dam);
      // The shade on the ground is painted once, before the first frame, so everything has to stand in its place by then.
      pose(build, { dt: 0, time: 0, state: { boss: null, level: setup.level } as unknown as Frame["state"] });
    },
    frame(f) {
      const b = build; if (!b) return; const eye = f.camera.position, far = Math.hypot(eye.x - b.middle.x, eye.z - b.middle.z); b.all.visible = far < SEEN; if (!b.all.visible) return;
      const { boss } = f.state, busy = busyTree(f.state); pose(b, f); const light = far > LIGHT; b.tops[0].visible = !light; b.tops[1].visible = light; 
      const biting = boss && busy >= 0 && boss.mode === "chew" ? b.trees[busy] : null; b.chips.frame(f.dt, biting && spot(biting.heading, TREE, biting.foot + CUT, b.middle));
      const ghost = boss?.parts[PART.hint]; b.hint.visible = !!ghost?.on; if (ghost?.on) { b.hint.position.set(ghost.pos.x, ghost.pos.y + 0.08, -ghost.pos.z); b.hint.scale.setScalar(2 * (1 + (kit.reducedMotion ? 0 : 0.08) * Math.sin(f.time * 5))); }
      b.fresh = false;
    },
    /** Every motion here follows from the state. Only a restart must not look like a fall. */
    event(e) { if (build && e.type === "restart") build.fresh = true; },
    clear() { const b = build; if (!b) return; build = null; b.wood.dispose(); for (const m of b.tops) { m.geometry.dispose(); m.dispose(); } for (const s of b.skins) s.dispose(); root.clear(); },
  };
}
