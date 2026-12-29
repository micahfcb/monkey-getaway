/** The trunks of art/world/dam.py, for both places of the beaver. */
import { BufferAttribute, type BufferGeometry } from "three";
import { clamp } from "../random.ts";

/** Length of a trunk, height of the cut, bare wood on each side of it. */
export const LONG = 5, CUT = 1.3, BITE = 0.6;

/** Marks the points that a bite reaches: bare wood (felt) beside the cut. */
export function withBites(from: BufferGeometry, name: string): BufferGeometry {
  const g = from.clone(), { position: p, aFlag } = g.attributes, bite = new Float32Array(p.count * 2);
  if (name === "log" || name === "stump") for (let i = 0; i < p.count; i++) {
    const h = name === "log" ? 1 - p.getY(i) / BITE : 1 - (CUT - p.getY(i)) / BITE, bare = Math.round(aFlag.getW(i) * 8) === 3 && h > -0.02;
    if (bare) { bite[i * 2] = clamp(h); bite[i * 2 + 1] = 1; }
  }
  g.setAttribute("aBite", new BufferAttribute(bite, 2)); return g;
}
