/** Simple soft shapes in the places of cast and things: for tests of the world alone, and while a file is missing. */
import { BufferGeometry, CapsuleGeometry, Color, CylinderGeometry, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, Quaternion, SphereGeometry, Vector3, type Object3D } from "three";
import { HAND } from "../sim/index.ts";
import { finish, throwsShade, toView, turn, type Kind, type Kit } from "./kit.ts";
import type { Cast, Placement, Things } from "./parts.ts";
import { balls, stuffed } from "./soft.ts";

const skin = (color: number, kind: Kind, rim = 1) => finish(new MeshLambertMaterial({ color }), { kind, rim });
const empty = (root: Object3D) => { root.traverse((o) => { const m = o as Mesh; m.geometry?.dispose(); if (m.material) (m.material as MeshLambertMaterial).dispose(); }); root.clear(); };

function monkey(color: number, pale: number): Group {
  const g = new Group(), fur = skin(color, "plush", 1.3), tan = skin(pale, "plush"), add = (field: ReturnType<typeof balls>, lo: number[], hi: number[], n: number, m: MeshLambertMaterial) => g.add(new Mesh(stuffed(field, lo, hi, n), m));
  add(balls([[0, 0.28, 0, 0.235], [0, 0.18, 0, 0.2], [0, -0.05, 0, 0.17], [0, -0.17, 0.02, 0.19], [-0.2, 0.32, 0, 0.09], [0.2, 0.32, 0, 0.09], [-0.12, -0.3, 0, 0.09], [0.12, -0.3, 0, 0.09], [-0.14, -0.4, 0.04, 0.075], [0.14, -0.4, 0.04, 0.075], [-0.15, 0.12, 0, 0.08], [-0.17, 0.3, 0.02, 0.075], [-0.18, 0.46, 0, 0.07], [-0.17, 0.6, 0, 0.065], [0.18, 0.02, 0.03, 0.075], [0.26, -0.06, 0.09, 0.065], [0.3, 0, 0.17, 0.06]], 0.1), [-0.5, -0.6, -0.4], [0.5, 0.8, 0.4], 44, fur);
  add(balls([[-0.16, 0.72, 0, 0.085], [0.3, 0.05, 0.22, 0.075], [-0.15, -0.46, 0.08, 0.08], [0.15, -0.46, 0.08, 0.08], [0, 0.26, 0.13, 0.15], [0, -0.1, 0.09, 0.13]], 0.03), [-0.4, -0.6, -0.2], [0.45, 0.85, 0.4], 40, tan);
  add((x, y, z) => { const t = Math.min(1, Math.max(0, (0.1 - y) / 0.55)), cx = 0.18 * Math.sin(t * 4), cz = -0.18 - 0.16 * Math.sin(t * 3.1); return Math.hypot(x - cx, z - cz, y - Math.min(0.1, Math.max(-0.45, y))) - 0.045; }, [-0.3, -0.55, -0.5], [0.35, 0.2, 0], 34, fur);
  throwsShade(g, true); return g;
}

export function standInCast(_kit: Kit): Cast {
  const root = new Group(), middle = new Vector3(), hero = new Group(), queen = new Group(), friends = new Group();
  return {
    root,
    async prepare({ level }) {
      hero.add(monkey(0x8a4a22, 0xe8c49a)); queen.add(monkey(0xe8709c, 0xffd24a)); queen.scale.setScalar(1.25);
      [0xb5702f, 0x7a6552, 0x4f2e1c, 0xc4632a].forEach((c, i) => { const f = monkey(c, 0xe8c49a); toView({ x: level.goal.x + (i - 1.5) * 1.1, y: level.goal.y + 0.5, z: level.goal.z + (i % 2) }, f.position); friends.add(f); });
      root.add(hero, queen, friends);
    },
    frame({ state: s, time }) {
      const { pos, vine, swing, heading } = s.monkey, on = vine !== null && s.phase !== "fly";
      toView(pos, hero.position); hero.rotation.set(0, turn(heading), 0); hero.rotateX(on ? swing : -0.25); if (on) hero.translateY(-HAND);
      middle.copy(hero.position); toView(s.queen.pos, queen.position); queen.position.y += Math.sin(time * 1.6) * 0.1; queen.rotation.y = 0.5;
    },
    event() {}, clear() { empty(root); hero.clear(); queen.clear(); friends.clear(); }, body: (out) => out.copy(middle),
  };
}

