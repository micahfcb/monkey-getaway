/** The crown of a splash: the satin of the pond leaps up around him with uneven points, and falls back. One mesh, hidden most of the time. */
import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial, Vector3 } from "three";
import type { Vec3 } from "../sim/types.ts";
import { SHADE, look } from "./shade.ts";
import type { Light } from "./places/light.ts";

const LONG = 0.62;
export type Crown = { root: Mesh; at(pos: Vec3, size: number): void; frame(dt: number): void; dispose(): void };
export function createCrown(light: Light): Crown {
  const sides = 48, rows = 6, p: number[] = [], index: number[] = [];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= sides; i++) p.push((i / sides) * Math.PI * 2, j / rows, 0);
  for (let j = 0; j < rows; j++) for (let i = 0; i < sides; i++) { const o = j * (sides + 1) + i; index.push(o, o + 1, o + sides + 1, o + 1, o + sides + 2, o + sides + 1); }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setIndex(index);
  const age = { value: 0 }, m = new ShaderMaterial({
    side: 2, uniforms: { ...look, uAge: age, uWet: { value: new Vector3(...light.shallow).multiplyScalar(1.35) } },
    vertexShader: `${SHADE} uniform float uAge; varying vec3 vW, vN; varying float vUp;
      vec3 place(float a, float h) {
        float rise = 1. - pow(1. - min(uAge * 4.2, 1.), 3.), sink = smoothstep(.38, 1., uAge), point = .55 + .32 * pow(.5 + .5 * sin(a * 9. + .7 * sin(a * 4.)), 2.) + .16 * sin(a * 5. + 1.);
        float top = h * rise * point * (1. - sink * 1.1), out_ = .42 + .5 * uAge + h * h * (.34 + .4 * uAge); return vec3(cos(a) * out_, top - .12 - sink * .15, sin(a) * out_); }
      void main() { vec3 q = place(position.x, position.y), t = place(position.x + .03, position.y) - q, b = place(position.x, position.y + .04) - q; vUp = position.y;
        vN = normalize(cross(b, t)) * mat3(1.); vec4 w = modelMatrix * vec4(q, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} uniform vec3 uWet; varying vec3 vW, vN; varying float vUp;
      void main() { vec3 n = normalize(vN), view = normalize(cameraPosition - vW); if (dot(n, view) < 0.) n = -n;
        vec3 cloth = mix(uWet, vec3(.8, .92, 1.), smoothstep(.72, .96, vUp) * .8), c = cloth * shadeLight(vW, n);
        float h = max(dot(n, normalize(uKey + view)), 0.), graze = 1. - max(dot(n, view), 0.);
        c = mix(c, shadeSky(reflect(-view, n)), .1 + .4 * graze * graze) + uKeyColor * (pow(h, 14.) * .16 + pow(h, 60.) * .3);
        gl_FragColor = vec4(shadeFinish(c, vW), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const root = new Mesh(g, m); root.visible = false; root.frustumCulled = false; root.name = "crown";
  return {
    root,
    at(pos, size) { root.position.set(pos.x, 0, -pos.z); root.scale.setScalar(size); age.value = 0; root.visible = true; },
    frame(dt) { if (!root.visible) return; age.value += dt / LONG; if (age.value >= 1) root.visible = false; },
    dispose() { g.dispose(); m.dispose(); },
  };
}
