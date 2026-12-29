/** The raft behind the beaver of the rush, with the caught friend in his cage. `cast/` and `rushden.ts` both ask here, so the friend always stands on it. */
import type { GameState, Vec3 } from "../../sim/types.ts";
import { away } from "../../sim/rush/foe.ts";
import { mix, smooth } from "../random.ts";

/** Size of the cage and of the friend in it, height of the floor, metres beside and behind the boss. */
export const RAFT = { size: 1.45, floor: 0.42, aside: 4.5, behind: 3 };
/** Seconds of his bow until the cage is open. */
export const OPENED = 0.85;
/** Has he lost? */
export const freed = (s: GameState): boolean => (s.phase === "bossWon" && s.phaseTime > OPENED) || s.phase === "won";

/** It trails on the side that has more room. In the end it comes to his side. Axes of the rules. */
export function raftAt(s: GameState, out: Vec3): Vec3 {
  const b = s.boss!, side = s.rush!.foe!.side, bow = s.phase === "won" ? 1 : s.phase === "bossWon" ? smooth(0, 0.8, s.phaseTime) : 0;
  out.x = b.pos.x + RAFT.aside * (1 - 2 * smooth(3.3, 5, side)) * (1 - bow) + bow * away(s.rush!.path) * 3.3; out.z = b.pos.z + mix(RAFT.behind, 0.6, bow); out.y = RAFT.floor + 0.04 * Math.sin(s.time * 2.3); return out;
}
