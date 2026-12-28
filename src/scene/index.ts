/** The picture of the whole game. It reads the state of the rules and never changes it. See README.md beside this file. */
import { Mesh, Scene as Space, Texture, Vector3, type Vector4, type Material, type Object3D } from "three";
import type { GameState, Level, MonkeyId, Quality, SceneApi, Vec3 } from "../sim/types.ts";
import { createAim } from "./aim.ts";
import { createBlend } from "./blend.ts";
import { createBossView } from "./boss.ts";
import { createBurst } from "./burst.ts";
import { createFollow } from "./camera.ts";
import { createCasters } from "./casters.ts";
import { createContact } from "./contact.ts";
import { createCrown } from "./crown.ts";
import { dress } from "./dressing.ts";
import { createFalls } from "./falls.ts";
import { createFall } from "./fall.ts";
import { createFibre } from "./fibre.ts";
import { createFloats } from "./floats.ts";
import { createGround, type Ground } from "./ground.ts";
import { TIERS, loadModel, look, toView, type Kit, type Model } from "./kit.ts";
import { createGame } from "../sim/index.ts";
import { fetchParts, makeCast, makeDen, makeThings, type Cast, type Frame, type Part, type Setup, type Things } from "./parts.ts";
import { createPicture } from "./picture.ts";
import { LIGHT, between, setLight, type Light } from "./places/light.ts";
import { LAY } from "./places/lay.ts";
import { createRocks, type Rocks } from "./rocks.ts";
import { createSky } from "./sky.ts";
import { stonesOf } from "./stream.ts";
import { createLand, type Land } from "./terrain.ts";
import { viewOf, type Page } from "./views.ts";
import { createWater } from "./water.ts";
import { createHits } from "./view/hit.ts";
import { createOpening, type Opening } from "./view/opening.ts";
import { createWindows } from "./view/windows.ts";

/** Direction and distance from the eye, for the windows in shade.ts. */
function towards(out: Vector4, to: Vector3 | null, eye: Vector3): void { const far = to ? to.distanceTo(eye) : 0; if (!to || far < 2) { out.w = 0; return; } out.set((to.x - eye.x) / far, (to.y - eye.y) / far, (to.z - eye.z) / far, far); }
/** Lets the browser breathe between two pieces of work. It also runs in a hidden tab. */
const breathe = () => new Promise<void>((done) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); done(); }; c.port2.postMessage(0); });

const PLACES = ["pond", "river", "ocean", "volcano"] as const;
type World = {
  level: Level; light: Light; land: Land; space: Space; setup: Setup; cast: Cast; things: Things; den: Part | null; follow: ReturnType<typeof createFollow>; windows: ReturnType<typeof createWindows>; hits: ReturnType<typeof createHits>; opening: Opening; /** Friends whose fine form was drawn once. */ met: number; ground: Ground; rocks: Rocks | null;
  water: ReturnType<typeof createWater>; sky: ReturnType<typeof createSky>; aim: ReturnType<typeof createAim>; burst: ReturnType<typeof createBurst>; crown: ReturnType<typeof createCrown>;
  bake(): void; /** Shade of moving things around a place, in renderer axes. */ shade(x: number, z: number): void; dispose(): void;
};
/** For the test page only. */
export const bench: { world?: () => World | null; picture?: ReturnType<typeof createPicture>; bytes?: () => number } = {};

