/**
 * The pieces of the jungle: bent wood, stuffed bushes and big felt leaves. Each is a formula, sampled as finely as asked, so the light
 * twins for the distance need no files. Seams are numbers on the points, and `cloth.ts` draws the threads.
 * All points go into one pair of big lists that are used again for each slab, because this runs while the player waits.
 */
import { BufferAttribute, BufferGeometry } from "three";
import { clamp, mix, random } from "../random.ts";

export type V3 = [number, number, number];
/** Fineness: 0 far away, 1 between, 2 beside the camera. */
export type Fine = 0 | 1 | 2;
/** How the cloth is sewn. The order is known in cloth.ts. */
export const SEWN = { bark: 0, leaf: 1, bush: 2, plain: 3, bloom: 4, rock: 5, ember: 6, other: 7 } as const;
/** What `other` cloth can be. The number lies in the third seam number of each point. */
export const CLOTH = { sail: 0, net: 1, falls: 2, rings: 3, rope: 4, planks: 5, rib: 6 } as const;
/** Ball number of a rock that is a lamp: it glows as a whole. */
export const LAMP = 0.97;
/** All places from which something at this z can be seen: x from, x to, y from, y to. The camera only flies forward, so it is always nearer to the start. */
export type Eyes = (z: number) => readonly [number, number, number, number];
const pick = (fine: Fine, far: number, mid: number, near: number) => (fine === 2 ? near : fine === 1 ? mid : far);

/** Metres that one step of the whole numbers in a finished mesh stands for, times 32767. A slab and all that leans out of it fits. */
export const REACHES = 40;
const SEW = 32;
let room = 0, place = new Float32Array(0), normal = new Float32Array(0), color = new Float32Array(0), sew = new Float32Array(0), how = new Float32Array(0), to = new Int32Array(0), index = new Uint32Array(0);

