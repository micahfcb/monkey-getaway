/** The golden crown that calls a queen back. It hangs over its path, turns, and glitters, so that he sees it from far away. One mesh, there only while a crown is near. */
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Mesh, MeshLambertMaterial, SphereGeometry, TorusGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { finish, type Kit } from "../kit.ts";
import { airborne } from "../floors.ts";
import type { Frame } from "../parts.ts";

const FAR = 46, POINTS = 5, R = 0.52;
function crownShape(): BufferGeometry {
  const steps = POINTS * 8, p: number[] = [], index: number[] = [], parts: BufferGeometry[] = [], tip = (a: number) => 0.3 + 0.42 * Math.abs(Math.cos((a * POINTS) / 2)) ** 1.6;
  /** The same colours as on the display: gold cloth, a darker hem with a seam, pink balls on the tips. */
  const paint = (g: BufferGeometry, dye: (i: number, y: number) => readonly [number, number, number]): BufferGeometry => { const { position } = g.attributes, c = new Float32Array(position.count * 3); for (let i = 0; i < position.count; i++) c.set(dye(i, position.getY(i)), i * 3); g.setAttribute("color", new Float32BufferAttribute(c, 3)); return g; };
  // The wall has an inside and an outside, so that it is thick like felt.
  for (const [r, lean] of [[R, 0.1], [R - 0.07, 0.1]]) for (let i = 0; i <= steps; i++) { const a = (i / steps) * Math.PI * 2, h = tip(a); p.push(Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(a) * (r + lean * h), h, Math.sin(a) * (r + lean * h)); }
  const n = (steps + 1) * 2; for (let i = 0; i < steps; i++) { const o = i * 2; index.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, n + o, n + o + 2, n + o + 1, n + o + 1, n + o + 2, n + o + 3, o + 1, n + o + 1, o + 3, n + o + 1, n + o + 3, o + 3); }
  const wall = new BufferGeometry(); wall.setAttribute("position", new Float32BufferAttribute(p, 3)); wall.setAttribute("uv", new Float32BufferAttribute(new Float32Array((p.length / 3) * 2), 2)); wall.setIndex(index); wall.computeVertexNormals(); parts.push(paint(wall, (i, y) => (i >= n ? [0.5, 0.2, 0.01] : y > 0.05 ? [1, 0.62, 0.04] : [0.85, 0.4, 0.015])));
  const hem = new TorusGeometry(R, 0.1, 6, 40); hem.rotateX(Math.PI / 2); parts.push(paint(hem, (i) => (i % 41 % 4 < 2 ? [1, 0.86, 0.5] : [0.72, 0.3, 0.01])));
  for (let i = 0; i < POINTS; i++) { const a = (i / POINTS) * Math.PI * 2, ball = new SphereGeometry(0.15, 10, 8); ball.translate(Math.cos(a) * (R + 0.07), 0.78, Math.sin(a) * (R + 0.07)); parts.push(paint(ball, () => [0.9, 0.12, 0.42])); }
  const out = mergeGeometries(parts); for (const g of parts) g.dispose(); return out;
}

export function createPrize(kit: Kit) {
  const skin = finish(new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }), { kind: "satin", extra: { name: "prize", change(s) { s.fragmentShader = s.fragmentShader.replace("//@done", "outgoingLight += albedo * .22;"); } } }), mesh = new Mesh(crownShape(), skin); let rest = 0;
  mesh.visible = false; mesh.name = "prize"; mesh.frustumCulled = false;
  return {
    root: mesh,
    frame({ state, time, dt, camera }: Frame): void {
      const next = state.rush?.crowns.find((c) => { const far = camera.position.z + c.pos.z; return !c.taken && far > 3 && far < FAR; }); mesh.visible = !!next; if (!next) return;
      const far = camera.position.z + next.pos.z, size = 1.4 * Math.min(1, (FAR - far) / 6);
      mesh.position.set(next.pos.x, next.pos.y + airborne(state.level, next.pos.z) - 0.35 + 0.1 * Math.sin(time * 2.6), -next.pos.z); mesh.rotation.set(0.22, kit.reducedMotion ? 0.4 : time * 2.2, 0.08); mesh.scale.setScalar(Math.max(0.01, size));
      if ((rest -= dt) <= 0) { rest = 0.11; const a = time * 5; kit.burst("spark", { x: next.pos.x + Math.cos(a) * 0.8, y: next.pos.y + Math.sin(a * 1.3) * 0.6, z: next.pos.z }, 1); }
    },
    clear(): void { mesh.geometry.dispose(); skin.dispose(); },
  };
}
