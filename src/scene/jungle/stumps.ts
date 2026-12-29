/**
 * Where a vine is missing: a withered, torn off stump hangs from the branch at the height of the eye, dry and brown, with a bright frayed end.
 * So a child sees three rows ahead that nobody can swing there. All of them are one draw call, and none when no vine is missing.
 * At a boss who gnaws vines off, the stump stays as long as the vine is gone.
 */
import { BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, InstancedMesh, Matrix4, MeshLambertMaterial, Quaternion, Vector3, type PerspectiveCamera } from "three";
import { CLOUDS } from "../../sim/rush/ocean.ts";
import { bendOf, xOf, zOf } from "../../sim/rush/shape.ts";
import { PATHS } from "../../sim/rush/tuning.ts";
import type { GameState, Level, Quality } from "../../sim/types.ts";
import { finish } from "../kit.ts";
import { clamp } from "../random.ts";

/** `vine`: only there while this vine is down. */
export type Gap = { x: number; y: number; z: number; vine: number | null };
/** Metres: length of the cord, of its frayed end, half its thickness, and how far away it is seen: first, and whole. */
const LONG = 1.4, FRAY = 0.95, THICK = 0.22, SEEN = [36, 31] as const;
const BARK = new Color(0.05, 0.022, 0.022), PALE = new Color(0.26, 0.12, 0.07), STRAW = new Color(1, 0.93, 0.72), HEART = new Color(0.03, 0.012, 0.01);

/** Every place without a vine where one could be: not where he rides on a wave, and not where a vine on a rope waits before it slides over. */
export function gapsOf(level: Level): Gap[] {
  const { course } = level; if (!course) return []; const slid = new Set(course.river.slides.map((s) => s.row * 5 + s.was)), out: Gap[] = [];
  course.rows.forEach((row, r) => {
    const z = zOf(r), put = (path: number, y: number, vine: number | null) => out.push({ x: xOf(path) + bendOf(z), y, z, vine });
    if (!row.crest) row.signs.forEach((s, p) => { if (s === "-" && !slid.has(r * 5 + p)) put(p, PATHS.top, course.cut.find((c) => c.row === r && c.path === p)?.vine ?? null); });
    row.sky?.forEach((s, p) => { if (s === "-") put(p, PATHS.top + CLOUDS.high, null); });
  });
  return out;
}

function shape(quality: Quality): BufferGeometry {
  const pos: number[] = [], col: number[] = [], index: number[] = [], loose: number[] = [], sides = quality === "low" ? 6 : 9, rings = quality === "low" ? 6 : 10, hairs = quality === "low" ? 8 : 12, ink = new Color();
  const put = (x: number, y: number, z: number, c: Color, free: number) => { pos.push(x, y, z); col.push(c.r, c.g, c.b); loose.push(free); return pos.length / 3 - 1; };
  // Two strands wind around each other, one darker than the other. The end is a little thicker, and dark inside.
  for (let j = 0; j <= rings; j++) for (let i = 0; i <= sides; i++) { const t = j / rings, a = (i / sides) * Math.PI * 2, turn = a + t * 7, r = THICK * (1 + 0.16 * Math.sin(turn * 2) + 0.35 * t * t * t); put(Math.cos(a) * r, -t * LONG, Math.sin(a) * r, ink.copy(BARK).lerp(PALE, 0.5 + 0.5 * Math.sin(turn * 2)), 0); if (i && j) { const k = pos.length / 3 - 1; index.push(k - sides - 2, k - sides - 1, k - 1, k - sides - 1, k, k - 1); } }
  const rim = pos.length / 3, mid = put(0, -LONG - 0.02, 0, HEART, 0); for (let i = 0; i <= sides; i++) { const a = (i / sides) * Math.PI * 2; put(Math.cos(a) * THICK * 1.4, -LONG, Math.sin(a) * THICK * 1.4, HEART, 0); if (i) index.push(mid, rim + i, rim + i + 1); }
  // The torn threads spread like a brush, long and short, and curl up at their tips.
  for (let h = 0; h < hairs; h++) {
    const a = (h / hairs) * Math.PI * 2 + 0.3 * Math.sin(h * 5), long = FRAY * (h % 2 ? 1 : 0.68), out = 0.34 + 0.24 * Math.abs(Math.sin(h * 2.3)), steps = 3, first = pos.length / 3;
    for (let j = 0; j <= steps; j++) { const t = j / steps, r = THICK * 0.8 + out * t * (0.6 + 0.6 * t), y = -LONG + 0.05 - long * Math.sin(t * 1.9) / 1.0, w = 0.1 * (1 - 0.75 * t); for (let k = 0; k < 3; k++) { const b = (k / 3) * Math.PI * 2; put(Math.cos(a) * r - Math.sin(a) * Math.cos(b) * w, y + Math.sin(b) * w * 0.4, Math.sin(a) * r + Math.cos(a) * Math.cos(b) * w + Math.sin(b) * w * Math.sin(a), ink.copy(PALE).lerp(STRAW, Math.min(1, 0.7 + t * 1.6)), t); } }
    for (let j = 0; j < steps; j++) for (let k = 0; k < 3; k++) { const o = first + j * 3 + k, n = first + j * 3 + ((k + 1) % 3); index.push(o, n, o + 3, n, n + 3, o + 3); }
  }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(col), 3)); g.setAttribute("aLoose", new BufferAttribute(new Float32Array(loose), 1)); g.setIndex(index); g.computeVertexNormals(); return g;
}

