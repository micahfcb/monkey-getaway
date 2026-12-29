/** The land: stuffed patchwork hills with sewn seams, cloth of several kinds, a sand hem, and a cord along the shore. */
import { sortAhead } from "./ahead.ts";
import { Box3, BufferAttribute, BufferGeometry, Color, Frustum, Group, Matrix4, Mesh, MeshLambertMaterial, ShaderMaterial, type PerspectiveCamera } from "three";
import type { Quality } from "../sim/types.ts";
import { FALLEN, fallen } from "./fall.ts";
import { SHADE, finish, look } from "./shade.ts";
import type { Lay } from "./places/lay.ts";
import type { Light } from "./places/light.ts";
import { clamp, mix, smooth } from "./random.ts";
import { PATCH, TURN, type Land } from "./terrain.ts";

const VERTEX = /* glsl */ `
${SHADE}
attribute vec4 aLand; varying vec4 vLand; varying vec3 vW, vN;
void main() { vLand = aLand; vW = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
const FRAGMENT = /* glsl */ `
#define SHADE_FRAGMENT
${SHADE}
${FALLEN}
uniform sampler2D uFibre; uniform vec3 uGreen[5], uSand; uniform float uBeach, uEmber;
varying vec4 vLand; varying vec3 vW, vN;
float luck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec3 view = cameraPosition - vW; float far = length(view); view /= far;
  float fine = 1. - smoothstep(14., 34., far);
  vec4 pile = texture2D(uFibre, vW.xz * .92);
  // Which patch, and how far its seams are, in metres.
  vec2 cell = floor(vLand.xy), f = vLand.xy - cell - .5, d = (.5 - abs(f)) * ${PATCH.toFixed(2)};
  float seam = min(d.x, d.y), blurry = max(fwidth(vLand.x), fwidth(vLand.y)) * ${PATCH.toFixed(2)};
  float a = luck(cell), b = luck(cell + 17.3);
  // Broad change of tone over many patches, as if some had more sun over the years.
  float tone = .5 + .26 * sin(vW.x * .21 - vW.z * .13) + .24 * sin(vW.z * .31 + vW.x * .17 + 2.);
  vec3 cloth = uGreen[int(a * 4.99)]; cloth *= .92 + .16 * b;
  vec2 along = vec2(${Math.cos(TURN).toFixed(4)}, ${(-Math.sin(TURN)).toFixed(4)}), across = vec2(-along.y, along.x), tilt = (pile.rg - .5) * (1.15 * fine + .1);
  // Kinds of cloth: cord with ribs, cloth with small dots, and plain fleece.
  vec2 local = f * ${PATCH.toFixed(2)};
  float ribs = step(.74, b) * (1. - smoothstep(.02, .07, blurry)), dots = step(b, .2) * (1. - smoothstep(.02, .08, blurry));
  #ifdef SEA
  ribs *= step(uBeach + .5, vLand.z); dots *= step(uBeach + .5, vLand.z); // sand has no ribs
  #endif
  float rib = sin(local.x * 38.); tilt += along * cos(local.x * 38.) * .38 * ribs; cloth *= 1. + rib * .13 * ribs;
  vec2 g = local / .46; g.x += .5 * mod(floor(g.y), 2.); g = fract(g) - .5; float dot_ = 1. - smoothstep(.13, .13 + max(blurry * 4., .03), length(g));
  cloth = mix(cloth, cloth * 1.5 + vec3(.05, .05, .02), dot_ * dots * .75);
  // Hem of sand-coloured felt along the water, cut in soft waves and sewn on.
  float hem = vLand.z - (uBeach + .13 * sin(vLand.w * 1.7) + .11 * sin(vLand.w * .61 + 1.) * (1. + uBeach)), wide = max(fwidth(vLand.z), .015);
  float sand = 1. - smoothstep(-wide, wide, hem);
  cloth = mix(cloth, uSand * (.9 + .2 * tone), sand);
  #ifdef SEA
  // Terry cloth: small loops in uneven rows, and wet and smooth where the swell has been.
  float dry = smoothstep(1.35, 2., vW.y + .12 * sin(vW.x * 1.3) * sin(vW.z * 1.1)), near = 1. - smoothstep(9., 24., far); vec4 loops = texture2D(uFibre, vW.zx * 2.6 + .3);
  vec2 row = vW.xz * 11. + (loops.rg - .5) * 2.2; tilt += (loops.rg - .5) * 1.5 * sand * near * dry + vec2(cos(row.x), cos(row.y)) * .22 * sand * near * dry;
  cloth *= mix(1., mix(.62, 1. + .16 * sin(row.x) * sin(row.y) * near + (loops.b - .5) * .5, dry), sand);
  cloth = mix(cloth, cloth * vec3(.8, .86, 1.1), sand * (1. - dry));
  #endif
  float lip = 1. - smoothstep(0., .16, hem); lip *= 1. - sand;                                    // the felt lies on top and throws a small shade
  // Seams pull the cloth in. Two rows of thread run beside them.
  float open = 1. - sand, pull = exp(-seam * 7.) * open, side = d.x < d.y ? f.y : f.x;
  vec2 to = d.x < d.y ? along * sign(f.x) : across * sign(f.y);
  tilt += to * pull * .95 + (d.x < d.y ? across : along) * sin(side * 74.) * exp(-seam * 9.) * .3 * open * fine;
  float thread = 0., t = max(blurry, .008), run = side * ${PATCH.toFixed(2)};
  thread += (1. - smoothstep(.016, .016 + t, abs(seam - .13))) * smoothstep(.0, .1, sin(run * 26.) + .25) * open;
  thread += (1. - smoothstep(.016, .016 + t, abs(hem + .13))) * smoothstep(.0, .1, sin(vLand.w * 26.) + .25);
  thread *= 1. - smoothstep(.03, .075, blurry);
  vec3 n = normalize(vN + vec3(tilt.x, 0., tilt.y));
  vec3 paint = cloth * (.66 + .62 * pile.b * mix(.75, 1., fine) + .12 * (1. - fine)) * (.86 + .28 * tone);
  paint = mix(paint, mix(cloth, vec3(.95, .9, .66), .62), thread);
  vec2 arrives = fallen(vW);
  float sun = dot(n, uKey), lit = max((sun + .32) / 1.32, 0.) * mix(.05, 1., arrives.x), sky = (1. - .62 * pull) * (1. - .45 * lip) * mix(.42, 1., arrives.y);
  // Shade is not flat: light that wandered through the cloth makes its edge warm.
  vec3 light = uKeyColor * (lit + .10 * paint * (1. - arrives.x) * arrives.x * 4.) + shadeFill(vW, n) * sky;
  float graze = 1. - max(dot(n, view), 0.); graze *= graze;
  vec3 c = paint * light + mix(paint, vec3(dot(paint, vec3(.33))), .25) * graze * .3 * (uKeyColor * arrives.x * smoothstep(-.3, .6, sun) * .6 + uFillUp * .45);
  // Lava lights its banks from below, and breathes a little.
  c += paint * vec3(3.1, .95, .22) * uEmber * (.9 + .1 * sin(uTime * .8 + vW.z * .3)) * (.45 + .55 * sky) * (exp(-max(vLand.z, 0.) * .5) + .1 * exp(-max(vLand.z, 0.) * .1));
  gl_FragColor = vec4(shadeFinish(c, vW), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Farther from the camera than this, in metres along the way, a slab shows its wide net. */
const FINE = { low: 4, middle: 7, high: 11 }, LAST = 150, CORD = 50;
type Slab = { fine: Mesh; wide: Mesh; box: Box3 };
export type Ground = { root: Group; /** Picks the net of each slab, and hides what the camera cannot see. */ frame(camera: PerspectiveCamera): void; dispose(): void };
/** It builds in small steps and calls `rest` between them, so that files can load and unpack at the same time. */
export async function createGround(land: Land, light: Light, lay: Lay, quality: Quality, rest: () => Promise<void>): Promise<Ground> {
  const root = new Group(), trash: { dispose(): void }[] = [];
  const cloth = new ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, defines: { ...(quality !== "low" && { MOVING: 1 }), ...(lay.sea && { SEA: 1 }) }, uniforms: { ...look, ...fallen, uBeach: { value: lay.beach }, uEmber: { value: lay.lava ? 1 : 0 } } });
  trash.push(cloth);
  // The net is fine beside the way and wide far away. Columns follow the bends of the water.
  const near = quality === "low" ? 0.8 : quality === "middle" ? 0.66 : 0.46, half = quality === "low" ? 13 : quality === "middle" ? 15 : 17, steps = Math.round(half / near) * 2, outer = quality === "low" ? 10 : 14, { x0, x1, z0, z1 } = land.box;
  const columns: number[] = []; for (let i = outer; i > 0; i--) columns.push(-half - Math.pow(i / outer, 1.7) * 60); for (let i = 0; i <= steps; i++) columns.push(mix(-half, half, i / steps)); for (let i = 1; i <= outer; i++) columns.push(half + Math.pow(i / outer, 1.7) * 60);
  // At the open sea the net is fine at two places: along the coast on the left, and around the way. The water between them needs none.
  const { coast } = land, side: number[] = []; if (coast) {
    columns.length = 0; for (let i = outer; i > 0; i--) side.push(-9 - Math.pow(i / outer, 1.6) * 52); for (let x = -9; x < 4; x += near * 1.6) side.push(x);
    for (let x = -10.5; x < 11; x += near * 1.15) columns.push(x); for (let x = 11; x < 38; x += near * 2.6) columns.push(x);
  }
  const rows: number[] = []; for (let z = z0; z < z1;) { rows.push(z); z += near * (1 + 2.2 * smooth(z1 - 62, z1 - 20, z)); } rows.push(z1);
  const w = side.length + columns.length, h = rows.length, slab = quality === "middle" ? 22 : 26, slabs: Slab[] = [], place = new Float32Array(w * h * 3), slope = new Float32Array(w * h * 3), where = new Float32Array(w * h * 4);
  for (let j = 0; j < h; j++) {
    const mid = land.middle(rows[j]), left = coast?.(rows[j]) ?? 0; if (j % slab === 0) await rest();
    for (let i = 0; i < w; i++) {
      let x = clamp(i < side.length ? left + side[i] : mid + columns[i - side.length], x0, x1), z = rows[j], q = land.probe(x, z), edge = Math.abs(q.shore) < near * 0.55;
      // Points close to the edge of the water move onto it, so that the edge is a clean line and not a saw.
      if (edge) { x -= q.dx * q.shore; z -= q.dz * q.shore; q = land.probe(x, z); }
      const o = j * w + i, a = o * 3, b = o * 4, len = Math.sqrt(q.gx * q.gx + q.gz * q.gz + 1);
      place[a] = x; place[a + 1] = q.y; place[a + 2] = -z; slope[a] = -q.gx / len; slope[a + 1] = 1 / len; slope[a + 2] = q.gz / len;
      where[b] = q.u; where[b + 1] = q.v; where[b + 2] = edge ? 0 : q.shore; where[b + 3] = q.along;
      // A road is a strip of the same sand, with the same thread along its sides.
      if (q.shore > 0.6) { const { aside, along } = land.road(x, z); if (aside + 0.74 < q.shore) { where[b + 2] = Math.max(-0.6, aside + 0.74); where[b + 3] = along; } }
    }
  }
  const wet = (k: number) => where[k * 4 + 2] < (lay.sea ? -1.8 : -1.3);
  for (let from = 0; from < h - 1; from += slab) {
    await rest(); const to = Math.min(h - 1, from + slab), index: number[] = [], wide: number[] = [], part = (all: Float32Array, size: number) => new BufferAttribute(all.slice(from * w * size, (to + 1) * w * size), size);
    for (let j = from; j < to; j++) for (let i = 0; i < w - 1; i++) {
      const k = j * w + i, o = (j - from) * w + i;
      if (!(wet(k) && wet(k + 1) && wet(k + w) && wet(k + w + 1))) index.push(o, o + 1, o + w, o + 1, o + w + 1, o + w);
      // The wide net: squares of two by two. At both ends of a slab it keeps every point, so it fits the fine net of its neighbour without a gap.
      if ((j - from) & 1 || i & 1) continue; const down = j + 2 <= to ? 2 * w : w;
      if (wet(k) && wet(k + 1) && wet(k + 2) && wet(k + down) && wet(k + down + 1) && wet(k + down + 2)) continue; const a = o, b = o + down;
      if (j === from) wide.push(b, a, a + 1, b, a + 1, a + 2); else wide.push(b, a, a + 2);
      if (j + down / w === to) wide.push(b, a + 2, b + 1, b + 1, a + 2, b + 2); else wide.push(b, a + 2, b + 2);
    }
    const spot = part(place, 3), normal = part(slope, 3), about = part(where, 4);
    const net = (corners: number[]) => { const g = new BufferGeometry(); g.setAttribute("position", spot); g.setAttribute("normal", normal); g.setAttribute("aLand", about); g.setIndex(corners); g.computeBoundingBox(); trash.push(g); const m = new Mesh(g, cloth); m.name = "ground"; m.frustumCulled = false; root.add(m); return m; };
    const fine = net(index); slabs.push({ fine, wide: net(wide), box: fine.geometry.boundingBox! });
  }
  // Where a swell washes over the sand, a lace of foam takes the place of the cord. See water.ts.
  const cord = lay.sea ? null : createCord(land, light, quality); if (cord) { trash.push(...cord.trash); root.add(cord.mesh); }
  const view = new Frustum(), m = new Matrix4();
  return {
    root,
    frame(camera) {
      cord?.ahead.frame(camera);
      view.setFromProjectionMatrix(m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); const { x, z } = camera.position;
      for (const { fine, wide, box } of slabs) { const seen = view.intersectsBox(box), far = Math.max(box.min.z - z, z - box.max.z, box.min.x - x, x - box.max.x) > FINE[quality]; const gone = box.max.z < z - LAST; fine.visible = seen && !far; wide.visible = seen && far && !gone; }
    },
    dispose() { for (const t of trash) t.dispose(); root.clear(); },
  };
}

