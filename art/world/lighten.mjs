/**
 * Adds light twins to the baked models, for the distance and for weak tablets. They use the same picture as the full model, so a change is hard to see.
 *   node art/world/lighten.mjs        after every bake of toys.py or scenery.py
 * A twin is called `<model>.mid` or `<model>.light`. The file format is that of art/lib/studio.py, read by src/scene/moulds.ts.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { deflateSync, inflateSync } from "node:zlib";
import { MeshoptSimplifier as S } from "meshoptimizer";

/** Triangles that a twin may keep. The level "" makes a model of its own, called `leaves`. */
const TWINS = {
  toys: {
    mid: { cord: 14, leaf: 20, flower: 100, bud: 22 },
    light: { cord: 14, leaf: 8, flower: 52, bud: 12, banana: 36, peel: 70, ball: 48, rock: 70, wheel: 190, axle: 64, eye: 40, truck: 580, jeep: 360, van: 260, tractor: 280, pig: 200, "pig.head": 190, "pig.leg": 34, cow: 230, "cow.head": 210, "cow.leg": 34, horse: 230, "horse.head": 190, "horse.leg": 34, trex: 260, "trex.head": 240, "trex.jaw": 90, "trex.arm": 40, "trex.leg": 90 },
  },
  scenery: {
    // Small leaves on the branches: the far crown is good enough for them, also close.
    "": { "crown.far": 108 },
    mid: { puff: 100, crown: 270, trunk: 110, arm: 130, bush: 90, skirt: 80, stem: 48 },
    light: { "puff.far": 30, "crown.far": 84, leaves: 30, "trunk.far": 32, "arm.far": 36, bush: 36, farmhouse: 210, barn: 170, cliff: 150, lighthouse: 420, planet: 330, fence: 24, hay: 44, stone: 26, reed: 52, sprig: 20, tuft: 40, bloom: 14, pad: 12 },
  },
};

/** Leaves in the distance are plain green, with one place of the picture for all points. Without seams a few triangles make a smooth ball. */
const PLAIN = /^(puff\.far|crown\.far|leaves)$/;
function plain(m) {
  let best = 0, spot = 0; const [, , , u, v] = m.wides;
  for (let i = 0; i < m.index.length; i += 3) { const [a, b, c] = m.index.subarray(i, i + 3), area = Math.abs((u[b] - u[a]) * (v[c] - v[a]) - (u[c] - u[a]) * (v[b] - v[a])); if (area > best) { best = area; spot = [a, b, c]; } }
  const mean = (w) => Math.round((w[spot[0]] + w[spot[1]] + w[spot[2]]) / 3), first = new Map(), to = [], near = (i) => m.wides.slice(0, 3).map((w) => Math.round(w[i] / 400)).join();
  for (let i = 0; i < m.verts; i++) { const k = near(i); if (!first.has(k)) first.set(k, i); to.push(first.get(k)); }
  const index = []; for (let i = 0; i < m.index.length; i += 3) { const t = [0, 1, 2].map((k) => to[m.index[i + k]]); if (new Set(t).size === 3) index.push(...t); }
  return { ...m, wides: [...m.wides.slice(0, 3), u.map(() => mean(u)), v.map(() => mean(v))], index: Uint16Array.from(index) };
}

await S.ready;
for (const [file, levels] of Object.entries(TWINS)) {
  const path = new URL(`../../public/models/world/${file}.bin`, import.meta.url), data = inflateSync(readFileSync(path)), length = data.readUInt32LE(0), head = JSON.parse(data.subarray(4, 4 + length)); let at = 4 + length;
  const wide = (n) => { const out = new Uint16Array(n); for (let i = 0, v = 0; i < n; i++) { const z = data[at + i] | (data[at + n + i] << 8); v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; out[i] = v; } at += n * 2; return out; };
  const narrow = (n) => { const out = new Uint8Array(n); for (let i = 0, v = 0; i < n; i++) { v = (v + data[at + i]) & 255; out[i] = v; } at += n; return out; };
  const all = head.meshes.map((m) => ({ ...m, wides: Array.from({ length: 5 }, () => wide(m.verts)), narrows: Array.from({ length: 8 }, () => narrow(m.verts)), index: wide(m.tris * 3) })).filter((m) => !/(\.(mid|light)|^leaves)$/.test(m.name));
  const twins = [];
  for (const [level, list] of Object.entries(levels)) for (const [name, keep] of Object.entries(list)) {
    let m = [...all, ...twins].find((x) => x.name === name); const green = level === "light" && PLAIN.test(name); if (m && green) m = plain(m); if (!m) throw new Error(`${file} has no ${name}`);
    const place = new Float32Array(m.verts * 3), rest = new Float32Array(m.verts * 5);
    for (let i = 0; i < m.verts; i++) for (let k = 0; k < 3; k++) { place[i * 3 + k] = m.min[k] + (m.wides[k][i] * (m.max[k] - m.min[k])) / 65535; rest[i * 5 + k] = ((m.narrows[k][i] << 24) >> 24) / 127; if (k < 2) rest[i * 5 + 3 + k] = m.wides[3 + k][i] / 65535; }
    // Normals count a little, so round forms stay round. The outline counts most. Edges between two pieces of the picture stay where they are.
    const [fewer] = S.simplifyWithAttributes(new Uint32Array(m.index), place, 3, rest, 5, [0.25, 0.25, 0.25, 2, 2], null, keep * 3, 1, green ? ["Permissive"] : []);
    const used = [...new Set(fewer)], to = new Map(used.map((v, i) => [v, i])), short = (a) => a.constructor.from(used, (v) => a[v]);
    twins.push({ ...m, name: level ? `${name.replace(/\.far$/, "")}.${level}` : "leaves", verts: used.length, tris: fewer.length / 3, wides: m.wides.map(short), narrows: m.narrows.map(short), index: Uint16Array.from(fewer, (v) => to.get(v)) });
  }
  const parts = [], every = [...all, ...twins];
  const putWide = (a) => { const n = a.length, out = Buffer.alloc(n * 2); for (let i = 0, last = 0; i < n; i++) { const d = ((a[i] - last) << 16) >> 16, z = ((d << 1) ^ (d >> 31)) & 65535; out[i] = z & 255; out[n + i] = z >> 8; last = a[i]; } parts.push(out); };
  const putNarrow = (a) => { const out = Buffer.alloc(a.length); for (let i = 0, last = 0; i < a.length; i++) { out[i] = (a[i] - last) & 255; last = a[i]; } parts.push(out); };
  for (const m of every) { m.wides.forEach(putWide); m.narrows.forEach(putNarrow); putWide(m.index); }
  const text = Buffer.from(JSON.stringify({ ...head, meshes: every.map(({ wides, narrows, index, ...info }) => info) })), size = Buffer.alloc(4); size.writeUInt32LE(text.length); const out = deflateSync(Buffer.concat([size, text, ...parts]), { level: 9 });
  writeFileSync(path, out); console.log(file, `${(out.length / 1000).toFixed(0)} kB`, twins.map((t) => `${t.name} ${t.tris}`).join(", "));
}