/** Collects the points of many pieces for one mesh. Solid pieces lose the side that no eye can see, and all that lies under the ground. */
export class Cloth {
  n = 0; t = 0;
  readonly eyes: Eyes | null; readonly ground: (x: number, z: number) => number; readonly near: number; readonly far: number;
  /** `near`, `far`: from how many metres before it a piece in this form is seen. */
  constructor(eyes: Eyes | null, ground: (x: number, z: number) => number, near = 0.5, far = 90) { this.eyes = eyes; this.ground = ground; this.near = near; this.far = far; }
  /** Room for so many more points and triangles. */
  need(points: number, faces: number): void {
    if (this.n + points > room) {
      room = Math.max(room * 2, this.n + points, 16384); const more = (a: Float32Array, k: number) => { const b = new Float32Array(room * k); b.set(a); return b; };
      place = more(place, 3); normal = more(normal, 3); color = more(color, 4); sew = more(sew, 3); how = more(how, 3); to = new Int32Array(room);
    }
    if ((this.t + faces) * 3 > index.length) { const b = new Uint32Array(Math.max(index.length * 2, (this.t + faces) * 3, 65536)); b.set(index); index = b; }
  }
  /** One point. Axes of the rules. `sew`: see `SEWN` in cloth.ts. `sun`: how much of it arrives. `sway`: how far the wind moves it. All 0 to 1. */
  point(x: number, y: number, z: number, r: number, g: number, b: number, sun: number, s0: number, s1: number, s2: number, id: number, style: number, sway: number): void {
    const i = this.n++, i3 = i * 3, i4 = i * 4; place[i3] = x; place[i3 + 1] = y; place[i3 + 2] = -z; color[i4] = r; color[i4 + 1] = g; color[i4 + 2] = b; color[i4 + 3] = sun;
    sew[i3] = s0; sew[i3 + 1] = s1; sew[i3 + 2] = s2; how[i3] = style; how[i3 + 1] = id; how[i3 + 2] = sway;
  }
  face(a: number, b: number, c: number, solid: boolean): void {
    const p = place, a3 = a * 3, b3 = b * 3, c3 = c * 3, x = p[a3], y = p[a3 + 1], z = p[a3 + 2], bx = p[b3] - x, by = p[b3 + 1] - y, bz = p[b3 + 2] - z, cx = p[c3] - x, cy = p[c3 + 1] - y, cz = p[c3 + 2] - z;
    let nx = by * cz - bz * cy, ny = bz * cx - bx * cz, nz = bx * cy - by * cx; if (nx * nx + ny * ny + nz * nz < 1e-12) return;
    if (this.eyes && solid) {
      // Out of the solid, by the normal of a point. Then the eye that sees it best.
      const n = normal; if (nx * (n[a3] + n[b3] + n[c3]) + ny * (n[a3 + 1] + n[b3 + 1] + n[c3 + 1]) + nz * (n[a3 + 2] + n[b3 + 2] + n[c3 + 2]) < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const e = this.eyes(-z); if (Math.max(nx * (e[0] - x), nx * (e[1] - x)) + Math.max(ny * (e[2] - y), ny * (e[3] - y)) + Math.max(nz * this.near, nz * this.far) <= 0) return;
    }
    const o = this.t++ * 3; index[o] = a; index[o + 1] = b; index[o + 2] = c;
  }
  /** Joins the last (nu + 1) * (nv + 1) points to a surface, and gives them normals from their neighbours. `ring`: the first and last column are the same place. */
  grid(nu: number, nv: number, ring: boolean, solid: boolean, out: 1 | -1): void {
    const w = nu + 1, o = this.n - w * (nv + 1), p = place, n = normal;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const l = o + j * w + (i ? i - 1 : ring ? nu - 1 : 0), r = o + j * w + (i < nu ? i + 1 : ring ? 1 : nu), d = o + (j ? j - 1 : 0) * w + i, u = o + (j < nv ? j + 1 : nv) * w + i, k = (o + j * w + i) * 3;
      const ax = p[r * 3] - p[l * 3], ay = p[r * 3 + 1] - p[l * 3 + 1], az = p[r * 3 + 2] - p[l * 3 + 2], bx = p[u * 3] - p[d * 3], by = p[u * 3 + 1] - p[d * 3 + 1], bz = p[u * 3 + 2] - p[d * 3 + 2];
      const x = (ay * bz - az * by) * out, y = (az * bx - ax * bz) * out, z = (ax * by - ay * bx) * out, m = Math.sqrt(x * x + y * y + z * z); if (m > 1e-9) { n[k] = x / m; n[k + 1] = y / m; n[k + 2] = z / m; } else { n[k] = 0; n[k + 1] = 1; n[k + 2] = 0; }
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = o + j * w + i; if (out > 0) { this.face(a, a + 1, a + w, solid); this.face(a + 1, a + w + 1, a + w, solid); } else { this.face(a, a + w, a + 1, solid); this.face(a + 1, a + w, a + w + 1, solid); } }
  }
  /** The finished mesh around a middle: whole numbers of 16 bits, 24 bytes a point. The mesh needs the scale `REACHES`. Then the lists are empty again. */
  *pack(mx: number, my: number, mz: number): Generator<void, BufferGeometry> {
    const { n } = this, used = to; used.fill(0, 0, n); let faces = 0;
    // What lies under the ground goes too. The question is dear, so it is asked once for each low point.
    const deep = (i: number) => { const y = place[i * 3 + 1]; return y < 1.2 && y < this.ground(place[i * 3], -place[i * 3 + 2]) - 0.25; };
    for (let i = 0; i < n; i++) { if (i % 1024 === 1023) yield; used[i] = place[i * 3 + 1] < 1.2 && deep(i) ? -2 : -1; } yield;
    for (let i = 0; i < this.t; i++) { if (i % 4096 === 4095) yield; const a = index[i * 3], b = index[i * 3 + 1], c = index[i * 3 + 2]; if (used[a] === -2 && used[b] === -2 && used[c] === -2) continue; index[faces * 3] = a; index[faces * 3 + 1] = b; index[faces * 3 + 2] = c; faces++; }
    let k = 0; const list = n > 65535 ? new Uint32Array(faces * 3) : new Uint16Array(faces * 3); for (let i = 0; i < faces * 3; i++) { const p = index[i]; if (used[p] < 0) used[p] = k++; list[i] = used[p]; } yield;
    const at = new Int16Array(k * 4), up = new Int8Array(k * 4), dye = new Uint8Array(k * 4), seams = new Int16Array(k * 4), S = 32767 / REACHES, T = 32767 / SEW, byte = (v: number) => (v <= 0 ? 0 : v >= 1 ? 255 : v * 255 + 0.5);
    for (let i = 0; i < n; i++) {
      if (i % 1024 === 1023) yield; const o = used[i] * 4; if (o < 0) continue; const i3 = i * 3, i4 = i * 4; at[o] = (place[i3] - mx) * S; at[o + 1] = (place[i3 + 1] - my) * S; at[o + 2] = (place[i3 + 2] - mz) * S;
      up[o] = normal[i3] * 127; up[o + 1] = normal[i3 + 1] * 127; up[o + 2] = normal[i3 + 2] * 127; for (let j = 0; j < 4; j++) dye[o + j] = byte(color[i4 + j]); for (let j = 0; j < 3; j++) seams[o + j] = clamp(sew[i3 + j] * T, -32767, 32767);
      // One number says how it is sewn, which ball it is (16 of them), and how far the wind moves it.
      seams[o + 3] = how[i3] * 4096 + Math.floor(how[i3 + 1] * 15.99) * 256 + Math.floor(clamp(how[i3 + 2]) * 255);
    }
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(at, 4, true)); g.setAttribute("normal", new BufferAttribute(up, 4, true)); g.setAttribute("color", new BufferAttribute(dye, 4, true)); g.setAttribute("aSew", new BufferAttribute(seams, 4, true));
    g.setIndex(new BufferAttribute(list, 1)); g.computeBoundingSphere(); this.n = this.t = 0; return g;
  }
}

