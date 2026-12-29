/**
 * What only the volcano has in the rush: vents that breathe and sleep, walls of crumbly stones, the great ball that breaks them, and the small ones that bounce off.
 * The rules are in sim/rush/volcano.ts, and all of this follows from them. Three draw calls: stones, the rims of the vents, and soft balls for steam and eyes.
 */
import { BatchedMesh, Color, InstancedMesh, LatheGeometry, MeshLambertMaterial, Object3D, SphereGeometry, Vector2 } from "three";
import { bendOf, midOf, xOf } from "../../sim/rush/shape.ts";
import { BALL, breathAt, pathOfBall } from "../../sim/rush/volcano.ts";
import { finish, throwsShade, type Kit, type Model } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { clamp, mix, random, smooth } from "../random.ts";
import { movingSkin } from "./skin.ts";

/** Metres before the lens where they begin to show. */
const SEEN = { low: 48, middle: 56, high: 64 };
/** Puffs of one column of steam, how high it is, and seconds that a puff needs to its top. */
const PUFFS = { low: 7, middle: 10, high: 12 }, COLUMN = 7.5, RISE = 1.15;
/** Vents and walls that are drawn at the same time. */
const VENTS = 5, WALLS = 3;
/** A wall on one path: where its stones lie (across, up), and how big they are. Under the lava stands one more row, so that nothing swims. */
const STONES: [number, number, number][] = [[-0.68, 0.45, 1.6], [0.68, 0.4, 1.62], [-0.66, 1.7, 1.5], [0.7, 1.65, 1.54], [-0.1, 2.85, 1.62], [0.95, 2.8, 1.2], [-0.95, 3.5, 1.05], [0.35, 3.95, 1.15]];
/** A sleeping vent is as dull as the stones. One that blows is as yellow as the button that means up. */
const ASLEEP = new Color(0.3, 0.24, 0.46), AWAKE = new Color(1, 0.66, 0.12), dye = new Color(), WARM = new Color(1, 0.86, 0.62), STEAM = [new Color(1, 0.97, 0.9), new Color(1, 0.88, 0.76), new Color(0.98, 0.93, 0.97)], EYE = new Color(1, 1, 1), DARK = new Color(0.05, 0.035, 0.08), LID = new Color(0.5, 0.38, 0.7);
const PALE = new Color(1.12, 1.06, 1), GREAT = new Color(1.4, 0.74, 0.16), SMALL = new Color(0.3, 0.8, 1.15);

