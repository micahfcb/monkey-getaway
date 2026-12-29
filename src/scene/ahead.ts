/** Long things in one mesh: the water, the cord, the stones. Their triangles are sorted along the way, so that one number leaves out all that lies behind the camera. */
import type { BufferGeometry, PerspectiveCamera } from "three";

const STEP = 4;
export type Ahead = { frame(camera: PerspectiveCamera): void };
/** Sorts `index` in place and puts it into `g`. `place`: x, y, z of the points in renderer axes. `most`: metres before the camera where it ends, `least`: where it begins.
 * `high`: above this height the camera sees everything. */
export function sortAhead(g: BufferGeometry, index: number[], place: ArrayLike<number>, most = Infinity, least = 0, high = 16): Ahead {
  const count = index.length / 3, row = new Int32Array(count); let first = Infinity, last = -Infinity;
  for (let i = 0; i < count; i++) { const z = Math.max(-place[index[i * 3] * 3 + 2], -place[index[i * 3 + 1] * 3 + 2], -place[index[i * 3 + 2] * 3 + 2]); row[i] = Math.floor(z / STEP); first = Math.min(first, row[i]); last = Math.max(last, row[i]); }
  if (!count) return { frame() {} };
  const starts = new Uint32Array(last - first + 2); for (let i = 0; i < count; i++) starts[row[i] - first + 1]++; for (let i = 1; i < starts.length; i++) starts[i] += starts[i - 1];
  const next = starts.slice(), out = new Array<number>(index.length);
  for (let i = 0; i < count; i++) { const o = next[row[i] - first]++ * 3; out[o] = index[i * 3]; out[o + 1] = index[i * 3 + 1]; out[o + 2] = index[i * 3 + 2]; }
  g.setIndex(out);
  const at = (z: number) => starts[Math.max(0, Math.min(starts.length - 1, Math.floor(z / STEP) - first))] * 3;
  return {
    frame(camera) {
      // What lies behind it is left out only while it looks along the way, or straight back. In the opening it looks at the monkey, and on the pages of the menu anywhere.
      const look = camera.matrixWorld.elements[10], z = -camera.position.z, far = most === Infinity || camera.position.y > high ? Infinity : most;
      // What only begins far away is the coarse twin of something else. Where that one is drawn as a whole, the twin is not needed.
      if (least) { const none = camera.position.y > high || Math.abs(look) < 0.7, a = look > 0 ? at(z + least) : 0, b = look > 0 ? index.length : at(z - least + STEP * 3); g.setDrawRange(a, none ? 0 : Math.max(0, b - a)); return; }
      if (Math.abs(look) < 0.7) { g.setDrawRange(0, Infinity); return; }
      // A triangle is sorted by its far end, so looking back needs a wider margin.
      const a = look > 0 ? at(z - 2) : far === Infinity ? 0 : at(z - far), b = look < 0 ? at(z + 10) : far === Infinity ? index.length : at(z + far); g.setDrawRange(a, Math.max(0, b - a));
    },
  };
}
