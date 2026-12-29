/**
 * All things of the world that are not ground, water, sky or a monkey.
 *   land.ts    what stands: trees, houses, plants. One draw call per slab of land.
 *   vines.ts   all vines in one call.   hosts.ts   the trees that hold them.
 *   rig.ts     toys with loose parts, all in one call.   movers.ts hazards   yard.ts farm and parked toys   convoy.ts jeeps on the road beside the river   fruit.ts bananas
 *   river.ts   bridges, mill, rails of the drifting vines, with drivers.ts for the jeeps. Only loaded at the rivers.   beam.ts   light of the lighthouse, from the oceans on
 *   rushden.ts the place of the beaver. A part of its own, only for his level (`makeDen` in ../parts.ts).
 * The models come from art/world.
 */
import { Group, Matrix4, Mesh, type MeshLambertMaterial } from "three";
import { chapterOf } from "../../sim/rush/chapters.ts";
import { toView, type Kit, type Model } from "../kit.ts";
import type { Setup, Things } from "../parts.ts";
import { createBeam } from "./beam.ts";
import { convoyOf, createConvoy } from "./convoy.ts";
import { AIR, createFruit, LOOT } from "./fruit.ts";
import { createLand } from "./land.ts";
import { createMovers } from "./movers.ts";
import { createToybox } from "./rig.ts";
import { createRushToys } from "./rushtoys.ts";
import { sew } from "./sew.ts";
import { movingSkin, standingSkin, vineSkin } from "./skin.ts";
import type { River } from "./river.ts";
type Gadgets = ReturnType<typeof import("./gadgets/index.ts").createGadgets>;
type Ropes = ReturnType<typeof import("./rushriver.ts").createRushRiver>; type Fire = ReturnType<typeof import("./rushvolcano.ts").createRushVolcano>;
import type { createRushOcean } from "./rushocean.ts";
import { GRIP, createVines, dressOf } from "./vines.ts";
import { createFlags } from "./flags.ts";
import { createPrize } from "./prize.ts";
import { floors } from "../floors.ts";
import { createYard } from "./yard.ts";

/** Distance where toys change to their light form. */
const FINE = { low: 8, middle: 12, high: 16 };
/** Lighthouse and planet: seen from everywhere, so each is a mesh of its own. */
function landmark(model: Model, name: string, skin: MeshLambertMaterial): Mesh { const m = new Mesh(sew(model, [{ name, matrix: new Matrix4() }]), skin); m.frustumCulled = false; return m; }

/** Copies in the box of toys: 20 for a hazard with its thrower, 10 for a toy in a yard, then the fruit. */
const copies = (setup: Setup, { level, placements } = setup): number => convoyOf(setup) * 12 + level.hazards.length * 20 + (placements.filter((p) => p.kind === "vehicle").length + level.blockers.length * 2) * 10 + level.vines.reduce((s, v) => s + (v.bunch ?? 1), 0) + level.hazards.reduce((s, h) => s + (h.cargo ?? 0), 0) + 10 + (level.trail ? AIR + LOOT : 0);

/** The light turns only where the evening has come: at the oceans and the volcano. */
function beacon({ level: { place } }: Setup, lighthouse: Mesh) { if (place !== "ocean" && place !== "volcano") return null; const beam = createBeam(); lighthouse.add(beam.root); return beam; }

