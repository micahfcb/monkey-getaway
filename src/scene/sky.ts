/** The sky: a dome in the colours of the haze, stuffed clouds, the sun as a sewn toy, and soft far hills. Everything moves along with the camera. */
import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Color, Frustum, Group, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, type PerspectiveCamera, PlaneGeometry, Quaternion, ShaderMaterial, Sphere, SphereGeometry, Vector3 } from "three";
import type { Quality } from "../sim/types.ts";
import { SHADE, finish, look } from "./shade.ts";
import { balls, stuffed } from "./soft.ts";
import type { Lay } from "./places/lay.ts";
import { toward, type Light } from "./places/light.ts";
import { random } from "./random.ts";

const DOME = 300;
/** GLSL, 0 to 1: is it night? Only the light of the night of ocean 3 has so little red. */
const NIGHT = "(1. - smoothstep(.46, .66, uKeyColor.r))";
type Keep = <T extends { dispose(): void }>(x: T) => T;
export type Sky = { root: Group; frame(time: number, camera: PerspectiveCamera): void; dispose(): void };

export function createSky(light: Light, { sky, sea }: Lay, seed: number, quality: Quality): Sky {
  const root = new Group(), rnd = random(seed + 5), trash: { dispose(): void }[] = [], keep: Keep = (x) => { trash.push(x); return x; };
  const dome = new Mesh(keep(new SphereGeometry(DOME, 24, 14)), keep(new ShaderMaterial({
    side: BackSide, depthWrite: false, uniforms: { ...look },
    vertexShader: "varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} varying vec3 vD;
      // Sewn stars: in some fields of a net over the sky a little cross of four points.
      float stars(vec3 d) { vec2 p = vec2(atan(d.x, -d.z) * 11., d.y * 13.), id = floor(p); float a = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453), b = fract(a * 57.3); vec2 q = abs(fract(p) - .3 - .4 * vec2(a, b)); return step(.45, b) * smoothstep(.1, .06, sqrt(q.x) * sqrt(q.y) * 1.6 + max(q.x, q.y) * (.45 + .5 * a)); }
      ${sky.comet ? `
      vec3 comet(vec3 d) {
        vec2 p = vec2(atan(d.x, -d.z), asin(d.y)), head = vec2(.15, .105), tail = vec2(.49, .20), axis = tail - head, q = p - head;
        float t = clamp(dot(q, axis) / dot(axis, axis), 0., 1.), spread = length(q - axis * t), taper = 1. - t;
        float ribbon = (1. - smoothstep(.002, .015 * taper + .004, spread)) * taper;
        float thread = (1. - smoothstep(.001, .0035, abs(spread - .007 * taper))) * smoothstep(.12, .48, sin(t * 104.)) * taper;
        float bead = 1. - smoothstep(.007, .018, length(q));
        return vec3(.47, .43, .82) * (ribbon * .52 + thread * .75) + vec3(.95, .89, 1.) * bead;
      }` : ""}
      void main() { vec3 d = normalize(vD); float s = max(dot(d, uKey), 0.);
        vec3 c = shadeSky(d) + uHazeKey * .22 * pow(s, 24.) + vec3(.75, .8, 1.) * (stars(d) * smoothstep(.06, .2, d.y) * ${NIGHT});
        ${sky.comet ? "c += comet(d);" : ""}
        gl_FragColor = vec4(shadeGrade(c) + (shadeGrain(gl_FragCoord.xy) - .5) / 200., 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })));
  dome.renderOrder = -10; dome.frustumCulled = false; root.add(dome);

  type Cloud = { matrix: Matrix4; ball: Sphere }; const view = new Frustum(), ball = new Sphere();
  // Clouds: heaps of cotton with a flat, sewn belly. Two shapes, many places.
  const white = keep(finish(new MeshLambertMaterial({ color: new Color(0.93, 0.95, 1) }), { kind: "plush", rim: 0.7, extra: { name: "cloud", change(s) {
    s.uniforms.uSilver = { value: sky.edge };
    // They hang far away, but the haze of the ground does not reach up to them. Light goes through the thin edge.
    s.fragmentShader = s.fragmentShader.replace("//@lit", "light = light * .52 + uFillUp * mix(.32, .12, uSilver) + uKeyColor * .12 * smoothstep(-.6, .8, wN.y); light += uKeyColor * uSilver * (.45 * smoothstep(.0, .9, sun) + 2.4 * graze * graze * pow(max(dot(-view, uKey), 0.), 2.));").replace("void main() {", "uniform float uSilver;\nvoid main() {").replace("shadeFinish(gl_FragColor.rgb, vW)", "shadeGrade(mix(gl_FragColor.rgb, hazeColor(vW), .16))");
  } } }));
  const shapes = [0, 1].map((k) => {
    const list = k ? [[-1.5, 0, 0, 0.62], [-0.72, 0.34, 0.1, 0.86], [0.2, 0.55, 0, 1.0], [1.05, 0.2, 0.1, 0.78], [1.72, -0.05, 0, 0.52], [0.3, 0.05, 0.4, 0.8]] : [[-1.2, 0, 0, 0.66], [-0.35, 0.42, 0, 0.92], [0.62, 0.2, 0.15, 0.8], [1.35, -0.02, 0, 0.55], [0, 0, 0.35, 0.75]];
    const soft = balls(list, 0.42); return keep(stuffed((x, y, z) => Math.max(soft(x, y, z), -0.34 - y + 0.05 * Math.sin(x * 3)), [-2.4, -0.7, -1.3], [2.5, 1.8, 1.5], quality === "high" ? 21 : 13));
  });
  const m = new Matrix4(), q = new Quaternion(), up = new Vector3(0, 1, 0), at = new Vector3(), size = new Vector3();
  // Degrees to the right, above the horizon, size in degrees. Composed by hand: a rest in the middle for vines and planet.
  const places = [[-37, 15.5, 7], [-19, 11.5, 4.2], [-58, 11, 6], [9, 19, 5], [44, 18, 7.5], [38, 8.6, 3.6], [62, 11, 6], [-8, 25, 6], [-95, 17, 8], [100, 18, 8], [180, 14, 9]];
  const clouds = shapes.map((g, k) => {
    const list = places.filter((_, i) => i % 2 === k), c = new InstancedMesh(g, white, list.length), all: Cloud[] = []; c.frustumCulled = false;
    list.forEach(([side, high, deg], i) => {
      const grow = 1 + (sky.clouds - 1) * (0.6 + 0.4 * Math.sin(i * 2.4 + k)); toward(side, high * (1 + (grow - 1) * 0.25), at).multiplyScalar(235); const s = (Math.tan((deg * Math.PI) / 180) * 235 * grow) / 2;
      m.compose(at, q.setFromAxisAngle(up, (-side * Math.PI) / 180 + (rnd() - 0.5) * 0.4), size.set(s, s * 0.86, s)); c.setMatrixAt(i, m); all.push({ matrix: m.clone(), ball: new Sphere(at.clone(), s * 2.7) });
    });
    root.add(c); return { mesh: c, all, seen: -1 };
  });

  // The sun: a round pillow with twelve stuffed rays, and a soft glow behind it.
  const far = 225, s = Math.tan((light.toy.size * Math.PI) / 180) * far * 0.5, step = (Math.PI * 2) / 12;
  const sunShape = keep(stuffed((x, y, z) => {
    if (sky.moon) return Math.hypot(x, y, z * 1.4) - 0.8 + 0.03 * Math.exp(-((x + y * 0.35) ** 2) * 160);
    const k = Math.round(Math.atan2(y, x) / step), b = Math.atan2(y, x) - k * step, r = Math.hypot(x, y), u = r * Math.cos(b), v = r * Math.sin(b), long = k & 1 ? 1.06 : 1.16, t = Math.min(1, Math.max(0, (u - 0.74) / (long - 0.74)));
    return Math.min(Math.hypot(r, z * 1.5) - 0.62, Math.hypot(u - (0.74 + t * (long - 0.74)), v, z) - 0.115 * (1 - t * 0.45));
  }, [-1.35, -1.35, -0.55], [1.35, 1.35, 0.55], quality === "high" ? 34 : 22));
  const sun = new Mesh(sunShape, keep(finish(new MeshLambertMaterial({ color: sky.moon ? new Color(0.95, 0.86, 0.72) : new Color(1, 0.62, 0.09) }), { kind: "plush", extra: { name: "sun", change(x) {
    // By night he is the moon: the same toy in silver.
    x.fragmentShader = x.fragmentShader.replace("//@surface", `albedo = mix(albedo, vec3(.62, .68, .86), ${NIGHT});`).replace("//@lit", `light = vec3(1.25, 1.2, 1.1) + vec3(.55) * wN.y + uKeyColor * .25;${sky.moon ? "" : " light *= mix(vec3(.62, .42, .5), vec3(1.), smoothstep(.9, 2.6, uKeyColor.r));"}`).replace("shadeFinish(gl_FragColor.rgb, vW)", "shadeGrade(gl_FragColor.rgb)");
  } } })));
  toward(light.toy.side, light.toy.up, sun.position).multiplyScalar(far); sun.scale.setScalar(s); sun.lookAt(0, 0, 0);
  const halo = new Mesh(keep(new PlaneGeometry(1, 1)), keep(new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uTint: look.uHazeKey },
    vertexShader: "varying vec2 vP; void main() { vP = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying vec2 vP; uniform vec3 uTint; void main() { float k = max(1. - length(vP), 0.); gl_FragColor = vec4(uTint * (k * k * .34), 1.); }",
  })));
  halo.position.copy(sun.position).multiplyScalar(1.03); halo.scale.setScalar(s * 7); halo.lookAt(0, 0, 0); halo.renderOrder = -9;
  root.add(halo, sun, farHills(light, sky.hills, !!sea, keep, seed));
  if (sky.stars) root.add(hung(sky.stars, keep, rnd)); if (sky.cone) root.add(cone(light, keep));
  return {
    root,
    frame(time, camera) {
      const { x, z } = camera.position; root.position.set(x, 0, z); view.setFromProjectionMatrix(m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      clouds.forEach((c, i) => {
        const a = Math.sin(time * 0.006 + i) * 0.05; c.mesh.rotation.y = a;
        // Only the clouds in the picture are drawn. The list is written again when another one comes in.
        let seen = 0; c.all.forEach((o, k) => { ball.center.copy(o.ball.center).applyAxisAngle(up, a).add(root.position); ball.radius = o.ball.radius; if (view.intersectsSphere(ball)) seen |= 1 << k; });
        if (seen === c.seen) return; c.seen = seen; let n = 0; c.all.forEach((o, k) => { if (seen & (1 << k)) c.mesh.setMatrixAt(n++, o.matrix); }); c.mesh.count = n; c.mesh.visible = n > 0; c.mesh.instanceMatrix.needsUpdate = true;
      });
    },
    dispose() { for (const t of trash) t.dispose(); for (const c of clouds) c.mesh.dispose(); root.clear(); },
  };
}

