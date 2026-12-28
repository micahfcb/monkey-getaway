/** Draws the small tile of wool pile that ground, plush and felt share. Made while loading, so it costs no download. */
import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat } from "three";
import type { Quality } from "../sim/types.ts";
import { random } from "./random.ts";

export function createFibre(quality: Quality): DataTexture {
  const n = 256, rnd = random(11), high = new Float32Array(n * n);
  // Short curled hairs, each a little higher than what lies below it.
  for (let i = 0; i < 5200; i++) {
    let x = rnd() * n, y = rnd() * n, a = rnd() * 6.283; const bend = (rnd() - 0.5) * 0.35, long = 7 + rnd() * 9, top = 0.25 + 0.75 * (i / 5200) * (0.6 + rnd() * 0.4);
    for (let t = 0; t < long; t++) {
      const h = top * Math.sin((Math.PI * (t + 0.5)) / long);
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) { const k = ((Math.round(y) + oy + n) % n) * n + ((Math.round(x) + ox + n) % n), e = h * (ox || oy ? 0.72 : 1); if (e > high[k]) high[k] = e; }
      x += Math.cos(a); y += Math.sin(a); a += bend; x = (x + n) % n; y = (y + n) % n;
    }
  }
  const data = new Uint8Array(n * n * 4), at = (x: number, y: number) => high[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = (y * n + x) * 4, over = ((x >> 3) + (y >> 3)) & 1, fx = ((x & 7) - 3.5) / 4, fy = ((y & 7) - 3.5) / 4;
    data[k] = 128 + Math.max(-1, Math.min(1, (at(x - 1, y) - at(x + 1, y)) * 0.9)) * 127; data[k + 1] = 128 + Math.max(-1, Math.min(1, (at(x, y - 1) - at(x, y + 1)) * 0.9)) * 127;
    data[k + 2] = Math.min(255, 40 + at(x, y) * 215); data[k + 3] = 255 * (over ? 1 - fx * fx * 0.7 : 1 - fy * fy * 0.7) * 0.9;
  }
  const t = new DataTexture(data, n, n, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = quality === "high" ? 8 : quality === "middle" ? 4 : 2; t.needsUpdate = true;
  return t;
}