/** A smooth line through points, by Catmull and Rom. Writes into `out`. */
export function curve(points: V3[]): (t: number, out: V3) => V3 {
  const n = points.length - 1;
  return (t, out) => {
    const s = clamp(t) * n, i = Math.min(n - 1, Math.floor(s)), k = s - i, a = points[i ? i - 1 : 0], b = points[i], c = points[i + 1], d = points[i + 2 > n ? n : i + 2], k2 = k * k, k3 = k2 * k;
    for (let j = 0; j < 3; j++) out[j] = 0.5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k3); return out;
  };
}
export type Wood = { line: V3[]; /** Radius along the line, 0 to 1. */ r(t: number): number; dye: V3; sun?: number; /** Roots: how far the foot spreads, and in how many folds. */ foot?: number; folds?: number; turn?: number; /** Big logs: more sides. */ big?: boolean; /** Colour on its upper side, for moss. */ moss?: V3; /** Not bark, but one of CLOTH. */ cloth?: number };
const p0: V3 = [0, 0, 0], p1: V3 = [0, 0, 0], p2: V3 = [0, 0, 0];
/** Trunks, boughs and roots: corduroy around a line. */
export function wood(c: Cloth, w: Wood, fine: Fine): void {
  const at = curve(w.line), folds = w.folds ?? 5, turn = w.turn ?? 0, sun = w.sun ?? 1, round = w.foot || w.big; let long = 0; at(0, p1); for (let i = 1; i <= 12; i++) { at(i / 12, p0); long += Math.hypot(p0[0] - p1[0], p0[1] - p1[1], p0[2] - p1[2]); p1[0] = p0[0]; p1[1] = p0[1]; p1[2] = p0[2]; }
  const nv = Math.max(3, Math.round(long / pick(fine, 1.7, w.foot ? 1.2 : 0.85, 0.5))), nu = round ? pick(fine, 8, 14, 20) : pick(fine, 5, 8, 12); c.need((nu + 1) * (nv + 1), nu * nv * 2);
  for (let j = 0; j <= nv; j++) {
    const v = j / nv; at(v, p0); at(v + 0.01, p1); at(v - 0.01, p2); let dx = p1[0] - p2[0], dy = p1[1] - p2[1], dz = p1[2] - p2[2]; const l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; dx /= l; dy /= l; dz /= l;
    // Two directions across the line. The first one lies flat, or looks forward for a trunk.
    let sx = dz, sz = -dx; if (Math.sqrt(sx * sx + sz * sz) < 0.35) { sx = 1 - dx * dx; sz = -dx * dz; } const m = Math.sqrt(sx * sx + sz * sz) || 1; sx /= m; sz /= m; const tx = dy * sz, ty = dz * sx - dx * sz, tz = -dy * sx, wide = w.r(v), down = w.foot ? w.foot * Math.exp(-v * long * 0.85) : 0;
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, a = u * Math.PI * 2 + turn, ca = Math.cos(a), sa = Math.sin(a), r = wide * (1 + 0.05 * Math.sin(a * 3 + v * 7) + (down > 0.004 ? down * (0.45 + 0.75 * Math.max(0, Math.cos(a * folds)) ** 1.5) : 0)), x = ca * r, y = sa * r, up = sa * ty, shade = 0.72 + 0.28 * clamp(0.5 + 0.7 * up), k = w.moss ? clamp((up - 0.15 + 0.3 * Math.sin(v * 31 + a * 2)) * 3) : 0, d = w.dye, q = w.moss ?? d;
      c.point(p0[0] + sx * x + tx * y, p0[1] + ty * y, p0[2] + sz * x + tz * y, mix(d[0] * shade, q[0], k), mix(d[1] * shade, q[1], k), mix(d[2] * shade, q[2], k), sun, u * 2 * Math.PI * wide, v * long, w.cloth ?? k, 0, w.cloth === undefined ? SEWN.bark : SEWN.other, 0);
    }
  }
  c.grid(nu, nv, true, true, -1);
}