/** Three rows of hills in the haze, one mesh. Beside the open sea they stand only on the left, and run out into it. */
function farHills(light: Light, size: number, coast: boolean, keep: Keep, seed: number): Mesh {
  const g = keep(new BufferGeometry()), p: number[] = [], n: number[] = [], c: number[] = [], index: number[] = [], rest: number[] = [], around = 96, up = 5;
  [[118, 9, 0], [150, 15, 1.7], [186, 23, 3.9]].forEach(([r, high, shift], k) => {
    const base = p.length / 3, wave = (x: number) => 0.5 + 0.28 * Math.sin(x * 5 + shift + seed) + 0.18 * Math.sin(x * 11 + shift * 2.3) + 0.1 * Math.sin(x * 23 + shift);
    for (let i = 0; i <= around; i++) for (let j = 0; j <= up; j++) {
      const a = (i / around) * Math.PI * 2, land = coast ? Math.max(0, Math.min(1, 1 - Math.abs(((a * 180) / Math.PI - 270) / 62)) * 1.6 - 0.25) : 1, top = high * size * (0.42 + 0.58 * wave(a)) * Math.min(1, land) - (land ? 0 : 9), t = ((j / up) * Math.PI) / 2, out = r + (1 - Math.cos(t)) * 13;
      p.push(Math.sin(a) * out, -5 + (top + 5) * Math.sin(t), -Math.cos(a) * out);
      const slope = ((wave(a + 0.01) - wave(a - 0.01)) * high * 0.58) / (0.02 * r), ny = Math.sin(t) + 0.12, nr = -Math.cos(t) - 0.15, l = Math.hypot(ny, nr, slope);
      n.push((Math.sin(a) * nr - Math.cos(a) * slope) / l, ny / l, (-Math.cos(a) * nr - Math.sin(a) * slope) / l);
      c.push(...light.greens[(k * 2 + Math.max(0, Math.floor(wave(a * 0.7) * 3))) % light.greens.length]);
      if (i < around && j < up) { const o = base + i * (up + 1) + j; ((i / around) * 360 < 80 || (i / around) * 360 > 280 ? index : rest).push(o, o + up + 1, o + 1, o + 1, o + up + 1, o + up + 2); }
    }
  });
  // The ones ahead come first, so that looking along the way draws only them.
  const front = index.length; index.push(...rest);
  g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(n), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(c), 3)); g.setIndex(index);
  const mesh = new Mesh(g, keep(finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), { kind: "fabric", rim: 0.4 }))); mesh.frustumCulled = false; mesh.renderOrder = -8;
  mesh.onBeforeRender = (_r, _s, camera) => { g.setDrawRange(0, camera.matrixWorld.elements[10] > 0.85 ? front : Infinity); }; return mesh;
}

