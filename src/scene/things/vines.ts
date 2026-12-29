/** All vines in two draw calls, the near ones and a light form for the rest: cord, felt leaves, open and closed flowers. They hang, swing with him, bend, and lag behind. */
import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Euler, Group, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, Quaternion, Vector3, type MeshLambertMaterial } from "three";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { throwsShade, toView, type Kit, type Model } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import type { Level } from "../../sim/types.ts";
import { mount } from "../../sim/rush/gadgets.ts";
import { chapterOf } from "../../sim/rush/chapters.ts";
import { charm } from "./charms.ts";
import type { Dress } from "./skin.ts";
import { anchorAt } from "../../sim/index.ts";
import { slideAt, zipAt } from "../../sim/rush/river.ts";
import { bendOf, zOf } from "../../sim/rush/shape.ts";
import { PATHS } from "../../sim/rush/tuning.ts";
import { clamp } from "../random.ts";

/** Where the hand holds in the model. The rules may stretch it. */
export const GRIP = 4.3;
/** The rush, at a vine that a boss has only half gnawed: so far below its branch is the bite, and so it trembles. Renderer axes, at the hand. */
export const BITTEN = 2.1;
/** The vine that beats a boss: it swings widely by itself, a thick candy cane in red and white without leaves, so that nobody takes it for one of the others. `near`: metres to the monkey. Right before him it hangs still, or he would miss it. */
export const tremble = (time: number, near = 9): [number, number] => { const wide = 0.15 + 0.85 * clamp((near - 2) / 5); return [wide * (0.75 * Math.sin(time * 4.4) + 0.05 * Math.sin(time * 27)), wide * (0.25 * Math.sin(time * 3.1 + 1) + 0.04 * Math.sin(time * 33))]; };
/** So much thicker than the others it is. */
const KEY = 2.1;
const CORDS = 11, SEEN = { low: 32, middle: 40, high: 46 }, FINE = { low: 9, middle: 10, high: 14 }, DOWN = new Vector3(0, -1, 0);
/** Seconds that a vine takes to fall into the water, that it waits for its branch, and that it takes to grow again. */
const FALL = 1.2, WAIT = 0.5, GROW = 0.6;
/** The rush has five vines in a row. So that nothing hides the next dangers, a vine unrolls only so near, and its flowers open later still: metres from the lens, first and last. */
const UNROLL = [34, 28], OPEN = [24, 15];
/** Height, side (angle around the cord), size. Nothing sits where the hand holds, and no flower below it, because that one would cover his hip. */
const LEAVES = [[0.35, 0.4, 1.1], [0.8, 3.4, 1], [1.3, 5.6, 0.9], [1.85, 2.4, 1], [2.3, 0.1, 0.85], [2.9, 3.9, 0.95], [3.45, 5.9, 0.8], [4.85, 0.9, 0.85], [5.05, 3.6, 0.95]], FLOWERS = [[0.62, -0.5, 0.95], [1.58, 0.45, 1.05], [2.62, -0.35, 1.1], [3.62, 0.5, 1]];

