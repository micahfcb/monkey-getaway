/** The land: stuffed patchwork hills with sewn seams, cloth of several kinds, a sand hem, and a cord along the shore. */
import { BufferAttribute, BufferGeometry, Color, Group, Mesh, MeshLambertMaterial, ShaderMaterial, Vector3 } from "three";
import type { Quality } from "../sim/types.ts";
import { FALLEN, fallen } from "./fall.ts";
import { SHADE, finish, look } from "./shade.ts";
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
uniform sampler2D uFibre; uniform vec3 uGreen[5], uSand;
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
  float rib = sin(local.x * 38.); tilt += along * cos(local.x * 38.) * .38 * ribs; cloth *= 1. + rib * .13 * ribs;
  vec2 g = local / .46; g.x += .5 * mod(floor(g.y), 2.); g = fract(g) - .5; float dot_ = 1. - smoothstep(.13, .13 + max(blurry * 4., .03), length(g));
  cloth = mix(cloth, cloth * 1.5 + vec3(.05, .05, .02), dot_ * dots * .75);
  // Hem of sand-coloured felt along the water, cut in soft waves and sewn on.
  float hem = vLand.z - (.74 + .13 * sin(vLand.w * 1.7) + .11 * sin(vLand.w * .61 + 1.)), wide = max(fwidth(vLand.z), .015);
  float sand = 1. - smoothstep(-wide, wide, hem);
  cloth = mix(cloth, uSand * (.9 + .2 * tone), sand);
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
  gl_FragColor = vec4(shadeFinish(c, vW), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function createGround(land: Land, light: Light, quality: Quality): { root: Group; triangles: number; dispose(): void } {
  const root = new Group(), trash: { dispose(): void }[] = [];
  const cloth = new ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, defines: quality === "low" ? {} : { MOVING: 1 }, uniforms: { ...look, ...fallen, uGreen: { value: light.greens.map((g) => new Vector3(...g)) }, uSand: { value: new Vector3(...light.sand) } } });
  trash.push(cloth);
  // The net is fine beside the way and wide far away. Columns follow the bends of the water.
  const near = quality === "low" ? 0.8 : quality === "middle" ? 0.66 : 0.46, half = quality === "low" ? 13 : quality === "middle" ? 15 : 17, steps = Math.round((half * 2) / near), outer = quality === "low" ? 10 : 14, { x0, x1, z0, z1 } = land.box;
  const columns: number[] = []; for (let i = outer; i > 0; i--) columns.push(-half - Math.pow(i / outer, 1.7) * 60); for (let i = 0; i <= steps; i++) columns.push(mix(-half, half, i / steps)); for (let i = 1; i <= outer; i++) columns.push(half + Math.pow(i / outer, 1.7) * 60);
  const rows: number[] = []; for (let z = z0; z < z1;) { rows.push(z); z += near * (1 + 2.2 * smooth(z1 - 62, z1 - 20, z)); } rows.push(z1);
  const w = columns.length, h = rows.length, xs = new Float32Array(w * h), zs = new Float32Array(w * h), ys = new Float32Array(w * h), shore = new Float32Array(w * h);
  /** Points close to the edge of the water move onto it, so that the edge is a clean line and not a saw. */
  function snap(k: number): void {
    let x = xs[k], z = zs[k], d = land.shore(x, z);
    if (Math.abs(d) < near * 0.55) { const e = 0.05, gx = (land.shore(x + e, z) - d) / e, gz = (land.shore(x, z + e) - d) / e, l = Math.hypot(gx, gz) || 1; x -= (gx / l) * d; z -= (gz / l) * d; d = 0; }
    xs[k] = x; zs[k] = z; shore[k] = d; ys[k] = land.height(x, z);
  }
  for (let j = 0; j < h; j++) { const mid = land.middle(rows[j]); for (let i = 0; i < w; i++) { const k = j * w + i, x = clamp(mid + columns[i], x0, x1); xs[k] = x; zs[k] = rows[j]; snap(k); } }
  const slab = 26; let triangles = 0;
  for (let from = 0; from < h - 1; from += slab) {
    const to = Math.min(h - 1, from + slab), n = (to - from + 1) * w, p = new Float32Array(n * 3), nor = new Float32Array(n * 3), l = new Float32Array(n * 4), index: number[] = [];
    for (let j = from; j <= to; j++) for (let i = 0; i < w; i++) {
      const k = j * w + i, o = (j - from) * w + i, x = xs[k], z = zs[k], e = 0.16, deep = shore[k] < -1.6;
      // The slope of the real surface, not of the net, keeps the pillows round.
      const gx = deep ? 0 : (land.height(x + e, z) - ys[k]) / e, gz = deep ? 0 : (land.height(x, z + e) - ys[k]) / e, len = Math.hypot(gx, 1, gz), [u, v] = land.quilt(x, z);
      p.set([x, ys[k], -z], o * 3); nor.set([-gx / len, 1 / len, gz / len], o * 3);
      l.set([u, v, shore[k], deep ? 0 : land.along(x, z)], o * 4);
      if (j < to && i < w - 1) {
        const q = [k, k + 1, k + w, k + w + 1]; if (q.every((c) => shore[c] < -1.3)) continue;
        index.push(o, o + 1, o + w, o + 1, o + w + 1, o + w);
      }
    }
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(p, 3)); g.setAttribute("normal", new BufferAttribute(nor, 3)); g.setAttribute("aLand", new BufferAttribute(l, 4)); g.setIndex(index); g.computeBoundingSphere();
    triangles += index.length / 3; trash.push(g); const mesh = new Mesh(g, cloth); mesh.name = "ground"; root.add(mesh);
  }
  const cord = createCord(land, light, quality); trash.push(...cord.trash); root.add(cord.mesh);
  return { root, triangles, dispose() { for (const t of trash) t.dispose(); root.clear(); } };
}

