/** A wave of the oceans: a long roll of quilted satin with a hem of felt foam. One mesh for each wave, moved and swollen by uniforms. */
import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial } from "three";
import { SHADE, look } from "../shade.ts";

/** The roll from its back to its front, for a wave that is 1 high: metres along the way, height. The front hangs over a little. */
const ROLL = [[-5.6, -0.03], [-4.6, 0.02], [-3.6, 0.13], [-2.7, 0.32], [-1.9, 0.56], [-1.2, 0.79], [-0.6, 0.94], [-0.1, 1], [0.35, 0.97], [0.66, 0.86], [0.78, 0.7], [0.68, 0.52], [0.62, 0.34], [0.86, 0.16], [1.4, 0.03], [2, -0.04]];
const ACROSS = 44;
export type Wave = { mesh: Mesh; /** x, z: its middle in renderer axes. `high`: metres. `turn`: heading of the way. `glow`: 0 to 1, by night. `long`: how much longer its back is, so that it hides what he has just passed. */ set(x: number, z: number, high: number, turn: number, glow: number, long: number): void; clear(): void };

export function createWave(wide: number): Wave {
  const n = ROLL.length, p: number[] = [], normal: number[] = [], along: number[] = [], index: number[] = []; let far = 0;
  for (let j = 0; j < n; j++) {
    const a = ROLL[Math.max(0, j - 1)], b = ROLL[Math.min(n - 1, j + 1)], dz = b[0] - a[0], dy = (b[1] - a[1]) * 3, long = Math.hypot(dz, dy); if (j) far += Math.hypot(ROLL[j][0] - ROLL[j - 1][0], (ROLL[j][1] - ROLL[j - 1][1]) * 3);
    for (let i = 0; i <= ACROSS; i++) { p.push((i / ACROSS) * 2 - 1, ROLL[j][1], -ROLL[j][0]); normal.push(0, dz / long, dy / long); along.push(far); }
  }
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < ACROSS; i++) { const o = j * (ACROSS + 1) + i; index.push(o, o + 1, o + ACROSS + 1, o + 1, o + ACROSS + 2, o + ACROSS + 1); }
  const g = new BufferGeometry(); for (const [name, list, size] of [["position", p, 3], ["normal", normal, 3], ["aAlong", along, 1]] as const) g.setAttribute(name, new BufferAttribute(new Float32Array(list), size)); g.setIndex(index);
  const high = { value: 1 }, glow = { value: 0 }, back = { value: 1 }, m = new ShaderMaterial({
    side: 2, uniforms: { ...look, uHigh: high, uGlow: glow, uLong: back },
    vertexShader: `${SHADE} uniform float uHigh, uLong; attribute float aAlong; varying vec3 vW, vN; varying float vUp, vAlong, vX;
      void main() {
        float x = position.x * ${wide.toFixed(1)}, end = 1. - smoothstep(.72, 1., abs(position.x)), hill = uHigh * end * (1. + .07 * sin(x * .9 + uTime * 1.3) + .04 * sin(x * 2.3 - uTime * 2.1));
        vec3 q = vec3(x, position.y * hill, position.z * (position.z > 0. ? uLong : 1.) + .35 * sin(x * .55 + uTime * .8) - x * x * .012); vUp = position.y; vAlong = aAlong; vX = x;
        vN = normalize(mat3(modelMatrix) * vec3(normal.x, normal.y, normal.z * uHigh * .33)); vec4 w = modelMatrix * vec4(q, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} uniform float uHigh, uGlow; uniform vec3 uShallow, uDeep; uniform sampler2D uFibre; varying vec3 vW, vN; varying float vUp, vAlong, vX;
      /** A sewn line at every whole number of k: x how deep the cloth dips there, y the thread. */
      vec2 seam(float k, float way) { float d = abs(fract(k + .5) - .5), dash = smoothstep(.18, .3, abs(fract(way * 2.4) - .5)); return vec2(exp(-d * d * 140.), (1. - smoothstep(.018, .034, d)) * dash); }
      void main() {
        vec3 n = normalize(vN), view = normalize(cameraPosition - vW); if (dot(n, view) < 0.) n = -n;
        vec2 a = seam(vX / 1.7 + .12 * sin(vAlong * 1.6), vAlong), b = seam(vAlong / 1.15 + .08 * sin(vX * 1.4), vX); float dip = max(a.x, b.x), thread = max(a.y, b.y);
        // Scallops of felt along the top, thick where the wave breaks, and a second thin hem below.
        float hem = .80 + .075 * abs(sin(vX * 1.9 + uTime * .7)) + .05 * sin(vX * .8 - uTime), foam = smoothstep(hem, hem + .025, vUp), edge = smoothstep(hem - .05, hem, vUp) - foam;
        vec4 wool = texture2D(uFibre, vec2(vX, vAlong) * .9); n = normalize(n + vec3(wool.r - .5, 0., wool.g - .5) * mix(.12, .55, foam));
        vec3 cloth = mix(uDeep * 1.15, uShallow * 1.5, smoothstep(.02, .85, vUp)); cloth *= (1. - .34 * dip) * (.9 + .2 * wool.b); cloth = mix(cloth, vec3(.82, .93, .98), thread * .7 * (1. - foam)); cloth *= 1. - .35 * edge; cloth = mix(cloth, vec3(.93, .96, 1.) * (.72 + .45 * wool.b), foam);
        vec3 c = cloth * shadeLight(vW, n); float h = max(dot(n, normalize(uKey + view)), 0.), graze = 1. - max(dot(n, view), 0.), satin = 1. - foam;
        c = mix(c, shadeSky(reflect(-view, n)), satin * (.06 + .32 * graze * graze)) + uKeyColor * satin * (pow(h, 14.) * .12 + pow(h, 60.) * .25);
        // By night the foam and the seams shine, so that nobody misses it.
        c += uGlow * (vec3(.10, .75, .70) * (foam * .55 + thread * .6 + .10) + vec3(.2, .9, .8) * edge * .3);
        gl_FragColor = vec4(shadeFinish(c, vW), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(g, m); mesh.frustumCulled = false; mesh.visible = false; mesh.name = "wave";
  return { mesh, set(x, z, up, turn, night, long) { back.value = long; mesh.visible = up > 0.05; mesh.position.set(x, 0, z); mesh.rotation.y = -turn; high.value = up; glow.value = night; }, clear() { g.dispose(); m.dispose(); } };
}
