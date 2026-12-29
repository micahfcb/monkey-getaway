/** The trees that hold the vines, and what stands on the banks. */
import type { Blocker, Level, Vec3, Vine } from "../../sim/types.ts";

export type Host = { x: number; y: number; z: number; /** Height of the branches. */ top: number; branches: Vec3[]; flag: boolean };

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

/** One tree for each row of vines, on the left and on the right bank in turn, and one long branch over all paths. The bank with the nearer edge is not better: a wood on both sides is. */
export function findHosts(level: Level, height: (x: number, z: number) => number): Host[] {
  const { vine } = level.course!, wide = (z: number, way: number) => { let x = way * -1e9; for (const p of level.shore) if (Math.abs(p.z - z) < 2.4) x = way > 0 ? Math.max(x, p.x) : Math.min(x, p.x); return x; };
  return vine.flatMap((ids, r) => {
    const spots = ids.filter((id): id is number => id !== null).map((id) => level.vines[id].anchor); if (!spots.length) return [];
    const way = r % 2 ? 1 : -1, z = spots[0].z, x = wide(z, way) + way * (1.7 + ((r * 7) % 5) * 0.22), far = way > 0 ? spots[0] : spots[spots.length - 1];
    return [{ x, y: height(x, z), z, top: spots[0].y, branches: [{ x: far.x - way * 0.5, y: far.y, z }], flag: r === 0 }];
  });
}
