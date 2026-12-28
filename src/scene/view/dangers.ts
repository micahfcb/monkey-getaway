/** Which trucks can hit him on a hop, and on which bank each of them waits or will land. */
import type { GameState, HazardSpec, HazardState, Level, Vec3, Vine } from "../../sim/types.ts";
import type { Danger } from "./shot.ts";

/** Does this truck jump through the gap between two places? */
export function crosses(h: HazardSpec, a: Vec3, b: Vec3): boolean {
  const x = (h.from.x + h.to.x) / 2, z = (h.from.z + h.to.z) / 2, ex = b.x - a.x, ez = b.z - a.z, t = ((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez || 1);
  return t > 0.12 && t < 1 && Math.hypot(a.x + ex * t - x, a.z + ez * t - z) < 2.2;
}
/** The bank where it stands now. In a jump: the bank where it will land. */
export function bankOf(h: HazardState, spec: HazardSpec): Vec3 {
  const near = Math.hypot(h.pos.x - spec.from.x, h.pos.z - spec.from.z) < Math.hypot(h.pos.x - spec.to.x, h.pos.z - spec.to.z);
  return h.phase === "active" ? (h.vel.x * (spec.to.x - spec.from.x) + h.vel.z * (spec.to.z - spec.from.z) >= 0 ? spec.to : spec.from) : near ? spec.from : spec.to;
}
/** Seconds until it can hurt. */
const until = (h: HazardState, spec: HazardSpec): number => (h.phase === "active" ? 0 : h.phase === "sign" ? spec.sign - h.phaseTime : spec.away - h.phaseTime + spec.sign);

/** Fills `out` with the trucks of the hop from one vine to the next, the next one first. Returns a number that changes with the picture they need. */
export function dangersOf(s: GameState, from: Vine, to: Vec3, out: Danger[]): number {
  let n = 0, key = 0, first = 0, soon = 1e9;
  for (const h of s.hazards) {
    const spec = s.level.hazards[h.id]; if (h.phase === "slipped" || !crosses(spec, from.anchor, to)) continue;
    const at = bankOf(h, spec), wait = until(h, spec), d = (out[n] ??= { at, size: 1, weight: 1 }); d.at = at; d.size = spec.kind === "ball" ? 0.7 : 1; d.weight = 0.35; if (wait < soon) { soon = wait; first = n; }
    n++; key = key * 3 + (at === spec.to ? 2 : 1);
  }
  out.length = n; if (n) out[first].weight = 1; return key * 4 + first;
}

/** Every place where a truck of this hop can wait. */
export const bothBanks = (level: Level, from: Vine, to: Vec3): Danger[] => level.hazards.filter((h) => crosses(h, from.anchor, to)).flatMap((h) => [h.from, h.to].map((at) => ({ at, size: h.kind === "ball" ? 0.7 : 1, weight: 0.6 })));
