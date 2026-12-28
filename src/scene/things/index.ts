/**
 * All things of the world that are not ground, water, sky or a monkey.
 *   land.ts    what stands: trees, houses, plants. One draw call per slab of land.
 *   vines.ts   all vines in one call.   hosts.ts   the trees that hold them.
 *   rig.ts     toys with loose parts, all in one call.   movers.ts hazards   yard.ts farm and parked toys   fruit.ts bananas and peels
 * The models come from art/world.
 */
import { Group, Matrix4, Mesh, type MeshLambertMaterial } from "three";
import { toView, type Kit, type Model } from "../kit.ts";
import type { Setup, Things } from "../parts.ts";
import { createFruit } from "./fruit.ts";
import { createLand } from "./land.ts";
import { createMovers } from "./movers.ts";
import { createToybox } from "./rig.ts";
import { sew } from "./sew.ts";
import { movingSkin, standingSkin, vineSkin } from "./skin.ts";
import { GRIP, createVines } from "./vines.ts";
import { createYard } from "./yard.ts";

/** Distance where toys change to their light form. */
const FINE = { low: 8, middle: 12, high: 16 };
/** Lighthouse and planet: seen from everywhere, so each is a mesh of its own. */
function landmark(model: Model, name: string, skin: MeshLambertMaterial): Mesh { const m = new Mesh(sew(model, [{ name, matrix: new Matrix4() }]), skin); m.frustumCulled = false; return m; }

/** Copies in the box of toys: 20 for a hazard with its thrower, 10 for a toy in a yard, then the fruit. */
const copies = ({ level, placements }: Setup): number => level.hazards.length * 20 + (placements.filter((p) => p.kind === "vehicle").length + level.blockers.length * 2) * 10 + level.vines.reduce((s, v) => s + (v.bunch ?? 1), 0) + 8;

export function createThings(kit: Kit): Things {
  const root = new Group(); let build: ReturnType<typeof make> | null = null;
  function make(setup: Setup, scenery: Model, toys: Model) {
    const standing = standingSkin(kit, scenery), moving = movingSkin(kit, toys), cord = vineSkin(kit, toys, GRIP), land = createLand(kit, scenery, standing, setup), vines = createVines(kit, toys, cord, setup), box = createToybox(toys, moving, copies(setup), FINE[kit.quality]);
    const movers = createMovers(kit, box, setup), yard = createYard(kit, box, setup), fruit = createFruit(box, vines, setup), simple = kit.quality === "high" ? "" : ".light", lighthouse = landmark(scenery, `lighthouse${simple}`, standing), planet = landmark(scenery, `planet${simple}`, standing);
    toView(setup.lighthouse, lighthouse.position); lighthouse.scale.setScalar(setup.lighthouse.size / 11); lighthouse.rotation.y = 0.4; root.add(land.root, vines.root, box.mesh, lighthouse, planet);
    return { setup, land, vines, box, movers, yard, fruit, planet, lighthouse, skins: [standing, moving, cord] };
  }
  return {
    root,
    async prepare(setup) { const [scenery, toys] = await Promise.all([kit.loadModel("models/world/scenery"), kit.loadModel("models/world/toys")]); build = make(setup, scenery, toys); },
    frame(f) {
      const b = build; if (!b) return;
      b.land.frame(f.camera); b.vines.frame(f); b.movers.frame(f); b.yard.frame(f); b.fruit.frame(f); b.box.flush(f.camera.position);
      // The planet turns slowly. When he is lost, it beats like a heart above the right way.
      toView(f.planet, b.planet.position); b.planet.rotation.set(0.25, 0.35 * Math.sin(f.time * 0.12), 0.1); const lost = f.state.hint === null ? 0 : 0.09 * Math.sin(f.time * 5) + 0.07; b.planet.scale.setScalar(b.setup.planet.size * (1 + lost));
    },
    /** Nothing to do: every motion here follows from the state, also after a restart. */
    event() {},
    clear() { const b = build; if (!b) return; build = null; b.land.clear(); b.vines.clear(); b.box.clear(); b.lighthouse.geometry.dispose(); b.planet.geometry.dispose(); for (const s of b.skins) s.dispose(); root.clear(); },
  };
}
