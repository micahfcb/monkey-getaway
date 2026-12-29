/**
 * What only the runs over the oceans have (sim/rush/ocean.ts): waves with the board on which he surfs, gulls, jellyfish, the whale, the clouds that hold the upper vines,
 * and by night a lighthouse beside the way, whose light sweeps over the next rows. Everything follows from the state.
 */
import { BufferAttribute, BufferGeometry, Color, Group, Matrix4, Mesh, ShaderMaterial, type Object3D } from "three";
import { CLOUDS, nightAt, thrownOver, WAVE, type High } from "../../sim/rush/ocean.ts";
import { ALL } from "../../sim/rush/course.ts";
import { bendOf, heightAt, midOf, slopeOf, xOf, zOf } from "../../sim/rush/shape.ts";
import type { GameEvent, GameState } from "../../sim/types.ts";
import { SHADE, look, type Kit, type Model } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { clamp, smooth } from "../random.ts";
import { createToybox, type Rig } from "./rig.ts";
import { sew } from "./sew.ts";
import { BIRD, movingSkin, standingSkin } from "./skin.ts";
import { createWave } from "./wave.ts";

/** Farther away they are not drawn. */
const SEEN = 52, FINE = { low: 7, middle: 11, high: 16 };
/** A jellyfish: its size, and how high its back floats. The whale on whose back everybody lands: her length, her height and how deep she lies. The one that leaps: her size. */
const JELLY = { size: 1.3, high: 1.5 }, WHALE = { long: 3, high: 1.55, deep: 1.35, leaps: 1.85 };
/** Height of the lamp in the model of the lighthouse, how big it is here, metres beside the way. */
const TOWER = { lamp: 8.85, size: 0.95, aside: 10.5, reach: 46, /** So much deeper where he flies over it. */ sunk: 3.4 };

/** Wings and fins: the second one is the first one turned around, so both go up together. */
const beats = (o: Object3D, i: number, up: number): void => { o.rotation.set(0, i ? Math.PI : 0, up); };