export function standInThings(kit: Kit): Things {
  const root = new Group(), m = new Matrix4(), q = new Quaternion(), up = new Vector3(0, 1, 0), p = new Vector3(), s = new Vector3(), from = new Vector3(), to = new Vector3(); let vines: InstancedMesh, trucks: Group[] = [], planet: Group;
  const many = (list: Placement[], g: BufferGeometry, skinned: MeshLambertMaterial, lift: number, still: boolean) => {
    if (!list.length) return; const mesh = new InstancedMesh(g, skinned, list.length), c = new Color();
    list.forEach((o, i) => { m.compose(p.set(o.x, o.y + lift * o.size, -o.z), q.setFromAxisAngle(up, turn(o.yaw)), s.setScalar(o.size)); mesh.setMatrixAt(i, m); mesh.setColorAt(i, c.setHSL(0, 0, 0.75 + o.mix * 0.25)); });
    if (still) throwsShade(mesh); root.add(mesh);
  };
  const crown = (list: number[][]) => stuffed(balls(list, 0.7), [-2.4, 1.2, -2.4], [2.4, 6.4, 2.4], 22);
  return {
    root,
    async prepare({ level, placements, lighthouse, planet: ball }) {
      const of = (k: Placement["kind"]) => placements.filter((x) => x.kind === k), green = 0x5da83a;
      for (const [kind, list] of [["treeRound", [[0, 3.6, 0, 1.3], [0.9, 3.1, 0.3, 0.9], [-0.9, 3.2, -0.2, 1]]], ["treeWide", [[0, 3.2, 0, 1.1], [1.3, 2.9, 0, 0.95], [-1.3, 3, 0.2, 1], [0.2, 3.9, 0, 0.9]]], ["treeTall", [[0, 3.1, 0, 1], [0, 4.2, 0, 1.05], [0.1, 5.2, 0, 0.75]]]] as const) {
        many(of(kind), crown(list as unknown as number[][]), skin(green, "plush", 0.5), 0, true); many(of(kind), new CylinderGeometry(0.28, 0.42, 2.6, 9).translate(0, 1.1, 0), skin(0x8a5a34, "fabric", 0.5), 0, true);
      }
      many(of("tuft"), new IcosahedronGeometry(0.2, 1).scale(1, 1.3, 1), skin(0x74b94a, "felt"), 0.1, false); many(of("flower"), new IcosahedronGeometry(0.13, 1), skin(0xf27aa2, "felt"), 0.3, false); many(of("stone"), new IcosahedronGeometry(0.32, 2).scale(1.3, 0.8, 1), skin(0xb9b4ae, "fabric"), 0.1, false);
      many(of("reed"), new CapsuleGeometry(0.04, 0.9, 3, 6), skin(0x6aa24a, "felt"), 0.4, false); many(of("bush"), new IcosahedronGeometry(0.6, 2), skin(green, "plush"), 0.2, true); many(of("hay"), new CylinderGeometry(0.5, 0.5, 0.9, 14), skin(0xe3bb57, "fabric"), 0.4, true); many(of("fence"), new CapsuleGeometry(0.08, 0.7, 3, 7), skin(0xd9b98c, "fabric"), 0.4, true);
      for (const b of level.blockers) { const g = new Mesh(new CapsuleGeometry(b.size.x / 2, b.size.y / 2, 6, 18), skin(b.kind === "bigTree" ? green : 0xc9503a, "fabric", 0.5)); g.position.set(b.pos.x, kit.height(b.pos.x, b.pos.z) + b.size.y / 2, -b.pos.z); throwsShade(g); root.add(g); }
      vines = new InstancedMesh(new CylinderGeometry(0.07, 0.08, 1, 8, 6), finish(new MeshLambertMaterial({ color: 0x4f9a35 }), { kind: "felt", near: "hero" }), level.vines.length); vines.frustumCulled = false; throwsShade(vines, true); root.add(vines);
      trucks = level.hazards.map(() => { const g = new Group(), body = new Mesh(new CapsuleGeometry(0.55, 1.1, 5, 14).rotateX(Math.PI / 2), skin(0xdf3b2a, "canvas")); body.position.y = 0.4; g.add(body); for (const [x, z] of [[-0.75, 0.8], [0.75, 0.8], [-0.75, -0.8], [0.75, -0.8]]) { const w = new Mesh(new CylinderGeometry(0.55, 0.55, 0.45, 18).rotateZ(Math.PI / 2), skin(0x2a2630, "rubber")); w.position.set(x, 0, z); g.add(w); } throwsShade(g, true); root.add(g); return g; });
      const light = new Group(); for (let i = 0; i < 6; i++) { const t = new Mesh(new CylinderGeometry(0.16 - i * 0.012, 0.172 - i * 0.012, 0.13, 20), skin(i % 2 ? 0xffffff : 0xf07f22, "fabric")); t.position.y = i * 0.13 + 0.065; light.add(t); } light.scale.setScalar(lighthouse.size); toView(lighthouse, light.position); root.add(light);
      planet = new Group(); planet.add(new Mesh(new SphereGeometry(0.5, 28, 18), skin(0x2f7fd8, "plush"))); planet.scale.setScalar(ball.size); root.add(planet);
    },
    frame({ state, planet: at }) {
      state.level.vines.forEach((v, i) => { toView(v.anchor, from); to.copy(from); to.y -= v.length + 0.3; if (state.monkey.vine === v.id && state.phase !== "fly") toView(state.monkey.pos, to); const l = from.distanceTo(to); p.copy(from).add(to).multiplyScalar(0.5); m.compose(p, q.setFromUnitVectors(up, from.clone().sub(to).normalize()), s.set(1, l, 1)); vines.setMatrixAt(i, m); }); vines.instanceMatrix.needsUpdate = true;
      state.hazards.forEach((h, i) => { const t = trucks[i], spec = state.level.hazards[i]; toView(h.pos, t.position); t.position.y += 0.5; t.rotation.y = turn(Math.atan2(spec.to.x - spec.from.x, spec.to.z - spec.from.z)); });
      toView(at, planet.position);
    },
    event() {}, clear() { empty(root); trucks = []; },
  };
}
