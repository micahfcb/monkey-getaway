/** Paper pieces for a goal. They shoot up on both sides of the way, turn over in the air, and rain down slowly. One draw call, and none while nothing flies. */
import { Color, DoubleSide, InstancedMesh, MeshLambertMaterial, Object3D, PlaneGeometry } from "three";
import type { Kit } from "../kit.ts";
import { random } from "../random.ts";
import { finish } from "../shade.ts";

const MOST = { low: 90, middle: 150, high: 240 }, COLORS = ["#ff4d5e", "#ffc52e", "#ffffff", "#3fa9f5", "#ff86b8", "#59c96b"].map((c) => new Color(c));
/** Metres per second: up at first, and down in the end. How soon the air stops a piece, per second. */
const UP = 15, FALL = 1.5, AIR = 2.3;

export type Confetti = { mesh: InstancedMesh; /** `share`: 0 to 1, how much paper. */ shoot(share: number): void; stop(): void; /** Middle of the way at the monkey, in view axes: the paper goes along with him. */ frame(x: number, z: number, dt: number): void; dispose(): void };
export function createConfetti(kit: Kit): Confetti {
  const most = MOST[kit.quality], rnd = random(17), skin = finish(new MeshLambertMaterial({ side: DoubleSide }), { kind: "felt", rim: 0.4 }), mesh = new InstancedMesh(new PlaneGeometry(0.28, 0.18), skin, most), o = new Object3D();
  const bits = Array.from({ length: most }, (_, i) => { mesh.setColorAt(i, COLORS[i % COLORS.length]); const way = i % 2 ? 1 : -1; return { x: way * (5.2 + rnd()), z: 2 - rnd() * 13, side: -way * (1 + rnd() * 12), up: UP * (0.5 + rnd() * 0.65), late: rnd() * 0.3, spin: 3 + rnd() * 6, turn: rnd() * 6.3 }; });
  mesh.frustumCulled = false; mesh.visible = false; let age = 99;
  return {
    mesh,
    shoot(share) { age = 0; mesh.count = Math.round(most * share); mesh.visible = true; },
    stop() { age = 99; mesh.visible = false; },
    frame(x, z, dt) {
      if (!mesh.visible) return; age += dt; if (age > 7) { mesh.visible = false; return; }
      for (let i = 0; i < mesh.count; i++) {
        const b = bits[i], t = Math.max(0, age - b.late), slow = (1 - Math.exp(-AIR * t)) / AIR, y = 0.4 + (b.up + FALL) * slow - FALL * t;
        o.position.set(x + b.x + b.side * slow + 0.35 * Math.sin(t * 2.1 + b.turn), y, z + b.z + 0.25 * Math.cos(t * 1.7 + b.turn)); o.rotation.set(t * b.spin + b.turn, b.turn, t * b.spin * 0.4);
        // On the water it is gone. A piece grows at its start, so that none is suddenly there.
        o.scale.setScalar(t <= 0 || y < 0.05 ? 0 : Math.min(1, t * 8)); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
    dispose() { mesh.geometry.dispose(); skin.dispose(); mesh.dispose(); },
  };
}
