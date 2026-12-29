/**
 * The sewn flags: after his last fall he goes on from here. On each bank stands a pole with a big red pennant, and a string of small ones hangs over the way.
 * Before he comes the pennants hang at half their pole. When he passes they fly up, and all cloth flutters. One mesh per flag, and only the next one is drawn.
 */
import { BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, Mesh, MeshLambertMaterial, SphereGeometry, TorusGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { bendOf, zOf } from "../../sim/rush/shape.ts";
import { finish, throwsShade, type Kit } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";

/** Metres: the pole, the pennant, how far it flies up, and how deep the string hangs in the middle. */
const POLE = 6.4, WIDE = 2.1, HIGH = 1.5, RISE = 2.3, SAG = 0.75, FAR = 56;
type Color = readonly [number, number, number];
const RED: Color = [0.86, 0.09, 0.07], CREAM: Color = [0.95, 0.87, 0.68], GOLD: Color = [1, 0.62, 0.06], GAY: Color[] = [[1, 0.58, 0.05], [0.16, 0.5, 0.9], [0.93, 0.28, 0.5], [0.3, 0.66, 0.16]];
/** What a point is: it stands, is a big pennant, or a small one on the string. */
const STANDS = 0, BIG = 1, SMALL = 2;

/** `hang`: what it is, how far from its hold, and where in the wave it is. */
function dress(g: BufferGeometry, dye: (x: number, y: number, z: number) => Color, what = STANDS, free: (x: number, y: number) => number = () => 0, phase = 0): BufferGeometry {
  const p = g.attributes.position, color = new Float32Array(p.count * 3), hang = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { color.set(dye(p.getX(i), p.getY(i), p.getZ(i)), i * 3); hang.set([what, free(p.getX(i), p.getY(i)), phase], i * 3); }
  g.setAttribute("color", new BufferAttribute(color, 3)); g.setAttribute("aHang", new BufferAttribute(hang, 3)); return g;
}
/** A triangle of cloth in a net. u: from the hold to the tip. v: across, 0 to 1. */
function pennant(wide: number, high: number, steps: number): BufferGeometry {
  const p: number[] = [], uv: number[] = [], index: number[] = [], rows = 6;
  for (let i = 0; i <= steps; i++) for (let j = 0; j <= rows; j++) { const u = i / steps, v = j / rows; p.push(u * wide, (0.5 - v) * high * (1 - u * 0.96), 0); uv.push(u, v); }
  for (let i = 0; i < steps; i++) for (let j = 0; j < rows; j++) { const a = i * (rows + 1) + j, b = a + rows + 1; index.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(index); g.computeVertexNormals(); return g;
}

function gate(left: number, right: number): BufferGeometry {
  const parts: BufferGeometry[] = [];
  [left, right].forEach((x, side) => {
    const pole = new CylinderGeometry(0.1, 0.13, POLE + 1, 9, 14); pole.translate(x, POLE / 2 - 0.5, 0); parts.push(dress(pole, (_, y) => (Math.floor((y + 1) / 0.5) % 2 ? CREAM : GOLD)));
    const ball = new SphereGeometry(0.26, 12, 9); ball.translate(x, POLE + 0.16, 0); parts.push(dress(ball, () => GOLD));
    const foot = new TorusGeometry(0.42, 0.24, 8, 18); foot.rotateX(Math.PI / 2); foot.scale(1, 0.8, 1); foot.translate(x, 0.12, 0); parts.push(dress(foot, (a, _, c) => (Math.floor((Math.atan2(c, a - x) / Math.PI) * 4 + 8) % 2 ? CREAM : RED)));
    // Both point outward, so that nothing hangs before the way.
    const big = pennant(WIDE, HIGH, 12); if (side === 0) { big.scale(-1, 1, 1); } dress(big, () => RED, BIG, (a) => Math.abs(a) / WIDE, side * 2); big.translate(x + (side ? 0.1 : -0.1), POLE - HIGH / 2 - 0.15 - RISE, 0); parts.push(big);
  });
  const many = Math.round((right - left) / 1.25), at = (t: number) => POLE - 0.1 - 4 * SAG * t * (1 - t);
  for (let i = 0; i < many; i++) {
    const t = (i + 0.5) / many, small = pennant(0.72, 0.62, 3); small.rotateZ(-Math.PI / 2); dress(small, () => GAY[i % GAY.length], SMALL, (_, y) => -y / 0.72, i * 0.9); small.translate(left + (right - left) * t, at(t) - 0.02, 0); parts.push(small);
  }
  const cord = new CylinderGeometry(0.045, 0.045, right - left, 5, many * 2); cord.rotateZ(Math.PI / 2); const p = cord.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getX(i) / (right - left) + 0.5; p.setY(i, p.getY(i) + at(t)); } cord.translate((left + right) / 2, 0, 0); parts.push(dress(cord, () => CREAM));
  const out = mergeGeometries(parts); for (const g of parts) g.dispose(); return out;
}

export function createFlags(kit: Kit, { level }: Setup) {
  const time = { value: 0 }, up = { value: 0 }, n = (x: number) => x.toFixed(3);
  const skin = finish(new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }), { kind: "felt", near: true, extra: { name: "flags", change(s) {
    Object.assign((s as never as { uniforms: object }).uniforms, { uFlagTime: time, uUp: up });
    s.vertexShader = s.vertexShader.replace("void main() {", "attribute vec3 aHang; uniform float uFlagTime, uUp; varying vec3 vCloth;\nvoid main() {").replace("#include <begin_vertex>", `#include <begin_vertex>
      vCloth = vec3(uv, aHang.x);
      float flies = aHang.x > .5 && aHang.x < 1.5 ? .35 + .65 * min(uUp, 1.) : 1.;
      if (aHang.x > .5 && aHang.x < 1.5) { transformed.y += uUp * ${n(RISE)} - aHang.y * aHang.y * (1. - flies) * 1.1; transformed.x += -sign(position.x) * aHang.y * (1. - flies) * .35; }
      if (aHang.x > .5) transformed.z += sin(aHang.y * 5. - uFlagTime * 6. + aHang.z) * aHang.y * .24 * flies * (aHang.x > 1.5 ? .7 : 1.);`);
    // A hem with a seam, and on the big one a round golden patch with a seam of its own.
    s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec3 vCloth;\nvoid main() {").replace("//@surface", `
      if (vCloth.z > .5) {
        bool big = vCloth.z < 1.5; vec2 e = vec2(vCloth.x, abs(vCloth.y - .5) * 2.); float side = 1. - e.y, wide = big ? .15 : .2, dash = step(.42, fract(vCloth.x * (big ? 13. : 5.)));
        float seam = smoothstep(.05, .03, abs(side - wide)) * dash * step(vCloth.x, .84); if (big) { seam = max(seam, smoothstep(.02, .012, abs(vCloth.x - .06)) * step(.42, fract(vCloth.y * 9.)));
          vec2 c = vec2((vCloth.x - .3) * ${n(WIDE)}, (vCloth.y - .5) * ${n(HIGH)} * (1. - vCloth.x * .96)); float r = length(c), a = atan(c.y, c.x);
          albedo = mix(albedo, vec3(${CREAM.map(n).join(",")}) * .1 + vec3(1., .6, .04) * .9, smoothstep(.35, .335, r)); seam = max(seam, smoothstep(.03, .018, abs(r - .285)) * step(.4, fract(a * 2.2))); }
        albedo = mix(albedo, vec3(.98, .93, .8), seam);
      }`);
  } } });
  const { shore } = level, half = shore.length / 2, edge = (z: number, right: boolean) => (right ? shore.slice(0, half) : shore.slice(half)).reduce((a, b) => (Math.abs(b.z - z) < Math.abs(a.z - z) ? b : a)).x;
  const all = level.course!.flags.map(({ row }) => { const z = zOf(row), x = bendOf(z), m = new Mesh(gate(edge(z, false) - 0.9 - x, edge(z, true) + 0.9 - x), skin); m.position.set(x, 0, -z); m.visible = false; m.frustumCulled = false; m.name = "flag"; throwsShade(m, true); return { m, z, x }; });
  let passed = -2, since = 9;
  return {
    roots: all.map((f) => f.m),
    frame({ state, time: now, dt, camera }: Frame): void {
      const { flag } = state.rush!, eye = -camera.position.z; time.value = kit.reducedMotion ? 0 : now;
      // At the start of a try the flags that he had before are up already.
      if (flag !== passed) { since = flag > passed && passed > -2 ? 0 : 9; if (since === 0) for (const way of [-1, 1]) { const f = all[flag], box = f.m.geometry; box.computeBoundingBox(); kit.burst("gold", { x: f.x + (way < 0 ? box.boundingBox!.min.x + WIDE : box.boundingBox!.max.x - WIDE), y: POLE, z: f.z }, 14); } passed = flag; }
      since += dt; let shown = false;
      all.forEach(({ m, z }, i) => {
        const far = z - eye; m.visible = !shown && far > -1 && far < FAR; if (!m.visible) return; shown = true;
        up.value = i > flag ? 0 : i < flag ? 1 : 1 - Math.exp(-5 * since) * Math.cos(9 * since);
      });
    },
    clear(): void { for (const { m } of all) m.geometry.dispose(); skin.dispose(); },
  };
}
