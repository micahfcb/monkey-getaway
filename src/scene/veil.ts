/**
 * A curtain of felt leaves before the lens. The monkey swings through it at the end of a round, and behind it the boss begins the next one
 * (src/sim/rush/foe.ts). One draw call, and nothing at all while it is open.
 */
import { BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial } from "three";
import { look, SHADE } from "./shade.ts";

const ACROSS = 9, DOWN = 7;
export function createVeil() {
  const g = new InstancedBufferGeometry(), count = ACROSS * DOWN, place = new Float32Array(count * 4), tint = new Float32Array(count * 4), dice = (n: number) => { const x = Math.sin(n * 91.7) * 4373.13; return x - Math.floor(x); };
  // The dark leaves lie behind the bright ones, in every row a little shifted.
  for (let i = 0; i < count; i++) {
    const k = (i * 29) % count, x = k % ACROSS, y = Math.floor(k / ACROSS), deep = i / count;
    place.set([((x + 0.5 + (y % 2) * 0.5 - 0.25 + 0.3 * (dice(i) - 0.5)) / ACROSS) * 2 - 1, ((y + 0.5 + 0.3 * (dice(i + 50) - 0.5)) / DOWN) * 2 - 1, 0.36 + 0.1 * dice(i + 9), dice(i + 70)], i * 4);
    tint.set([0.10 + 0.17 * deep + 0.05 * dice(i + 3), 0.28 + 0.27 * deep, 0.05 + 0.06 * deep, deep], i * 4);
  }
  g.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute("aPlace", new InstancedBufferAttribute(place, 4)); g.setAttribute("aTint", new InstancedBufferAttribute(tint, 4)); g.instanceCount = count;
  const shut = { value: 0 }, aspect = { value: 1.6 }, m = new ShaderMaterial({
    uniforms: { ...look, uShut: shut, uAspect: aspect }, transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec4 aPlace, aTint; uniform float uShut, uAspect, uTime; varying vec2 vP; varying vec4 vTint;
      void main() { vP = position.xy; vTint = aTint; float way = aPlace.x < 0. ? -1. : 1., late = .25 * aPlace.w, k = clamp((uShut * 1.25 - late), 0., 1.); k = k * k * (3. - 2. * k);
        vec2 at = aPlace.xy; at.x += way * (1. - k) * (1.5 - .4 * abs(aPlace.x)); at.y += (1. - k) * .5 * (aPlace.w - .3);
        float a = aPlace.w * 1.6 - .8 + (way > 0. ? 2.5 : .6) + (1. - k) * way * 1.4 + .05 * sin(uTime * 6. + aPlace.w * 9.), c = cos(a), s = sin(a);
        vec2 q = mat2(c, s, -s, c) * (vP * vec2(1.25, .8)) * aPlace.z; q.x /= uAspect; gl_Position = vec4(at + q, 0., 1.); }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} varying vec2 vP; varying vec4 vTint;
      void main() { float wide = .92 * pow(max(0., 1. - vP.x * vP.x), .62), gap = wide - abs(vP.y); if (gap < 0.) discard;
        float k = smoothstep(0., .03, gap), vein = smoothstep(.015, .035, abs(vP.y)) * smoothstep(.0, .022, abs(fract((vP.x + abs(vP.y) * .7) * 3.) - .5) + .012);
        float seam = (1. - smoothstep(.012, .028, abs(gap - .11))) * step(-.1, sin(vP.x * 60.)), lit = .82 + .3 * vP.y - .25 * (1. - smoothstep(0., .1, gap)) - .22 * (1. - vein);
        float wool = fract(sin(dot(floor(vP * vec2(150., 100.)), vec2(12.99, 78.2))) * 43758.5); vec3 c = vTint.rgb * lit * (.93 + .14 * wool) + vec3(.34, .42, .16) * seam * (.5 + .5 * vTint.w);
        gl_FragColor = vec4(c * (uKeyColor * .42 + uFillUp * .45) * k, k);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const root = new Mesh(g, m); root.frustumCulled = false; root.renderOrder = 20; root.name = "veil"; root.visible = false;
  return { root, frame(k: number, wide: number) { root.visible = k > 0.002; shut.value = k; aspect.value = wide; }, dispose() { g.dispose(); m.dispose(); } };
}
