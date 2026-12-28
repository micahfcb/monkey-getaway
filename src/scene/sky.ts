/** The sky: a dome in the colours of the haze, stuffed clouds, the sun as a sewn toy, and soft far hills. Everything moves along with the camera. */
import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Color, Group, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, PlaneGeometry, Quaternion, ShaderMaterial, SphereGeometry, Vector3 } from "three";
import type { Quality } from "../sim/types.ts";
import { SHADE, finish, look } from "./shade.ts";
import { balls, stuffed } from "./soft.ts";
import { toward, type Light } from "./places/light.ts";
import { random } from "./random.ts";

const DOME = 300;
type Keep = <T extends { dispose(): void }>(x: T) => T;
export type Sky = { root: Group; frame(time: number, eye: Vector3): void; dispose(): void };

export function createSky(light: Light, seed: number, quality: Quality): Sky {
  const root = new Group(), rnd = random(seed + 5), trash: { dispose(): void }[] = [], keep: Keep = (x) => { trash.push(x); return x; };
  const dome = new Mesh(keep(new SphereGeometry(DOME, 24, 14)), keep(new ShaderMaterial({
    side: BackSide, depthWrite: false, uniforms: { ...look },
    vertexShader: "varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} varying vec3 vD;
      void main() { vec3 d = normalize(vD); float s = max(dot(d, uKey), 0.);
        vec3 c = shadeSky(d) + uHazeKey * .22 * pow(s, 24.);
        gl_FragColor = vec4(shadeGrade(c) + (shadeGrain(gl_FragCoord.xy) - .5) / 200., 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })));
  dome.renderOrder = -10; dome.frustumCulled = false; root.add(dome);

  // Clouds: heaps of cotton with a flat, sewn belly. Two shapes, many places.
  const white = keep(finish(new MeshLambertMaterial({ color: new Color(0.93, 0.95, 1) }), { kind: "plush", rim: 0.7, extra: { name: "cloud", change(s) {
    // They hang far away, but the haze of the ground does not reach up to them. Light goes through the thin edge.
    s.fragmentShader = s.fragmentShader.replace("//@lit", "light = light * .52 + uFillUp * .32 + uKeyColor * .12 * smoothstep(-.6, .8, wN.y);").replace("shadeFinish(gl_FragColor.rgb, vW)", "shadeGrade(mix(gl_FragColor.rgb, hazeColor(vW), .16))");
  } } }));
  const shapes = [0, 1].map((k) => {
    const list = k ? [[-1.5, 0, 0, 0.62], [-0.72, 0.34, 0.1, 0.86], [0.2, 0.55, 0, 1.0], [1.05, 0.2, 0.1, 0.78], [1.72, -0.05, 0, 0.52], [0.3, 0.05, 0.4, 0.8]] : [[-1.2, 0, 0, 0.66], [-0.35, 0.42, 0, 0.92], [0.62, 0.2, 0.15, 0.8], [1.35, -0.02, 0, 0.55], [0, 0, 0.35, 0.75]];
    const soft = balls(list, 0.42); return keep(stuffed((x, y, z) => Math.max(soft(x, y, z), -0.34 - y + 0.05 * Math.sin(x * 3)), [-2.4, -0.7, -1.3], [2.5, 1.8, 1.5], quality === "high" ? 21 : 13));
  });
  const m = new Matrix4(), q = new Quaternion(), up = new Vector3(0, 1, 0), at = new Vector3(), size = new Vector3();
  // Degrees to the right, above the horizon, size in degrees. Composed by hand: a rest in the middle for vines and planet.
  const places = [[-37, 15.5, 7], [-19, 11.5, 4.2], [-58, 11, 6], [9, 19, 5], [44, 18, 7.5], [38, 8.6, 3.6], [62, 11, 6], [-8, 25, 6], [-95, 17, 8], [100, 18, 8], [180, 14, 9]];
  const clouds = shapes.map((g, k) => {
    const list = places.filter((_, i) => i % 2 === k), c = new InstancedMesh(g, white, list.length); c.frustumCulled = false;
    list.forEach(([side, high, deg], i) => {
      toward(side, high, at).multiplyScalar(235); const s = (Math.tan((deg * Math.PI) / 180) * 235) / 2;
      m.compose(at, q.setFromAxisAngle(up, (-side * Math.PI) / 180 + (rnd() - 0.5) * 0.4), size.set(s, s * 0.86, s)); c.setMatrixAt(i, m);
    });
    root.add(c); return c;
  });

  // The sun: a round pillow with twelve stuffed rays, and a soft glow behind it.
  const far = 225, s = Math.tan((light.toy.size * Math.PI) / 180) * far * 0.5, step = (Math.PI * 2) / 12;
  const sunShape = keep(stuffed((x, y, z) => {
    const k = Math.round(Math.atan2(y, x) / step), b = Math.atan2(y, x) - k * step, r = Math.hypot(x, y), u = r * Math.cos(b), v = r * Math.sin(b), long = k & 1 ? 1.06 : 1.16, t = Math.min(1, Math.max(0, (u - 0.74) / (long - 0.74)));
    return Math.min(Math.hypot(r, z * 1.5) - 0.62, Math.hypot(u - (0.74 + t * (long - 0.74)), v, z) - 0.115 * (1 - t * 0.45));
  }, [-1.35, -1.35, -0.55], [1.35, 1.35, 0.55], quality === "high" ? 34 : 22));
  const sun = new Mesh(sunShape, keep(finish(new MeshLambertMaterial({ color: new Color(1, 0.62, 0.09) }), { kind: "plush", extra: { name: "sun", change(x) {
    x.fragmentShader = x.fragmentShader.replace("//@lit", "light = vec3(1.25, 1.2, 1.1) + vec3(.55) * wN.y + uKeyColor * .25;").replace("shadeFinish(gl_FragColor.rgb, vW)", "shadeGrade(gl_FragColor.rgb)");
  } } })));
  toward(light.toy.side, light.toy.up, sun.position).multiplyScalar(far); sun.scale.setScalar(s); sun.lookAt(0, 0, 0);
  const halo = new Mesh(keep(new PlaneGeometry(1, 1)), keep(new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uTint: { value: new Color(...light.hazeKey) } },
    vertexShader: "varying vec2 vP; void main() { vP = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying vec2 vP; uniform vec3 uTint; void main() { float k = max(1. - length(vP), 0.); gl_FragColor = vec4(uTint * (k * k * .34), 1.); }",
  })));
  halo.position.copy(sun.position).multiplyScalar(1.03); halo.scale.setScalar(s * 7); halo.lookAt(0, 0, 0); halo.renderOrder = -9;
  root.add(halo, sun, farHills(light, keep, seed));
  return {
    root,
    frame(time, eye) { root.position.set(eye.x, 0, eye.z); clouds.forEach((c, i) => { c.rotation.y = Math.sin(time * 0.006 + i) * 0.05; }); },
    dispose() { for (const t of trash) t.dispose(); for (const c of clouds) c.dispose(); root.clear(); },
  };
}