export function createThings(kit: Kit): Things {
  const root = new Group(); let build: (ReturnType<typeof make> & { gadgets?: Gadgets; river?: River; ropes?: Ropes; sea?: ReturnType<typeof createRushOcean>; fire?: Fire }) | null = null;
  function make(setup: Setup, scenery: Model, toys: Model) {
    const chapter = chapterOf(setup.level.id);
    const standing = standingSkin(kit, scenery), moving = movingSkin(kit, toys), cord = vineSkin(kit, toys, GRIP, dressOf(setup.level)), land = chapter ? null : createLand(kit, scenery, standing, setup), vines = createVines(kit, toys, cord, setup), box = createToybox(toys, moving, copies(setup), FINE[kit.quality]);
    const movers = chapter ? null : createMovers(kit, box, setup), yard = chapter ? null : createYard(kit, box, setup), fruit = createFruit(box, vines, setup), simple = kit.quality === "high" ? "" : ".light", lighthouse = landmark(scenery, `lighthouse${simple}`, standing), planet = landmark(scenery, `planet${simple}`, standing);
    const convoy = chapter ? null : createConvoy(kit, box, setup);
    toView(setup.lighthouse, lighthouse.position); lighthouse.name = "lighthouse"; lighthouse.scale.setScalar(setup.lighthouse.size / 11); lighthouse.rotation.y = 0.4; const prize = createPrize(kit), flags = setup.level.course?.flags.length ? createFlags(kit, setup) : null, rushToys = setup.level.hazards.some((h) => h.rolls) || setup.level.course?.pads.length ? createRushToys(kit, scenery, setup) : null; if (rushToys) root.add(rushToys.root); if (flags) root.add(...flags.roots); root.add(vines.root, box.mesh, prize.root);
    if (land) root.add(land.root, lighthouse);
    if (!chapter || chapter === "comet") root.add(planet);
    return { setup, land, vines, box, movers, yard, convoy, fruit, prize, flags, rushToys, planet, lighthouse, beam: chapter ? null : beacon(setup, lighthouse), skins: [standing, moving, cord] };
  }
  return {
    root,
    async prepare(setup) {
      const chapter = chapterOf(setup.level.id);
      const { place: here } = setup.level, course = !chapter && setup.level.course, sea = here === "ocean" && course && !setup.level.boss ? Promise.all([import("./rushocean.ts"), kit.loadModel("models/world/ocean"), kit.loadModel("models/world/surf")]) : null;
      const ropes = course && course.river, roped = !!ropes && (here === "river" || ropes.slides.length + ropes.zips.length + ropes.falls.length > 0), fire = here === "volcano" && course ? import("./rushvolcano.ts") : null, river = roped || (!chapter && here === "river") ? Promise.all([import("./river.ts"), kit.loadModel("models/world/river"), import("./rushriver.ts")]) : null, [scenery, toys] = await Promise.all([kit.loadModel("models/world/scenery"), kit.loadModel("models/world/toys")]); build = make(setup, scenery, toys);
      if (setup.level.course?.gadgets) root.add((build.gadgets = (await import("./gadgets/index.ts")).createGadgets(kit, setup.level)).root);
      if (river) { const [{ createRiver }, model, { createRushRiver }] = await river; if (roped) root.add(...(build.ropes = createRushRiver(kit, model, setup)).roots); if (here === "river") { build.river = createRiver(kit, model, build.box, setup); root.add(build.river.root); } }
      if (fire) root.add(...(build.fire = (await fire).createRushVolcano(kit, toys, setup)).roots);
      if (sea) { const [{ createRushOcean }, water, surf] = await sea; build.sea = createRushOcean(kit, water, surf, scenery, setup); root.add(build.sea.root); }
    },
    frame(f) {
      const b = build; if (!b) return;
      b.gadgets?.frame(f); b.convoy?.frame(f);
      b.land?.frame(f.camera); b.vines.frame(f); b.movers?.frame(f); b.yard?.frame(f); b.fruit.frame(f); b.prize.frame(f); b.flags?.frame(f); b.rushToys?.frame(f); b.river?.frame(f); b.ropes?.frame(f); b.sea?.frame(f); b.fire?.frame(f); b.beam?.frame(f.time); b.box.flush(f.camera.position);
      // On a long way over the sea the lighthouse stands far ahead on the left, over from the sun, until he comes to the place where it really is.
      if (b.land && b.setup.level.sections && b.setup.level.place === "ocean") { const { x, z } = b.setup.lighthouse, eye = f.camera.position, near = -eye.z + 88, t = Math.min(1, Math.max(0, (near - z + 60) / 60)); b.lighthouse.position.z = -Math.min(z, near); b.lighthouse.position.x = eye.x - 34 + (x - eye.x + 34) * t; if (b.beam) b.beam.root.visible = t > 0.5; b.lighthouse.position.y = b.setup.lighthouse.y * t - 0.6 * (1 - t); }
      // The planet turns slowly. When he is lost, it beats like a heart above the right way.
      toView(f.planet, b.planet.position); b.planet.position.y -= floors.shift(b.setup.level, f.planet.z); b.planet.rotation.set(0.25, 0.35 * Math.sin(f.time * 0.12), 0.1); const lost = f.state.hint === null ? 0 : 0.09 * Math.sin(f.time * 5) + 0.07; b.planet.scale.setScalar(b.setup.planet.size * (1 + lost));
    },
    /** Almost nothing to do: every motion here follows from the state, also after a restart. */
    event(e, state) { build?.gadgets?.event(e, state); build?.sea?.event(e, state); },
    clear() { const b = build; if (!b) return; build = null; b.gadgets?.clear(); b.land?.clear(); b.prize.clear(); b.flags?.clear(); b.rushToys?.clear(); b.vines.clear(); b.box.clear(); b.river?.clear(); b.ropes?.clear(); b.sea?.clear(); b.fire?.clear(); b.beam?.clear(); b.lighthouse.geometry.dispose(); b.planet.geometry.dispose(); for (const s of b.skins) s.dispose(); root.clear(); },
  };
}
