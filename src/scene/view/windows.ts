/** Keeps the queen in sight without see-through layers: what stands between the lens and her dissolves into a fine pattern (`uShow` in shade.ts).
 * And after a rescue it takes away what he has hit, because then it stands right before the lens (`uClear`). */
import { Vector3, type Vector4 } from "three";
import type { GameState } from "../../sim/types.ts";
import { look, toView } from "../kit.ts";

/** Half as wide as the free line is, and so much before her stays whole. */
const WIDE = 0.8, REST = 1.2;
export function createWindow() {
  const at = new Vector3(); let on = 0, gone = 0;
  /** `s` null: no page of the game is open. */
  return (dt: number, s: GameState | null, eye: Vector3, [low, high]: Vector4[]): void => {
    // At a flag he starts right behind its string of pennants, so there it is gone from the first picture on.
    const clears = !!s?.rush && (s.phase === "caught" || (s.monkey.safe > 0.1 && !((s.rush.foe?.struck ?? -1) >= 0))); gone = clears && s.time < 0.1 ? 1 : gone + ((clears ? 1 : 0) - gone) * (1 - Math.exp(-14 * dt)); look.uClear.value = gone > 0.02 ? gone : 0;
    const seen = !!s?.queen.sees && !s.queen.catching; on += ((seen ? 1 : 0) - on) * (1 - Math.exp(-(seen ? 11 : 7) * dt));
    if (!s || on < 0.01) { low.w = 0; return; }
    toView(s.queen.pos, at).sub(eye); low.set(at.x, at.y + 0.4, at.z, WIDE * on); high.set(at.x, at.y + 0.9, at.z, REST);
  };
}
