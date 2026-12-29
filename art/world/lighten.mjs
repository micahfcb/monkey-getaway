/**
 * Adds light twins to the baked models, for the distance and for weak tablets. They use the same picture as the full model, so a change is hard to see.
 *   node art/world/lighten.mjs        after every bake of toys.py or scenery.py
 * A twin is called `<model>.soft`, `<model>.mid`, `<model>.light` or `<model>.tiny`. The file format is that of art/lib/studio.py, read by src/scene/moulds.ts.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { deflateSync, inflateSync } from "node:zlib";
import { MeshoptSimplifier as S } from "meshoptimizer";

/** Triangles that a twin may keep. */
const TWINS = {
  toys: {
    mid: { cord: 14, leaf: 20, flower: 100, bud: 22 },
    light: { cord: 14, leaf: 8, flower: 52, bud: 12, banana: 36, peel: 70, ball: 48, rock: 70, wheel: 190, axle: 64, eye: 40, truck: 580, jeep: 360, van: 260, tractor: 280, pig: 200, "pig.head": 190, "pig.leg": 34, cow: 230, "cow.head": 210, "cow.leg": 34, horse: 230, "horse.head": 190, "horse.leg": 34, trex: 260, "trex.head": 240, "trex.jaw": 90, "trex.arm": 40, "trex.leg": 90 },
  },
  scenery: {
    mid: { trunk: 110, arm: 130, bush: 90, skirt: 80, stem: 48 },
    light: { trunk: 70, arm: 84, bush: 36, farmhouse: 210, barn: 170, cliff: 150, lighthouse: 420, planet: 330, fence: 24, hay: 44, stone: 26, reed: 52, sprig: 20, tuft: 40, bloom: 14, pad: 12 },
    tiny: { "trunk.far": 26, "arm.far": 26, "stem.far": 12, bush: 24, farmhouse: 120, barn: 100, cliff: 90 },
  },
  surf: {
    light: { gull: 130, "gull.wing": 34, cloud: 150, eye: 40 },
  },
  river: {
    light: { mill: 250, bridge: 420, mast: 60, ring: 110, pulley: 50, buoy: 34, cork: 12, knob: 28 },
  },
};

/**
 * Crowns are even nets of 20 n x n triangles, pressed onto a stuffed form (`net` in sew.py). Taking triangles away would leave flat facets and cut
 * across the seams of the picture. So their twins are coarser even nets, laid into the same picture. The number is n.
 * `leaves` is a small crown for the branches.
 */
const NETS = { "": { leaves: 2 }, mid: { puff: 3, crown: 4 }, soft: { puff: 2, crown: 3 }, light: { puff: 2, crown: 2, leaves: 1 }, tiny: { puff: 1, crown: 1, leaves: 1 } };
const G = (1 + Math.sqrt(5)) / 2, CORNERS = [[-1, G, 0], [1, G, 0], [-1, -G, 0], [1, -G, 0], [0, -1, G], [0, 1, G], [0, -1, -G], [0, 1, -G], [G, 0, -1], [G, 0, 1], [-G, 0, -1], [-G, 0, 1]];
const SIDES = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => { const l = Math.hypot(...a); return a.map((x) => x / l); };
/** Shares of the three corners in a direction, seen from the middle. All are positive inside. */
function shares(way, [a, b, c]) { const s = [dot(way, cross(b, c)), dot(way, cross(c, a)), dot(way, cross(a, b))], sum = s[0] + s[1] + s[2]; return s.map((x) => x / sum); }

function coarser(m, n) {
  const place = Array.from({ length: m.verts }, (_, i) => [0, 1, 2].map((k) => m.min[k] + (m.wides[k][i] * (m.max[k] - m.min[k])) / 65535)), ways = place.map(unit), all = [], index = [], known = new Map();
  // A coarse net cuts the round corners off, so it stands out a little.
  const grow = 1 + 0.09 / (n * n);
  for (const side of SIDES) {
    const corners = side.map((i) => unit(CORNERS[i])), inside = [];
    for (let i = 0; i < m.index.length; i += 3) { const t = [...m.index.subarray(i, i + 3)], mid = unit([0, 1, 2].map((k) => ways[t[0]][k] + ways[t[1]][k] + ways[t[2]][k])); if (dot(mid, corners[0]) > 0 && Math.min(...shares(mid, corners)) > 0) inside.push(t); }
    const at = (i, j) => {
      const way = unit([0, 1, 2].map((k) => corners[0][k] * (n - i - j) + corners[1][k] * i + corners[2][k] * j)); let best = -1e9, spot = null, part = null;
      for (const t of inside) { const s = shares(way, t.map((v) => ways[v])), least = Math.min(...s); if (least > best) { best = least; spot = t; part = s; } }
      const blend = (f) => spot.reduce((sum, v, k) => sum + f(v) * part[k], 0), p = [0, 1, 2].map((k) => blend((v) => place[v][k]) * grow), uv = [3, 4].map((k) => blend((v) => m.wides[k][v])), key = [...p.map((x) => Math.round(x * 500)), ...uv.map((x) => Math.round(x / 40))].join();
      if (!known.has(key)) { known.set(key, all.length); all.push({ p, uv, normal: unit([0, 1, 2].map((k) => blend((v) => (m.narrows[k][v] << 24) >> 24))), from: spot[0] }); }
      return known.get(key);
    };
    for (let i = 0; i < n; i++) for (let j = 0; i + j < n; j++) { index.push(at(i, j), at(i + 1, j), at(i, j + 1)); if (i + j < n - 1) index.push(at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)); }
  }
  const min = [0, 1, 2].map((k) => Math.min(...all.map((v) => v.p[k]))), max = [0, 1, 2].map((k) => Math.max(...all.map((v) => v.p[k])));
  return { ...m, verts: all.length, tris: index.length / 3, min, max, index: Uint16Array.from(index), wides: [...[0, 1, 2].map((k) => Uint16Array.from(all, (v) => Math.round(((v.p[k] - min[k]) / (max[k] - min[k])) * 65535))), ...[0, 1].map((k) => Uint16Array.from(all, (v) => Math.round(v.uv[k])))], narrows: [...[0, 1, 2].map((k) => Uint8Array.from(all, (v) => Math.round(v.normal[k] * 127) & 255)), ...m.narrows.slice(3).map((a) => Uint8Array.from(all, (v) => a[v.from]))] };
}

