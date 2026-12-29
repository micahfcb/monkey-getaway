/** Felt foam where the river goes over an edge, at its foot one floor lower, and as whitecaps in the rapids: from far away they tell which arm is the wild one. One draw call, there only while one of them is near. With it comes the spray. */
import { IcosahedronGeometry, InstancedMesh, Matrix4, MeshLambertMaterial, Quaternion, Vector3 } from "three";
import { FLOOR, quickAt } from "../../sim/rush/river.ts";
import { bendOf, midOf, xOf, zOf } from "../../sim/rush/shape.ts";
import { airborne } from "../floors.ts";
import { finish, type Kit } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { random } from "../random.ts";

const ROW = { low: 14, middle: 20, high: 26 }, SEEN = 46;
export function createFoam(kit: Kit, { level }: Setup) {
  const { river } = level.course!, each = ROW[kit.quality], rnd = random(level.seed + 5), skin = finish(new MeshLambertMaterial({ color: 0xeaf4ff }), { kind: "plush", rim: 0.7 }), mesh = new InstancedMesh(new IcosahedronGeometry(1, 1), skin, each * 2);
  mesh.frustumCulled = false; mesh.name = "foam"; mesh.count = 0;
  const m = new Matrix4(), q = new Quaternion(), at = new Vector3(), size = new Vector3(), side = (z: number, way: number) => { let x = -1e9 * way; for (const p of level.shore) if (Math.abs(p.z - z) < 2.5) x = way > 0 ? Math.max(x, p.x) : Math.min(x, p.x); return x; };
  const edges = river.falls.map((row) => { const z = midOf(row) + FLOOR.from, a = side(z, -1), b = side(z, 1); return { z, a, b, puffs: Array.from({ length: each * 2 }, (_, i) => ({ x: a + 0.2 + ((i % each) + 0.5 + (rnd() - 0.5) * 0.5) / each * (b - a - 0.4), low: i >= each, r: 0.46 + 0.3 * rnd(), late: rnd() * 6, off: (rnd() - 0.5) * 0.5 })) }; });
  const wild = river.rapids.map((q) => ({ from: zOf(q.from), to: zOf(q.to), caps: Array.from({ length: each * 2 }, (_, i) => { const z = zOf(q.from) + ((i + rnd() * 0.8) / (each * 2)) * (zOf(q.to) - zOf(q.from)); return { x: xOf(q.paths[i % q.paths.length]) + bendOf(z) + (rnd() - 0.5) * 2.2, z, r: 0.3 + 0.2 * rnd(), late: rnd() * 6 }; }) }));
  let rest = 0;
  return {
    root: mesh,
    frame({ state, time, dt, camera }: Frame): void {
      const eye = -camera.position.z, edge = edges.find((e) => e.z + 4 > eye && e.z - eye < SEEN), r = state.rush!, rapid = edge ? undefined : wild.find((w) => w.to > eye && w.from - eye < SEEN); mesh.visible = !!edge || !!rapid; rest -= dt;
      if (rapid) {
        mesh.count = each * 2;
        // Each one runs a little against him, rises and goes under again.
        rapid.caps.forEach((p, i) => { const k = (time * 0.6 + p.late) % 1, big = p.r * Math.sin(Math.PI * k); mesh.setMatrixAt(i, m.compose(at.set(p.x, 0.02, -(p.z - 1.2 * k)), q, size.set(big * 2.4, big * 1.1, big))); }); mesh.instanceMatrix.needsUpdate = true;
      }
      if (edge) {
        mesh.count = each * 2;
        edge.puffs.forEach((p, i) => {
          // On the edge they roll over it and come again. At the foot they boil.
          const k = (time * 0.7 + p.late) % 1, beat = Math.sin(time * 3.4 + p.late * 5), big = p.low ? p.r * (1.7 + 0.35 * beat) : p.r * (0.45 + 0.55 * Math.sin(Math.PI * k)); at.set(p.x, p.low ? 0.15 + 0.12 * beat : 0.08, -(p.low ? edge.z + FLOOR.edge + 0.5 + p.off * 2 : edge.z - 1.1 + 1.3 * k + p.off));
          mesh.setMatrixAt(i, m.compose(at, q, size.set(big * 1.15, big * 0.8, big)));
        }); mesh.instanceMatrix.needsUpdate = true;
        if (rest <= 0) { rest = 0.07; const x = edge.a + Math.random() * (edge.b - edge.a), low = Math.random() < 0.6, z = low ? edge.z + FLOOR.edge + 0.6 : edge.z; kit.burst(low && Math.random() < 0.4 ? "cotton" : "drop", { x, y: 0.4 - airborne(level, z), z }, 3); }
      } else if (rest <= 0 && r.free && r.fling < 0 && quickAt(river, r.z, r.path) > 1) { rest = 0.05; const { x, z } = state.monkey.pos; kit.burst("drop", { x: x + (Math.random() - 0.5) * 3.4, y: 0.35, z: z + 2 + Math.random() * 5 }, 3); }
    },
    clear(): void { mesh.geometry.dispose(); mesh.dispose(); skin.dispose(); },
  };
}