export function createRushVolcano(kit: Kit, toys: Model, { level }: Setup) {
  const { vents, walls, rollers, small } = level.course!.volcano, seen = SEEN[kit.quality], puffs = PUFFS[kit.quality], rnd = random(level.seed + 9), o = new Object3D(), child = new Object3D(); o.add(child);
  const name = kit.quality === "high" ? "rock" : "rock.light", light = toys.geometry("rock.light").clone(), fine = toys.geometry(name).clone(), skin = movingSkin(kit, toys); for (const g of [light, fine]) for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "aFlag"].includes(k)) g.deleteAttribute(k);
  // The skin dyes only canvas (skin.ts), so the balls are canvas all over.
  const flag = fine.attributes.aFlag; for (let i = 0; i < flag.count; i++) flag.setW(i, 0.5);
  light.computeBoundingBox(); const box = light.boundingBox!, unit = 1 / (box.max.y - box.min.y), middle = (box.max.y + box.min.y) / 2;
  // ---- stones: a pool for the walls that are near, and one copy for each ball
  const many = WALLS * 5 * STONES.length, stones = new BatchedMesh(many + 2, light.attributes.position.count + fine.attributes.position.count, light.index!.count + fine.index!.count, skin), ids = [stones.addGeometry(light), stones.addGeometry(fine)]; light.dispose(); fine.dispose();
  stones.frustumCulled = false; stones.sortObjects = false; stones.name = "crumbly walls"; throwsShade(stones, true);
  const pool = Array.from({ length: many }, () => { const id = stones.addInstance(ids[0]); stones.setColorAt(id, PALE); return id; }), ball = stones.addInstance(ids[1]), little = stones.addInstance(ids[1]); stones.setColorAt(ball, GREAT); stones.setColorAt(little, SMALL);
  /** Sets a stone with its middle at this place, so big. */
  const put = (id: number, x: number, y: number, z: number, size: number, turn = 0, roll = 0, yaw = 0): void => { o.position.set(x, y, -z); o.rotation.set(turn, yaw, roll); o.scale.setScalar(size * unit); child.position.set(0, -middle, 0); child.scale.setScalar(1); child.rotation.set(0, 0, 0); child.updateWorldMatrix(true, false); stones.setMatrixAt(id, child.matrixWorld); stones.setVisibleAt(id, true); };
  const odd = Array.from({ length: 64 }, () => rnd());
  // ---- vents
  const line = [[1.5, -0.5], [1.42, 0.05], [1.22, 0.5], [1.0, 0.8], [0.93, 1.0], [0.8, 1.06], [0.64, 1.0], [0.55, 0.78], [0.5, 0.2]].map(([x, y]) => new Vector2(x, y)), cloth = finish(new MeshLambertMaterial({ color: 0xffffff }), { kind: "felt", rim: 1 }), rims = new InstancedMesh(new LatheGeometry(line, kit.quality === "low" ? 14 : 22), cloth, VENTS); rims.frustumCulled = false; rims.name = "vents"; throwsShade(rims, true);
  for (let i = 0; i < VENTS; i++) rims.setColorAt(i, ASLEEP);
  const wool = finish(new MeshLambertMaterial({ color: 0xffffff }), { kind: "plush", rim: 0.5 }), soft = new InstancedMesh(new SphereGeometry(1, kit.quality === "low" ? 9 : 14, kit.quality === "low" ? 7 : 10), wool, VENTS * (puffs + 6)); soft.frustumCulled = false; soft.name = "steam"; for (let i = 0; i < soft.count; i++) soft.setColorAt(i, WARM);
  let n = 0; const puff = (x: number, y: number, z: number, wide: number, high: number, deep: number, tint: Color): void => { o.position.set(x, y, -z); o.rotation.set(0, 0, 0); o.scale.set(wide, high, deep); o.updateMatrix(); soft.setMatrixAt(n, o.matrix); soft.setColorAt(n++, tint); };
  let splash = 0; const calm = () => (kit.reducedMotion ? 0.4 : 1);

  function breathe(f: Frame, eye: number): void {
    const r = f.state.rush!, { time } = f; let k = 0; n = 0;
    vents.forEach((v, i) => {
      const z = midOf(v.row), far = z - eye; if (far > seen || far < 0 || k >= VENTS) return;
      const late = (z - r.z) / -r.speed, x = xOf(v.path) + bendOf(z), k0 = breathAt(v, late), swell = v.wakes ? k0 : k0 * 0.85, puffy = v.wakes ? smooth(-2.1, -1.5, late) * (1 - 0.35 * smooth(-1.4, -1.1, late)) : 0, snore = (1 - swell) * 0.05 * Math.sin(time * 2.2 + i), beat = swell * 0.05 * Math.sin(time * 19 + i) * calm();
      const wide = 0.9 + 0.12 * swell + 0.18 * puffy + beat, high = 0.72 + 0.5 * swell + 0.2 * puffy + snore; o.position.set(x, 0, -z); o.rotation.set(0, i, 0); o.scale.set(wide, high, wide); o.updateMatrix(); rims.setColorAt(k, dye.lerpColors(ASLEEP, AWAKE, smooth(0.1, 0.8, swell))); rims.setMatrixAt(k++, o.matrix);
      // A collar inside, and a face that looks at him: wide awake with round cheeks, or asleep.
      puff(x, high * 0.93, z, wide * 0.62, 0.1 + 0.12 * swell, wide * 0.62, WARM);
      for (const s of [-1, 1]) { const ex = x + s * 0.42 * wide, ey = high * 0.62, ez = z - 1.12 * wide, open = clamp(swell * 1.4 - 0.1); puff(ex, ey, ez, 0.26, 0.06 + 0.26 * open, 0.12, open > 0.15 ? EYE : LID); if (open > 0.15) puff(ex + s * -0.04, ey + 0.05, ez - 0.09, 0.12, 0.13 * open, 0.07, DARK); else puff(ex, ey - 0.05, ez - 0.05, 0.24, 0.035, 0.09, DARK); }
      // The breath. Asleep it is one small bubble that goes in and out.
      if (swell < 0.12) { const b = 0.18 + 0.14 * Math.sin(time * 2.2 + i); puff(x + 0.5, high + 0.25 + b, z - 0.5, b, b, b, STEAM[0]); return; }
      const lifts = v.wakes && late > 0.1 ? 1 - smooth(0.1, 0.5, late) : 1;
      for (let j = 0; j < puffs; j++) { const t = (time / RISE + j / puffs + i * 0.37) % 1, y = high + t * COLUMN * mix(0.3, 1, swell), size = (0.42 + 0.75 * t) * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.9)) ** 0.6 * swell * lifts, a = j * 2.4 + time * 0.8; if (size > 0.03) puff(x + Math.sin(a) * 0.32 * t, y, z + Math.cos(a) * 0.32 * t, size, size * 0.9, size, STEAM[j % 3]); }
    });
    rims.count = k; soft.count = n; rims.visible = k > 0; soft.visible = n > 0; if (!k) return; rims.instanceMatrix.needsUpdate = soft.instanceMatrix.needsUpdate = true; for (const mesh of [rims, soft]) if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  function rubble(f: Frame, eye: number): void {
    const r = f.state.rush!; let used = 0, near = 0;
    for (const w of walls) {
      const z = midOf(w.row), far = z - eye; if (far > seen || far < 0 || near >= WALLS) continue; near++;
      const hole = rollers.flatMap((x) => x.walls).find((x) => x.row === w.row)?.path, gone = (r.z + BALL.ahead - z + BALL.round) / r.speed, past = smooth(-1.5, 1.5, r.z - z), hit = small.find((x) => x.row === w.row);
      for (const p of w.paths) STONES.forEach(([dx, dy, size], j) => {
        if (used >= many) return; const k = odd[(w.row * 7 + p * 11 + j * 5) % 64], side = j % 2 ? 1 : -1, x = xOf(p) + bendOf(z) + dx, broken = p === hole && gone > 0, t = gone;
        if (!broken) { const shiver = hit?.path === p && t > 0 && t < 0.5 ? 0.12 * Math.sin(t * 60) * (1 - t * 2) : 0; put(pool[used++], x + shiver, dy - 5.5 * past, z + (k - 0.5) * 0.4, size * (0.95 + 0.12 * k), k * 6, k * 9, j * 1.7); return; }
        // Away from the ball, up, and down into the lava.
        const up = dy + (3.5 + 3 * k) * t - 9 * t * t; if (up < -1.2) return; put(pool[used++], x + (dx * 1.6 + side * (1.6 + 2 * k)) * t, up, z + (5 + 5 * k) * t, size * (1 - 0.25 * clamp(t)), k * 6 + t * 7, k * 9 + t * 5 * side, j);
      });
    }
    for (; used < many; used++) stones.setVisibleAt(pool[used], false);
    // The great ball. It hops a little on the waves of the lava.
    const z = r.z + BALL.ahead; let at: number | null = null; for (const x of rollers) at ??= pathOfBall(x, z); stones.setVisibleAt(ball, at !== null);
    if (at !== null) {
      const x = xOf(at) + bendOf(z), hop = Math.abs(Math.sin(z * 0.42)) * 0.35 * calm(); put(ball, x, BALL.round * 0.86 + hop, z, BALL.round * 2, -z / BALL.round, 0, 0.4);
      if ((splash -= f.dt) <= 0) { splash = 0.09; kit.burst("cotton", { x: x + (Math.random() - 0.5) * 2, y: 0.25, z: z - 1.2 }, 1); if (Math.random() < 0.3) kit.ripple(x, z, 0.8); } kit.shadeUnder({ x, y: 0.4, z }, 1.7, 1);
    }
    // A small one. It rolls against its wall, and hops back with a silly bounce.
    stones.setVisibleAt(little, false);
    for (const { row, path } of small) {
      const wall = midOf(row) - 1.7, sz = r.z + BALL.ahead, t = (sz - wall) / r.speed; if (sz < wall - 26 || t > 1.1) continue; const way = path < 2 ? -1 : 1, come = smooth(wall - 26, wall - 15, sz);
      const lane = xOf(path) + (1 - come) * way * (path < 2 ? path + 2 : 6 - path) * 2.7, x = lane + bendOf(sz) + Math.max(0, t) * way * 4, pz = t < 0 ? sz : wall - 3.5 * t, y = t < 0 ? BALL.small + 0.35 * Math.abs(Math.sin(sz * 0.9)) : BALL.small + 5.5 * t - 9 * t * t; if (y < -0.8) continue;
      put(little, x, y, pz, BALL.small * 2, t < 0 ? -sz / BALL.small : t * 16, 0, 0); kit.shadeUnder({ x, y: 0.3, z: pz }, 0.8, 1); break;
    }
  }
  return {
    roots: [stones, rims, soft],
    frame(f: Frame): void { const eye = -f.camera.position.z; breathe(f, eye); rubble(f, eye); },
    clear(): void { stones.dispose(); skin.dispose(); rims.geometry.dispose(); rims.dispose(); cloth.dispose(); soft.geometry.dispose(); soft.dispose(); wool.dispose(); },
  };
}
