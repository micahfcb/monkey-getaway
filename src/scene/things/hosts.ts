/** Finds the tree that holds each vine: a trunk on the bank, beside the way, and a branch from it to the vine. */
import type { Blocker, Level, Vec3, Vine } from "../../sim/types.ts";

type Spot = { x: number; z: number };
export type Host = { x: number; y: number; z: number; /** Height of the branches. */ top: number; branches: Vec3[]; flag: boolean };

const apart = (p: Spot, a: Spot, b: Spot): number => {
  const ex = b.x - a.x, ez = b.z - a.z, t = Math.min(1, Math.max(0, ((p.x - a.x) * ex + (p.z - a.z) * ez) / (ex * ex + ez * ez || 1)));
  return Math.hypot(p.x - a.x - ex * t, p.z - a.z - ez * t);
};

/** The beaver fells the trees of his ring, so they belong to den.ts, and no other tree stands between them. */
export const inRing = ({ boss, arena }: Level, vine: number): boolean => boss === "beaver" && !!arena && vine >= arena.first && vine < arena.first + arena.count;
export const outside = ({ boss, arena }: Level, p: Spot): boolean => boss !== "beaver" || !arena || Math.hypot(p.x - arena.center.x, p.z - arena.center.z) > 10.5;

/** Where a blocker stands, and how tall it is drawn. On a mound it reaches down to the lowest of its corners, and its top stays where the rules have it. */
export function footOf({ pos, size, yaw }: Blocker, height: (x: number, z: number) => number): { y: number; tall: number } {
  const c = Math.cos(yaw), s = Math.sin(yaw), top = height(pos.x, pos.z) + size.y; let low = top - size.y;
  for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { const u = (i * size.x) / 2, v = (j * size.z) / 2; low = Math.min(low, height(pos.x + u * c + v * s, pos.z - u * s + v * c)); }
  const y = Math.max(low, -0.5) - 0.08; return { y, tall: top - 0.08 - y };
}
/** At a river, two houses in a row are a mill: the first one, nearer to the player, has the wheel. */
export const isHouse = (b: Blocker): boolean => b.kind === "farmhouse" || b.kind === "barn";
export const isMill = ({ place, blockers }: Level, b: Blocker): boolean => place === "river" && isHouse(b) && !blockers.some((o) => isHouse(o) && o.pos.z < b.pos.z && b.pos.z - o.pos.z < 9);
/** A vine that drifts so far hangs on a rope between two masts, not on a tree. */
export const onRope = ({ drift }: Vine): boolean => !!drift && drift.amplitude > 2;

export function findHosts(level: Level, height: (x: number, z: number) => number): Host[] {
  const hosts: Host[] = [], byId = new Map(level.vines.map((v) => [v.id, v]));
  // Ways that stay clear: from the camera behind each vine to the next vines, and the jumps of the hazards.
  const ways: { a: Spot; b: Spot; r: number }[] = level.hazards.map((h) => ({ a: h.from, b: h.to, r: h.radius + 1.3 }));
  for (const { anchor, next } of level.vines) for (const b of next.length ? next.map((n) => byId.get(n)!.anchor) : [level.goal]) {
    const l = Math.hypot(b.x - anchor.x, b.z - anchor.z) || 1; ways.push({ a: { x: anchor.x - ((b.x - anchor.x) / l) * 6, z: anchor.z - ((b.z - anchor.z) / l) * 6 }, b, r: 2.7 });
  }
  // Room for the rope of a ferry and its masts.
  for (const v of level.vines) if (onRope(v)) { const k = v.drift!.amplitude + 1, [dx, dz] = v.drift!.axis === "x" ? [k, 0] : [0, k]; ways.push({ a: { x: v.anchor.x - 1.2 - dx, z: v.anchor.z - dz }, b: { x: v.anchor.x - 1.2 + dx, z: v.anchor.z + dz }, r: 3 }); }
  // He must see each truck while it waits. So nothing stands between its ends and the vine from where he watches.
  for (const h of level.hazards) for (const end of [h.from, h.to]) for (const { anchor } of level.vines) if (Math.hypot(end.x - anchor.x, end.z - anchor.z) < 15 && end.z > anchor.z + 1) ways.push({ a: { x: anchor.x, z: anchor.z - 4 }, b: end, r: 1.5 });
  const free = (p: Spot) => outside(level, p) && ways.every((w) => apart(p, w.a, w.b) > w.r) && level.blockers.every((b) => Math.hypot(p.x - b.pos.x, p.z - b.pos.z) > Math.hypot(b.size.x, b.size.z) / 2 + 0.9) && Math.hypot(p.x - level.goal.x, p.z - level.goal.z) > 3.4;
  for (const v of level.vines) {
    if (inRing(level, v.id) || onRope(v)) continue;
    const at = v.anchor; let best: { cost: number; host: Host } | null = null;
    for (const h of hosts) {
      const far = Math.hypot(h.x - at.x, h.z - at.z), spread = h.branches.every((b) => Math.cos(Math.atan2(b.x - h.x, b.z - h.z) - Math.atan2(at.x - h.x, at.z - h.z)) < 0.9);
      if (far > 3 && far < 8.2 && spread && h.branches.length < 3 && Math.abs(h.top - at.y) < 0.8 && (!best || far + 0.5 < best.cost)) best = { cost: far + 0.5, host: h };
    }
    for (let r = 3.2; r < 13; r += 0.6) for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2, p = { x: at.x + Math.sin(a) * r, z: at.z + Math.cos(a) * r };
      // A trunk ahead of its vine hides more of the way than one beside it. A trunk in the water is the last choice.
      const cost = r + 3 + Math.max(0, Math.cos(a)) * 2 + (height(p.x, p.z) > 0.3 ? 0 : 7) + hosts.reduce((s, h) => s + Math.max(0, 4 - Math.hypot(h.x - p.x, h.z - p.z)) * 2, 0);
      if ((!best || cost < best.cost) && free(p)) best = { cost, host: { ...p, y: height(p.x, p.z), top: at.y, branches: [], flag: false } };
    }
    const host = best?.host ?? { x: at.x + 5, z: at.z, y: height(at.x + 5, at.z), top: at.y, branches: [], flag: false };
    host.branches.push(at); host.flag ||= v.flag; if (!hosts.includes(host)) hosts.push(host);
  }
  return hosts;
}