await S.ready;
for (const [file, levels] of Object.entries(TWINS)) {
  const path = new URL(`../../public/models/world/${file}.bin`, import.meta.url), data = inflateSync(readFileSync(path)), length = data.readUInt32LE(0), head = JSON.parse(data.subarray(4, 4 + length)); let at = 4 + length;
  const wide = (n) => { const out = new Uint16Array(n); for (let i = 0, v = 0; i < n; i++) { const z = data[at + i] | (data[at + n + i] << 8); v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; out[i] = v; } at += n * 2; return out; };
  const narrow = (n) => { const out = new Uint8Array(n); for (let i = 0, v = 0; i < n; i++) { v = (v + data[at + i]) & 255; out[i] = v; } at += n; return out; };
  const all = head.meshes.map((m) => ({ ...m, wides: Array.from({ length: 5 }, () => wide(m.verts)), narrows: Array.from({ length: 8 }, () => narrow(m.verts)), index: wide(m.tris * 3) })).filter((m) => !/(\.(soft|mid|light|tiny)|^leaves)$/.test(m.name));
  const twins = [];
  for (const [level, list] of Object.entries(levels)) for (const [name, keep] of Object.entries(list)) {
    const m = [...all, ...twins].find((x) => x.name === name); if (!m) throw new Error(`${file} has no ${name}`);
    const place = new Float32Array(m.verts * 3), rest = new Float32Array(m.verts * 5);
    for (let i = 0; i < m.verts; i++) for (let k = 0; k < 3; k++) { place[i * 3 + k] = m.min[k] + (m.wides[k][i] * (m.max[k] - m.min[k])) / 65535; rest[i * 5 + k] = ((m.narrows[k][i] << 24) >> 24) / 127; if (k < 2) rest[i * 5 + 3 + k] = m.wides[3 + k][i] / 65535; }
    // A bridge is flat in the file, and the game bends it. It is made lighter in its bent form, or all cuts along it would go.
    if (name === "bridge") for (let i = 0; i < m.verts; i++) { const u = place[i * 3] / 7 + 0.5; place[i * 3 + 1] += 7.6 * u * (1 - u); }
    // Normals count a little, so round forms stay round. The outline counts most. Edges between two pieces of the picture stay where they are.
    const [fewer] = S.simplifyWithAttributes(new Uint32Array(m.index), place, 3, rest, 5, [0.25, 0.25, 0.25, 2, 2], null, keep * 3, 1);
    const used = [...new Set(fewer)], to = new Map(used.map((v, i) => [v, i])), short = (a) => a.constructor.from(used, (v) => a[v]);
    twins.push({ ...m, name: `${name.replace(/\.far$/, "")}.${level}`, verts: used.length, tris: fewer.length / 3, wides: m.wides.map(short), narrows: m.narrows.map(short), index: Uint16Array.from(fewer, (v) => to.get(v)) });
  }
  if (file === "scenery") for (const [level, list] of Object.entries(NETS)) for (const [name, n] of Object.entries(list)) twins.push({ ...coarser(all.find((x) => x.name === (name === "leaves" ? "crown" : name)), n), name: level ? `${name}.${level}` : name });
  const parts = [], every = [...all, ...twins];
  const putWide = (a) => { const n = a.length, out = Buffer.alloc(n * 2); for (let i = 0, last = 0; i < n; i++) { const d = ((a[i] - last) << 16) >> 16, z = ((d << 1) ^ (d >> 31)) & 65535; out[i] = z & 255; out[n + i] = z >> 8; last = a[i]; } parts.push(out); };
  const putNarrow = (a) => { const out = Buffer.alloc(a.length); for (let i = 0, last = 0; i < a.length; i++) { out[i] = (a[i] - last) & 255; last = a[i]; } parts.push(out); };
  for (const m of every) { m.wides.forEach(putWide); m.narrows.forEach(putNarrow); putWide(m.index); }
  const text = Buffer.from(JSON.stringify({ ...head, meshes: every.map(({ wides, narrows, index, ...info }) => info) })), size = Buffer.alloc(4); size.writeUInt32LE(text.length); const out = deflateSync(Buffer.concat([size, text, ...parts]), { level: 9 });
  writeFileSync(path, out); console.log(file, `${(out.length / 1000).toFixed(0)} kB`, twins.map((t) => `${t.name} ${t.tris}`).join(", "));
}
