/** Turns a rule "how far is this place from the skin" into one smooth, stuffed mesh (surface nets). For clouds, the sun and stand-ins. */
import { BufferAttribute, BufferGeometry } from "three";

export type Field = (x: number, y: number, z: number) => number;
/** Balls that melt into each other like cotton: x, y, z, radius each. `melt`: how far the joint reaches. */
export function balls(list: number[][], melt: number): Field {
  return (x, y, z) => {
    let d = 1e9;
    for (const [bx, by, bz, r] of list) {
      const e = Math.hypot(x - bx, y - by, z - bz) - r, h = Math.max(melt - Math.abs(d - e), 0) / melt;
      d = Math.min(d, e) - h * h * melt * 0.25;
    }
    return d;
  };
}
/** `lo`, `hi`: corners of the box to search. `n`: cells along its longest side. */
export function stuffed(field: Field, lo: number[], hi: number[], n: number): BufferGeometry {
  const s = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / n, [nx, ny, nz] = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / s) + 1);
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k), v = new Float32Array(nx * ny * nz), id = new Int32Array(v.length).fill(-1);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[at(i, j, k)] = field(lo[0] + i * s, lo[1] + j * s, lo[2] + k * s);
  const points: number[] = [], normals: number[] = [], index: number[] = [], e = s * 0.4;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let n = 0, x = 0, y = 0, z = 0;
    for (let a = 0; a < 8; a++) for (let b = 0; b < 3; b++) {
      if (a & (1 << b)) continue;
      const c = a | (1 << b), va = v[at(i + (a & 1), j + ((a >> 1) & 1), k + (a >> 2))], vc = v[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))];
      if (va < 0 === vc < 0) continue;
      const t = va / (va - vc); n++;
      x += (a & 1) + (b === 0 ? t : 0); y += ((a >> 1) & 1) + (b === 1 ? t : 0); z += (a >> 2) + (b === 2 ? t : 0);
    }
    if (!n) continue;
    const px = lo[0] + (i + x / n) * s, py = lo[1] + (j + y / n) * s, pz = lo[2] + (k + z / n) * s;
    const gx = field(px + e, py, pz) - field(px - e, py, pz), gy = field(px, py + e, pz) - field(px, py - e, pz), gz = field(px, py, pz + e) - field(px, py, pz - e), l = Math.hypot(gx, gy, gz) || 1;
    id[at(i, j, k)] = points.length / 3; points.push(px, py, pz); normals.push(gx / l, gy / l, gz / l);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) index.push(a, c, b, a, d, c); else index.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = v[at(i, j, k)] < 0;
    if (o !== v[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !o);
    if (o !== v[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !o);
    if (o !== v[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !o);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(points), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(normals), 3)); g.setIndex(index);
  return g;
}