/** `form`: how fine each piece is. null: a set that never shows open or closed flowers does not carry them. */
type Fine = { cord: string; leaf: string; flower: string | null; bud: string | null };
/** At the volcano: glowing knots in the cord, height and size. None sits where the hand holds. */
const KNOTS = [[0.5, 0.13], [1.25, 0.15], [2, 0.13], [2.75, 0.16], [3.5, 0.14], [4.85, 0.15]];
function vineGeometry(model: Model, fine: Fine, dress: Dress): BufferGeometry {
  const parts: BufferGeometry[] = [], m = new Matrix4(), e = new Euler(), q = new Quaternion(), v = new Vector3(), s = new Vector3();
  const add = (name: string, x: number, y: number, z: number, turn: [number, number, number], size: number, role: number) => {
    const from = model.geometry(name + (fine[name as keyof Fine] ?? "")), g = new BufferGeometry(); for (const k of ["position", "normal", "uv", "aFlag"]) g.setAttribute(k, from.attributes[k].clone()); g.setIndex(from.index!.clone());
    g.applyMatrix4(m.compose(v.set(x, y, z), q.setFromEuler(e.set(...turn, "YXZ")), s.setScalar(size)));
    const n = g.attributes.position.count, r = new Float32Array(n * 4); for (let i = 0; i < n; i++) r.set([x, y, z, role], i * 4); g.setAttribute("aRole", new BufferAttribute(r, 4)); parts.push(g);
  };
  // The strands of a piece turn by a third, so the next one starts there.
  for (let i = 0; i < CORDS; i++) add("cord", 0, -0.5 * i + 0.3, 0, [0, (-i * Math.PI * 2) / 3, 0], 1, 0);
  const flowered = dress === "pond" || dress === "ocean" || dress === "river" || dress === "bloom";
  if (!flowered && dress !== "volcano") {
    for (const [i, y] of [1.04, 2.84].entries()) {
      parts.push(charm(dress, y, i % 2 === 0 ? 1 : -1, fine.leaf !== ".light"));
    }
  } else if (dress === "volcano") {
    for (const [y, r] of KNOTS) {
      // The same kinds of numbers as in the pieces from the file, so that all go into one mesh. Flat on top and below, like a knot.
      const g = mergeVertices(new IcosahedronGeometry(1, fine.leaf === ".light" ? 0 : 1).deleteAttribute("uv").deleteAttribute("normal")), at = g.attributes.position, n = at.count, up = new BufferAttribute(new Int8Array(n * 4), 4, true), flag = new BufferAttribute(new Uint8Array(n * 4), 4, true), role = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) { const x = at.getX(i), h = at.getY(i), z = at.getZ(i); up.setXYZ(i, x, h, z); flag.setW(i, 3 / 8); at.setXYZ(i, x * r, -y + h * r * 0.8, z * r); role.set([0, y, 0, 0.4], i * 4); }
      g.setAttribute("normal", up); g.setAttribute("uv", new BufferAttribute(new Float32Array(n * 2), 2)); g.setAttribute("aFlag", flag); g.setAttribute("aRole", new BufferAttribute(role, 4)); g.setIndex(new BufferAttribute(Uint16Array.from(g.index!.array), 1)); parts.push(g);
    }
  } else for (const [y, a, size] of LEAVES) add("leaf", Math.cos(a) * 0.06, -y, -Math.sin(a) * 0.06, [0.5, a, -0.3], size * 1.25, 0.2);
  // Flowers look back at the player, a little to the side.
  if (flowered) for (const [y, a, size] of FLOWERS) { const x = Math.sin(a) * 0.08, z = Math.cos(a) * 0.08; if (fine.flower !== null) add("flower", x, -y, z, [1.35, a, 0], size, 1); if (fine.bud !== null) add("bud", x, -y, z, [0.75, a, 0], size * 1.7, 2); }
  const out = mergeGeometries(parts); for (const g of parts) g.dispose(); return out;
}

/** Seconds in which a vine rolls up in front of a queen. */
const LIFT = 0.14;
/** Per queen: how far aside she is in the picture (side / depth), and how deep. A depth of 0: she is not there. */
const ladies = [0, 1, 2, 3, 4].map(() => ({ aside: 0, deep: 0 }));
function shown(queens: readonly { pos: { x: number; y: number; z: number }; here: boolean }[], e: readonly number[]): void {
  ladies.forEach((l, i) => { const q = queens[i]; if (!q?.here) { l.deep = 0; return; } const x = q.pos.x - e[12], z = -q.pos.z - e[14]; l.deep = -(x * e[8] + z * e[10]); l.aside = (x * e[0] + z * e[2]) / Math.max(0.5, l.deep); });
}
/** True when a vine nearer than a queen is, or soon will be, in front of her. */
function hides(top: Vector3, e: readonly number[]): boolean {
  const x = top.x - e[12], z = top.z - e[14], deep = -(x * e[8] + z * e[10]), aside = (x * e[0] + z * e[2]) / Math.max(0.3, deep);
  return ladies.some((l) => l.deep > 0 && deep < l.deep + 0.3 && aside * l.aside > 0 && Math.abs(aside) < Math.abs(l.aside) + 0.22);
}

