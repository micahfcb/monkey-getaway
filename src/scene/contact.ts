/** The soft round shade straight below everything that moves. It tells the player where the monkey is over the water, so it never gets faint. One draw call. */
import { BufferAttribute, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial } from "three";
import { SHADE, look } from "./shade.ts";

const MOST = 48;
export type Contact = { root: Mesh; add(x: number, ground: number, z: number, high: number, r: number, power: number): void; flush(): void; dispose(): void };
export function createContact(): Contact {
  const g = new InstancedBufferGeometry(), at = new InstancedBufferAttribute(new Float32Array(MOST * 4), 4), form = new InstancedBufferAttribute(new Float32Array(MOST * 2), 2); let n = 0;
  at.setUsage(DynamicDrawUsage); form.setUsage(DynamicDrawUsage);
  g.setAttribute("position", new BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3)); g.setIndex([0, 2, 1, 0, 3, 2]); g.setAttribute("aAt", at); g.setAttribute("aForm", form);
  const m = new ShaderMaterial({
    uniforms: { ...look }, transparent: true, premultipliedAlpha: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40,
    vertexShader: `${SHADE} attribute vec4 aAt; attribute vec2 aForm; varying vec2 vP; varying float vK; varying vec3 vW;
      void main() { vP = position.xz; vK = aForm.y; vW = aAt.xyz + position * aForm.x; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} varying vec2 vP; varying float vK; varying vec3 vW;
      void main() { float d = length(vP), a = (1. - smoothstep(.18, 1., d)) * vK;
        #ifndef TONE_MAPPING
        a = 1. - pow(1. - a, 1.6); // The wide picture is blended before the tone curve and needs more to look the same.
        #endif
        gl_FragColor = shadeBlend(vec4(vec3(.004, .02, .06) * a, a), vW);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const root = new Mesh(g, m); root.frustumCulled = false; root.renderOrder = 1; root.name = "contact";
  return {
    root,
    add(x, ground, z, high, r, power) {
      if (n >= MOST) return; const up = Math.max(0, high);
      // Higher things have a wider, weaker shade.
      at.setXYZW(n, x, ground + 0.1, -z, 0); form.setXY(n++, r * (1.25 + Math.min(up, 6) * 0.09), power * Math.max(0.3, 0.74 - up * 0.075));
    },
    flush() { g.instanceCount = n; n = 0; at.needsUpdate = form.needsUpdate = true; },
    dispose() { g.dispose(); m.dispose(); },
  };
}