/** Three rows of hills in the haze, one mesh. */
function farHills(light: Light, keep: Keep, seed: number): Mesh {
  const g = keep(new BufferGeometry()), p: number[] = [], n: number[] = [], c: number[] = [], index: number[] = [], around = 96, up = 5;
  [[118, 9, 0], [150, 15, 1.7], [186, 23, 3.9]].forEach(([r, high, shift], k) => {
    const base = p.length / 3, wave = (x: number) => 0.5 + 0.28 * Math.sin(x * 5 + shift + seed) + 0.18 * Math.sin(x * 11 + shift * 2.3) + 0.1 * Math.sin(x * 23 + shift);
    for (let i = 0; i <= around; i++) for (let j = 0; j <= up; j++) {
      const a = (i / around) * Math.PI * 2, top = high * (0.42 + 0.58 * wave(a)), t = ((j / up) * Math.PI) / 2, out = r + (1 - Math.cos(t)) * 13;
      p.push(Math.sin(a) * out, -5 + (top + 5) * Math.sin(t), -Math.cos(a) * out);
      const slope = ((wave(a + 0.01) - wave(a - 0.01)) * high * 0.58) / (0.02 * r), ny = Math.sin(t) + 0.12, nr = -Math.cos(t) - 0.15, l = Math.hypot(ny, nr, slope);
      n.push((Math.sin(a) * nr - Math.cos(a) * slope) / l, ny / l, (-Math.cos(a) * nr - Math.sin(a) * slope) / l);
      c.push(...light.greens[(k * 2 + Math.max(0, Math.floor(wave(a * 0.7) * 3))) % light.greens.length]);
      if (i < around && j < up) { const o = base + i * (up + 1) + j; index.push(o, o + up + 1, o + 1, o + 1, o + up + 1, o + up + 2); }
    }
  });
  g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(n), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(c), 3)); g.setIndex(index);
  const mesh = new Mesh(g, keep(finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), { kind: "fabric", rim: 0.4 }))); mesh.frustumCulled = false; mesh.renderOrder = -8; return mesh;
}