export function createRushOcean(kit: Kit, sea: Model, surf: Model, scenery: Model, { level }: Setup) {
  const root = new Group(), { ocean, rows } = level.course!, skins = [movingSkin(kit, sea), movingSkin(kit, surf, true), standingSkin(kit, scenery)] as const;
  const sky = level.vines.filter((v) => v.way === "sky"), leaps = level.hazards.filter((h) => h.giant), throws = ocean.highs.filter((h) => h.on === "sky"), waves = ocean.highs.filter((h) => h.on === "wave"), high = (h: High) => (h.whole ? WAVE.giant : WAVE.high);
  // Gulls fly where somebody is on a wave or in the clouds. If he stays below his wave, they fly up and away: they never come at somebody whom they cannot hit.
  const flock = rows.flatMap((r, row) => ALL.flatMap((path) => { const low = r.signs[path] === "g"; if (!low && r.sky?.[path] !== "g") return []; const wave = waves.find((h) => row > h.row && row <= h.last); return [{ row, path, wave: low && wave && !wave.whole ? wave : null, y: low ? (wave ? high(wave) : WAVE.high) + 0.1 : heightAt(midOf(row)) + CLOUDS.high + 0.1 }]; }));
  // Clouds on both sides of the upper way, a little below him: they make it a way, and hide the land.
  const banks = rows.flatMap((r, row) => { if (!r.sky) return []; const open = ALL.filter((p) => r.sky![p] !== "#"); return [1, -1].map((way) => ({ x: xOf(way < 0 ? open[0] : open[open.length - 1]) + way * (3 + 0.5 * Math.sin(row * 2.1 + way)), z: midOf(row) + way, row, way })); });
  const live = createToybox(sea, skins[0], throws.reduce((n, h) => n + (h.whole ? 1 : h.paths.length) * 9, 0) + leaps.length * 6 + 1, FINE[kit.quality]), air = createToybox(surf, skins[1], flock.length * 5 + sky.length + banks.length + 2, FINE[kit.quality]);
  root.add(live.mesh, air.mesh);
  const gulls = flock.map((g) => ({ ...g, rig: air.make("gull", new Color(BIRD, 1, 1)) })), clouds = sky.map((v, i) => { const rig = air.make("cloud"); rig.root.position.set(v.anchor.x, v.anchor.y - 0.1, -v.anchor.z); rig.root.rotation.y = 0.5 * Math.sin(i * 2.3); return { rig, z: v.anchor.z, size: 0.86 + 0.16 * Math.sin(i * 1.7) }; }).concat(banks.map((b, i) => { const rig = air.make("cloud"); rig.root.position.set(b.x + bendOf(b.z), CLOUDS.high + 0.7 + 0.4 * Math.sin(i * 1.9), -b.z); rig.root.rotation.y = 1.2 + 0.6 * Math.sin(i * 2.7); return { rig, z: b.z, size: 1.35 + 0.25 * Math.sin(i * 1.3) }; })), board = air.make("board");
  const jellies = throws.filter((h) => !h.whole).flatMap((h) => h.paths.map((path) => ({ row: h.row, path, rig: live.make("jelly"), sprung: 9 }))), hosts = throws.filter((h) => h.whole).map((h) => ({ row: h.row, rig: live.make(level.course!.ocean.nights.length ? "jelly" : "whale"), sprung: 9 })), leapers = leaps.map((spec) => ({ spec, rig: live.make("whale"), last: "away" }));
  // Two waves are in sight at most.
  const wide = 11.5, rolls = waves.length ? [createWave(wide), createWave(wide)] : []; for (const w of rolls) root.add(w.mesh);
  const towers = ocean.nights.map((n) => { const under = thrownOver(ocean, n), z = under ? zOf(under.row + 3) + 3 : zOf(n.to) + 9; return { x: bendOf(z) + (under ? 0 : TOWER.aside), z, under }; }), tower = towers.length ? new Mesh(sew(scenery, [{ name: `lighthouse${kit.quality === "high" ? "" : ".light"}`, matrix: new Matrix4() }]), skins[2]) : null, beam = towers.length ? createSweep() : null;
  if (tower && beam) { tower.scale.setScalar(TOWER.size); tower.name = "night tower"; root.add(tower, beam.root); }

  function roll(s: GameState, dark: number): void {
    const r = s.rush!, near = waves.filter((h) => midOf(h.last) + 14 > r.z && midOf(h.row) - (h.whole ? 16 : 46) < r.z).slice(0, rolls.length);
    rolls.forEach((w, i) => {
      const h = near[i]; if (!h) { w.mesh.visible = false; return; }
      const mid = midOf(h.row), rides = r.high?.row === h.row && r.high.on === "wave" ? r.high : null; let z = mid, up = 0, long = 1;
      if (rides) { const k = smooth(0, h.whole ? 6 : WAVE.up, r.z - rides.from), over = smooth(0, 5, r.z - rides.to); z = r.z + 0.45 * k - (h.whole ? 9 * (1 - k) : 0) + 1.2 * over; long = 1 + 0.75 * k * (1 - over); up = (h.whole ? high(h) - 0.55 : 1.75 + (high(h) - 0.6 - 1.75) * k) * (1 - over); }
      // The giant comes from behind, below the lens. The others roll on before him, slower than he goes, and are flat again behind him.
      else if (h.whole) { z = r.z - 9; up = r.z < zOf(h.row) + 1 ? (high(h) - 0.55) * smooth(mid - 15, mid - 4, r.z) : 0; }
      else { const far = mid - r.z; z = mid - 0.12 * Math.max(0, far); up = 1.75 * smooth(46, 34, far) * smooth(-9, -3, far); }
      w.set(bendOf(z), -z, up, Math.atan(slopeOf(z)), dark, long);
    });
  }
  function surfs(s: GameState, time: number): void {
    const r = s.rush!, ride = r.high?.on === "wave" ? r.high : null, on = ride && r.free ? smooth(0, 1.2, r.z - ride.from) * (1 - smooth(0, 1.4, r.z - ride.to)) : 0; board.show(on > 0.02); if (on <= 0.02) return;
    const { root: o } = board, spin = r.move === "leap" ? smooth(0.05, 0.6, r.since) * Math.PI * 2 : 0; o.position.set(r.side + bendOf(r.z) + 0.2, heightAt(r.z) + r.up - 0.44, -r.z); o.scale.setScalar(on * 1.05);
    o.rotation.set(0.10 + 0.05 * Math.sin(time * 5), Math.PI - Math.atan(slopeOf(r.z)) - clamp(r.slip * 0.03, -0.5, 0.5) + spin, clamp(r.slip * 0.035, -0.5, 0.5) + 0.06 * Math.sin(time * 3.3), "YXZ");
  }
  function bounce(j: { row: number; rig: Rig; sprung: number }, path: number | null, s: GameState, dt: number, time: number, eye: number): void {
    const z = midOf(j.row), on = z - eye < SEEN && z - eye > -3; j.rig.show(on); if (!on) { j.sprung = 9; return; }
    const r = s.rush!, here = r.high?.on === "sky" && r.high.row === j.row && (path === null || r.path === path || j.sprung < 3), gone = here ? r.z - r.high!.from : -1, sinks = gone >= 0 && gone < CLOUDS.before ? (gone / CLOUDS.before) ** 2 : 0;
    if (here && gone >= CLOUDS.before && j.sprung > 3) j.sprung = 0; j.sprung += dt; const wave = j.sprung < 3 ? Math.exp(-3.2 * j.sprung) * Math.cos(13 * j.sprung) : 0, breath = 0.05 * Math.sin(time * 4 + j.row + (path ?? 0)), { root: o, parts } = j.rig, whale = !!parts["whale.tail"];
    const flat = 1 - 0.34 * sinks + 0.32 * wave + breath, x = bendOf(z) + (path === null ? 0 : xOf(path));
    if (whale) { o.position.set(x, -WHALE.deep + 0.08 * Math.sin(time * 1.5), -z); o.scale.set(WHALE.long, WHALE.high * flat, WHALE.long); o.rotation.set(0, Math.PI / 2 - 0.35, 0); parts["whale.tail"][0].rotation.x = 0.3 * Math.sin(time * 2.6); parts["whale.fin"].forEach((f, i) => { beats(f, i, 0.25 * Math.sin(time * 3)); }); }
    else {
      // The giant one of the last night fills the whole way.
      const big = path === null ? 4.6 : JELLY.size; o.position.set(x, JELLY.high * (path === null ? 1.1 : 1) * (0.55 + 0.45 * flat), -z); o.scale.set(big * (1.02 - 0.4 * (flat - 1)), big * flat * (path === null ? 0.5 : 1), big * (1.02 - 0.4 * (flat - 1))); o.rotation.set(0.12, 0.1 * Math.sin(time * 1.3 + j.row), 0.05 * Math.sin(time * 1.9));
      parts["jelly.arm"].forEach((a, i) => a.rotation.set(0.35 * Math.sin(time * 2.7 + i * 1.1), a.rotation.y, 0.3 * Math.cos(time * 2.3 + i)));
    }
  }

  return {
    root,
    frame(f: Frame): void {
      const { state: s, dt, time, camera } = f, eye = -camera.position.z, r = s.rush!, night = nightAt(ocean, r.z), sees = (z: number, far = SEEN) => z - eye < far && z - eye > -3;
      roll(s, night.dark); surfs(s, time);
      for (const g of gulls) {
        const z = midOf(g.row), on = sees(z); g.rig.show(on); if (!on) continue; const { root: o, parts } = g.rig, off = g.wave && r.high?.on !== "wave" ? smooth(0, 9, r.z - midOf(g.wave.row) - WAVE.reach[1]) : 0, beat = time * 7.5 + g.row * 2.1 + g.path * 1.7, flap = Math.sin(beat);
        o.position.set(xOf(g.path) + bendOf(z) + 0.1 * Math.sin(time * 1.7 + g.path) + (g.path < 2 ? -7 : 7) * off * off, g.y + 6 * off - 0.07 * Math.cos(beat) + 0.06 * Math.sin(time * 2 + g.row), -z); o.scale.setScalar(1.15); o.rotation.set(0.12, 0.12 * Math.sin(time * 1.1 + g.path * 2), 0.08 * Math.sin(time * 1.6 + g.row)); parts["gull.wing"].forEach((w, i) => { beats(w, i, 0.18 + 0.5 * flap); });
      }
      for (const c of clouds) { const on = sees(c.z, 60); c.rig.show(on); if (on) { const born = smooth(60, 48, c.z - eye), k = c.size * (0.3 + 0.7 * born); c.rig.root.scale.set(k * (1 + 0.02 * Math.sin(time * 1.9 + c.z)), k, k); } }
      for (const j of jellies) bounce(j, j.path, s, dt, time, eye); for (const h of hosts) bounce(h, null, s, dt, time, eye);
      for (const l of leapers) {
        const h = s.hazards[l.spec.id], waits = h.phase === "sign", on = (h.phase === "active" || waits) && sees(h.pos.z, 60); l.rig.show(on); if (waits && on) {
          // First she looks out at the side, blows, and pulls herself down for the leap.
          const { root: o, parts } = l.rig, way = l.spec.to.x > l.spec.from.x ? 1 : -1, k = clamp(h.phaseTime / l.spec.sign), up = smooth(0, 0.2, k), low = smooth(0.75, 1, k); o.position.set(l.spec.from.x + way * 0.8, -2.6 + 2.7 * up - 1.5 * low + 0.12 * Math.sin(time * 6), -h.pos.z); o.scale.setScalar(WHALE.leaps); o.rotation.set(-0.25 * up + 0.5 * low, way * (Math.PI / 2 - 0.5 * (1 - low)), 0.05 * Math.sin(time * 5), "YXZ");
          parts["whale.tail"][0].rotation.x = 0.4 * Math.sin(time * 7); parts["whale.fin"].forEach((x, i) => { beats(x, i, 0.3 * Math.sin(time * 9)); }); if (Math.random() < dt * 30) kit.burst("drop", { x: o.position.x, y: o.position.y + 4 + Math.random(), z: h.pos.z }, 3);
        } else if (on) {
          const { root: o, parts } = l.rig, way = l.spec.to.x > l.spec.from.x ? 1 : -1, k = clamp(h.phaseTime / l.spec.active), born = smooth(0, 0.12, k) * (1 - smooth(0.9, 1, k)); o.position.set(h.pos.x, h.pos.y + 0.15 - 1.6 * (1 - born), -h.pos.z); o.scale.setScalar(WHALE.leaps); o.rotation.set((k - 0.5) * 1.5, (way * Math.PI) / 2, 0.12 * Math.sin(k * 6), "YXZ");
          parts["whale.tail"][0].rotation.x = 0.55 * Math.sin(time * 9); parts["whale.fin"].forEach((x, i) => { beats(x, i, 0.3 + 0.5 * Math.sin(time * 11)); }); if (Math.random() < dt * 40) kit.burst("drop", { x: h.pos.x - way * 2, y: h.pos.y + 0.6, z: h.pos.z }, 2);
        }
        if (h.phase === "active" && l.last !== "active" || h.phase === "away" && l.last === "active") { const at = { x: h.pos.x, y: 0.4, z: h.pos.z }; kit.burst("drop", at, 24); kit.burst("cotton", at, 8); kit.ripple(at.x, at.z, 1.8); } l.last = h.phase;
      }
      if (tower && beam) {
        const t = towers.find((x) => x.z > r.z - 8) ?? towers[towers.length - 1], on = t.z - eye < 130 && t.z - eye > -14; tower.visible = on; tower.position.set(t.x, t.under ? -TOWER.sunk : Math.max(-0.2, kit.height(t.x, t.z)) - 0.3, -t.z);
        // From the side of the lamp over the next rows, and away. Whoever flies over the lamp sees it go round far ahead.
        const over = t.under !== undefined && r.z > zOf(t.under.row), to = over ? t.z + 34 : r.z + 9 + 20 * night.sweep, wide = over ? 13 : 5, x = bendOf(to) - wide + 2 * wide * night.sweep; beam.root.visible = on && night.shows > 0.02; beam.aim(t.x, tower.position.y + TOWER.lamp * TOWER.size, -t.z, x, over ? 7 : 0.8, -to, night.shows);
      }
      live.flush(camera.position); air.flush(camera.position);
    },
    event(e: GameEvent, s: GameState): void {
      const { x, y, z } = s.monkey.pos;
      if (e.type === "surf") { kit.burst("drop", { x, y: y - 0.4, z: z + 0.6 }, e.giant ? 30 : 16); kit.burst("cotton", { x, y: y - 0.5, z: z + 0.5 }, e.giant ? 12 : 6); }
      else if (e.type === "foam") { kit.burst("drop", { x, y: 1.4, z: z + 0.4 }, 12); kit.burst("cotton", { x, y: 1.5, z: z + 0.6 }, 5); }
      else if (e.type === "jelly") { const n = e.whale ? 2 : 1; for (let i = 0; i < 4 * n; i++) kit.burst("drop", { x: x + (Math.random() - 0.5) * n, y: 1.6 + i * 0.9, z: z + 2 }, 7); kit.burst("petal", { x, y: 1.6, z: z + 1.6 }, 12); kit.burst("gold", { x, y: 2.4, z: z + 2 }, 10); kit.ripple(x, z + 1.5, 1.4); }
    },
    clear(): void { live.clear(); air.clear(); for (const w of rolls) w.clear(); tower?.geometry.dispose(); beam?.clear(); for (const s of skins) s.dispose(); root.clear(); },
  };
}

