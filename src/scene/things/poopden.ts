/**
 * The place of the giant poop, and it travels with him: the strings of bananas and the cord that holds each one together, his puddles, the goo on the vines, the small ones that he throws, and the raft
 * with the cage. The things are sewn in art/world/poop.py and lie in one draw call, the bananas of all strings in another one. Everything follows from the state, see src/sim/rush/levels/poop.ts.
 */
import { BatchedMesh, Group, Object3D, type BufferGeometry } from "three";
import { bendAt } from "../../sim/rush/foe.ts";
import type { Run } from "../../sim/rush/run.ts";
import { bendOf, heightAt, midOf, xOf, zOf } from "../../sim/rush/shape.ts";
import { PATHS, STRING, THROWN } from "../../sim/rush/tuning.ts";
import type { GameState, Vec3 } from "../../sim/types.ts";
import { MOUTH } from "../cast/poop.ts";
import { throwsShade, type Kit, type Model } from "../kit.ts";
import type { Part, Setup } from "../parts.ts";
import { mix, smooth } from "../random.ts";
import { createChips } from "./chips.ts";
import { hungUp } from "./fruit.ts";
import { freed, raftAt, RAFT } from "./raft.ts";
import { movingSkin } from "./skin.ts";

/** Metres before the lens where strings and puddles begin to show. The puddle must be seen before the first string is taken. */
const SEEN = { low: 46, middle: 54, high: 60 };
/** At most so many copies. A cord reaches from one vine to the next. */
const BANANAS = 120, CORDS = 44, PUDDLES = 8, GOOS = 8, BUBBLES = 9, DRIPS = 2, MOST = 14;
/** The goo begins so far below the branch: above his hand, and it hangs down past his feet. */
const GOO = 2.75;
/** Height of a cord at a vine. */
const TIED = heightAt(0) + STRING.up + 0.22;
/** Seconds that a banana falls into the water, or flies into his mouth. */
const FALL = 0.75, SLURP = 0.16;

function batch(kit: Kit, model: Model, names: readonly string[], most: number) {
  const moulds = names.map((n) => { const g = model.geometry(n).clone(); for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "aFlag"].includes(k)) g.deleteAttribute(k); return [n, g] as const; }), sum = (f: (g: BufferGeometry) => number) => moulds.reduce((s, [, g]) => s + f(g), 0);
  const skin = movingSkin(kit, model), mesh = new BatchedMesh(most, sum((g) => g.attributes.position.count), sum((g) => g.index!.count), skin), forms = new Map<string, number>(); mesh.sortObjects = false; mesh.frustumCulled = false; throwsShade(mesh, true);
  for (const [n, g] of moulds) { forms.set(n, mesh.addGeometry(g)); g.dispose(); }
  return {
    mesh, clear() { mesh.dispose(); skin.dispose(); }, put(id: number, o: Object3D) { o.updateWorldMatrix(true, false); mesh.setMatrixAt(id, o.matrixWorld); }, show: (id: number, on: boolean) => { mesh.setVisibleAt(id, on); },
    copy(name: string) { const id = mesh.addInstance(forms.get(name)!); mesh.setVisibleAt(id, false); return id; }, some(name: string, n: number) { return Array.from({ length: n }, () => ({ id: this.copy(name), o: new Object3D() })); },
  };
}