export function createScene(canvas: HTMLCanvasElement, first: Quality): SceneApi {
  fetchParts();
  const picture = createPicture(canvas, first), { renderer } = picture, blend = createBlend(), contact = createContact(), bossView = createBossView();
  let quality = first, world: World | null = null, calm = false, time = 0, width = 1, height = 1, lost = false, newest = 0, queenGlow = 0, loads = 0, page: Page = "play", hour = 0, wanted = -1, frameMs = 0;
  const planet: Vec3 = { x: 0, y: 0, z: 0 }, v = new Vector3(), frame: Frame = { dt: 0, time: 0, state: null as never, camera: null as never, planet };

  const texturesOf = (root: Object3D): Set<Texture> => {
    const all = new Set<Texture>();
    root.traverse((o) => { for (const m of [(o as Mesh).material ?? []].flat() as Material[]) for (const x of [...Object.values(m), ...Object.values((m as { uniforms?: Record<string, { value: unknown }> }).uniforms ?? {}).map((u) => u?.value)]) if (x instanceof Texture) all.add(x); });
    return all;
  };
  /** Levels of this visit that have opened already: they open quickly. */
  const opened = new Set<string>();
  /** The friends at the goal come one after the other while the hero hangs still. After the first level of a visit they come here, so that nothing goes to the graphics chip while somebody plays. */
  async function gather(w: World): Promise<void> {
    const crew = w.cast.friends!(), s = createGame(w.level, w.setup.monkey), until = performance.now() + 2500;
    while (crew.here.length < crew.due && performance.now() < until) { w.cast.frame({ dt: 0.6, time, state: s, camera: w.follow.camera, planet }); await new Promise((done) => setTimeout(done, 16)); }
  }
  /** A new friend is drawn in his fine form once, far away, so that it is ready when he flies past the lens. */
  const meet = (w: World): void => { const { here } = w.cast.friends!(); if (w.met < here.length) here[w.met++].figure.distance(false); };
  /** Compiles and uploads everything below the space, also what is hidden now, by drawing it once. */
  async function warm(w: World): Promise<void> {
    const hidden: Object3D[] = [], culled: Object3D[] = [], { space, follow: { camera } } = w;
    space.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } if (o.frustumCulled) { culled.push(o); o.frustumCulled = false; } });
    for (const t of texturesOf(space)) if (t.image && !("isRenderTargetTexture" in t && t.isRenderTargetTexture)) { renderer.initTexture(t); await breathe(); }
    renderer.setRenderTarget(picture.target()); const compiled = renderer.compileAsync(space, camera); renderer.setRenderTarget(null); await compiled;
    w.bake(); w.shade(camera.position.x, camera.position.z); picture.draw(space, camera);
    for (const o of hidden) o.visible = false; for (const o of culled) o.frustumCulled = true;
  }

  async function build(level: Level, monkey: MonkeyId, say: (done: number) => Promise<void>): Promise<World> {
    const light = LIGHT[level.place], trash: { dispose(): void }[] = [], space = new Space(), lay = LAY[level.place], land = createLand(level, lay), stones = stonesOf(level, land, lay), tower = lay.lighthouse; setLight(light); picture.glow = light.glow;
    const models = new Map<string, Promise<Model & { dispose(): void }>>(); let water: World["water"] | null = null, burst: World["burst"] | null = null;
    const kit: Kit = {
      quality, amount: TIERS[quality].amount, get reducedMotion() { return calm; },
      loadModel(path) { let m = models.get(path); if (!m) models.set(path, (m = loadModel(path, quality))); return m; },
      height: land.height, ripple: (x, z, power) => water?.ripple(x, z, power), burst: (kind, pos, amount) => burst?.at(kind, pos, amount),
      shadeUnder(pos, r, power = 1) { const g = Math.max(0, land.height(pos.x, pos.z)); contact.add(pos.x, g, pos.z, pos.y - g, r, power); },
    };
    const live: Part[] = [], free = () => { for (const p of live) p.clear(); for (const t of trash) t.dispose(); for (const m of models.values()) m.then((x) => x.dispose(), () => {}); space.remove(contact.root); };
    // The files of the toys come first and unpack while the land is built, because the network is the slowest of all.
    const toys = kit.loadModel("models/world/toys"), { goal } = level, plants = dress(level, land, lay, kit.amount), setup: Setup = { level, monkey, placements: lay.flow ? plants.filter((o) => o.kind !== "stone") : plants, lighthouse: { x: goal.x + tower.aside, y: 0, z: goal.z + tower.behind, size: tower.size }, planet: { size: 7.5 } };
    // Its foot goes into the hill at the lowest side, so that it stands and does not float.
    setup.lighthouse.y = Math.min(...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => land.height(setup.lighthouse.x + Math.sin(i * 0.785) * tower.size * 0.15, setup.lighthouse.z + Math.cos(i * 0.785) * tower.size * 0.15))) - 0.4;
    const ready = async <T extends Part>(making: Promise<T>): Promise<T> => { const p = await making; live.push(p); await p.prepare(setup); return p; };
    const parts = Promise.all([ready(makeCast(kit)), ready(makeThings(kit)), toys, makeDen(kit, level.boss).then((d) => d && ready(Promise.resolve(d)))]); parts.catch(() => {});
    try {
      await say(0.05); const fibre = createFibre(quality); look.uFibre.value = fibre; trash.push(fibre); const ground = await createGround(land, light, quality, breathe); trash.push(ground); await say(0.4);
      water = createWater(level, land, light, lay, stones, quality); trash.push(water); const rocks = createRocks(land, stones, lay.flow ? plants : [], level.seed, quality); for (const x of [createFalls(land, light, level.seed), rocks]) if (x) { trash.push(x); space.add(x.root); } await breathe(); const sky = createSky(light, level.seed, quality); trash.push(sky); await breathe();
      const aim = createAim(quality === "high" ? 1 : 0.5), crown = createCrown(light), fall = createFall(renderer, quality), follow = createFollow(level), windows = createWindows(), hits = createHits({ burst: (kind, pos, amount) => burst?.at(kind, pos, amount), ripple: kit.ripple, water: (p) => land.height(p.x, p.z) < 0, crown: crown.at, watch: follow.watch, kick: follow.kick }), floats = createFloats(land, water, lay, stones, level.seed, TIERS[quality].amount); burst = createBurst(TIERS[quality].amount); trash.push(floats, aim, burst, crown, fall); await say(0.55);
      const [cast, things, box, den] = await parts; await say(0.85);
      space.add(sky.root, ground.root, water.root, contact.root, aim.root, burst.root, crown.root, things.root, cast.root, floats.root); if (den) space.add(den.root);
      if (quality !== "low") fall.use(createCasters(space, box));
      const { x0, x1, z0, z1 } = land.box, bake = () => { rocks?.root.geometry.setDrawRange(0, Infinity); fall.bake(space, x0 + 30, -z1 + 34, x1 - x0 - 60, z1 - z0 - 34); };
      const opening = createOpening(level, kit, follow, () => cast.friends!());
      follow.resize(width, height); hour = PLACES.indexOf(level.place); follow.rest(viewOf(page, level, level.number));
      return { level, light, land, space, setup, cast, things, den, follow, windows, hits, opening, met: 0, ground, rocks, water, sky, aim, burst, crown, bake, shade: (x, z) => (quality === "low" ? fall.rest() : fall.follow(space, x, z)), dispose: free };
    } catch (e) { free(); throw e; }
  }

  /** A touch or a key ends the opening. It is heard before anybody else hears it, so the same touch already pulls. */
  const skip = () => { if (world?.opening.running()) world.opening.stop(); };
  for (const t of ["pointerdown", "keydown"]) addEventListener(t, skip, true);
  canvas.addEventListener("webglcontextlost", onLost); canvas.addEventListener("webglcontextrestored", onBack);
  function onLost(e: Event): void { e.preventDefault(); lost = true; }
  /** Three.js uploads its own things again. Only the pictures that we drew ourselves are gone. */
  function onBack(): void { const w = world; if (!w) { lost = false; return; } picture.resize(width, height, picture.ratio); void warm(w).then(() => { lost = false; }); }

  /** The map shows each stop in its own hour of the day. Everywhere else the light of the level is on. */
  function lightOf(w: World, dt: number): void {
    const own = PLACES.indexOf(w.level.place), to = wanted < 0 ? own : wanted; if (Math.abs(hour - to) < 0.001) return;
    hour += (to - hour) * (1 - Math.exp(-3.5 * dt)); if (Math.abs(hour - to) < 0.001) hour = to; const i = Math.min(2, Math.floor(hour)); setLight(between(LIGHT[PLACES[i]], LIGHT[PLACES[i + 1]], hour - i));
  }
  function planetOver(w: World, s: GameState): void {
    // Far away over the next vine of the open way, so that following it is always right.
    const on = w.level.vines.find((x) => x.id === s.monkey.vine) ?? w.level.vines[0], id = on.next.find((n) => w.level.vines[n]?.way === "main") ?? on.next[0], to = w.level.vines.find((x) => x.id === id)?.anchor ?? w.level.goal, eye = w.follow.camera.position;
    const a = Math.atan2(to.x - eye.x, to.z + eye.z), k = planet.y === 0 ? 1 : 1 - Math.exp(-0.9 * frame.dt); planet.x += (eye.x + Math.sin(a) * 78 - planet.x) * k; planet.z += (-eye.z + Math.cos(a) * 78 - planet.z) * k; planet.y = 17.5;
  }
  function shades(w: World, s: GameState): void {
    const put = (p: Vec3, r: number, power: number) => { const g = Math.max(0, w.land.height(p.x, p.z)); contact.add(p.x, g, p.z, p.y - g, r, power); };
    w.cast.body(v); put({ x: v.x, y: v.y - 0.5, z: -v.z }, 0.62, 1.15); if (!s.queen.catching) put(s.queen.pos, 0.6, 0.7);
    for (const h of s.hazards) if (h.phase !== "away" || h.pos.y > 0.1) put(h.pos, h.kind === "ball" ? 0.5 : 1.35, 1.1); for (const f of s.flying) if (!f.landed) put(f.pos, 0.22, 0.8);
  }

  Object.assign(bench, { world: () => world, picture, bytes: () => { let sum = 0; if (world) for (const t of texturesOf(world.space)) { const i = t.image as { width?: number; height?: number } | undefined; sum += (i?.width ?? 0) * (i?.height ?? 0) * 4 * (t.generateMipmaps ? 1.33 : 1); } return sum; } });
  return {
    async load(level, monkey, onProgress) {
      const mine = ++newest, say = async (k: number) => { if (mine !== newest) throw new Error("Another level was asked for"); onProgress(k); await breathe(); };
      world?.dispose(); world = null; planet.y = 0; picture.setQuality(quality, true);
      const w = await build(level, monkey, say); try { if (loads++) await gather(w); await warm(w); await say(1); } catch (e) { w.dispose(); throw e; } world = w;
    },
    render(before, now, alpha, dt) {
      const w = world; if (!w || lost) return; const start = performance.now(), s = blend(before, now, alpha), step = Math.min(dt, 0.1);
      time += step; look.uTime.value = time; renderer.info.reset();
      lightOf(w, step); w.hits.frame(step, s); w.follow.escort(step, s); w.opening.begin(step); w.follow.frame(step, s, calm); const { camera } = w.follow; planetOver(w, s); w.sky.frame(time, camera.position); w.ground.frame(camera); w.water.frame(step, camera); w.rocks?.frame(camera); w.crown.frame(step);
      // Her light follows her, and grows while she sees him.
      queenGlow += ((s.queen.sees || s.queen.catching ? 1 : 0.25) - queenGlow) * (1 - Math.exp(-3 * step)); toView(s.queen.pos, v); look.uQueen.value.set(v.x, v.y, v.z, 8.5); look.uQueenColor.value.w = queenGlow;
      Object.assign(frame, { dt: step, time, state: s, camera }); w.things.frame(frame); w.den?.frame(frame); w.cast.frame(frame); w.cast.body(v); w.opening.frame(step, time, s, v, camera); meet(w); w.aim.frame(step, time, s, camera, calm); shades(w, s); contact.flush();
      // While the friends are seen from the front, nothing needs a window.
      const ahead = page === "play" && !w.opening.front(); w.cast.body(v); towards(look.uHero.value, ahead ? v : null, camera.position); towards(look.uGoal.value, ahead ? w.aim.goal() : null, camera.position); bossView.frame(page === "play" ? s : null, camera.position, look.uShow.value); if (ahead && !s.boss) w.windows.frame(step, s, w.follow.way, v, camera.position, look.uShow.value); w.shade(v.x + 1, v.z - 7);
      picture.draw(w.space, camera); frameMs += (performance.now() - start - frameMs) * 0.05;
    },
    event(event, state) {
      const w = world; if (!w) return; w.things.event(event, state); w.den?.event(event, state); w.cast.event(event, state); const { pos } = state.monkey;
      if (event.type === "splash") { w.water.ripple(event.pos.x, event.pos.z, 1.3); w.crown.at(event.pos, 1.15); w.burst.at("drop", { ...event.pos, y: 0.3 }, 22); w.burst.at("cotton", { ...event.pos, y: 0.1 }, 9); }
      else if (event.type === "grab") { w.burst.at("leaf", { ...pos, y: pos.y + 0.75 }, event.clean ? 7 : 4); if (!calm) w.follow.kick(0.25); }
      else if (event.type === "bump") { w.burst.at("cotton", pos, 12); if (!calm) w.follow.kick(0.9); }
      else if (event.type === "restart") { w.follow.cut(); w.hits.clear(); w.opening.arm(state); }
      else if (event.type === "land") { const h = state.hazards.find((x) => x.id === event.hazard); if (h) w.burst.at("cotton", { ...h.pos, y: h.pos.y + 0.1 }, 8); }
      else if (event.type === "slip") { const h = state.hazards.find((x) => x.id === event.hazard); if (h) w.hits.start(h, w.follow.camera, calm); }
      else if (event.type === "catch") w.burst.at("petal", pos, 16);
    },
    pick(x, y) {
      const w = world; if (!w) return null; let best: number | null = null, least = Math.max(56, height * 0.11);
      const s = frame.state as GameState | null, near = (p: Vec3, up: number, size: number): number => {
        toView(p, v); v.y += up; const far = v.distanceTo(w.follow.camera.position); v.project(w.follow.camera); return v.z > 1 ? 1e9 : Math.hypot(((v.x + 1) / 2) * width - x, ((1 - v.y) / 2) * height - y) - (height / far) * size;
      };
      for (const h of s?.hazards ?? []) { if (h.phase !== "active" && h.phase !== "sign") continue; const d = near(h.pos, 0.6, 0.9); if (d < least) { least = d; best = h.id; } }
      return best ?? (s?.boss ? bossView.pick(s, x, y, w.follow.camera, width, height, least) : null);
    },
    screen(name, view) {
      const w = world, was = page; page = name === "pause" || name === "result" ? page : name; wanted = view?.stop && page === "map" ? Math.floor((Math.max(1, Math.min(12, view.stop)) - 1) / 3) : -1; if (!w) return;
      if (page !== was || was === "map") w.follow.rest(viewOf(page, w.level, view?.stop ?? w.level.number)); w.cast.pick?.(page === "pick" ? view?.monkey ?? "yaya" : null);
      if (name === "play") { w.opening.start(!opened.has(w.level.id), calm); opened.add(w.level.id); } else if (page === "play") skip(); else w.opening.home();
    },
    opening: () => world?.opening.running() ?? false,
    resize(w, h, ratio) { width = w; height = h; picture.resize(w, h, ratio); world?.follow.resize(w, h); },
    setQuality(q) { quality = q; picture.setQuality(q, !world); },
    setReducedMotion(on) { calm = on; },
    stats: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, textures: renderer.info.memory.textures, frameMs }),
    dispose() { newest++; for (const t of ["pointerdown", "keydown"]) removeEventListener(t, skip, true); canvas.removeEventListener("webglcontextlost", onLost); canvas.removeEventListener("webglcontextrestored", onBack); world?.dispose(); world = null; contact.dispose(); picture.dispose(); },
  };
}