/** Round nets without poles: an icosahedron, each side cut into f * f. The same few are used for every stuffed ball. */
const balls = new Map<number, { at: Float32Array; faces: Uint16Array }>();
function ball(f: number): { at: Float32Array; faces: Uint16Array } {
  const old = balls.get(f); if (old) return old;
  const g = (1 + Math.sqrt(5)) / 2, c: V3[] = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]];
  const sides = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
  const known = new Map<string, number>(), at: number[] = [], faces: number[] = [], put = (x: number, y: number, z: number) => { const l = Math.hypot(x, y, z), k = `${Math.round((x / l) * 1e4)} ${Math.round((y / l) * 1e4)} ${Math.round((z / l) * 1e4)}`; let i = known.get(k); if (i === undefined) { i = at.length / 3; at.push(x / l, y / l, z / l); known.set(k, i); } return i; };
  for (let s = 0; s < 60; s += 3) {
    const [A, B, C] = [c[sides[s]], c[sides[s + 1]], c[sides[s + 2]]], p = (i: number, j: number) => { const k = f - i - j; return put((A[0] * k + B[0] * i + C[0] * j) / f, (A[1] * k + B[1] * i + C[1] * j) / f, (A[2] * k + B[2] * i + C[2] * j) / f); };
    for (let i = 0; i < f; i++) for (let j = 0; j < f - i; j++) { faces.push(p(i, j), p(i + 1, j), p(i, j + 1)); if (i + j < f - 1) faces.push(p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)); }
  }
  const made = { at: new Float32Array(at), faces: new Uint16Array(faces) }; balls.set(f, made); return made;
}