/** What the vines of a level are made of. Only a way with sections has the cord of its world. */
export const dressOf = (level: Level): Dress => chapterOf(level.id) ?? (level.sections ? level.place : "pond");
export function createVines(kit: Kit, model: Model, skin: MeshLambertMaterial, setup: Setup) {
  const chapter = chapterOf(setup.level.id);
  const { vines } = setup.level, root = new Group(), rush = !!setup.level.course, dress = dressOf(setup.level), roll = kit.quality === "low" ? [29, 24] : UNROLL, seen = rush ? Math.min(roll[0], SEEN[kit.quality]) : SEEN[kit.quality], fine = rush && kit.quality !== "high" ? 7.5 : FINE[kit.quality];
  const whole = (form: string): Fine => ({ cord: form, leaf: form, flower: form, bud: form }), set = (form: Fine) => {
    const geometry = vineGeometry(model, form, dress), mesh = new InstancedMesh(geometry, skin, vines.length), four = () => new InstancedBufferAttribute(new Float32Array(vines.length * 4), 4).setUsage(DynamicDrawUsage), hang = four(), mood = four();
    geometry.setAttribute("aHang", hang); geometry.setAttribute("aMood", mood); mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.frustumCulled = false; root.add(mesh); return { mesh, geometry, hang, mood };
  };
  // Near rush vines are within OPEN[1], so their flowers are always open.
  const close = whole(kit.quality === "low" ? ".mid" : "");
  if (rush) { close.bud = null; if (kit.quality !== "high") close.leaf = close.flower = ".mid"; }
  const near = set(close), rest = set(whole(".light")), far = rush ? set({ ...whole(".light"), flower: null }) : rest, sets = rush ? [near, rest, far] : [near, rest]; throwsShade(near.mesh, true);
  /** x, z: how far the grip is from straight below. vx, vz: its speed. Both in renderer axes. */
  const all = vines.map((vine, i) => ({ vine, top: toView(vine.anchor, new Vector3()), x: 0, z: 0, vx: 0, vz: 0, bx: 0, bz: 0, stretch: 1, held: 0, lit: 0, down: 0, up: 0, grown: 1, phase: i * 2.4, hand: new Vector3() }));
  const m = new Matrix4(), q = new Quaternion(), way = new Vector3(), size = new Vector3(1, 1, 1), hand = new Vector3(), tie = new Vector3(), spot = { x: 0, y: 0, z: 0 };
  const { course } = setup.level, /** Only the beaver gnaws. At another boss `*` is no vine. */ half = new Map((setup.level.boss === "beaver" && !chapter ? course!.marks : []).flatMap((x, i) => (x.sign === "*" ? [[course!.vine[x.row][x.path]!, i] as const] : [])));
  /** The rivers: vines that slide on ropes, and the handles of zip lines. */
  const slides = new Map((course?.river.slides ?? []).map((x) => [x.vine, x] as const)), zips = new Map((course?.river.zips ?? []).map((x) => [x.vine, x] as const));
  return {
    root,
    /** False while the vine is down or grows back. */
    whole: (i: number): boolean => all[i].grown > 0.95,
    /** Where a thing at this height of the vine hangs now, and how the vine leans. For the bananas. */
    place(i: number, down: number, out: Vector3, lean: Quaternion): void { const o = all[i]; way.copy(o.hand).sub(o.top); lean.setFromUnitVectors(DOWN, size.copy(way).normalize()); size.set(1, 1, 1); out.copy(o.top).addScaledVector(way, down / GRIP); out.x += o.bx * 0.7; out.z += o.bz * 0.7; },
    frame({ dt, time, state, camera }: Frame): void {
      near.mesh.count = rest.mesh.count = far.mesh.count = 0; const held = state.monkey.vine, behind = camera.matrixWorld.elements[10] > 0.7 ? 4 : 12, foe = state.rush?.foe;
      const step = Math.max(dt, 1e-4), follow = Math.min(1, dt * 14), bend = 1 - Math.exp(-9 * dt), grip = 1 - Math.exp(-16 * dt), glow = 1 - Math.exp(-12 * dt);
      if (state.rush) shown(state.rush.queens, camera.matrixWorld.elements);
      const ride = state.rush && mount(course?.gadgets, state.rush);
      for (const o of all) {
        const { vine, top } = o, holds = held === vine.id; if (vine.drift) { anchorAt(vine, state.time, spot); toView(spot, top); }
        const slide = slides.get(vine.id), zip = zips.get(vine.id), r = state.rush; if (slide && r) top.x = vine.anchor.x + slideAt(slide, (r.z - zOf(slide.row)) / r.speed);
        // The handle goes with him along its rope, a little ahead of his hands.
        if (zip && r) { if (r.zip >= 0 && holds) { const z = r.z + 0.7; top.set((zipAt(zip, z) ?? r.side) + bendOf(z), PATHS.top, -z); } else toView(vine.anchor, top); }
        if (holds) {
          toView(state.monkey.pos, hand); const x = hand.x - top.x, z = hand.z - top.z; o.vx += (clamp((x - o.x) / step, -14, 14) - o.vx) * follow; o.vz += (clamp((z - o.z) / step, -14, 14) - o.vz) * follow; o.x = x; o.z = z; o.hand.copy(hand);
        } else {
          // A free pendulum that comes to rest, with a little wind.
          const breeze = kit.reducedMotion ? 0 : 0.16, ax = -o.x * 5.2 - o.vx * 0.85 + Math.sin(time * 0.9 + o.phase) * breeze, az = -o.z * 5.2 - o.vz * 0.85 + Math.sin(time * 0.7 + o.phase * 1.7) * breeze;
          o.vx += ax * dt; o.vz += az * dt; o.x += o.vx * dt; o.z += o.vz * dt; const far = Math.hypot(o.x, o.z), k = far > 3.4 ? 3.4 / far : 1; o.x *= k; o.z *= k;
          o.hand.set(top.x + o.x, top.y - Math.sqrt(Math.max(1, vine.length * vine.length - o.x * o.x - o.z * o.z)), top.z + o.z);
        }
        // The middle of the cord stays behind the hand. With his weight on it, the cord is tight and stays straighter.
        const soft = holds ? 0.035 : 0.075; o.bx += (clamp(-o.vx * soft, -0.4, 0.4) - o.bx) * bend; o.bz += (clamp(-o.vz * soft, -0.4, 0.4) - o.bz) * bend;
        o.held += ((holds ? 1 : 0) - o.held) * grip;
        const want = state.aim.targetVine === vine.id ? 0.55 : state.hint === vine.id ? (rush ? 1.1 + 0.9 * Math.sin(time * 7) : 0.4 + 0.3 * Math.sin(time * 4)) : slide ? 0.45 : 0; o.lit += (want - o.lit) * glow;
        // Around a boss a vine can come down. It falls as a whole, and later a new one grows from the branch.
        const mark = foe ? half.get(vine.id) : undefined, bitten = mark !== undefined && foe!.ready[mark], carries = mark !== undefined && foe!.ride >= 0 && foe!.key === mark;
        if (state.down?.[vine.id] && !carries) { if (o.down < 0.55 && o.down + dt >= 0.55) kit.ripple(vine.anchor.x, vine.anchor.z, 0.8); o.down += dt; o.grown = -WAIT / GROW; } else { o.down = 0; o.grown = holds ? 1 : Math.min(1, o.grown + dt / GROW); } if (o.down > FALL || (!o.down && o.grown <= 0)) continue;
        if (carries) {
          // Torn off, it flies on with him: he hangs on it from behind to before its upper end.
          const lean = 0.5 - 1.15 * foe!.ride; toView(state.monkey.pos, hand); hand.y = state.monkey.pos.y; top.set(hand.x, hand.y + 3.6 * Math.cos(lean), hand.z - 3.6 * Math.sin(lean)); o.hand.copy(hand); o.x = o.z = o.vx = o.vz = o.bx = o.bz = 0; o.grown = 1; o.down = 0;
        } else if (mark !== undefined) toView(vine.anchor, top);
        const gap = camera.position.z - top.z; if (gap > seen || gap < -behind) { o.up = 0; continue; }
        // He has let go of it, and now it would pass in front of a queen: it rolls up out of the way.
        if (rush) {
          const passed = state.monkey.pos.z + top.z > .15;
          if (chapter) {
            // Look along the line from the eye to the puzzle. Clear only unheld
            // cords in front of the face, then lower them before the next grab.
            const boss = foe?.puzzle && state.boss?.pos, eye = camera.position;
            const t = boss ? gap / Math.max(.1, eye.z + boss.z) : 0;
            const across = boss && t > 0 && t < 1.15 && Math.abs(top.x - eye.x - t * (boss.x - eye.x)) < 2.06 * t + .28;
            // Lift the next cord before the deck, kart or high rider passes through it.
            const riding = r && (ride || r.gadget?.chapter === "dream" || r.gadget?.chapter === "candy");
            const clearance = riding && r.z + top.z > -4.5 && Math.abs(top.x - state.monkey.pos.x) < 3.85;
            const target = holds ? 0 : passed || clearance ? 1 : across ? .75 : 0;
            o.up = holds || !dt ? target : o.up + clamp(target - o.up, -dt / LIFT, dt / LIFT);
          } else if (!holds && passed && hides(top, camera.matrixWorld.elements)) {
            o.up = clamp(o.up + dt / LIFT);
          }
          if (o.up >= 1) continue;
        }
        const { mesh, hang, mood } = gap < fine && !(rush && bitten) ? near : rush && (bitten || gap > OPEN[0]) ? far : rest, n = mesh.count++;
        way.copy(o.hand).sub(top); if (bitten && !carries && !o.down) { const [x, z] = tremble(time, vine.anchor.z - state.rush!.z); way.x += x; way.z += z; } const out = rush ? clamp((roll[0] - gap) / (roll[0] - roll[1])) * (1 - o.up) : o.down ? 1 : 1 - (1 - o.grown) ** 3, long = way.length() * (0.03 + 0.97 * out), thin = 1 / Math.sqrt(clamp(long / GRIP, 0.8, 1.25)); q.setFromUnitVectors(DOWN, way.normalize()); tie.copy(top).setY(top.y - 6 * o.down * o.down - 0.6 * o.down); const thick = bitten ? thin * KEY : chapter ? thin * .72 : thin; m.compose(tie, q, size.set(thick, long / GRIP, thick)); mesh.setMatrixAt(n, m);
        hang.setXYZW(n, o.bx, o.bz, clamp(-o.vx * 0.12, -0.8, 0.8), clamp(-o.vz * 0.12, -0.8, 0.8)); mood.setXYZW(n, bitten ? 0 : rush ? clamp((OPEN[0] - gap) / (OPEN[0] - OPEN[1])) : vine.seen ? 1 : 0, o.held, o.lit, bitten ? 1 : 0);
      }
      for (const { mesh, hang, mood } of sets) {
        mesh.visible = mesh.count > 0;
        if (!mesh.visible) continue;
        // The buffers can hold an entire course, but draws only read the packed prefix.
        for (const attribute of [mesh.instanceMatrix, hang, mood]) {
          attribute.clearUpdateRanges();
          attribute.addUpdateRange(0, mesh.count * attribute.itemSize);
          attribute.needsUpdate = true;
        }
      }
    },
    clear(): void { for (const { mesh, geometry } of sets) { mesh.dispose(); geometry.dispose(); } },
  };
}
export type Vines = ReturnType<typeof createVines>;
