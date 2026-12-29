/** Places that the land must know before anything grows: the isles of the palms at sea. Only numbers, so that the terrain can ask. */
import { inWorld, kindAt } from "./plan.ts";
import type { Level } from "../../sim/types.ts";
import { random } from "../random.ts";

/** `isle`: size of the sand below it, 1 is normal. `side`: 1 right. */
export type Palm = { x: number; z: number; side: 1 | -1; isle: number };
/** Palms stand left and right in turn, just outside the outer path, where no danger waits. */
export function palmsOf(level: Level): Palm[] {
  if (!level.sections || !level.course) return []; const sections = inWorld(level.place, level.sections);
  const rnd = random(level.seed * 41 + 6), out: Palm[] = [], zs = level.shore.map((p) => p.z), edge = (z: number, side: number) => { let x = side * -1e9; for (const p of level.shore) if (Math.abs(p.z - z) < 4) x = side > 0 ? Math.max(x, p.x) : Math.min(x, p.x); return x; };
  const waits = [...level.hazards.flatMap((h) => [h.from, h.to].map((p) => ({ x: p.x, z: p.z, r: h.radius + 2.2 }))), ...level.blockers.map((b) => ({ x: b.pos.x, z: b.pos.z, r: Math.hypot(b.size.x, b.size.z) / 2 + 1.8 })), ...level.vines.filter((v) => v.way === "sky").map((v) => ({ x: v.anchor.x, z: v.anchor.z, r: 5.5 }))];
  let side: 1 | -1 = 1; const end = Math.max(...zs) - 4;
  for (let z = Math.min(...zs) + 3; z < end; z += 9 + rnd() * 4) {
    const kind = kindAt(sections, z); if (kind === "kelp" || kind === "masts" && rnd() < 0.2) continue; side = side === 1 ? -1 : 1; let best: { cost: number; x: number; z: number } | null = null;
    for (let dz = -4; dz <= 4; dz += 0.8) for (const d of [1.6, 2.6, 3.8]) { const pz = z + dz, x = edge(pz, side) + side * d, cost = Math.abs(dz) + d; if ((!best || cost < best.cost) && waits.every((w) => Math.hypot(w.x - x, w.z - pz) > w.r)) best = { cost, x, z: pz }; }
    if (best) out.push({ ...best, side, isle: 0.72 + rnd() * 0.3 });
  }
  return out;
}
