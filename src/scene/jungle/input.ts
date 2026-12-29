/** Makes the plain input of the jungle from a level of the rules. The only file here that knows them. */
import { PATHS } from "../../sim/rush/tuning.ts";
import type { Level } from "../../sim/types.ts";
import { palmsOf } from "./spots.ts";
import { gapsOf } from "./stumps.ts";
import { inWorld, type JungleInput, type Section } from "./plan.ts";

/** `middle`: middle of the water at a depth z. */
export function jungleInput(level: Level, sections: Section[], middle: (z: number) => number): JungleInput {
  const zs = level.shore.map((p) => p.z), z0 = Math.min(...zs) - 6, z1 = Math.max(...zs) + 34, line: JungleInput["line"] = [], { course } = level;
  for (let z = z0; z <= z1; z += 3) {
    const rows = course?.rows, i = Math.max(0, Math.min((rows?.length ?? 1) - 1, Math.floor(z / PATHS.row))), open = rows ? [i - 1, i, i + 1].map((k) => rows[Math.max(0, Math.min(rows.length - 1, k))].signs.filter((s) => s !== "#").length) : [3]; line.push({ z, x: middle(z), paths: Math.max(...open) });
  }
  // Those in the clouds hang from clouds, not from a tree.
  // A row whose vines are all missing has its branch too: the torn stumps hang from it.
  const vines = [...level.vines.filter((v) => v.way !== "sky").map((v) => ({ ...v.anchor })), ...gapsOf(level).filter((g) => g.vine === null && g.y < 11).map(({ x, y, z }) => ({ x, y, z }))].sort((a, b) => a.z - b.z || a.x - b.x);
  // Dark dangers that stand on the way get light behind them. Balls and rocks are light themselves. Those that fly over it wait on the bank, and need a free place there.
  const still = level.hazards.filter((h) => h.kind === "truck" && h.parks === Infinity || h.still && h.kind !== "ball"), stand = [...still.map((h) => ({ x: h.from.x, z: h.from.z })), ...level.blockers.filter((b) => b.kind === "branch").map((b) => ({ x: b.pos.x, z: b.pos.z }))];
  return {
    seed: level.seed, place: level.place, palms: level.place === "ocean" ? palmsOf(level) : undefined, line, pathWidth: PATHS.wide, sections: inWorld(level.place, sections), vines, dangers: stand,
    keep: [...level.hazards.flatMap((h) => [h.from, h.to].map((p) => ({ x: p.x, z: p.z, r: h.radius + 0.5 }))), ...level.blockers.map((b) => ({ x: b.pos.x, z: b.pos.z, r: Math.hypot(b.size.x, b.size.z) / 2 })), { x: level.goal.x, z: level.goal.z, r: 9 }],
    above: level.vines.filter((v) => v.anchor.y > 11).map((v) => v.anchor.z),
  };
}
