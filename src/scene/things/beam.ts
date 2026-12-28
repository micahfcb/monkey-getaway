/** The light of the lighthouse: two soft cones that turn slowly around its lamp. Pure light, so it only brightens what is behind it. */
import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial } from "three";
import { SHADE, look } from "../kit.ts";

/** Height of the lamp in the model, reach, half width at the end, and seconds for one turn. */
const LAMP = 8.85, FAR = 17, WIDE = 2.1, TURN = 14, SIDES = 14;
export type Beam = { root: Mesh; frame(time: number): void; clear(): void };
export function createBeam(): Beam {
  const p: number[] = [], index: number[] = [];
  for (const way of [1, -1]) for (let i = 0; i <= SIDES; i++) { const a = (i / SIDES) * Math.PI * 2, o = p.length / 3; for (const far of [0, 1]) { const r = 0.32 + far * WIDE; p.push(Math.cos(a) * r, Math.sin(a) * r - far * 1.1, way * (0.7 + far * FAR)); } if (i < SIDES) index.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setIndex(index); g.computeVertexNormals();
  const m = new ShaderMaterial({
    uniforms: { ...look }, transparent: true, premultipliedAlpha: true, depthWrite: false, side: 2,
    vertexShader: `${SHADE} varying vec3 vW, vN; varying float vFar; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vFar = (abs(position.z) - .7) / ${FAR.toFixed(1)}; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} varying vec3 vW, vN; varying float vFar;
      void main() {
        // Soft where the cone turns away from the eye, and weaker the farther it reaches.
        float face = abs(dot(normalize(vN), normalize(cameraPosition - vW))), k = smoothstep(0., .75, face) * pow(1. - clamp(vFar, 0., 1.), 1.6) * .3;
        gl_FragColor = shadeBlend(vec4(vec3(1., .74, .34) * k, 0.), vW);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const root = new Mesh(g, m); root.position.y = LAMP; root.renderOrder = 4; root.frustumCulled = false; root.name = "beam";
  return { root, frame(time) { root.rotation.y = (time / TURN) * Math.PI * 2; }, clear() { g.dispose(); m.dispose(); } };
}
