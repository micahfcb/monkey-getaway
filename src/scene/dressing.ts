/** Decides where trees, plants, stones and fences stand around one level. `things/` decides how they look. Everything stays out of the way of vines, trucks and the view. */
import type { Level } from "../sim/types.ts";
import type { Placement } from "./parts.ts";
import type { Lay } from "./places/lay.ts";
import { mix, random, smooth } from "./random.ts";
import type { Land } from "./terrain.ts";

export function dress(level: Level, land: Land, lay: Lay, amount: number): Placement[] {
  const rnd = random(level.seed * 13 + 1), out: Placement[] = [], z0 = Math.min(...level.shore.map((p) => p.z)), z1 = Math.max(level.goal.z, ...level.shore.map((p) => p.z));
  const put = (kind: Placement["kind"], x: number, z: number, size: number, yaw = rnd() * 6.283) => { out.push({ kind, x, y: land.height(x, z), z, yaw, size, mix: rnd() }); };
  const near = (list: { x: number; z: number }[], x: number, z: number, r: number) => { for (const p of list) if ((p.x - x) ** 2 + (p.z - z) ** 2 < r * r) return true; return false; };
  const houses = level.blockers.map((b) => b.pos), ends = level.hazards.flatMap((h) => [h.from, h.to]);
  // The lighthouse stays in sight from the start: no tree on the line to it.
  const start = level.vines[0].anchor, tower = Math.atan2(level.goal.x + lay.lighthouse.aside - start.x, level.goal.z + lay.lighthouse.behind - start.z), sight = (x: number, z: number) => Math.abs(Math.atan2(x - start.x, z - start.z) - tower) < 0.05 && z > start.z + 25;
  // Where the camera stands on each vine: no crown there, and none between it and the queen.
  const lens = level.vines.flatMap((v) => v.next.map((id) => level.vines.find((o) => o.id === id)).filter((o) => o !== undefined).map((o) => { const a = Math.atan2(o.anchor.x - v.anchor.x, o.anchor.z - v.anchor.z) * 0.6; return { x: v.anchor.x - Math.sin(a) * 5.5 + Math.cos(a) * 1.6, z: v.anchor.z - Math.cos(a) * 5.5 - Math.sin(a) * 1.6 }; }));
  const { falls } = land, plants = lay.plants;
  const free = (x: number, z: number, house: number, end: number) => !(falls && Math.hypot(falls.x + falls.nx * 2 - x, falls.z + falls.nz * 2 - z) < 1.6 + house * 1.5) && (!level.bridges || land.road(x, z).aside > house * 0.7) && !houses.some((p, i) => Math.hypot(p.x - x, p.z - z) < Math.hypot(level.blockers[i].size.x, level.blockers[i].size.z) / 2 + house) && !near(ends, x, z, end) && Math.hypot(level.goal.x - x, level.goal.z - z) > end;

  // Trees: groups of two to four with a rest between them. Bigger and denser at the back.
  const trees: { x: number; z: number }[] = [], shapes = ["treeRound", "treeWide", "treeTall"] as const;
  for (let z = z0 - 8; z < z1 + 34; z += 6.4) for (const side of [-1, 1]) for (let group = 0; group < 3; group++) {
    const mid = land.middle(z), d = 3.4 + group * 9.5 + rnd() * 4; let x = mid;
    // One step of 0.7 cannot bring the shore more than 0.7 nearer, so most steps go together.
    for (let gap = d - land.shore(x, z); gap > 0 && Math.abs(x - mid) < 80; gap = d - land.shore(x, z)) x += side * 0.7 * Math.max(1, Math.floor(gap / 0.7));
    if (rnd() < 1 - plants.trees + (amount < 0.6 ? 0.2 * group : 0)) continue; const count = 1 + Math.floor(rnd() * 2.6), kind = Math.floor(rnd() * 3);
    for (let i = 0; i < count; i++) { const px = x + (rnd() - 0.5) * 5.5, pz = z + (rnd() - 0.5) * 5.5; if (land.shore(px, pz) < 2.6 || near(trees, px, pz, 2.5) || near(lens, px, pz, 5.6) || near(level.queenPath, px, pz, 2.6) || !free(px, pz, 2.4, 4.2) || sight(px, pz)) continue; trees.push({ x: px, z: pz }); put(shapes[(kind + (i === 2 ? 1 : 0)) % 3], px, pz, mix(0.85, 1.45, rnd()) * (1 + 0.14 * group)); }
  }
  // Clusters beside the water: reeds stand in the edge, flowers and tufts around a stone.
  if (!lay.sea) for (const line of land.outlines) for (let i = 0; i < line.length; i++) {
    const p = line[i], q = line[(i + 1) % line.length], l = Math.hypot(q.x - p.x, q.z - p.z) || 1, chance = Math.min(1, l / 1.15); if (rnd() > chance * (amount < 0.6 ? 0.42 : 0.62)) continue;
    let nx = (q.z - p.z) / l, nz = -(q.x - p.x) / l; if (land.shore(p.x + nx * 0.6, p.z + nz * 0.6) < 0) { nx = -nx; nz = -nz; }
    const place = (kind: Placement["kind"], d: number, spread: number, size: number) => { const x = p.x + nx * d + (rnd() - 0.5) * spread, z = p.z + nz * d + (rnd() - 0.5) * spread; if (free(x, z, 0.3, 2.2) && (kind === "reed" || land.shore(x, z) > 0.45)) put(kind, x, z, size); };
    const r = rnd(); if (r < plants.reeds) for (let k = 0; k < 4; k++) place("reed", 0.12, 0.9, 0.8 + rnd() * 0.55);
    else if (r < plants.reeds + plants.stones) { place("stone", 0.9, 0.6, 0.6 + rnd() * 0.9); place("tuft", 1.3, 1.4, 0.8 + rnd() * 0.5); place("flower", 1.5, 1.6, 0.8 + rnd() * 0.4); }
    else for (let k = 0; k < 3; k++) place(k ? "tuft" : "flower", 1.4 + rnd() * 1.4, 1.6, 0.75 + rnd() * 0.6);
  }
  // Meadow: tufts and flowers in drifts, thinner away from the water.
  const drift = (x: number, z: number) => 0.5 + 0.5 * Math.sin(x * 0.42 + 1.3 * Math.sin(z * 0.23)) * Math.sin(z * 0.37 + level.seed), tries = Math.round(1500 * amount * plants.meadow);
  for (let i = 0; i < tries; i++) {
    const z = mix(z0 - 8, z1 + 16, rnd()), x = land.coast && rnd() < 0.6 ? land.coast(z) - rnd() * 24 : land.middle(z) + (rnd() - 0.5) * 56, d = land.shore(x, z); if (d < (land.coast ? lay.beach * 0.75 : 1) || rnd() > drift(x, z) * (1 - 0.7 * smooth(8, 24, d)) || !free(x, z, 0.4, 2)) continue;
    const r = rnd(); put(r < 0.6 ? "tuft" : r < 0.88 ? "flower" : r < 0.95 ? "stone" : "bush", x, z, 0.7 + rnd() * 0.7);
  }
  // Around each house: a piece of fence, hay, and a toy vehicle in its yard.
  for (const b of level.blockers) {
    if (b.kind !== "farmhouse" && b.kind !== "barn") continue; const r = Math.max(b.size.x, b.size.z) / 2;
    for (let i = 0; i < 6; i++) { const z = b.pos.z - r - 0.9, x = b.pos.x - 3 + i * 1.2; if (land.shore(x, z) > 0.6) put("fence", x, z, 1, 0); }
    for (let i = 0; i < 3; i++) { const a = 2.2 + i * 0.5, x = b.pos.x + Math.sin(a) * (r + 1), z = b.pos.z + Math.cos(a) * (r + 1); if (land.shore(x, z) > 0.8) put("hay", x, z, 0.9 + rnd() * 0.3); }
  }
  for (let i = 0; i < 3; i++) { const z = mix(z0 + 14, z1, (i + 0.5) / 3), side = i % 2 ? 1 : -1; let x = land.middle(z); while (land.shore(x, z) < 4.6 && Math.abs(x) < 70) x += side * 0.5; if (free(x, z, 2, 4) && !near(trees, x, z, 2.4)) put("vehicle", x, z, 1, side * -1.2); }
  return out;
}