/** Everything here glows by itself: a colour above 1 is a light. */
const lit = (keep: Keep, name: string, sway: string) => keep(finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), { kind: "felt", rim: 0.6, extra: { name, change(x) {
  x.vertexShader = x.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>\n${sway}`);
  x.fragmentShader = x.fragmentShader.replace("//@done", "float hot = smoothstep(1., 1.3, max(diffuseColor.r, diffuseColor.g)); outgoingLight = mix(outgoingLight, diffuseColor.rgb * (.55 + .35 * face), hot);\n//@done").replace("shadeFinish(gl_FragColor.rgb, vW)", "shadeGrade(mix(gl_FragColor.rgb, hazeColor(vW), .3 * (1. - smoothstep(1., 1.3, max(diffuseColor.r, diffuseColor.g)))))");
} } }));
/** Felt stars on long threads. They swing a little. */
function hung(count: number, keep: Keep, rnd: () => number): Mesh {
  const g = keep(new BufferGeometry()), p: number[] = [], c: number[] = [], index: number[] = [], at = new Vector3(), ink = new Color(), FAR = 150;
  for (let i = 0; i < count; i++) {
    const side = -66 + (132 * (i + 0.5 + (rnd() - 0.5) * 0.7)) / count, high = 8 + 17 * ((i * 0.618) % 1), r = 2.6 + rnd() * 2.6, tilt = (rnd() - 0.5) * 0.7; toward(side, high, at).multiplyScalar(FAR); const a = (side * Math.PI) / 180, rx = Math.cos(a), rz = Math.sin(a), nx = -Math.sin(a), nz = Math.cos(a);
    ink.setHex([0xffd873, 0xffb8c8, 0xfff1cf, 0xc9b6ff][i % 4]); const put = (u: number, v: number, w: number, k: number) => { p.push(at.x + rx * u + nx * w, at.y + v, at.z + rz * u + nz * w); c.push(ink.r * k, ink.g * k, ink.b * k); return p.length / 3 - 1; };
    const mid = put(0, 0, r * 0.42, 1.9), n = 20; let last: number[] = [];
    for (let q = 0; q <= n; q++) { const b = (q / n) * 6.2832 + tilt, arm = Math.pow(0.5 + 0.5 * Math.cos((q / n) * 6.2832 * 5), 1.2), d = r * (0.48 + 0.52 * arm), row = [put(Math.sin(b) * d * 0.62, Math.cos(b) * d * 0.62, r * 0.27, 1.7), put(Math.sin(b) * d, Math.cos(b) * d, 0, 1.4)]; if (q) index.push(mid, last[0], row[0], last[0], last[1], row[0], row[0], last[1], row[1]); last = row; }
    const w = 0.09, base = p.length / 3; for (const [u, v] of [[-w, r * 0.8], [w, r * 0.8], [w, 95], [-w, 95]]) put(u, v, 0, 0.5); index.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(c), 3)); g.setIndex(index); g.computeVertexNormals();
  const mesh = new Mesh(g, lit(keep, "star", "transformed.x += sin(uTime * .4 + position.x * .31) * .8;")); mesh.frustumCulled = false; mesh.renderOrder = -8; return mesh;
}
/** The great volcano on the horizon: a stuffed cone with a soft glowing top, ribbons of lava, and puffs of pink cotton over it. */
function cone(light: Light, keep: Keep): Mesh {
  const g = keep(new BufferGeometry()), p: number[] = [], c: number[] = [], index: number[] = [], at = toward(-15, 0, new Vector3()).multiplyScalar(178), n = 72, rows: [number, number][] = [[80, -6], [62, 8], [47, 21], [34, 35], [24.5, 47], [18, 56], [15.5, 60.5], [13, 61.6], [9, 58]], face = Math.atan2(-at.x, -at.z);
  rows.forEach(([r, y], j) => { for (let i = 0; i <= n; i++) {
    const a = (i / n) * 6.2832, o = a - face, lump = 1 + 0.05 * Math.sin(a * 5 + j * 0.8) + 0.035 * Math.sin(a * 11 + j * 1.7), t = j / 8, from = Math.atan2(Math.sin(o), Math.cos(o));
    const ribbon = Math.max(0, ...[[-0.42, 0.55, 0.13], [0.2, 0.2, 0.17], [0.85, 0.5, 0.1]].map(([where, stop, wide]) => (t >= stop ? 1 - Math.abs(from - where - 0.09 * Math.sin(j * 1.9 + where * 5)) / wide : 0))), hot = j >= 7 ? 1 : ribbon > 0 ? 1 : 0;
    p.push(at.x + Math.sin(a) * r * lump, y + (j === 6 ? 1.2 * Math.sin(a * 7) : 0), at.z + Math.cos(a) * r * lump);
    if (hot) c.push(2, 0.72 + 0.3 * t, 0.12); else { const cloth = light.greens[(Math.floor(i / 6) * 2 + Math.floor(j / 2) * 3) % 5]; c.push(cloth[0] * 1.1, cloth[1] * 1.1, cloth[2] * 1.1); }
    if (j && i) { const k = j * (n + 1) + i; index.push(k - n - 2, k - 1, k - n - 1, k - n - 1, k - 1, k); }
  } });
  for (const [x, y, z, r] of [[1, 68, 0, 8], [7, 75, 2, 9.5], [0, 80, -2, 8], [13, 84, 0, 10.5], [5, 89, 2, 8], [21, 93, 0, 11], [12, 97, -2, 8.5]]) {
    const first = p.length / 3; for (let j = 0; j <= 7; j++) for (let i = 0; i <= 12; i++) { const a = (i / 12) * 6.2832, b = (j / 7) * Math.PI, k = r * (1 + 0.06 * Math.sin(a * 3 + b * 4)); p.push(at.x + x + Math.sin(b) * Math.sin(a) * k, y - Math.cos(b) * k * 0.82, at.z + z + Math.sin(b) * Math.cos(a) * k); const warm = Math.max(0, 1 - (y - 66) / 26) * (0.5 + 0.5 * Math.cos(b)); c.push(0.62 + 0.3 * warm, 0.4 + 0.08 * warm, 0.62 - 0.2 * warm); if (j && i) { const o = first + j * 13 + i; index.push(o - 14, o - 13, o - 1, o - 13, o, o - 1); } }
  }
  g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(c), 3)); g.setIndex(index); g.computeVertexNormals();
  const mesh = new Mesh(g, lit(keep, "cone", "")); mesh.frustumCulled = false; mesh.renderOrder = -8; return mesh;
}
