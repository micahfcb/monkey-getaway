/** All vines in two draw calls, the near ones and a light form for the rest: cord, felt leaves, open and closed flowers. They hang, swing with him, bend, and lag behind. */
import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Euler, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Quaternion, Vector3, type MeshLambertMaterial } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { throwsShade, toView, type Kit, type Model } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { busyTree } from "./ring.ts";
import { anchorAt } from "../../sim/index.ts";
import { clamp } from "../random.ts";

/** Where the hand holds in the model. The rules may stretch it. */
export const GRIP = 4.3;
const CORDS = 11, SEEN = { low: 32, middle: 40, high: 46 }, FINE = { low: 14, middle: 18, high: 24 }, DOWN = new Vector3(0, -1, 0);
/** Seconds that a vine takes to fall into the water, that it waits for its branch, and that it takes to grow again. */
const FALL = 1.2, WAIT = 0.5, GROW = 0.6;
/** Height, side (angle around the cord), size. Nothing sits where the hand holds, and no flower below it, because that one would cover his hip. */
const LEAVES = [[0.35, 0.4, 1.1], [0.8, 3.4, 1], [1.3, 5.6, 0.9], [1.85, 2.4, 1], [2.3, 0.1, 0.85], [2.9, 3.9, 0.95], [3.45, 5.9, 0.8], [4.85, 0.9, 0.85], [5.05, 3.6, 0.95]], FLOWERS = [[0.62, -0.5, 0.95], [1.58, 0.45, 1.05], [2.62, -0.35, 1.1], [3.62, 0.5, 1]];

function vineGeometry(model: Model, form: string): BufferGeometry {
  const parts: BufferGeometry[] = [], m = new Matrix4(), e = new Euler(), q = new Quaternion(), v = new Vector3(), s = new Vector3();
  const add = (name: string, x: number, y: number, z: number, turn: [number, number, number], size: number, role: number) => {
    const from = model.geometry(name + form), g = new BufferGeometry(); for (const k of ["position", "normal", "uv", "aFlag"]) g.setAttribute(k, from.attributes[k].clone()); g.setIndex(from.index!.clone());
    g.applyMatrix4(m.compose(v.set(x, y, z), q.setFromEuler(e.set(...turn, "YXZ")), s.setScalar(size)));
    const n = g.attributes.position.count, r = new Float32Array(n * 4); for (let i = 0; i < n; i++) r.set([x, y, z, role], i * 4); g.setAttribute("aRole", new BufferAttribute(r, 4)); parts.push(g);
  };
  // The strands of a piece turn by a third, so the next one starts there.
  for (let i = 0; i < CORDS; i++) add("cord", 0, -0.5 * i + 0.3, 0, [0, (-i * Math.PI * 2) / 3, 0], 1, 0);
  for (const [y, a, size] of LEAVES) add("leaf", Math.cos(a) * 0.06, -y, -Math.sin(a) * 0.06, [0.5, a, -0.3], size * 1.25, 0);
  // Flowers look back at the player, a little to the side.
  for (const [y, a, size] of FLOWERS) { const x = Math.sin(a) * 0.08, z = Math.cos(a) * 0.08; add("flower", x, -y, z, [1.35, a, 0], size, 1); add("bud", x, -y, z, [0.75, a, 0], size * 1.7, 2); }
  const out = mergeGeometries(parts); for (const g of parts) g.dispose(); return out;
}

