/** What he does on a wave. */
import type { Pose } from "./pose.ts";

/** He surfs: low in the knees, one foot before the other, arms out. aside: how fast he goes to the side, -1 to 1. leap: 0 to 1, he turns over the wave. */
export function surf(p: Pose, time: number, aside: number, leap: number): void {
  const sway = Math.sin(time * 3.3), quick = Math.sin(time * 7.1), k = 1 - leap;
  p.long = 0.92 + 0.12 * leap; p.hipsX = 0.10 * k; p.hipsY = 0.75; p.chestX = 0.10 * k - 0.15 * leap; p.chestY = -0.30 + aside * 0.2; p.chestZ = -aside * 0.16; p.headY = -0.45; p.headX = -0.12; p.headZ = -aside * 0.12;
  p.handLx = 0.42; p.handLy = 0.16 + 0.07 * sway + 0.22 * leap - aside * 0.12; p.handLz = 0.10; p.handRx = -0.44; p.handRy = 0.14 - 0.07 * sway + 0.24 * leap + aside * 0.12; p.handRz = -0.04; p.curlL = p.curlR = 0.12;
  p.footLx = 0.15; p.footLy = -0.31 + 0.015 * quick; p.footLz = 0.17; p.footRx = -0.14; p.footRy = -0.31 - 0.015 * quick; p.footRz = -0.17; p.tailDown = 0.25; p.tailAside = -0.7 + 0.25 * sway; p.tailRoll = 0.15; p.brow = 0.8; p.mouth = 0.55; p.ears = -0.7;
}
