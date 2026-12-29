/**
 * The place of the beaver in the rush, and it travels with him: the log that he runs on, the raft with the cage, the logs that he throws, and the
 * splinters at the vine that he has only half gnawed. All of it is wood from art/world/dam.py in one draw call. Everything follows from the state.
 */
import { BatchedMesh, Color, Group, Object3D, type BufferGeometry } from "three";
import type { GameState, Vec3 } from "../../sim/types.ts";
import { THROWN } from "../../sim/rush/tuning.ts";
import { throwsShade, type Kit, type Model } from "../kit.ts";
import type { Part, Setup } from "../parts.ts";
import { smooth } from "../random.ts";
import { LONG, withBites } from "./bites.ts";
import { createChips } from "./chips.ts";
import { freed, raftAt, RAFT } from "./raft.ts";
import { woodSkin } from "./skin.ts";
import { BITTEN, tremble } from "./vines.ts";

/** Radius of the trunk in the model. */
const THICK = 0.42;
/** His log and one that he throws: how much thicker than the model, and how long in metres. */
const HIS = { thick: 2.5, long: 6.6 }, FLUNG = { thick: 1.15, long: 2.5 };
const MOST = 14, SPLINTERS = 7;

/** A log that lies across the way and turns around its own middle. */
function roller() { const at = new Object3D(), log = new Object3D(); log.rotation.z = Math.PI / 2; at.add(log); return { at, lay(thick: number, long: number, size = 1) { log.scale.set(thick * size, (long / LONG) * size, thick * size); log.position.x = (long / 2) * size; }, log }; }

