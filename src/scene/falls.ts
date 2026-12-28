/** The small waterfall: a ribbon of satin that comes over the rock step of terrain.ts, with quick stitches in it and felt foam at its foot. One mesh, one draw call. */
import { BufferAttribute, BufferGeometry, DoubleSide, IcosahedronGeometry, Mesh, ShaderMaterial, Vector3 } from "three";
import type { Light } from "./places/light.ts";
import { mix, random, smooth } from "./random.ts";
import { SHADE, look } from "./shade.ts";
import { FALLS, type Land } from "./terrain.ts";

export type Falls = { root: Mesh; dispose(): void };
export function createFalls(land: Land, light: Light, seed: number): Falls | null {
  const f = land.falls; if (!f) return null;
  const p: number[] = [], n: number[] = [], way: number[] = [], index: number[] = [], rnd = random(seed * 5 + 1);
  // The line of the ribbon from behind the lip down to the water: metres into the land, height, half of the width.
  const top = land.height(f.x + f.nx * FALLS.lip * 1.5, f.z + f.nz * FALLS.lip * 1.5) + 0.16, line: [number, number, number][] = [];
  for (const s of [8, 6.4, 5, 3.8, 2.8, 2.1]) line.push([s, Math.max(top, land.height(f.x + f.nx * s, f.z + f.nz * s) + 0.12), mix(FALLS.wide * 0.86, FALLS.wide * 0.6, smooth(2, 8, s))]);
  for (let i = 0; i <= 11; i++) { const t = i / 11, a = t * 1.45; line.push([mix(1.55, -0.62, Math.sin(a) ** 0.9), top * (1 - t ** 1.75) - 0.12 * t, FALLS.wide * (0.86 + 0.34 * t * t)]); }
  const COLS = 14; let long = 0;
  line.forEach(([s, y, half], j) => {
    if (j) long += Math.hypot(s - line[j - 1][0], y - line[j - 1][1]); const a = line[Math.max(0, j - 1)], b = line[Math.min(line.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, up = (a[0] - b[0]) / l, out = (a[1] - b[1]) / l;
    for (let i = 0; i <= COLS; i++) {
      const u = (i / COLS) * 2 - 1, x = u * half, sag = -0.16 * u * u + 0.05 * Math.sin(u * 9.4), at = s - sag * out; // The edges bend back to the rock.
      p.push(f.x + f.nx * at + f.nz * x, y + sag * up, -(f.z + f.nz * at - f.nx * x)); n.push(-f.nx * out, up, f.nz * out); way.push(x, long, u, 0);
      if (j && i) { const k = j * (COLS + 1) + i; index.push(k - COLS - 2, k - 1, k - COLS - 1, k - COLS - 1, k - 1, k); }
    }
  });
  // Foam: stuffed puffs around the foot, big in front of the ribbon and small at the sides.
  const ball = new IcosahedronGeometry(1, 1), at = ball.getAttribute("position");
  for (let i = 0; i < 15; i++) {
    const a = ((i + 0.5) / 15 - 0.5) * 3.5, r = 0.26 + 0.2 * rnd() * Math.cos(a * 0.7), far = 1.42 + 0.16 * rnd(), x = Math.sin(a) * far, s = -0.42 - Math.cos(a) * 0.62 + 0.1 * rnd(), id = rnd();
    const cx = f.x + f.nx * s + f.nz * x, cz = f.z + f.nz * s - f.nx * x;
    for (let k = 0; k < at.count; k++) { const nx = at.getX(k), ny = at.getY(k), nz = at.getZ(k); p.push(cx + nx * r, 0.03 + ny * r * 0.72, -cz + nz * r); n.push(nx, ny, nz); way.push(id, r, 0, 1); index.push(p.length / 3 - 1); }
  }
  ball.dispose();
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(n), 3)); g.setAttribute("aWay", new BufferAttribute(new Float32Array(way), 4)); g.setIndex(index); g.computeBoundingSphere();
  const m = new ShaderMaterial({
    side: DoubleSide, uniforms: { ...look, uWet: { value: new Vector3(...light.shallow).multiplyScalar(1.25) } },
    // aWay of the ribbon: metres across, metres along, share across. Of a puff: its number, its size. Last: 1 for a puff.
    vertexShader: `${SHADE} attribute vec4 aWay; varying vec3 vW, vN; varying vec4 vWay;
      void main() { vW = position; vWay = aWay; vN = normal;
        if (aWay.w > .5) vW += normal * aWay.y * .22 * sin(uTime * (2.2 + aWay.x) + aWay.x * 40.) + vec3(0., .07 * sin(uTime * 3.1 + aWay.x * 25.), 0.);
        else vW += normal * .05 * sin(aWay.y * 2.6 - uTime * 7. + aWay.x * 1.7);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} uniform vec3 uWet; uniform sampler2D uFibre; varying vec3 vW, vN; varying vec4 vWay;
      void main() { vec3 n = normalize(vN), view = normalize(cameraPosition - vW), side = normalize(cross(n, vec3(0., 1., 0.)) + 1e-4), c;
        if (vWay.w > .5) { vec4 pile = texture2D(uFibre, vW.xz * .9 + vW.y * .6); n = normalize(n + (pile.rgr - .5) * .5); c = vec3(.86, .92, 1.) * shadeLight(vW, n) * (.72 + .4 * pile.b); }
        else {
          // Five lanes, each with its own speed. The cross seams are arrows that point down.
          float a = vWay.x / .48, lane = floor(a), l = a - lane - .5, slide = vWay.y - uTime * (3.1 + .7 * sin(lane * 2.3)), b = slide / 1.25 + lane * .37 + abs(l) * .7, f = b - floor(b) - .5;
          float seam = min((.5 - abs(l)) * .48, (.5 - abs(f)) * 1.25), soft = max(fwidth(vWay.x), fwidth(vWay.y)), crisp = 1. - smoothstep(.04, .3, soft); vec4 pile = texture2D(uFibre, vec2(vWay.x, slide) * .9);
          n = normalize(n + side * (l * .9 + .25 * sin(vWay.x * 23. + slide)) * crisp + vec3(0., 1., 0.) * f * .35 * crisp);
          float white = smoothstep(.62, .95, abs(vWay.z) + .1 * sin(slide * 5. + lane)), dash = 1. - smoothstep(.03, .05 + soft, abs(l + .1 * sin(slide * 3.)) * .48);
          white = max(white, dash * smoothstep(.35, .7, sin(slide * 2.4 + lane * 2.1)));
          vec3 cloth = mix(uWet, vec3(.84, .93, 1.), white * .9) * (.86 + .28 * pile.a) * (1. - .4 * exp(-seam * 14.) * crisp);
          c = cloth * shadeLight(vW, n); float h = max(dot(n, normalize(uKey + view)), 0.), graze = 1. - max(dot(n, view), 0.);
          c = mix(c, shadeSky(reflect(-view, n)), (.1 + .3 * graze * graze) * (1. - white)) + uKeyColor * (pow(h, 14.) * .12 + pow(h, 60.) * .2); }
        gl_FragColor = vec4(shadeFinish(c, vW), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const root = new Mesh(g, m); root.name = "falls";
  return { root, dispose() { g.dispose(); m.dispose(); } };
}