/** The light of the lamp: one long soft cone from the tower to a place on the water. It only brightens. */
function createSweep() {
  const p: number[] = [], index: number[] = [], sides = 14; for (let i = 0; i <= sides; i++) { const a = (i / sides) * Math.PI * 2, o = p.length / 3; p.push(Math.cos(a), Math.sin(a), 0, Math.cos(a), Math.sin(a), 1); if (i < sides) index.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setIndex(index);
  const power = { value: 0 }, m = new ShaderMaterial({
    uniforms: { ...look, uPower: power }, transparent: true, premultipliedAlpha: true, depthWrite: false, side: 2,
    vertexShader: `${SHADE} varying vec3 vW, vN; varying float vFar; void main() { float r = mix(.35, 4.2, position.z); vFar = position.z; vec4 w = modelMatrix * vec4(position.xy * r, position.z * ${TOWER.reach.toFixed(1)}, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * vec3(position.xy, -.08)); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${"#define SHADE_FRAGMENT"}
      ${SHADE} uniform float uPower; varying vec3 vW, vN; varying float vFar;
      void main() { float face = abs(dot(normalize(vN), normalize(cameraPosition - vW))), k = smoothstep(0., .8, face) * pow(1. - vFar, .8) * .34 * uPower; gl_FragColor = vec4(vec3(1., .82, .46) * k, 0.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const root = new Mesh(g, m); root.frustumCulled = false; root.renderOrder = 4; root.name = "sweep"; root.visible = false;
  return { root, aim(x: number, y: number, z: number, tx: number, ty: number, tz: number, k: number) { root.position.set(x, y, z); root.lookAt(tx, ty, tz); power.value = k; }, clear() { g.dispose(); m.dispose(); } };
}

