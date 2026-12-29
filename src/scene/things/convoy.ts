/** Small pale jeeps of the friends far back on the open land beside the river. Each starts when he comes near, drives along with him for a while, and stops. They must never look like a danger: so they are small, in washed out colours, and in the narrow canyon there are none. */
import { Color } from "three";
import { bendOf } from "../../sim/rush/shape.ts";
import { turn, type Kit } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { kindAt } from "../jungle/plan.ts";
import { clamp } from "../random.ts";
import { rollWheels } from "./movers.ts";
import type { Rig, Toybox } from "./rig.ts";

/** 2 above the colour: the skin of the toys repaints the red (skin.ts). */
const PAINT = ["#b3c4b0", "#e2d6bd", "#c6b9c4"].map((c) => { const k = new Color(c); return k.setRGB(k.r + 2, k.g + 2, k.b + 2); });
/** Metres from one to the next, how far each drives, how fast, and how far from the water the road runs. */
const EVERY = 46, FAR = 40, PACE = 3.4, ROAD = 8, SMALL = 0.62;
/** So many jeeps a level has. The box of toys needs room for them. */
export const convoyOf = ({ level }: Setup): number => (level.place === "river" && level.sections && level.course ? Math.floor((level.goal.z - 60) / EVERY) : 0);

export function createConvoy(kit: Kit, box: Toybox, setup: Setup) {
  const { level } = setup, road = new Map<number, number>();
  /** The road, in metres to the right: the first dry place, and then some more. */
  const roadAt = (z: number): number => { const k = Math.round(z / 2), at = (i: number): number => { let x = road.get(i); if (x === undefined) { const m = bendOf(i * 2); let d = 3; while (d < 30 && kit.height(m + d, i * 2) < 0.12) d += 0.4; road.set(i, (x = m + d + ROAD)); } return x; }; return (at(k - 2) + at(k - 1) + at(k) + at(k + 1) + at(k + 2)) / 5; };
  const open = (z: number): boolean => ["bank", "clearing"].includes(kindAt(level.sections!, z));
  /** How far one can drive from here before something waits on the road. */
  const room = (from: number): number => { for (let g = 0; g <= FAR; g += 1) { const z = from + g, x = roadAt(z); if (!open(z) || level.hazards.some((h) => [h.from, h.to].some((p) => Math.hypot(p.x - x, p.z - z) < h.radius + 1.7))) return g - 1; } return FAR; };
  const all: { rig: Rig; from: number; most: number; gone: number; pace: number }[] = [];
  for (let i = 0, n = convoyOf(setup); i < n; i++) { let from = 0, most = -1; for (let dz = 0; dz < EVERY - 10; dz += 4) { const z = 26 + i * EVERY + dz, m = open(z) ? room(z) : -1; if (m > most) { most = m; from = z; } } if (most < 0) continue; const rig = box.make("jeep", PAINT[i % PAINT.length]); rig.root.scale.setScalar(SMALL); all.push({ rig, from, most, gone: 0, pace: 0 }); }
  return {
    frame({ state, dt, time, camera }: Frame): void {
      const him = state.monkey.pos.z;
      for (const o of all) {
        if (him < o.from - 60) { o.gone = 0; o.pace = 0; } const on = him > o.from - 24 && o.gone < o.most; o.pace += clamp((on ? Math.min(PACE, 1 + (o.most - o.gone) * 0.8) : 0) - o.pace, -6 * dt, 4 * dt); o.gone = Math.min(o.most, o.gone + o.pace * dt);
        const z = o.from + o.gone, far = camera.position.z + z; o.rig.show(far > -4 && far < 52); if (!o.rig.shown) continue;
        const x = roadAt(z), y = kit.height(x, z), { root, body } = o.rig, k = kit.reducedMotion ? 0 : o.pace / PACE; root.position.set(x, y, -z); root.rotation.set(Math.atan2(kit.height(x, z + 1) - kit.height(x, z - 1), 2), turn(Math.atan2(roadAt(z + 3) - roadAt(z - 3), 6)), 0, "YXZ"); body.position.y = 0.02 * Math.abs(Math.sin(time * 9 + o.from)) * k; rollWheels(o.rig, o.gone / (0.42 * SMALL), 0);
      }
    },
  };
}