export type Bush = { at: V3; size: V3; dye: V3; /** Colour at its foot. */ low: V3; seed: number; sun?: number; sway?: number; /** 1: a single ball, for moss, knots and the heart of a flower. More: so many balls grown into each other. */ balls?: number; /** Small flowers sewn onto it. */ bloom?: boolean; /** Loose leaves that stand off its outline. */ tufts?: number; /** Never seen from near: one step coarser. */ back?: boolean; /** Wool without leaves on it, for smoke and foam. */ wool?: boolean };
const lump = new Float32Array(8 * 8);
/** A bush: soft stuffed balls of different size, sewn into each other, with some loose leaves. No two are alike. */
export function bush(c: Cloth, b: Bush, form: Fine): void {
  const fine = (b.back && form ? form - 1 : form) as Fine;
  const rnd = random(b.seed), most = Math.min(8, Math.max(1, fine === 0 ? ((b.balls ?? 4) < 3 ? 1 : 2) : b.balls ?? 4)), [X, Y, Z] = b.at, [A, B, C] = b.size, sun = b.sun ?? 1, sway = b.sway ?? 0.16, style = b.wool || most === 1 && (b.balls ?? 4) === 1 ? SEWN.plain : b.bloom ? SEWN.bloom : SEWN.bush, big = (A + B + C) / 3, turn = rnd() * 6.283;
  // The first ball is the body. The others sit around its upper half and look out of it.
  for (let i = 0; i < 8 && i < (b.balls ?? 4); i++) {
    const o = i * 8, a = turn + i * 2.4 + rnd() * 0.7, h = i ? mix(-0.25, 0.75, rnd()) : 0, far = i ? mix(0.5, 0.66, rnd()) : 0, f = Math.sqrt(1 - h * h) * far, s = i ? mix(0.4, 0.62, rnd()) : (b.balls ?? 4) === 1 ? 1 : 0.8; if (i >= most) break;
    lump[o] = X + Math.cos(a) * f * A; lump[o + 1] = Y + (i ? h * far : 0) * B; lump[o + 2] = Z + Math.sin(a) * f * C; lump[o + 3] = s * A * mix(0.9, 1.1, rnd()); lump[o + 4] = s * B * mix(0.85, 1.05, rnd()); lump[o + 5] = s * C * mix(0.9, 1.1, rnd()); lump[o + 6] = rnd();
  }
  for (let i = 0; i < most; i++) {
    const o = i * 8, x = lump[o], y = lump[o + 1], z = lump[o + 2], rx = lump[o + 3], ry = lump[o + 4], rz = lump[o + 5], id = lump[o + 6], R = (rx + ry + rz) / 3, net = ball(big < 0.6 ? pick(fine, 1, 2, 2) : big < 1.4 || i ? pick(fine, i ? 1 : 2, 2, 3) : pick(fine, 2, 3, 4)), { at, faces } = net, first = c.n, count = at.length / 3, cy = Math.cos(id * 6.283), sy = Math.sin(id * 6.283), w1 = id * 19, w2 = id * 43;
    c.need(count, faces.length / 3); const inside = to;
    for (let k = 0; k < count; k++) {
      const dx = at[k * 3], dy = at[k * 3 + 1], dz = at[k * 3 + 2], fat = 1 + 0.05 * Math.sin(dx * 3 + w1) * Math.sin(dz * 3.4 + w2) + 0.05 * Math.sin(dy * 4 + w2 + dx * 2), px = x + dx * rx * fat, py = y + dy * ry * fat, pz = z + dz * rz * fat;
      // Where two balls meet, the cloth is pulled in and gets little light.
      let open = 1; inside[k] = 0; for (let j = 0; j < most; j++) if (j !== i) { const q = j * 8, ex = (px - lump[q]) / lump[q + 3], ey = (py - lump[q + 1]) / lump[q + 4], ez = (pz - lump[q + 2]) / lump[q + 5], e = Math.sqrt(ex * ex + ey * ey + ez * ez); if (e < 0.9) inside[k] = 1; open = Math.min(open, clamp((e - 0.82) / 0.42)); }
      const h = clamp(0.5 + 0.52 * ((py - Y) / B)), t = h * mix(0.45, 1, open), n = c.n * 3, nx = dx / rx, ny = dy / ry, nz = dz / rz, l = Math.sqrt(nx * nx + ny * ny + nz * nz);
      c.point(px, py, pz, mix(b.low[0], b.dye[0], t), mix(b.low[1], b.dye[1], t), mix(b.low[2], b.dye[2], t), sun, (dx * cy + dz * sy) * R, dy * R, (dz * cy - dx * sy) * R, id, style, sway * h); normal[n] = nx / l; normal[n + 1] = ny / l; normal[n + 2] = -nz / l;
    }
    for (let k = 0; k < faces.length; k += 3) { const p = faces[k], q = faces[k + 1], r = faces[k + 2]; if (inside[p] && inside[q] && inside[r]) continue; c.face(first + p, first + r, first + q, true); }
  }
  const tufts = fine ? Math.round((b.tufts ?? 0) * (fine === 2 ? 1 : 0.7)) : 0;
  for (let i = 0; i < tufts; i++) {
    const o = Math.floor(rnd() * most) * 8, a = rnd() * 6.283, h = mix(-0.1, 0.95, rnd()), f = Math.sqrt(1 - h * h), tone = mix(1.1, 1.75, rnd()), long = mix(0.4, 0.75, rnd()) * mix(0.8, 1.2, clamp(big / 3));
    leaf(c, { at: [lump[o] + Math.cos(a) * f * lump[o + 3] * 0.96, lump[o + 1] + h * lump[o + 4] * 0.96, lump[o + 2] + Math.sin(a) * f * lump[o + 5] * 0.96], yaw: Math.PI / 2 - a + mix(-0.7, 0.7, rnd()), rise: mix(-0.3, 0.9, clamp(h + 0.2)), long, wide: long * 0.3, droop: 0.4, dye: [b.dye[0] * tone, b.dye[1] * tone, b.dye[2] * tone], sun: sun, small: true }, fine);
  }
}

