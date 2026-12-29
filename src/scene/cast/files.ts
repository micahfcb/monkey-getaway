/** Reads the files that art/cast/plush.py writes: one skeleton, a near and a far mesh with up to four bones per point, and two pictures. */
import { BufferAttribute, BufferGeometry, type Texture } from "three";
import { asset, get } from "../../asset.ts";
import type { Quality } from "../../sim/types.ts";
import { loadPicture } from "../kit.ts";

/** `pos`: place of the joint in the resting toy. `parent`: place in the list, or -1. */
export type Joint = { name: string; pos: [number, number, number]; parent: number };
/** Places in the files have 12 bits, like in art/cast/plush.py. */
const STEPS = 4095;
export type Pattern = { joints: Joint[]; near: BufferGeometry; far: BufferGeometry; color: Texture; relief: Texture; dispose(): void };
type Head = { bones: Joint[]; meshes: { name: string; verts: number; tris: number; min: number[]; max: number[] }[] };

export async function loadPattern(name: string, quality: Quality): Promise<Pattern> {
  const path = `models/cast/${name}`;
  const [file, color, relief] = await Promise.all([get(asset(`${path}.bin`)), loadPicture(`${path}-color.webp`, quality, true), loadPicture(`${path}-relief.webp`, quality, false)]);
  const data = await new Response(file.body!.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer();
  return readPattern(data, color, relief);
}

/** Decode a model independently of how it was loaded. */
export function readPattern(data: ArrayBuffer, color: Texture, relief: Texture): Pattern {
  const { head, meshes } = read(data);
  const near = meshes.get("near")!, far = meshes.get("far") ?? near;
  return { joints: head.bones, near, far, color, relief, dispose() { near.dispose(); far.dispose(); color.dispose(); relief.dispose(); } };
}

function read(data: ArrayBuffer): { head: Head; meshes: Map<string, BufferGeometry> } {
  const long = new DataView(data).getUint32(0, true), bytes = new Uint8Array(data), head = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + long))) as Head, meshes = new Map<string, BufferGeometry>();
  let at = 4 + long;
  /** Steps between numbers, low bytes first, then high bytes. The sign sits in the lowest bit. */
  const wide = (n: number) => { const out = new Uint16Array(n); for (let i = 0, v = 0; i < n; i++) { const z = bytes[at + i] | (bytes[at + n + i] << 8); v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; out[i] = v; } at += n * 2; return out; };
  const four = (n: number, count: number) => { const out = new Uint8Array(n * 4); for (let k = 0; k < count; k++) { for (let i = 0, v = 0; i < n; i++) { v = (v + bytes[at + i]) & 255; out[i * 4 + k] = v; } at += n; } return out; };
  for (const m of head.meshes) {
    const n = m.verts, g = new BufferGeometry(), position = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    for (let k = 0; k < 3; k++) { const p = wide(n), s = (m.max[k] - m.min[k]) / STEPS; for (let i = 0; i < n; i++) position[i * 3 + k] = m.min[k] + p[i] * s; }
    for (let k = 0; k < 2; k++) { const p = wide(n); for (let i = 0; i < n; i++) uv[i * 2 + k] = p[i] / STEPS; }
    g.setAttribute("position", new BufferAttribute(position, 3)); g.setAttribute("uv", new BufferAttribute(uv, 2));
    g.setAttribute("normal", new BufferAttribute(new Int8Array(four(n, 3).buffer), 4, true)); g.setAttribute("aFlag", new BufferAttribute(four(n, 4), 4, true));
    g.setAttribute("skinIndex", new BufferAttribute(four(n, 4), 4)); g.setAttribute("skinWeight", new BufferAttribute(four(n, 4), 4, true));
    g.setIndex(new BufferAttribute(wide(m.tris * 3), 1)); g.computeBoundingSphere(); meshes.set(m.name, g);
  }
  return { head, meshes };
}