export type Stumps = { root: InstancedMesh; frame(camera: PerspectiveCamera, s: GameState): void; dispose(): void };
export function createStumps(level: Level, quality: Quality): Stumps | null {
  const all = gapsOf(level); if (!all.length) return null;
  const skin = finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), { kind: "felt", rim: 0.5, near: "hero", extra: { name: "stump", change(s) {
    // It swings a little, and its threads tremble. By night the threads keep some light, as the living vines do.
    s.vertexShader = s.vertexShader.replace("void main() {", "attribute float aLoose; varying float vLoose;\nvoid main() {").replace("#include <begin_vertex>", `vec3 transformed = position; vLoose = aLoose; vec3 from_ = instanceMatrix[3].xyz; float sway_ = uTime * 1.3 + from_.x * 1.7 + from_.z;
        transformed.x += position.y * .07 * sin(sway_) + aLoose * .03 * sin(uTime * 6. + position.x * 40. + from_.x); transformed.z += position.y * .05 * cos(sway_ * .8);`);
    s.fragmentShader = s.fragmentShader.replace("void main() {", "varying float vLoose;\nvoid main() {").replace("//@done", "outgoingLight += albedo * smoothstep(0., .4, vLoose) * (.25 + .5 * (1. - smoothstep(.46, 1.2, uKeyColor.r)));\n//@done")
      // A sign must be read from far away, so the haze covers it less than the land.
      .replace("shadeFinish(gl_FragColor.rgb, vW)", "shadeGrade(mix(gl_FragColor.rgb, hazeColor(vW), hazeAt(vW) * .4))");
  } } });
  const geometry = shape(quality), root = new InstancedMesh(geometry, skin, all.length), m = new Matrix4(), q = new Quaternion(), at = new Vector3(), size = new Vector3(), up = new Vector3(0, 1, 0);
  root.name = "stumps"; root.frustumCulled = false; root.instanceMatrix.setUsage(DynamicDrawUsage); root.count = 1; all.forEach((_, i) => root.setMatrixAt(i, m));
  return {
    root,
    frame(camera, s) {
      const eye = -camera.position.z; let n = 0;
      for (const g of all) { const far = g.z - eye; if (far < 1 || far > SEEN[0] || (g.vine !== null && !s.down?.[g.vine])) continue; const born = clamp((SEEN[0] - far) / (SEEN[0] - SEEN[1])); root.setMatrixAt(n++, m.compose(at.set(g.x, g.y, -g.z), q.setFromAxisAngle(up, g.x * 3 + g.z), size.set(1, 0.05 + 0.95 * born, 1))); }
      root.count = n; root.visible = n > 0; if (n) root.instanceMatrix.needsUpdate = true;
    },
    dispose() { root.dispose(); geometry.dispose(); skin.dispose(); },
  };
}