export type Leaf = { at: V3; /** Heading, and how steeply it leaves the stem: both in radians. */ yaw: number; rise: number; long: number; wide: number; /** How far the tip hangs down, as a share of its length. */ droop: number; dye: V3; /** Deep cuts in the edge, as on a banana leaf. 0 none. */ cuts?: number; sun?: number; roll?: number; heart?: boolean; /** Needs few points at any distance. */ small?: boolean };
/** One big leaf of felt with a sewn rib. */
export function leaf(c: Cloth, l: Leaf, fine: Fine): void {
  const hx = Math.sin(l.yaw), hz = Math.cos(l.yaw), up = Math.sin(l.rise), out = Math.cos(l.rise), cuts = fine ? l.cuts ?? 0 : 0, nv = l.small ? pick(fine, 2, 2, 3) : cuts && fine === 2 ? cuts * 2 : pick(fine, 2, 3, 6), roll = l.roll ?? 0, sun = l.sun ?? 1; c.need(3 * (nv + 1), nv * 4);
  for (let j = 0; j <= nv; j++) {
    const v = j / nv, k = Math.max(0.02, l.heart ? Math.sin(Math.PI * (1 - (1 - v) ** 1.9)) ** 0.62 : Math.sin(Math.PI * Math.min(1, v * 0.94 + 0.06) ** 0.82) ** 0.72), cut = cuts ? 1 - 0.42 * (Math.cos(v * cuts * Math.PI * 2) * 0.5 + 0.5) : 1, far = l.long * v, x = out * far * (1 - 0.12 * v * v), rise = up * far - l.droop * l.long * v * v, tone = mix(0.74, 1.12, v);
    for (let s = -1; s <= 1; s++) { const w = k * l.wide * s * (s ? cut : 1), y = rise + (s ? 0.24 * l.wide * k - (cuts ? 0.12 * v * l.wide : 0) : 0) + w * roll, m = s ? tone * 0.9 : tone; c.point(l.at[0] + hx * x + hz * w, l.at[1] + y, l.at[2] + hz * x - hx * w, l.dye[0] * m, l.dye[1] * m, l.dye[2] * m, sun, s, far, 0, 0, SEWN.leaf, v * v * 0.7); }
  }
  c.grid(2, nv, false, false, 1);
}

