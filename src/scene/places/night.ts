/** The night of ocean 3. It closes in around him, blue and soft, and never black: what is near always keeps its colour. When the lighthouse shines, the next rows come out of it. */
import { nightAt, type OceanCourse } from "../../sim/rush/ocean.ts";
import { clamp, mix } from "../random.ts";
import { look } from "../shade.ts";
import { between, setLight, type Light } from "./light.ts";

/** Haze by night: how thick, where it starts, the most of it. In the light of the tower: the same. */
const DARK = [0.15, 8.5, 0.97] as const, SHOWN = [0.02, 24, 0.9] as const;
const dress = (l: Light): Light => ({
  ...l, key: [0.42, 0.55, 1.05], fillUp: [0.26, 0.32, 0.78], fillDown: [0.12, 0.14, 0.36], front: [0.42, 0.40, 0.46], rim: [0.75, 0.95, 1.7], haze: [0.055, 0.06, 0.24], hazeKey: [0.09, 0.10, 0.34], skyHigh: [0.02, 0.025, 0.16], shallow: [0.03, 0.20, 0.36], deep: [0.01, 0.05, 0.20], glow: l.glow * 1.4,
});

/** Says whether it has set the light. `day`: the light of the place now. `fresh`: it has changed. */
export function createNight(ocean: OceanCourse | undefined) {
  let was = 0;
  return (z: number, day: Light): boolean => {
    if (!ocean?.nights.length) return false;
    const { dark, shows } = nightAt(ocean, z); if (dark === 0 && was === 0) return false; was = dark; setLight(between(day, dress(day), dark));
    const at = (i: 0 | 1 | 2) => mix(day.air[i], mix(DARK[i], SHOWN[i], shows), clamp(dark * 1.15)); look.uHaze.value.set(at(0), at(1), at(2)); return true;
  };
}