export function createVines(kit: Kit, model: Model, skin: MeshLambertMaterial, setup: Setup) {
  const { vines } = setup.level, root = new Group(), seen = SEEN[kit.quality], fine = FINE[kit.quality];
  const set = (form: string) => {
    const geometry = vineGeometry(model, form), mesh = new InstancedMesh(geometry, skin, vines.length), four = () => new InstancedBufferAttribute(new Float32Array(vines.length * 4), 4).setUsage(DynamicDrawUsage), hang = four(), mood = four();
    geometry.setAttribute("aHang", hang); geometry.setAttribute("aMood", mood); mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.frustumCulled = false; root.add(mesh); return { mesh, geometry, hang, mood };
  };
  const near = set(kit.quality === "low" ? ".mid" : ""), rest = set(".light"), sets = [near, rest]; throwsShade(near.mesh, true);
  /** x, z: how far the grip is from straight below. vx, vz: its speed. Both in renderer axes. */
  const all = vines.map((vine, i) => ({ vine, top: toView(vine.anchor, new Vector3()), x: 0, z: 0, vx: 0, vz: 0, bx: 0, bz: 0, stretch: 1, held: 0, lit: 0, down: 0, grown: 1, phase: i * 2.4, hand: new Vector3() }));
  const m = new Matrix4(), q = new Quaternion(), way = new Vector3(), size = new Vector3(1, 1, 1), hand = new Vector3(), tie = new Vector3(), spot = { x: 0, y: 0, z: 0 };
  return {
    root,
    /** False while the vine is down or grows back. */
    whole: (i: number): boolean => all[i].grown > 0.95,
    /** Where a thing at this height of the vine hangs now, and how the vine leans. For the bananas. */
    place(i: number, down: number, out: Vector3, lean: Quaternion): void { const o = all[i]; way.copy(o.hand).sub(o.top); lean.setFromUnitVectors(DOWN, size.copy(way).normalize()); size.set(1, 1, 1); out.copy(o.top).addScaledVector(way, down / GRIP); out.x += o.bx * 0.7; out.z += o.bz * 0.7; },
    frame({ dt, time, state, camera }: Frame): void {
      near.mesh.count = rest.mesh.count = 0; const held = state.monkey.vine, shaken = busyTree(state), behind = camera.matrixWorld.elements[10] > 0.7 ? 4 : 12, first = state.level.arena?.first ?? 0;
      for (const o of all) {
        const { vine, top } = o, holds = held === vine.id, step = Math.max(dt, 1e-4); if (vine.drift) { anchorAt(vine, state.time, spot); toView(spot, top); }
        if (holds) {
          toView(state.monkey.pos, hand); const x = hand.x - top.x, z = hand.z - top.z; o.vx += (clamp((x - o.x) / step, -14, 14) - o.vx) * Math.min(1, dt * 14); o.vz += (clamp((z - o.z) / step, -14, 14) - o.vz) * Math.min(1, dt * 14); o.x = x; o.z = z; o.hand.copy(hand);
        } else {
          // A free pendulum that comes to rest, with a little wind.
          const breeze = kit.reducedMotion ? 0 : 0.16, ax = -o.x * 5.2 - o.vx * 0.85 + Math.sin(time * 0.9 + o.phase) * breeze, az = -o.z * 5.2 - o.vz * 0.85 + Math.sin(time * 0.7 + o.phase * 1.7) * breeze;
          o.vx += ax * dt; o.vz += az * dt; o.x += o.vx * dt; o.z += o.vz * dt; const far = Math.hypot(o.x, o.z), k = far > 3.4 ? 3.4 / far : 1; o.x *= k; o.z *= k;
          o.hand.set(top.x + o.x, top.y - Math.sqrt(Math.max(1, vine.length * vine.length - o.x * o.x - o.z * o.z)), top.z + o.z);
        }
        // The middle of the cord stays behind the hand. With his weight on it, the cord is tight and stays straighter.
        const soft = holds ? 0.035 : 0.075, ease = 1 - Math.exp(-9 * dt); o.bx += (clamp(-o.vx * soft, -0.4, 0.4) - o.bx) * ease; o.bz += (clamp(-o.vz * soft, -0.4, 0.4) - o.bz) * ease;
        o.held += ((holds ? 1 : 0) - o.held) * (1 - Math.exp(-16 * dt));
        const want = state.aim.targetVine === vine.id ? 0.55 : state.hint === vine.id ? 0.4 + 0.3 * Math.sin(time * 4) : 0; o.lit += (want - o.lit) * (1 - Math.exp(-12 * dt));
        // Around a boss a vine can come down. It falls as a whole, and later a new one grows from the branch.
        if (state.down?.[vine.id]) { if (o.down < 0.55 && o.down + dt >= 0.55) kit.ripple(vine.anchor.x, vine.anchor.z, 0.8); o.down += dt; o.grown = -WAIT / GROW; } else { o.down = 0; o.grown = holds ? 1 : Math.min(1, o.grown + dt / GROW); } if (o.down > FALL || (!o.down && o.grown <= 0)) continue;
        const gap = camera.position.z - top.z; if (gap > seen || gap < -behind) continue; const { mesh, hang, mood } = gap < fine ? near : rest, n = mesh.count++;
        way.copy(o.hand).sub(top); if (shaken >= 0 && vine.id === first + shaken && !o.down) { way.x += 0.09 * Math.sin(time * 31); way.z += 0.07 * Math.sin(time * 37 + 1); } const out = o.down ? 1 : 1 - (1 - o.grown) ** 3, long = way.length() * (0.03 + 0.97 * out), thin = 1 / Math.sqrt(clamp(long / GRIP, 0.8, 1.25)); q.setFromUnitVectors(DOWN, way.normalize()); tie.copy(top).setY(top.y - 6 * o.down * o.down - 0.6 * o.down); m.compose(tie, q, size.set(thin, long / GRIP, thin)); mesh.setMatrixAt(n, m);
        hang.setXYZW(n, o.bx, o.bz, clamp(-o.vx * 0.12, -0.8, 0.8), clamp(-o.vz * 0.12, -0.8, 0.8)); mood.setXYZW(n, vine.seen ? 1 : 0, o.held, o.lit, 0);
      }
      for (const { mesh, hang, mood } of sets) { mesh.instanceMatrix.needsUpdate = hang.needsUpdate = mood.needsUpdate = true; mesh.visible = mesh.count > 0; }
    },
    clear(): void { for (const { mesh, geometry } of sets) { mesh.dispose(); geometry.dispose(); } },
  };
}
export type Vines = ReturnType<typeof createVines>;