export type Rock = { at: V3; /** Half of its length, height and depth. */ size: V3; yaw?: number; dye: V3; low: V3; seed: number; sun?: number; /** 2 is round, 6 is nearly a box. */ square?: number; /** Dark rock with glowing seams. */ ember?: boolean; /** A lamp: it glows as a whole. */ lamp?: boolean; back?: boolean };
/** A stuffed stone: a cushion between a ball and a box. */
export function rock(c: Cloth, r: Rock, form: Fine): void {
  const fine = (r.back && form ? form - 1 : form) as Fine, [A, B, C] = r.size, big = (A + B + C) / 3, net = ball(big < 0.5 ? pick(fine, 1, 2, 3) : big < 1.3 ? pick(fine, 2, 3, 4) : pick(fine, 2, 4, 5)), { at, faces } = net, first = c.n, count = at.length / 3, rnd = random(r.seed), w1 = rnd() * 6, w2 = rnd() * 6, id = r.lamp ? LAMP : rnd() * 0.9, q = r.square ?? 3.4, cy = Math.cos(r.yaw ?? 0), sy = Math.sin(r.yaw ?? 0), sun = r.sun ?? 1, rough = r.lamp ? 0 : 0.045;
  c.need(count, faces.length / 3);
  for (let k = 0; k < count; k++) {
    const dx = at[k * 3], dy = at[k * 3 + 1], dz = at[k * 3 + 2], ax = Math.abs(dx), ay = Math.abs(dy), az = Math.abs(dz), far = (ax ** q + ay ** q + az ** q) ** (-1 / q) * (1 + rough * Math.sin(dx * 4 + w1) * Math.sin(dz * 4.4 + w2) + rough * Math.sin(dy * 5 + w2 + dx * 2)), x = dx * far * A, y = dy * far * B, z = dz * far * C;
    let nx = (Math.sign(dx) * ax ** (q - 1)) / A, ny = (Math.sign(dy) * ay ** (q - 1)) / B, nz = (Math.sign(dz) * az ** (q - 1)) / C; const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l;
    const t = clamp(0.5 + (0.55 * y) / B), n = c.n * 3; c.point(r.at[0] + x * cy + z * sy, r.at[1] + y, r.at[2] + z * cy - x * sy, mix(r.low[0], r.dye[0], t), mix(r.low[1], r.dye[1], t), mix(r.low[2], r.dye[2], t), sun, x, y, z, id, r.ember || r.lamp ? SEWN.ember : SEWN.rock, 0);
    normal[n] = nx * cy + nz * sy; normal[n + 1] = ny; normal[n + 2] = -(nz * cy - nx * sy);
  }
  for (let k = 0; k < faces.length; k += 3) c.face(first + faces[k], first + faces[k + 2], first + faces[k + 1], true);
}
export type Sheet = { /** A point of the cloth. u across and v along, 0 to 1. */ at(u: number, v: number): V3; /** Metres across and along, for the threads. */ wide: number; long: number; dye(u: number, v: number): V3; cloth: number; sun?: number; /** How far the wind moves a point. */ sway?(u: number, v: number): number; /** Points across and along, for far, middle and near. */ across: V3; along: V3; /** The first and the last column are the same place: a tube or a box. */ ring?: boolean };
/** A piece of cloth of any form: sails, nets, falling satin, pennants, the deck of a bridge, the hull of a boat. */
export function sheet(c: Cloth, s: Sheet, fine: Fine): void {
  const nu = s.across[fine], nv = s.along[fine], sun = s.sun ?? 1; c.need((nu + 1) * (nv + 1), nu * nv * 2);
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, p = s.at(u, v), d = s.dye(u, v); c.point(p[0], p[1], p[2], d[0], d[1], d[2], sun, u * s.wide, v * s.long, s.cloth, 0, SEWN.other, s.sway?.(u, v) ?? 0); }
  c.grid(nu, nv, !!s.ring, false, 1);
}