export function createRushDen(kit: Kit): Part {
  const root = new Group(); let build: ReturnType<typeof make> | null = null;
  function make({ level }: Setup, dam: Model) {
    const skin = woodSkin(kit, dam), names = ["log", "cage", "door", "chip", "lid"], moulds = names.map((n) => [n, withBites(dam.geometry(n), n)] as const), sum = (f: (g: BufferGeometry) => number) => moulds.reduce((s, [, g]) => s + f(g), 0), chipCount = kit.quality === "low" ? 8 : 14, marks = level.course!.marks.filter((m) => m.sign === "*");
    const wood = new BatchedMesh(1 + 3 + 3 + MOST + chipCount + SPLINTERS, sum((g) => g.attributes.position.count), sum((g) => g.index!.count), skin), forms = new Map<string, number>(), solid = new Color(0, 1, 0); wood.sortObjects = false; wood.frustumCulled = false;
    for (const [name, g] of moulds) { forms.set(name, wood.addGeometry(g)); g.dispose(); }
    const copy = (name: string) => { const id = wood.addInstance(forms.get(name)!); wood.setColorAt(id, solid); return id; }, put = (id: number, o: Object3D) => { o.updateWorldMatrix(true, false); wood.setMatrixAt(id, o.matrixWorld); }, show = (id: number, on: boolean) => wood.setVisibleAt(id, on);
    const mine = { id: copy("log"), ...roller() }; mine.lay(HIS.thick, HIS.long);
    const raft = new Object3D(), decks = [-0.5, 0, 0.5].map((x) => { const o = new Object3D(); o.rotation.x = Math.PI / 2; o.scale.set(0.62, 2.2 / LONG, 0.62); o.position.set(x, -0.27, -1.1); raft.add(o); return { id: copy("log"), o }; }), cage = { id: copy("cage"), o: new Object3D() }, door = { id: copy("door"), o: new Object3D(), open: 0 };
    cage.o.scale.setScalar(RAFT.size); cage.o.rotation.order = "YXZ"; door.o.position.set(-0.26, 0.23, 0.40); cage.o.add(door.o); raft.add(cage.o);
    const flung = Array.from({ length: MOST }, () => { const r = { id: copy("log"), ...roller() }; r.lay(FLUNG.thick, FLUNG.long); return r; }), splinters = Array.from({ length: SPLINTERS }, () => ({ id: copy("chip"), o: new Object3D() })), lid = { id: copy("lid"), o: new Object3D() }, chips = createChips(chipCount, () => copy("chip"), put, show);
    throwsShade(wood); root.add(wood); return { level, wood, skin, marks, mine, raft, decks, cage, door, flung, splinters, lid, chips, put, show, pointed: false, point: 9, sparks: 0, wake: 0, wet: new Set<number>() };
  }
  type Den = ReturnType<typeof make>;
  const spot: Vec3 = { x: 0, y: 0, z: 0 }, spray: Vec3 = { x: 0, y: 0, z: 0 };

  function ride(b: Den, s: GameState, dt: number, time: number): void {
    const foe = s.rush!.foe!, { pos } = s.boss!, { mine, lid } = b, t = foe.struck, here = t < 1.5;
    // Knocked out from under him, it shoots ahead and goes down.
    b.show(mine.id, here); if (here) { const off = Math.max(0, t); mine.at.position.set(pos.x, pos.y - THICK * HIS.thick + 0.05 * Math.sin(time * 5) - 1.6 * smooth(0.7, 1.5, off), -pos.z - 9 * off); mine.at.rotation.set(-foe.z / (THICK * HIS.thick) - off * 14, 0, 0.03 * Math.sin(time * 3.1) + 0.5 * smooth(0, 0.4, off), "YZX"); b.put(mine.id, mine.log); }
    if (t < 0 && (b.wake -= dt) <= 0) { b.wake = 0.16; for (const k of [-1, 1]) { spray.x = pos.x + k * (HIS.long / 2 - 0.2); spray.y = 0.15; spray.z = pos.z + 0.3; kit.burst("drop", spray, 1); } kit.ripple(pos.x, pos.z, 0.35); }
    const bows = s.boss!.mode === "bow"; b.show(lid.id, bows); if (bows) { lid.o.position.set(pos.x, -0.05 + 0.2 * smooth(0, 0.3, s.boss!.modeTime), -pos.z); lid.o.scale.setScalar(2); b.put(lid.id, lid.o); }
  }
  function tow(b: Den, s: GameState, dt: number, time: number): void {
    const open = freed(s) ? 1 : 0; raftAt(s, spot); b.raft.position.set(spot.x, spot.y, -spot.z); b.raft.rotation.set(0.03 * Math.sin(time * 2.1), 0, 0.04 * Math.sin(time * 1.7 + 1)); b.door.open += (open - b.door.open) * (1 - Math.exp(-6 * dt)); b.door.o.rotation.y = -2.1 * b.door.open;
    for (const d of b.decks) b.put(d.id, d.o); b.put(b.cage.id, b.cage.o); b.put(b.door.id, b.door.o); kit.shadeUnder({ x: spot.x, y: 0.1, z: spot.z }, 1.3, 0.9);
  }
  function fling(b: Den, s: GameState): void {
    let n = 0; for (const h of s.hazards) {
      if (h.phase !== "active" || s.level.hazards[h.id].kind !== "thrown") { b.wet.delete(h.id); continue; } if (n >= MOST) break; const r = b.flung[n++], low = s.level.course!.dangers[h.id].sign === "l";
      // It leaves his paws small and grows at once, or five logs would come out of nowhere.
      r.lay(FLUNG.thick, FLUNG.long, smooth(0, 0.22, h.phaseTime) * 0.8 + 0.2); r.at.position.set(h.pos.x, h.pos.y, -h.pos.z); r.at.rotation.set(h.phaseTime * (low ? 9 : 13), low ? 0 : 0.12 * Math.sin(h.phaseTime * 5), 0, "YXZ"); b.show(r.id, true); b.put(r.id, r.log);
      if (low && !b.wet.has(h.id) && h.phaseTime > THROWN.time * 0.45) { b.wet.add(h.id); spray.x = h.pos.x; spray.y = 0.2; spray.z = h.pos.z; kit.burst("drop", spray, 8); kit.ripple(h.pos.x, h.pos.z, 0.9); }
    }
    for (; n < MOST; n++) b.show(b.flung[n].id, false);
  }
  /** At the half vine splinters stand out all around the bite. */
  function gnaw(b: Den, s: GameState, dt: number, time: number): void {
    const { course, vines } = s.level, foe = s.rush!.foe!, all = course!.marks; let near: Vec3 | null = null, id = -1;
    all.forEach((m, i) => { if (m.sign !== "*" || !foe.ready[i]) return; const v = course!.vine[m.row][m.path]; if (v === null || s.down![v]) return; const { anchor } = vines[v]; if (anchor.z > s.rush!.z - 3) { near = anchor; id = v; } });
    b.splinters.forEach(({ id: chip, o }, i) => {
      b.show(chip, !!near); if (!near) return; const a = (i / SPLINTERS) * Math.PI * 2, up = i % 2 ? 1 : -1, [sx, sz] = tremble(time, near.z - s.rush!.z);
      o.position.set(near.x + Math.sin(a) * 0.32 + sx * (BITTEN / 4.3), near.y - BITTEN + up * 0.13, -near.z + Math.cos(a) * 0.32 + sz * (BITTEN / 4.3)); o.rotation.set(0, a, 0, "YXZ"); o.rotateX(-up * 0.9); o.scale.set(1.8, 1.8, 3); b.put(chip, o);
    });
    // Chips fly from his teeth.
    const { pos, mode } = s.boss!; if (mode === "gnaw") { spot.x = pos.x + foe.look * 1.6; spot.y = pos.y + 3.8; spot.z = pos.z - 0.4; } b.chips.frame(dt, mode === "gnaw" ? spot : null);
    // Who gets nowhere sees the friend point once: sparks fly from the cage to that vine.
    if (foe.hint < 1 || foe.key < 0) { b.pointed = false; b.point = 9; } else if (near && (!b.pointed || (foe.hint >= 2 && b.point >= 1.3))) { b.pointed = true; b.point = foe.hint >= 2 && b.pointed ? 0.7 : 0; }
    if (b.point < 1.3 && id >= 0 && near) { b.point += dt; if ((b.sparks -= dt) <= 0) { b.sparks = 0.05; const k = Math.min(1, b.point / 0.9), to = near as Vec3; raftAt(s, spray); spray.x += (to.x - spray.x) * k; spray.z += (to.z - spray.z) * k; spray.y += 1.2 + (to.y - BITTEN - spray.y - 1.2) * k + Math.sin(Math.PI * k); kit.burst("gold", spray, k < 1 ? 2 : 4); } }
  }
  return {
    root,
    async prepare(setup) { build = make(setup, await kit.loadModel("models/world/dam")); },
    frame({ state: s, dt, time }) { const b = build; if (!b || !s.boss || !s.rush?.foe) return; ride(b, s, dt, time); tow(b, s, dt, time); fling(b, s); gnaw(b, s, dt, time); },
    event() {},
    clear() { const b = build; if (!b) return; build = null; b.wood.dispose(); b.skin.dispose(); root.clear(); },
  };
}