/** A twisted cord sewn along the edge of the water. It covers the line where satin and cloth meet. Its lower side lies in the sand, so nobody draws it. */
function createCord(land: Land, light: Light, quality: Quality) {
  const p: number[] = [], n: number[] = [], c: number[] = [], index: number[] = [], step = quality === "low" ? 0.5 : quality === "middle" ? 0.42 : 0.32, sides = quality === "low" ? 3 : quality === "middle" ? 4 : 5, r = 0.15;
  for (const line of land.outlines) {
    const loop: { x: number; z: number; s: number }[] = []; let s = 0, rest = 0;
    line.forEach((a, i) => { const b = line[(i + 1) % line.length], long = Math.hypot(b.x - a.x, b.z - a.z); for (; rest < long; rest += step) loop.push({ x: mix(a.x, b.x, rest / long), z: mix(a.z, b.z, rest / long), s: s + rest }); rest -= long; s += long; });
    const base = p.length / 3, count = loop.length;
    for (let i = 0; i <= count; i++) {
      const a = loop[(i - 1 + count) % count], b = loop[i % count], q = loop[(i + 1) % count], tx = q.x - a.x, tz = q.z - a.z, l = Math.hypot(tx, tz) || 1, sx = tz / l, sz = -tx / l;
      for (let j = 0; j <= sides; j++) { const t = (j / sides) * 4.1 - 0.48, out = Math.cos(t), up = Math.sin(t); p.push(b.x + sx * out * r, 0.08 + up * r, -(b.z + sz * out * r)); n.push(sx * out, up, -sz * out); c.push(i === count ? s : b.s, t, 0); }
    }
    for (let i = 0; i < count; i++) for (let j = 0; j < sides; j++) { const o = base + i * (sides + 1) + j; index.push(o, o + 1, o + sides + 1, o + 1, o + sides + 2, o + sides + 1); }
  }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(n), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(c), 3)); const ahead = sortAhead(g, index, p, CORD);
  const m = finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), { kind: "fabric", rim: 0.5, extra: { name: "cord", change(x) {
    x.uniforms.uCord = { value: new Color(...light.sand).lerp(new Color(1, 0.95, 0.82), 0.6) };
    // The vertex colour is not a colour here: it says how far along the cord a point lies, and where around it.
    x.fragmentShader = x.fragmentShader.replace("void main() {", "uniform vec3 uCord;\nvoid main() {").replace("#include <color_fragment>", "").replace("//@surface", `
      float twist = sin(vColor.x * 34. + vColor.y), soft = 1. - smoothstep(.5, 1.6, fwidth(vColor.x * 34.)); albedo = uCord * (.86 + .2 * twist * soft);`);
  } } });
  const mesh = new Mesh(g, m); mesh.frustumCulled = false; return { mesh, ahead, trash: [g, m] };
}
