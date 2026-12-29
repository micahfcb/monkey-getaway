/** Small soft things that fly: cotton, petals, drops, felt leaves, sparks, and the stars and banana bits of a hit. One pool, one draw call. The graphics chip moves them, the processor writes each once. */
import { BufferAttribute, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial } from "three";
import type { Vec3 } from "../sim/types.ts";
import type { Kit } from "./kit.ts";
import { SHADE, look } from "./shade.ts";

export type BurstKind = Parameters<Kit["burst"]>[0] | "star" | "banana" | "dizzy";
/** shape: 0 tuft, 1 petal or leaf, 2 drop, 3 spark, 4 felt star, 5 piece of banana. Speed out and up, fall, drag, life, size, then colours. */
const LOOKS: Record<BurstKind, { shape: number; out: number; up: number; fall: number; drag: number; life: number; size: number; colors: number[][] }> = {
  cotton: { shape: 0, out: 2.2, up: 1.8, fall: 1.2, drag: 3.2, life: 1.1, size: 0.34, colors: [[0.95, 0.96, 1], [0.86, 0.92, 1]] },
  petal: { shape: 1, out: 1.6, up: 1.5, fall: 1.1, drag: 1.6, life: 2.2, size: 0.2, colors: [[1, 0.36, 0.55], [1, 0.72, 0.2], [1, 0.55, 0.68]] },
  drop: { shape: 2, out: 2.1, up: 4.8, fall: 12, drag: 0.4, life: 0.95, size: 0.17, colors: [[0.35, 0.7, 0.95], [0.75, 0.92, 1]] },
  goo: { shape: 2, out: 2.6, up: 4.2, fall: 11, drag: 0.5, life: 0.95, size: 0.24, colors: [[0.36, 0.17, 0.08], [0.56, 0.30, 0.15]] },
  leaf: { shape: 1, out: 1.4, up: 1.2, fall: 1.5, drag: 1.8, life: 1.3, size: 0.1, colors: [[0.24, 0.5, 0.12], [0.36, 0.6, 0.18]] },
  spark: { shape: 3, out: 2.6, up: 2.2, fall: 2, drag: 2.4, life: 0.7, size: 0.16, colors: [[1, 0.86, 0.4], [1, 0.95, 0.75]] },
  gold: { shape: 4, out: 2.4, up: 3.4, fall: 5, drag: 2, life: 0.7, size: 0.3, colors: [[1, 0.72, 0.08], [1, 0.9, 0.5]] },
  star: { shape: 4, out: 4.6, up: 5, fall: 5.5, drag: 1.7, life: 1.25, size: 0.85, colors: [[1, 0.72, 0.08], [1, 0.9, 0.5], [0.95, 0.22, 0.2], [0.25, 0.6, 0.95]] },
  dizzy: { shape: 4, out: 0.1, up: 0.3, fall: 0.2, drag: 2, life: 0.6, size: 0.5, colors: [[1, 0.78, 0.15], [1, 0.92, 0.6]] },
  banana: { shape: 5, out: 3.6, up: 5.6, fall: 8, drag: 0.9, life: 1.25, size: 0.62, colors: [[1, 0.78, 0.12], [1, 0.88, 0.36]] },
};
const MOST = 160;
export type Burst = { root: Mesh; at: (kind: BurstKind, pos: Vec3, amount: number) => void; dispose(): void };
export function createBurst(share: number, calm: () => boolean = () => false): Burst {
  const g = new InstancedBufferGeometry(), slot = (size: number) => { const a = new InstancedBufferAttribute(new Float32Array(MOST * size), size); a.setUsage(DynamicDrawUsage); return a; };
  const from = slot(4), speed = slot(4), form = slot(4), tint = slot(4); let next = 0;
  g.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute("aFrom", from); g.setAttribute("aSpeed", speed); g.setAttribute("aForm", form); g.setAttribute("aTint", tint); for (let i = 0; i < MOST; i++) from.setW(i, -99);
  const m = new ShaderMaterial({
    uniforms: { ...look }, transparent: true, premultipliedAlpha: true, depthWrite: false, side: 2,
    vertexShader: `${SHADE} attribute vec4 aFrom, aSpeed, aForm, aTint; varying vec2 vP; varying vec4 vTint; varying float vAge, vTurn; varying vec3 vW;
      void main() { float age = uTime - aFrom.w, t = age / aForm.x; if (t < 0. || t > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float drag = aForm.z; vW = aFrom.xyz + aSpeed.xyz * (1. - exp(-drag * age)) / drag; vW.y -= .5 * aSpeed.w * age * age / (1. + drag * age * .6);
        float grow = min(t * 9., 1.) * (1. - smoothstep(.72, 1., t)) * (aTint.w > .5 && aTint.w < 1.5 ? smoothstep(4.2, 5.6, distance(vW, cameraPosition)) : 1.), a = aForm.w * 6.3 + age * (aForm.w - .5) * 7., c = cos(a), s = sin(a); vP = position.xy; vTint = aTint; vAge = t;
        vec2 q = position.xy; vTurn = 1.; if (aTint.w > .5 && aTint.w < 1.5) { vTurn = sin(age * (5. + aForm.w * 4.) + aForm.w * 9.); q.x *= .35 + .65 * abs(vTurn); }
        q = mat2(c, s, -s, c) * q * aForm.y * grow; vec4 v = viewMatrix * vec4(vW, 1.); v.xy += q; gl_Position = projectionMatrix * v; }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} varying vec2 vP; varying vec4 vTint; varying float vAge, vTurn; varying vec3 vW;
      void main() { float d = length(vP), a = atan(vP.y, vP.x), k; vec3 c = vTint.rgb; float lit = .72 + .3 * vP.y;
        if (vTint.w < .5) { float rag = .66 + .2 * abs(sin(a * 2.5 + vTint.r * 9.)); k = 1. - smoothstep(rag - .16, rag, d); lit = .62 + .34 * vP.y + .2 * (1. - d); }
        else if (vTint.w < 1.5) { vec2 q = vP; q.x *= 1.5 + .5 * q.y; k = 1. - smoothstep(.82, .92, length(q)); lit = .8 + .3 * vTurn - .25 * (1. - smoothstep(.02, .07, abs(vP.x))); }
        else if (vTint.w < 2.5) { k = 1. - smoothstep(.62, .74, d); lit = .7 + .3 * vP.y + 1.1 * (1. - smoothstep(.1, .2, length(vP - vec2(-.22, .28)))); }
        else if (vTint.w > 4.5) { vec2 q = vP + vec2(0., .42); float r = length(q), arc = atan(q.x, q.y), thick = .24 * (1. - smoothstep(.75, 1.15, abs(arc))); k = 1. - smoothstep(thick, thick + .05, abs(r - .72)); lit = .78 + .5 * smoothstep(-.1, .2, r - .72); c *= 1. - .65 * smoothstep(.95, 1.02, abs(arc)); }
        else if (vTint.w > 3.5) { float b = abs(mod(a, 1.2566) - .6283), edge = min(.84, .2488 / (.2704 * cos(b) + .5479 * sin(b))); k = 1. - smoothstep(edge - .05, edge, d); // cut from felt, with a light seam inside its edge
          lit = .9 + .24 * vP.y - .3 * smoothstep(edge - .16, edge - .06, d); lit += .45 * (1. - smoothstep(.02, .05, abs(d - edge * .68))) * step(0., sin(a * 25.)); }
        else { float star = .34 + .26 * pow(abs(cos(a * 2.)), 5.); k = 1. - smoothstep(star, star + .12, d); lit = 1.9; }
        if (k < .01) discard; vec3 light = uKeyColor * .42 + uFillUp * .45;
        gl_FragColor = shadeBlend(vec4(c * light * lit * k, k), vW);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const root = new Mesh(g, m); root.frustumCulled = false; root.renderOrder = 6; root.name = "burst";
  return {
    root,
    at(kind, pos, amount) {
      const l = LOOKS[kind], reduced = calm();
      const count = Math.max(1, Math.round(amount * share * (reduced ? 0.5 : 1)));
      for (let i = 0; i < count; i++) {
        const a = Math.random() * 6.283, o = l.out * (0.35 + Math.random() * 0.8), n = next; next = (next + 1) % MOST; const c = l.colors[(i + (next >> 3)) % l.colors.length];
        from.setXYZW(n, pos.x + Math.cos(a) * 0.12, pos.y, -pos.z + Math.sin(a) * 0.12, look.uTime.value); speed.setXYZW(n, Math.cos(a) * o, l.up * (0.5 + Math.random() * 0.7), Math.sin(a) * o, l.fall);
        form.setXYZW(n, l.life * (0.7 + Math.random() * 0.5), l.size * (0.65 + Math.random() * 0.7) * (reduced ? 0.45 : 0.6), l.drag, Math.random()); tint.setXYZW(n, c[0], c[1], c[2], l.shape);
      }
      from.needsUpdate = speed.needsUpdate = form.needsUpdate = tint.needsUpdate = true;
    },
    dispose() { g.dispose(); m.dispose(); },
  };
}