export function createPoopDen(kit: Kit): Part {
  const root = new Group(); let build: ReturnType<typeof make> | null = null;
  function make({ level }: Setup, poop: Model, toys: Model) {
    const { rows, marks } = level.course!, peels = kit.quality === "low" ? 5 : 10, own = batch(kit, poop, ["mini", "puddle", "goo", "drip", "bubble", "cord", "deck", "cage", "door"], MOST + PUDDLES + BUBBLES + GOOS * (1 + DRIPS) + CORDS + 3), fruit = batch(kit, toys, ["banana.light", "peel.light"], BANANAS + peels);
    const minis = own.some("mini", MOST), puddles = own.some("puddle", PUDDLES), bubbles = own.some("bubble", BUBBLES), goos = own.some("goo", GOOS), drips = own.some("drip", GOOS * DRIPS), cords = own.some("cord", CORDS), bananas = fruit.some("banana.light", BANANAS), chips = createChips(peels, () => fruit.copy("peel.light"), fruit.put, fruit.show);
    const raft = new Object3D(), deck = { id: own.copy("deck"), o: new Object3D() }, cage = { id: own.copy("cage"), o: new Object3D() }, door = { id: own.copy("door"), o: new Object3D(), open: 0 };
    deck.o.scale.setScalar(1.25); deck.o.position.y = 0.02; cage.o.scale.setScalar(RAFT.size); cage.o.rotation.order = "YXZ"; door.o.position.set(-0.26, 0.23, 0.40); cage.o.add(door.o); raft.add(cage.o, deck.o); for (const x of [deck, cage, door]) own.show(x.id, true);
    for (const { o } of cords) o.rotation.order = "YXZ"; root.add(own.mesh, fruit.mesh);
    const wet = marks.map((m, i) => ({ ...m, i })).filter((m) => m.sign === "%" || m.sign === "&"), slick = rows.flatMap((r, row) => r.signs.flatMap((s, path) => (s === "s" ? [{ row, path, grown: 0, x: 0, z: 0, vx: 0, vz: 0 }] : []))), hung = hungUp(level), gone = level.trail!.map(() => 0);
    return { level, own, fruit, minis, puddles, bubbles, goos, drips, cords, bananas, chips, raft, deck, cage, door, wet, slick, hung, gone, pulled: [] as number[], round: -1, swam: new Set<number>(), pointed: false, point: 9, sparks: 0 };
  }
  type Den = ReturnType<typeof make>;
  const at: Vec3 = { x: 0, y: 0, z: 0 }, mouth: Vec3 = { x: 0, y: 0, z: 0 };

  /** Bananas and cords. A string that the monkey has pulled falls from there on, one that he eats goes into his mouth. */
  function strings(b: Den, s: GameState, dt: number, time: number, eye: number): void {
    const foe = s.rush!.foe!, list = foe.strings ?? [], trail = s.level.trail!, calm = kit.reducedMotion ? 0.3 : 1, eats = s.boss!.mode === "gobble" ? foe.pick! : -1; let n = 0, c = 0; if (foe.round !== b.round) { b.round = foe.round; b.pulled = []; }
    list.forEach((l, i) => { if (l.taken >= 0 && b.pulled[i] === undefined) b.pulled[i] = s.rush!.z; });
    const next = foe.hint >= 1 ? list.findIndex((l, i) => l.over === "water" && l.taken < 0 && i !== eats) : -1;
    for (const { i, path } of b.hung) {
      const p = trail[i], far = eye + p.z; if (far > SEEN[kit.quality]) break; b.gone[i] = s.rush!.eaten[i] ? b.gone[i] + dt : 0; const t = b.gone[i]; if (far < 0 || n >= BANANAS) continue;
      const k = list.findIndex((l) => l.path === path && p.z >= zOf(l.from) && p.z < zOf(l.to)), line = list[k], his = t > 0 && (!line || line.over === "little" || k === eats || line.taken < 0 || foe.struck >= 0); if (t > (his ? SLURP : FALL)) continue;
      const past = smooth(-2.6, -0.4, p.z - s.rush!.z); if (past === 0) continue; const { id, o } = b.bananas[n++], sway = 0.10 * Math.sin(time * 2.2 + p.z * 0.4) * calm, size = 1.9 * past * smooth(SEEN[kit.quality], SEEN[kit.quality] - 6, far) * (k === next && k >= 0 ? 1.15 + 0.2 * Math.sin(time * 8) : 1); o.position.set(p.x + sway, p.y, -p.z); o.rotation.set(0.15 * Math.sin(time * 3 + i), i * 2.1, Math.PI + 0.5, "YXZ"); o.scale.setScalar(Math.max(0.001, size));
      if (his && t > 0) { const q = t / SLURP; o.position.set(mix(p.x, mouth.x, q), mix(p.y, mouth.y, q), -mix(p.z, mouth.z, q)); o.scale.setScalar(size * (1.2 - 0.8 * q)); }
      else if (t > 0) { const way = i % 2 ? 1 : -1; o.position.x += way * 1.1 * t; o.position.y = Math.max(-0.4, p.y + 1.2 * t - 8.5 * t * t); o.rotation.x += t * 9; if (t - dt < 0.7 && t >= 0.7) kit.burst("drop", { x: o.position.x, y: 0.15, z: p.z }, 2); }
      b.fruit.put(id, o); b.fruit.show(id, true);
    }
    list.forEach((l, i) => {
      for (let row = l.from; row < l.to && c < CORDS; row++) {
        let z = zOf(row); const end = zOf(row + 1), far = eye + z; if (far > SEEN[kit.quality] || end < s.rush!.z + 0.5) continue;
        const pull = b.pulled[i], t = l.over !== "little" && l.taken >= 0 && foe.struck < 0 ? l.taken - Math.abs(z - (pull ?? z)) / 34 : 0; if (t > 0.85) continue;
        const slurps = i === eats || (l.over === "little" && l.taken < 0) || (l.over !== "water" && foe.struck >= 0) || (l.over === "little" && l.taken >= 0); let y = TIED, x = xOf(l.path) + bendOf(z);
        if (slurps && z < foe.z) { if (end < foe.z + 0.4) continue; x = mouth.x; y = mouth.y; z = mouth.z; }
        const { id, o } = b.cords[c++], tx = xOf(l.path) + bendOf(end), dz = end - z, slack = Math.max(0.25, dz / PATHS.row), drop = t > 0 ? Math.min(TIED + 0.3, 7 * t * t) : 0;
        o.position.set(x + 0.08 * Math.sin(time * 2.2 + z * 0.4) * calm, y - drop, -z); o.rotation.set(Math.atan2(TIED - y, dz), Math.PI - Math.atan2(tx - x, dz), 0); o.scale.set(1, 1 + 0.25 * Math.sin(time * 3 + row) * calm, slack); b.own.put(id, o); b.own.show(id, true);
      }
    });
    for (; n < BANANAS; n++) b.fruit.show(b.bananas[n].id, false); for (; c < CORDS; c++) b.own.show(b.cords[c].id, false);
    // Peels fly to all sides while he eats.
    b.chips.frame(dt, eats >= 0 || (s.boss!.mode === "yum" && list.some((l) => l.over === "little" && l.taken < 0 && foe.z > zOf(l.from))) ? { x: mouth.x, y: mouth.y + 0.4, z: mouth.z } : null);
    point(b, s, next, dt);
  }
  /** Who gets nowhere sees the friend point once: sparks fly from the cage to the string that must come down. */
  function point(b: Den, s: GameState, next: number, dt: number): void {
    const foe = s.rush!.foe!; if (foe.hint < 1) { b.pointed = false; b.point = 9; return; } if (!b.pointed && next >= 0) { b.pointed = true; b.point = 0; } if (b.point >= 1.3 || next < 0) return;
    b.point += dt; if ((b.sparks -= dt) > 0) return; b.sparks = 0.05; const l = foe.strings![next], k = Math.min(1, b.point / 0.9), z = Math.max(zOf(l.from) + 1, s.rush!.z + 9), x = xOf(l.path) + bendOf(z);
    raftAt(s, at); at.y += 1.2 + (TIED - at.y - 1.2) * k + Math.sin(Math.PI * k); at.x += (x - at.x) * k; at.z += (z - at.z) * k; kit.burst("gold", at, k < 1 ? 2 : 4);
  }

  /** Puddles lie there from the beginning. When he slips, the one below him is full of waves. */
  function spills(b: Den, s: GameState, time: number, eye: number): void {
    const foe = s.rush!.foe!, here = bendAt(s as Run), calm = kit.reducedMotion ? 0.3 : 1; let n = 0;
    for (const m of b.wet) {
      if (m.row < here.from || m.row >= here.to || n >= PUDDLES) continue; const z = midOf(m.row), far = eye + z; if (far > SEEN[kit.quality] + 8 || far < -3) continue; const { id, o } = b.puddles[n++], small = m.sign === "&" ? 0.5 : 1;
      const hot = foe.struck >= 0 && foe.struck < 1.2 && Math.abs(z - foe.z) < 7 ? (1 - foe.struck / 1.2) * 0.16 * Math.sin(foe.struck * 30) : 0, breath = 0.02 * Math.sin(time * 2.4 + m.row) * calm + hot;
      o.position.set(xOf(m.path) + bendOf(z), 0.03 + 0.03 * Math.sin(time * 1.8 + m.row * 2) * calm, -z); o.rotation.set(0, Math.atan2(bendOf(z + 1) - bendOf(z - 1), 2) * -1 + (m.row % 2 ? Math.PI : 0), 0); o.scale.set((1 + breath) * small * 1.04, (2.5 + 0.5 * Math.sin(time * 3.1 + m.row * 1.7) * calm + 5 * Math.abs(hot)) * (small < 1 ? 0.6 : 1), (1 - breath) * (small < 1 ? 0.42 : 1.06)); b.own.put(id, o); b.own.show(id, true);
    }
    for (; n < PUDDLES; n++) b.own.show(b.puddles[n].id, false);
    // Fat bubbles rise from the big puddle, so that it is seen from far away. Each one pops at the top.
    const big = b.wet.filter((m) => m.sign === "%" && m.row >= here.from && m.row < here.to);
    b.bubbles.forEach(({ id, o }, i) => {
      const m = big[i % big.length], t = (time * 0.55 + i * 0.37) % 1, k = Math.floor(time * 0.55 + i * 0.37), z = m ? midOf(m.row) + 2 * Math.sin(k * 4.7 + i * 2) : 0, on = !!m && eye + z > 0 && eye + z < SEEN[kit.quality] + 8; b.own.show(id, on); if (!on) return;
      const size = (0.45 + 0.35 * ((k * 0.37 + i * 0.29) % 1)) * smooth(0, 0.35, t) * (t > 0.94 ? 1 + (t - 0.94) * 7 : 1), wave = 0.08 * Math.sin(time * 9 + i); o.position.set(xOf(m.path) + bendOf(z) + 0.75 * Math.sin(k * 3.1 + i * 1.7) + 0.12 * Math.sin(time * 3 + i), 0.2 + 2.1 * t * t + size * 0.3, -z); o.scale.set(size * (1 + wave), size * (1 - wave), size * (1 + wave)); b.own.put(id, o);
    });
  }

  /** He throws goo at these vines as he hops by. It hangs around the vine where the hand would hold, and drips. */
  function slime(b: Den, s: GameState, dt: number, time: number, eye: number): void {
    const foe = s.rush!.foe!, here = bendAt(s as Run); let n = 0;
    for (const g of b.slick) {
      const z = zOf(g.row), far = eye + z; if (g.row < here.from || g.row >= here.to || foe.z < z - 0.5) { g.grown = g.x = g.z = g.vx = g.vz = 0; continue; } if (g.grown === 0 && far > 0) kit.burst("goo", { x: xOf(g.path) + bendOf(z), y: PATHS.top - GOO - 1, z }, 12);
      g.grown = Math.min(1, g.grown + dt / 0.3); const past = smooth(-2.6, -1.2, z - s.rush!.z); if (past === 0 || n >= GOOS) continue; const { id, o } = b.goos[n], v = s.level.vines[s.level.course!.vine[g.row][g.path]!], held = s.monkey.vine === v.id, k = g.grown * past, pop = 1 + 0.35 * Math.sin(Math.PI * k);
      // The same pendulum as in vines.ts, so that the goo stays around the vine that he has let go.
      const step = Math.max(dt, 1e-4); if (held) { const x = s.monkey.pos.x - v.anchor.x, z = s.monkey.pos.z - v.anchor.z, soft = Math.min(1, dt * 14), fast = (to: number, from: number) => Math.max(-14, Math.min(14, (to - from) / step)); g.vx += (fast(x, g.x) - g.vx) * soft; g.vz += (fast(z, g.z) - g.vz) * soft; g.x = x; g.z = z; }
      else { g.vx -= (g.x * 5.2 + g.vx * 0.85) * dt; g.vz -= (g.z * 5.2 + g.vz * 0.85) * dt; g.x += g.vx * dt; g.z += g.vz * dt; }
      const dx = g.x, dz = g.z, dy = held ? v.anchor.y - s.monkey.pos.y : PATHS.vine, tilt = Math.atan2(dx, dy), nod = Math.atan2(dz, dy);
      o.position.set(v.anchor.x + Math.sin(tilt) * GOO, v.anchor.y - GOO * Math.cos(nod), -(v.anchor.z + Math.sin(nod) * GOO)); o.rotation.set(nod, g.row * 1.7 + g.path, tilt, "ZXY"); o.scale.set(1.3 * k * pop, Math.max(0.05, k) * (1 + 0.03 * Math.sin(time * 3 + g.path)), 1.3 * k * pop); b.own.put(id, o); b.own.show(id, true);
      for (let i = 0; i < DRIPS; i++) { const d = b.drips[n * DRIPS + i], t = (time * 0.9 + i * 0.5 + g.path * 0.31) % 1, on = k === 1 && far < 30, y = PATHS.top - GOO - 2.3 - 2.6 * t * t; b.own.show(d.id, on); if (!on) continue; d.o.position.set(v.anchor.x + dx * 1.2 + 0.1 * (i ? 1 : -1), Math.max(0, y), -v.anchor.z - dz * 1.2); d.o.scale.set(1, 1 + 0.8 * t, 1).multiplyScalar(0.5 + 0.5 * smooth(0, 0.25, t)); b.own.put(d.id, d.o); }
      n++;
    }
    for (; n < GOOS; n++) { b.own.show(b.goos[n].id, false); for (let i = 0; i < DRIPS; i++) b.own.show(b.drips[n * DRIPS + i].id, false); }
  }

  /** The small ones: low ones hop over the water, high ones fly past and turn. All of them look at the monkey. */
  function fling(b: Den, s: GameState, time: number): void {
    let n = 0; for (const h of s.hazards) {
      if (h.phase !== "active" || s.level.hazards[h.id].kind !== "thrown") { b.swam.delete(h.id); continue; } if (n >= MOST) break; const { id, o } = b.minis[n++], low = s.level.course!.dangers[h.id].sign === "l", grow = 0.25 + 0.75 * smooth(0, 0.22, h.phaseTime), landed = low && h.phaseTime > THROWN.time * 0.45, hop = landed ? Math.abs(Math.sin(time * 11 + h.id)) : 0.5, flat = landed ? 1 - 0.28 * Math.max(0, 1 - hop * 3) : 1.05, size = (low ? 1.9 : 1.6) * grow;
      o.position.set(h.pos.x, h.pos.y - size * 0.38 + (landed ? hop * 0.32 - 0.1 : 0), -h.pos.z); o.rotation.set(low ? 0 : 0.35 * Math.sin(h.phaseTime * 9), 0, low ? 0.16 * Math.sin(time * 11 + h.id) : h.phaseTime * 7 * (h.id % 2 ? 1 : -1), "YXZ"); o.scale.set(size / Math.sqrt(flat), size * flat, size / Math.sqrt(flat));
      // A high one turns around its own middle.
      if (!low) { const a = o.rotation.z, r = size * 0.38; o.position.y += r * (1 - Math.cos(a)); o.position.x += r * Math.sin(a); }
      b.own.put(id, o); b.own.show(id, true); if (landed && !b.swam.has(h.id)) { b.swam.add(h.id); at.x = h.pos.x; at.y = 0.2; at.z = h.pos.z; kit.burst("drop", at, 8); kit.ripple(h.pos.x, h.pos.z, 0.9); }
    }
    for (; n < MOST; n++) b.own.show(b.minis[n].id, false);
  }

  function tow(b: Den, s: GameState, dt: number, time: number): void {
    const open = freed(s) ? 1 : 0; raftAt(s, at); b.raft.position.set(at.x, at.y, -at.z); b.raft.rotation.set(0.03 * Math.sin(time * 2.1), 0, 0.04 * Math.sin(time * 1.7 + 1)); b.door.open += (open - b.door.open) * (1 - Math.exp(-6 * dt)); b.door.o.rotation.y = -2.1 * b.door.open;
    for (const x of [b.deck, b.cage, b.door]) b.own.put(x.id, x.o); kit.shadeUnder({ x: at.x, y: 0.1, z: at.z }, 1.3, 0.9);
  }
  return {
    root,
    async prepare(setup) { const [poop, toys] = await Promise.all(["poop", "toys"].map((n) => kit.loadModel(`models/world/${n}`))); build = make(setup, poop, toys); },
    frame({ state: s, dt, time, camera }) {
      const b = build; if (!b || !s.boss || !s.rush?.foe) return; const eye = camera.position.z, { pos } = s.boss; mouth.x = pos.x; mouth.y = MOUTH.up; mouth.z = pos.z - MOUTH.before;
      strings(b, s, dt, time, eye); spills(b, s, time, eye); slime(b, s, dt, time, eye); fling(b, s, time); tow(b, s, dt, time);
    },
    event(e, s) { if (e.type === "bossHit") for (const k of [-1, 0, 1]) kit.burst("goo", { x: s.boss!.pos.x + k, y: 0.4, z: s.boss!.pos.z - 0.8 }, 12); },
    clear() { const b = build; if (!b) return; build = null; b.own.clear(); b.fruit.clear(); root.clear(); },
  };
}