/** A twisted cord sewn along the edge of the water. It covers the line where satin and cloth meet. */
function createCord(land: Land, light: Light, quality: Quality) {
  const p: number[] = [], n: number[] = [], c: number[] = [], index: number[] = [], step = quality === "low" ? 0.5 : 0.32, sides = 6, r = 0.15;
  for (const line of land.outlines) {
    const loop: { x: number; z: number; s: number }[] = []; let s = 0, rest = 0;
    line.forEach((a, i) => { const b = line[(i + 1) % line.length], long = Math.hypot(b.x - a.x, b.z - a.z); for (; rest < long; rest += step) loop.push({ x: mix(a.x, b.x, rest / long), z: mix(a.z, b.z, rest / long), s: s + rest }); rest -= long; s += long; });
    const base = p.length / 3, count = loop.length;
    for (let i = 0; i <= count; i++) {
      const a = loop[(i - 1 + count) % count], b = loop[i % count], q = loop[(i + 1) % count], tx = q.x - a.x, tz = q.z - a.z, l = Math.hypot(tx, tz) || 1, sx = tz / l, sz = -tx / l;
      for (let j = 0; j <= sides; j++) { const t = (j / sides) * Math.PI * 2, out = Math.cos(t), up = Math.sin(t); p.push(b.x + sx * out * r, 0.08 + up * r, -(b.z + sz * out * r)); n.push(sx * out, up, -sz * out); c.push(i === count ? s : b.s, t, 0); }
    }
    for (let i = 0; i < count; i++) for (let j = 0; j < sides; j++) { const o = base + i * (sides + 1) + j; index.push(o, o + 1, o + sides + 1, o + 1, o + sides + 2, o + sides + 1); }
  }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(n), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(c), 3)); g.setIndex(index);
  const m = finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), { kind: "fabric", rim: 0.5, extra: { name: "cord", change(x) {
    x.uniforms.uCord = { value: new Color(...light.sand).lerp(new Color(1, 0.95, 0.82), 0.6) };
    // The vertex colour is not a colour here: it says how far along the cord a point lies, and where around it.
    x.fragmentShader = x.fragmentShader.replace("void main() {", "uniform vec3 uCord;\nvoid main() {").replace("#include <color_fragment>", "").replace("//@surface", `
      float twist = sin(vColor.x * 34. + vColor.y), soft = 1. - smoothstep(.5, 1.6, fwidth(vColor.x * 34.)); albedo = uCord * (.86 + .2 * twist * soft);`);
  } } });
  return { mesh: new Mesh(g, m), trash: [g, m] };
}
