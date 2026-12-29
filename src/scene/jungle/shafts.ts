/** Light that falls through gaps in the roof: soft, slanted bands. One draw call. They fade before the lens, so they never lie over the whole picture. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, Mesh, ShaderMaterial } from "three";
import { SHADE, look } from "../kit.ts";
import { mix, random } from "../random.ts";
import type { Way } from "./plan.ts";

export function createShafts(way: Way, seed: number, amount: number, dangers: { x: number; z: number }[]): { mesh: Mesh; dispose(): void } {
  const rnd = random(seed * 5 + 3), key = look.uKey.value, p: number[] = [], q: number[] = [], index: number[] = [], tall = 13;
  for (let z = way.z0; z < way.z1; z += mix(5.5, 3.6, amount)) {
    const { roof } = way.mood(z), wide = mix(0.7, 1.7, rnd()), k = roof * mix(0.5, 1, rnd()), side = rnd() < 0.5 ? -1 : 1, x = way.middle(z) + side * mix(way.half(z) * 0.95, way.half(z) + 5.5, rnd()); if (roof < 0.4) continue;
    // From the roof down along the sunlight, to the place where it meets the water.
    const dx = (key.x / key.y) * tall, dz = (key.z / key.y) * tall, o = p.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(x + dx * v + u * wide * mix(1.35, 0.8, v), v * tall, -z + dz * v); q.push(u, v, k, rnd()); } index.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  // A pool of light hangs in the air behind each danger, so that its outline is dark on bright from far away.
  for (const d of dangers) { const o = p.length / 3, z = d.z + 1.5, k = 0.6 + mix(0, 0.6, way.mood(z).gloom); for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(d.x + u * 2.6, 5.6 - v * 5.6, -z); q.push(u, v, -k, 0); } index.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("aBeam", new BufferAttribute(new Float32Array(q), 4)); g.setIndex(index);
  const m = new ShaderMaterial({
    transparent: true, depthWrite: false, side: 2, blending: AdditiveBlending, uniforms: { ...look },
    vertexShader: `${SHADE} attribute vec4 aBeam; varying vec3 vBeam, vW; void main() { vBeam = aBeam.xyz; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} varying vec3 vBeam, vW;
      void main() {
        if (vBeam.z < 0.) { vec2 c = vec2(vBeam.x, vBeam.y * 2. - 1.1); float far = distance(vW, cameraPosition), k = max(1. - dot(c, c), 0.); k *= k * -vBeam.z * smoothstep(13., 24., far) * (1. - smoothstep(60., 85., far)); gl_FragColor = vec4(uKeyColor * vec3(.80, 1., .86) * k * .03, 1.); }
        else { float across = 1. - vBeam.x * vBeam.x, far = distance(vW, cameraPosition), k = across * across * smoothstep(0., .25, vBeam.y) * (1. - smoothstep(.7, 1., vBeam.y)) * vBeam.z * smoothstep(9., 17., far) * (1. - smoothstep(45., 75., far));
        k *= .85 + .15 * sin(uTime * .7 + vW.x * 2.); gl_FragColor = vec4(uKeyColor * vec3(1., .93, .62) * k * .03, 1.); }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 3; mesh.name = "shafts"; return { mesh, dispose() { g.dispose(); m.dispose(); } };
}
