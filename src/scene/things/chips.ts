/** Felt chips that fly from the teeth of the beaver, and swim for a moment. They are copies in the batch of rushden.ts. */
import { Object3D } from "three";
import type { Vec3 } from "../../sim/types.ts";
import { random, smooth } from "../random.ts";

const LIFE = 1.5, EVERY = 0.11, FALL = 8;

export function createChips(count: number, copy: () => number, put: (id: number, o: Object3D) => void, show: (id: number, on: boolean) => void) {
  const rnd = random(77), all = Array.from({ length: count }, () => ({ id: copy(), o: new Object3D(), age: LIFE, vx: 0, vy: 0, vz: 0, spin: 0 })); let wait = 0, next = 0;
  for (const c of all) show(c.id, false);
  return {
    /** `from`: the bite, in the axes of the rules, or null when he does not chew. */
    frame(dt: number, from: Vec3 | null): void {
      wait -= dt;
      if (from && wait <= 0) {
        wait = EVERY; const c = all[next++ % count], a = rnd() * Math.PI * 2; c.age = 0; c.o.position.set(from.x + Math.sin(a) * 0.4, from.y, -from.z - Math.cos(a) * 0.4); c.vx = Math.sin(a) * (1 + rnd() * 1.6); c.vz = -Math.cos(a) * (1 + rnd() * 1.6); c.vy = 2 + rnd() * 1.8; c.spin = 6 + rnd() * 12; c.o.rotation.set(a, a * 2, 0);
      }
      for (const c of all) {
        if (c.age >= LIFE) continue; c.age += dt; show(c.id, c.age < LIFE); if (c.age >= LIFE) continue;
        c.vy -= FALL * dt; c.o.position.x += c.vx * dt; c.o.position.y += c.vy * dt; c.o.position.z += c.vz * dt;
        if (c.o.position.y < 0.12) { c.o.position.y = 0.12; c.vx *= 0.9; c.vz *= 0.9; c.vy = 0; c.o.rotation.x *= 0.8; c.o.rotation.z *= 0.8; } else { c.o.rotation.x += c.spin * dt; c.o.rotation.z += c.spin * 0.7 * dt; }
        c.o.scale.setScalar(1.25 * (1 - smooth(LIFE - 0.35, LIFE, c.age)) + 0.001); put(c.id, c.o);
      }
    },
  };
}
