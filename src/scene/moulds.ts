/** Reads the packed mesh files that art/lib writes: places, UV, normals, four flags (see `finish`), one bone per point, triangles. */
import { BufferAttribute, BufferGeometry } from "three";

/** A bone lies at `pos` in the space of the whole model. `rot` is w, x, y, z. */
export type Bone = { name: string; pos: number[]; rot: number[]; parent: string | null };
export type Mould = { geometry: BufferGeometry; bones: Bone[] };
type Info = { name: string; verts: number; tris: number; min: number[]; max: number[]; bones: Bone[] };

export async function readMeshes(file: Response): Promise<Map<string, Mould>> {
  const data = await new Response(file.body!.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer();
  const headLength = new DataView(data).getUint32(0, true), bytes = new Uint8Array(data), meshes = new Map<string, Mould>();
  const head = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + headLength))) as { meshes: Info[] };
  let at = 4 + headLength;
  /** Steps between numbers, low bytes first, then high bytes. The sign sits in the lowest bit. */
  const wide = (n: number) => {
    const out = new Uint16Array(n);
    for (let i = 0, v = 0; i < n; i++) { const z = bytes[at + i] | (bytes[at + n + i] << 8); v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; out[i] = v; }
    at += n * 2; return out;
  };
  const narrow = (n: number) => { const out = new Uint8Array(n); for (let i = 0, v = 0; i < n; i++) { v = (v + bytes[at + i]) & 255; out[i] = v; } at += n; return out; };
  for (const m of head.meshes) {
    const n = m.verts, g = new BufferGeometry(), position = new Float32Array(n * 3), uv = new Float32Array(n * 2), normal = new Int8Array(n * 4), flags = new Uint8Array(n * 4);
    for (let k = 0; k < 3; k++) { const p = wide(n), s = (m.max[k] - m.min[k]) / 65535; for (let i = 0; i < n; i++) position[i * 3 + k] = m.min[k] + p[i] * s; }
    for (let k = 0; k < 2; k++) { const p = wide(n); for (let i = 0; i < n; i++) uv[i * 2 + k] = p[i] / 65535; }
    for (let k = 0; k < 3; k++) { const p = narrow(n); for (let i = 0; i < n; i++) normal[i * 4 + k] = p[i]; }
    for (let k = 0; k < 4; k++) { const p = narrow(n); for (let i = 0; i < n; i++) flags[i * 4 + k] = p[i]; }
    const bone = narrow(n);
    g.setAttribute("position", new BufferAttribute(position, 3)); g.setAttribute("normal", new BufferAttribute(normal, 4, true));
    g.setAttribute("uv", new BufferAttribute(uv, 2)); g.setAttribute("aFlag", new BufferAttribute(flags, 4, true));
    if (m.bones.length) {
      const index = new Uint8Array(n * 4), weight = new Uint8Array(n * 4);
      for (let i = 0; i < n; i++) { index[i * 4] = bone[i]; weight[i * 4] = 255; }
      g.setAttribute("skinIndex", new BufferAttribute(index, 4)); g.setAttribute("skinWeight", new BufferAttribute(weight, 4, true));
    }
    g.setIndex(new BufferAttribute(wide(m.tris * 3), 1)); g.computeBoundingBox(); g.computeBoundingSphere();
    meshes.set(m.name, { geometry: g, bones: m.bones });
  }
  return meshes;
}
