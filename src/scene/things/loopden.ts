/**
 * The place of Lu the loop: a quilted stage that swims in the middle of the ring, and over it the cage of Long arms on a rope between two masts.
 * What happens here follows from `boss.mode` and `boss.parts`, see src/sim/bosses/loop.ts. Lu, his stars, the butterfly, the ghost of the flying monkey and
 * Long arms are drawn by cast/, the old peel by fruit.ts. Only a level with this boss loads it. One draw call, and one for the pale peel.
 */
import { Group, Mesh, MeshLambertMaterial } from "three";
import { finish, throwsShade, type Kit, type Model } from "../kit.ts";
import type { Frame, Part, Setup } from "../parts.ts";
import { CAGE_LU } from "./cages.ts";
import { createToybox, type Rig } from "./rig.ts";
import { movingSkin } from "./skin.ts";

export { CAGE_LU };
/** art/world/river.py: the hook over the floor of the cage, the end of the arm of a mast, the length of a rope. */
const HOOK = 2.0, ARM = { out: 2.4, y: 7.7 }, ROPE = 8, HINGE = [-0.33, 0, 0.58] as const;
/** The ends of the rope lie so much higher than the hook. */
const RISE = 0.9, SEEN = 80;

export function createLoopDen(kit: Kit): Part {
  const root = new Group(); let build: ReturnType<typeof make> | null = null;

  function make({ level }: Setup, river: Model, toys: Model) {
    const { center } = level.arena!, skin = movingSkin(kit, river), box = createToybox(river, skin, 12, 99, { still: true }), put = (name: string, x: number, y: number, z: number): Rig => { const r = box.make(name); r.root.position.set(center.x + x, y, -center.z + z); return r; };
    const raft = put("raft", 0, 0, 0), cage = put("coop", CAGE_LU.x, CAGE_LU.y, -CAGE_LU.z), door = box.make("coopdoor"), mark = put("mark", 0, 0, 0); cage.root.add(door.root); door.root.position.set(...HINGE);
    // The masts stand on the banks, left and right of the ring. The rope sinks to the hook.
    const low = CAGE_LU.y + HOOK, high = low + RISE, size = high / ARM.y;
    for (const side of [-1, 1]) {
      let far = 8; while (far < 16 && kit.height(center.x + side * far, center.z) < 0.15) far += 0.2; far += 0.5;
      const mast = put("mast", side * far, 0, 0); mast.root.rotation.y = side < 0 ? 0 : Math.PI; mast.root.scale.setScalar(size); const reach = far - ARM.out * size, long = Math.hypot(reach, RISE), rope = put("line", (side * reach) / 2, (low + high) / 2, 0); rope.root.scale.x = long / ROPE; rope.root.rotation.z = Math.atan2(side * RISE, reach);
    }
    const pale = finish(new MeshLambertMaterial({ color: 0xfff2b8, transparent: true, opacity: 0.8, depthWrite: false }), { kind: "felt", rim: 1.4 }), hint = new Mesh(toys.geometry("peel"), pale); hint.renderOrder = 3; hint.visible = false; hint.frustumCulled = false;
    mark.show(false); throwsShade(box.mesh); const all = new Group(); all.add(box.mesh, hint); root.add(all); return { all, box, skin, pale, center, raft, cage, door, mark, hint, open: 0, shake: 0, shown: 0, fresh: true };
  }

  function pose(b: ReturnType<typeof make>, { dt, time, state: { boss } }: Pick<Frame, "dt" | "time" | "state">): void {
    const calm = kit.reducedMotion ? 0.3 : 1, part = (id: string) => boss?.parts.find((p) => p.id === id), friend = part("friend"), goal = part("goal"), hint = part("hint"), ease = (k: number) => (b.fresh ? 1 : 1 - Math.exp(-k * dt));
    b.raft.root.position.y = 0.012 * Math.sin(time * 1.3) * calm; b.raft.root.rotation.set(0.012 * Math.sin(time * 0.9) * calm, 0, 0.012 * Math.sin(time * 1.1 + 1) * calm);
    // The cage swings a little on its hook, and rattles when Lu laughs. The floor stays where Long arms sits.
    b.shake += ((boss?.mode === "laugh" ? 1 : 0) - b.shake) * ease(9); b.cage.root.rotation.set(0.012 * Math.sin(time * 1.4) * calm, 0, (0.018 * Math.sin(time * 1.1) + 0.02 * b.shake * Math.sin(time * 26)) * calm);
    b.open += ((friend && !friend.on ? 1 : 0) - b.open) * ease(5); b.door.root.rotation.y = -2.2 * b.open;
    // The mark breathes where he will stand next.
    b.shown += ((goal?.on ? 1 : 0) - b.shown) * ease(10); b.mark.show(b.shown > 0.02); if (goal?.on) { const middle = Math.hypot(goal.pos.x - b.center.x, goal.pos.z - b.center.z) < 0.5; b.mark.root.position.set(goal.pos.x, middle ? 0.16 : 0.2, -goal.pos.z); } b.mark.root.rotation.y = time * 0.7 * calm; b.mark.root.scale.setScalar(Math.max(0.001, b.shown * (1.6 + 0.1 * Math.sin(time * 6) * calm)));
    b.hint.visible = !!hint?.on && boss!.mode === "still"; if (hint) { b.hint.position.set(hint.pos.x, hint.pos.y, -hint.pos.z); b.hint.rotation.y = time * 1.2; b.hint.scale.setScalar(2.6 * (1 + 0.08 * Math.sin(time * 5) * calm)); }
  }
  return {
    root,
    async prepare(setup) {
      const [river, toys] = await Promise.all(["river", "toys"].map((name) => kit.loadModel(`models/world/${name}`))), b = (build = make(setup, river, toys));
      // The shade is painted once, before the first frame, so all stands in its place by then.
      pose(b, { dt: 0, time: 0, state: { boss: null } as unknown as Frame["state"] }); b.box.flush(b.box.mesh.position);
    },
    frame(f) { const b = build; if (!b) return; b.all.visible = Math.hypot(f.camera.position.x - b.center.x, f.camera.position.z + b.center.z) < SEEN; if (!b.all.visible) return; pose(b, f); b.fresh = false; b.box.flush(f.camera.position); },
    /** All motion follows from the state. After a restart nothing glides into its place. */
    event(e) { if (build && e.type === "restart") build.fresh = true; },
    clear() { const b = build; if (!b) return; build = null; b.box.clear(); b.skin.dispose(); b.pale.dispose(); root.clear(); },
  };
}
