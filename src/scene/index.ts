/** The picture of the whole game. It reads the state of the rules and never changes it. See README.md beside this file. */
import { Mesh, Scene as Space, Texture, Vector3, type Vector4, type Material, type Object3D } from "three";
import type { GameState, Level, MonkeyId, Quality, SceneApi, Vec3 } from "../sim/types.ts";
import { createBlend } from "./blend.ts";
import { createBurst } from "./burst.ts";
import { createFollow } from "./camera.ts";
import { createCasters } from "./casters.ts";
import { createContact } from "./contact.ts";
import { createCrown } from "./crown.ts";
import { dress } from "./dressing.ts";
import { createFalls } from "./falls.ts";
import { createFall, fallen } from "./fall.ts";
import { createFibre } from "./fibre.ts";
import { createFloats } from "./floats.ts";
import { createGround, type Ground } from "./ground.ts";
import { TIERS, loadModel, look, toView, type Kit, type Model } from "./kit.ts";
import { createGame } from "../sim/index.ts";
import { bendOf, midOf, xOf } from "../sim/rush/shape.ts";
import { createJungle, hides, type Jungle } from "./jungle/index.ts";
import { jungleInput } from "./jungle/input.ts";
import { createStumps, type Stumps } from "./jungle/stumps.ts";
import { expect, fetchParts, makeCast, makeDen, makeThings, type Cast, type Frame, type Part, type Setup, type Things } from "./parts.ts";
import { createPicture } from "./picture.ts";
import { sceneryOf } from "./places/encore.ts";
import { LIGHT, beach, between, evening, setLight, type Light } from "./places/light.ts";
import { createNight } from "./places/night.ts";
import { createRocks, type Rocks } from "./rocks.ts";
import { createSky } from "./sky.ts";
import { stonesOf } from "./stream.ts";
import { createLand, type Land } from "./terrain.ts";
import { viewOf, type Page } from "./views.ts";
import { createVeil } from "./veil.ts";
import { createLanterns } from "./lanterns.ts";
import { createSeaside, reefsOf, type Seaside } from "./seaside.ts";
import { createWater, setTide } from "./water.ts";
import { floors } from "./floors.ts";
import { createOpening, type Opening } from "./view/opening.ts";
import { createWindow } from "./view/windows.ts";

/** Direction and distance from the eye, for the windows in shade.ts. */
function towards(out: Vector4, to: Vector3 | null, eye: Vector3): void { const far = to ? to.distanceTo(eye) : 0; if (!to || far < 2) { out.w = 0; return; } out.set((to.x - eye.x) / far, (to.y - eye.y) / far, (to.z - eye.z) / far, far); }
/** Lets the browser breathe between two pieces of work. It also runs in a hidden tab. */
const breathe = () => new Promise<void>((done) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); done(); }; c.port2.postMessage(0); });

const PLACES = ["pond", "river", "ocean", "volcano"] as const;
const SHORE = beach(LIGHT.ocean);
type World = {
  level: Level; light: Light; /** The same place on the last life. */ late: Light; /** How late it is now, 0 to 1, and how late it was when the still shade was drawn. */ hour: number; drawn: number; land: Pick<Land, "height" | "box">; space: Space; setup: Setup; cast: Cast; things: Things; den: Part | null; follow: ReturnType<typeof createFollow>; clear: ReturnType<typeof createWindow>; opening: Opening; /** Friends whose fine form was drawn once. */ met: number; ground: Ground | null; rocks: Rocks | null; seaside: Seaside | null; lanterns: ReturnType<typeof createLanterns> | null; jungle: Jungle | null; stumps: Stumps | null; night: ReturnType<typeof createNight>;
  water: ReturnType<typeof createWater> | null; sky: ReturnType<typeof createSky>; burst: ReturnType<typeof createBurst>; crown: ReturnType<typeof createCrown>; veil: ReturnType<typeof createVeil> | null;
  bake(): void; /** The shade of the still things once more, in small steps. */ again: () => Generator<void>; baking: Generator<void> | null; /** Shade of moving things around a place, in renderer axes. */ shade(x: number, z: number): void; dispose(): void;
};
/** For the test page only. */
export const bench: { world?: () => World | null; picture?: ReturnType<typeof createPicture>; bytes?: () => number } = {};

export function createScene(canvas: HTMLCanvasElement, first: Quality): SceneApi {
  fetchParts();
  const picture = createPicture(canvas, first), { renderer } = picture, blend = createBlend(), contact = createContact();
  let quality = first, world: World | null = null, calm = false, time = 0, width = 1, height = 1, lost = false, newest = 0, queenGlow = 0, loads = 0, page: Page = "play", hour = 0, wanted = -1, frameMs = 0, last = false;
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
  /** Shows also what is hidden now. The answer hides it again. */
  function uncover(space: Object3D): () => void {
    const hidden: Object3D[] = [], culled: Object3D[] = [];
    space.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } if (o.frustumCulled) { culled.push(o); o.frustumCulled = false; } });
    return () => { for (const o of hidden) o.visible = false; for (const o of culled) o.frustumCulled = true; };
  }
  function bare(space: Object3D, draw: () => void): void { const back = uncover(space); draw(); back(); }
  /** Compiles and uploads everything below the space, also what is hidden now, by drawing it once. */
  async function warm(w: World): Promise<void> {
    const { space, follow: { camera } } = w, back = uncover(space);
    for (const t of texturesOf(space)) if (t.image && !("isRenderTargetTexture" in t && t.isRenderTargetTexture)) { renderer.initTexture(t); await breathe(); }
    renderer.setRenderTarget(picture.target()); const compiled = renderer.compileAsync(space, camera); renderer.setRenderTarget(null); await compiled;
    w.bake(); w.shade(camera.position.x, camera.position.z); picture.draw(space, camera);
    back();
  }

  async function build(level: Level, monkey: MonkeyId, say: (done: number) => Promise<void>, hero?: Setup["hero"]): Promise<World> {
    const { chapter, light, lay } = sceneryOf(level), trash: { dispose(): void }[] = [], space = new Space(), tower = lay.lighthouse;
    const terrain = chapter ? null : createLand(level, lay);
    // The suspended tracks have a level surface. No shore, water or river geometry is needed.
    const land: World["land"] = terrain ?? { height: () => 0, box: { x0: -52, x1: 52, z0: -20, z1: level.goal.z + 68 } };
    setLight(light); fallen.uStillPower.value = 1; picture.glow = light.glow;
    const models = new Map<string, Promise<Model & { dispose(): void }>>(); floors.begin(level); let water: World["water"] | null = null, burst: World["burst"] | null = null;
    const kit: Kit = {
      quality, amount: TIERS[quality].amount, get reducedMotion() { return calm; },
      loadModel(path) { let m = models.get(path); if (!m) models.set(path, (m = loadModel(path, quality))); return m; },
      height: land.height, ripple: (x, z, power) => water?.ripple(x, z, power), burst: (kind, pos, amount) => burst?.at(kind, pos, amount),
      shadeUnder(pos, r, power = 1) { const g = Math.max(0, land.height(pos.x, pos.z)); contact.add(pos.x, g, pos.z, pos.y - g, r, power); },
    };
    const live: Part[] = [], free = () => { for (const p of live) p.clear(); for (const t of trash) t.dispose(); for (const m of models.values()) m.then((x) => x.dispose(), () => {}); space.remove(contact.root); };
    // The files of the toys come first and unpack while the land is built, because the network is the slowest of all.
    const toys = kit.loadModel("models/world/toys"), { goal } = level, plants = terrain ? dress(level, terrain, lay, kit.amount) : [], setup: Setup = { level, monkey, hero, placements: plants.filter((o) => !((lay.flow || lay.sea) && o.kind === "stone") && !(terrain && level.sections && hides(level.sections, o, terrain.shore(o.x, o.z)))), lighthouse: { x: goal.x + (level.sections && lay.sea ? -26 : tower.aside), y: 0, z: goal.z + tower.behind, size: tower.size }, planet: { size: chapter === "comet" ? 10.1 : 7.5 } };
    // Its foot goes into the hill at the lowest side, so that it stands and does not float.
    setup.lighthouse.y = Math.min(...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => land.height(setup.lighthouse.x + Math.sin(i * 0.785) * tower.size * 0.15, setup.lighthouse.z + Math.cos(i * 0.785) * tower.size * 0.15))) - 0.4;
    const ready = async <T extends Part>(making: Promise<T>): Promise<T> => { const p = await making; live.push(p); await p.prepare(setup); return p; };
    const parts = Promise.all([ready(makeCast(kit)), ready(makeThings(kit)), toys, makeDen(kit, level).then((d) => d && ready(Promise.resolve(d)))]); parts.catch(() => {});
    try {
      await say(0.05); const fibre = createFibre(quality); look.uFibre.value = fibre; trash.push(fibre);
      let sky: World["sky"], ground: World["ground"] = null, rocks: World["rocks"] = null, seaside: World["seaside"] = null;
      let lanterns: World["lanterns"] = null, jungle: Jungle | null = null, stumps: Stumps | null = null;
      if (chapter) {
        const { createChapter } = await import("./chapters/index.ts");
        sky = await createChapter(chapter, level, kit, breathe);
      } else if (terrain) {
        const stones = lay.sea ? reefsOf(level, terrain, lay) : stonesOf(level, terrain, lay);
        ground = await createGround(terrain, light, lay, quality, breathe);
        trash.push(ground); space.add(ground.root); await say(0.4);
        water = createWater(level, terrain, light, lay, stones, quality);
        rocks = createRocks(terrain, stones, lay.flow || lay.sea ? plants : [], level.seed, quality);
        seaside = lay.sea ? createSeaside(level, terrain, stones, level.seed, kit.amount) : null;
        lanterns = lay.lanterns ? createLanterns(level, terrain, lay.lanterns, level.seed, kit.amount) : null;
        const floats = createFloats(terrain, water, lay, stones, level.seed, kit.amount);
        for (const x of [water, createFalls(terrain, light, level.seed), rocks, seaside, lanterns, floats]) if (x) { trash.push(x); space.add(x.root); }
        jungle = level.sections ? await createJungle(jungleInput(level, level.sections, terrain.middle), kit, breathe) : null;
        if (jungle) { trash.push(jungle); space.add(jungle.root); }
        stumps = createStumps(level, quality);
        if (stumps) { trash.push(stumps); space.add(stumps.root); }
        await breathe(); sky = createSky(light, lay, level.seed, quality);
      } else throw new Error("Missing scenery");
      trash.push(sky); await breathe();
      const crown = createCrown(light), fall = createFall(renderer, quality), veil = level.course && level.boss ? createVeil() : null, follow = createFollow(); burst = createBurst(TIERS[quality].amount, () => calm); trash.push(burst, crown, fall); if (veil) { trash.push(veil); space.add(veil.root); } await say(0.55);
      const [cast, things, box, den] = await parts; await say(0.85);
      space.add(sky.root, contact.root, burst.root, crown.root, things.root, cast.root); if (den) space.add(den.root); floors.join(space, burst.root);
      if (quality !== "low") fall.use(createCasters(space, box));
      const { x0, x1, z0, z1 } = land.box, all = () => { for (const x of [rocks, seaside]) x?.root.geometry.setDrawRange(0, Infinity); }, bake = () => { all(); fall.bake(space, x0 + 30, -z1 + 34, x1 - x0 - 60, z1 - z0 - 34); }, again = () => fall.steps((draw) => { all(); bare(space, draw); }, space, x0 + 30, -z1 + 34, x1 - x0 - 60, z1 - z0 - 34);
      const opening = createOpening(level, kit, follow, () => cast.friends!());
      follow.resize(width, height); hour = PLACES.indexOf(level.place); follow.rest(viewOf(page, level, level.number));
      return { level, light, late: evening(light), hour: 0, drawn: 0, land, space, setup, cast, things, den, follow, clear: createWindow(), opening, met: 0, ground, rocks, seaside, lanterns, jungle, stumps, night: createNight(chapter ? undefined : level.course?.ocean), water, sky, burst, crown, veil, bake, again, baking: null, shade: (x, z) => (quality === "low" ? fall.rest() : fall.follow(space, x, z)), dispose: free };
    } catch (e) { free(); throw e; }
  }

  /** A touch or a key ends the opening. It is heard before anybody else hears it, so the same touch already pulls. */
  const skip = () => { if (world?.opening.running()) world.opening.stop(); };
  for (const t of ["pointerdown", "keydown"]) addEventListener(t, skip, true);
  canvas.addEventListener("webglcontextlost", onLost); canvas.addEventListener("webglcontextrestored", onBack);
  function onLost(e: Event): void { e.preventDefault(); lost = true; }
  /** Three.js uploads its own things again. Only the pictures that we drew ourselves are gone. */
  function onBack(): void { const w = world; if (!w) { lost = false; return; } picture.resize(width, height, picture.ratio); void warm(w).then(() => { lost = false; }); }

  /** The map shows each stop in its own hour of the day. Where he picks a monkey it is always noon, so that each has the color of his badge. Everywhere else the light of the level is on. */
  function lightOf(w: World, dt: number): void {
    const own = PLACES.indexOf(w.level.place), to = wanted < 0 ? own : wanted, moves = Math.abs(hour - to) > 0.001;
    if (moves) { hour += (to - hour) * (1 - Math.exp(-3.5 * dt)); if (Math.abs(hour - to) < 0.001) hour = to; }
    if (hour !== own) { const i = Math.min(2, Math.floor(hour)), of = (k: number) => k === own ? w.light : PLACES[k] === "ocean" ? SHORE : LIGHT[PLACES[k]]; setLight(between(of(i), of(i + 1), hour - i)); return; }
    // On the last life the evening comes early, in the colours of this very place: a low, warm sun and long shade.
    const late = wanted < 0 && last ? 1 : 0, was = w.hour; w.hour += (late - w.hour) * (1 - Math.exp(-2.2 * dt)); if (Math.abs(w.hour - late) < 0.004) w.hour = late;
    const day = w.hour === 0 ? w.light : w.hour === 1 ? w.late : between(w.light, w.late, w.hour), dark = !!frame.state?.rush && wanted < 0 && w.night(frame.state.rush.z, day); if (!dark && (moves || was !== w.hour)) setLight(day);
    // The sun stands elsewhere now: the still shade fades, is drawn once more for its new place, and comes back.
    const { uStillPower: power } = fallen, stale = w.drawn !== late; if (stale && w.hour === late && !w.baking && power.value < 0.03) { w.baking = w.again(); w.drawn = late; }
    power.value = Math.max(0, Math.min(1, power.value + (stale || (w.baking && power.value < 0.5) ? -dt / 0.5 : dt / 0.7)));
  }
  function planetOver(w: World, s: GameState): void {
    // Far away over the next vine of the open way, so that following it is always right.
    const on = w.level.vines.find((x) => x.id === s.monkey.vine) ?? w.level.vines[0], id = on.next.find((n) => w.level.vines[n]?.way === "main") ?? on.next[0], to = w.level.vines.find((x) => x.id === id)?.anchor ?? w.level.goal, eye = w.follow.camera.position;
    const a = Math.atan2(to.x - eye.x, to.z + eye.z), k = planet.y === 0 ? 1 : 1 - Math.exp(-0.9 * frame.dt); planet.x += (eye.x + Math.sin(a) * 78 - planet.x) * k; planet.z += (-eye.z + Math.cos(a) * 78 - planet.z) * k; planet.y = 17.5;
  }
  function shades(w: World, s: GameState): void {
    const put = (p: Vec3, r: number, power: number) => { const g = Math.max(0, w.land.height(p.x, p.z)); contact.add(p.x, g, p.z, p.y - g, r, power); };
    w.cast.body(v);
    // In the rush he always hangs high over the way: his shade is small and clear when he slides low, and wide and faint when he is high. Else it looks like a hole that follows the camera.
    if (s.rush) { const g = Math.max(0, w.land.height(v.x, -v.z)), up = Math.min(1, Math.max(0, (v.y - 0.5 - g - 0.4) / 4.2)); contact.add(v.x, g, -v.z, 0, 0.32 + 0.4 * up, 0.1 + 0.8 * (1 - up) ** 2); } else put({ x: v.x, y: v.y - 0.5, z: -v.z }, 0.62, 1.15);
    // Where something will leap over his way, its shade is there before it: it grows and beats.
    if (s.rush) for (const h of s.hazards) if (h.phase === "sign") { const d = s.level.course!.dangers[h.id], big = s.level.hazards[h.id].giant ?? 1, z = midOf(d.row), x = (big > 1 ? s.rush.side : xOf(d.path)) + bendOf(z), k = Math.min(1, h.phaseTime / 0.5); contact.add(x, 0, z, 0, big * (1.5 + 0.2 * Math.sin(time * 11)) * k, 0.95); }
    for (const h of s.hazards) if (h.phase !== "away" || h.pos.y > 0.1) put(h.pos, h.kind === "ball" ? 0.5 : 1.35 * (s.level.hazards[h.id]?.giant ?? 1), 1.1); for (const f of s.flying) if (!f.landed) put(f.pos, 0.22, 0.8);
  }

  Object.assign(bench, { world: () => world, picture, bytes: () => { let sum = 0; if (world) for (const t of texturesOf(world.space)) { const i = t.image as { width?: number; height?: number } | undefined; sum += (i?.width ?? 0) * (i?.height ?? 0) * 4 * (t.generateMipmaps ? 1.33 : 1); } return sum; } });
  return {
    async load(level, monkey, onProgress, hero) {
      const mine = ++newest, say = async (k: number) => { if (mine !== newest) throw new Error("Another level was asked for"); onProgress(k); await breathe(); };
      world?.baking?.return(undefined); world?.dispose(); world = null; planet.y = 0; picture.setQuality(quality, true);
      const w = await build(level, monkey, say, hero); try { if (loads++) await gather(w); await warm(w); await say(1); } catch (e) { w.dispose(); throw e; } world = w;
    },
    expect,
    render(before, now, alpha, dt) {
      const w = world; if (!w || lost) return; const start = performance.now(), s = blend(before, now, alpha), step = Math.min(dt, 0.1);
      time += step; look.uTime.value = time; renderer.info.reset();
      last = !!s.rush?.last && s.phase !== "arrive" && s.phase !== "won"; frame.state = s; lightOf(w, step); w.opening.begin(step); w.follow.frame(step, s, calm); if (s.rush) floors.frame(w.level, s.rush.free ? s.rush.z : s.monkey.pos.z); const { camera } = w.follow; planetOver(w, s); w.sky.frame(time, camera); w.ground?.frame(camera); if (w.water) { w.water.frame(step, camera); setTide(w.level, s.time); } w.rocks?.frame(camera); w.seaside?.frame(camera); w.lanterns?.frame(camera); w.jungle?.frame(camera); w.stumps?.frame(camera, s); w.crown.frame(step); w.veil?.frame(s.rush?.foe?.veil ?? 0, camera.aspect);
      // Her light follows her, and grows while she sees him.
      queenGlow += ((s.queen.sees || s.queen.catching ? 1 : 0.25) - queenGlow) * (1 - Math.exp(-3 * step)); toView(s.queen.pos, v); look.uQueen.value.set(v.x, v.y, v.z, 8.5); look.uQueenColor.value.w = queenGlow;
      Object.assign(frame, { dt: step, time, state: s, camera, loot: s.rush && s.phase !== "ready" ? w.opening.leader() : null }); w.things.frame(frame); w.den?.frame(frame); w.cast.frame(frame); w.cast.body(v); w.opening.frame(step, time, s, v, camera); meet(w); shades(w, s); contact.flush();
      // While the friends are seen from the front, nothing needs a window.
      const ahead = page === "play" && !w.opening.front(); w.cast.body(v); towards(look.uHero.value, ahead ? v : null, camera.position); w.clear(step, ahead ? s : null, camera.position, look.uShow.value); w.shade(v.x + 1, v.z - 7);
      picture.draw(w.space, camera); if (w.jungle?.grown()) { w.baking?.return(undefined); w.baking = w.again(); } if (w.baking?.next().done) w.baking = null; frameMs += (performance.now() - start - frameMs) * 0.05;
    },
    event(event, state) {
      const w = world; if (!w) return; w.things.event(event, state); w.den?.event(event, state); w.cast.event(event, state); const { pos } = state.monkey;
      if (event.type === "splash") { w.water?.ripple(event.pos.x, event.pos.z, 1.3); w.crown.at(event.pos, 1.15); w.burst.at("drop", { ...event.pos, y: 0.3 }, 22); w.burst.at("cotton", { ...event.pos, y: 0.1 }, 9); }
      else if (event.type === "bump" || event.type === "wall") {
        const bounced = state.rush?.free && event.type === "bump";
        w.burst.at(bounced ? "gold" : "cotton", { ...pos, z: pos.z + 0.45 }, bounced ? 7 : 12);
        if (!calm) w.follow.kick(bounced ? 0.35 : 0.9);
      }
      else if (event.type === "restart") { w.follow.cut(); w.opening.arm(state); }
      else if (event.type === "bend") w.follow.cut();
      else if (event.type === "tear") { const { x, y, z } = state.level.vines[event.vine].anchor; w.burst.at("leaf", { x, y: y - 1.6, z }, 16); w.burst.at("cotton", { x, y: y - 1.9, z }, 7); }
      else if (event.type === "bossHit") { const p = state.boss!.pos; w.burst.at("cotton", { ...p, y: p.y + 1.2 }, 26); w.burst.at("star", { ...p, y: p.y + 1.4 }, 16); w.burst.at("drop", p, 20); w.water?.ripple(p.x, p.z, 1.6); if (!calm) w.follow.kick(1); }
      else if (event.type === "bossNo") { w.burst.at("cotton", { ...pos, z: pos.z + 0.6 }, 10); if (!calm) w.follow.kick(0.6); }
      else if (event.type === "string") { w.burst.at("gold", { ...pos, y: pos.y + 1, z: pos.z + 2.5 }, event.good ? 12 : 4); if (!calm) w.follow.kick(0.4); }
      else if (event.type === "land") { const h = state.hazards.find((x) => x.id === event.hazard); if (h) w.burst.at("cotton", { ...h.pos, y: h.pos.y + 0.1 }, 8); }
      else if (event.type === "snack") {
        const r = state.rush, wand = r?.hero?.id === "wizard" && r.hero.pulse === r.clock;
        w.burst.at(wand ? "banana" : "spark", { ...pos, y: pos.y + 0.3 }, wand ? 8 : 4);
      }
      else if (event.type === "near") w.burst.at("gold", { ...pos, y: pos.y + 0.2, z: pos.z + 0.45 }, 7);
      else if (event.type === "fling") { const p = { ...pos, y: 0.2 }; w.water?.ripple(p.x, p.z, 1.8); w.burst.at("drop", p, 20); w.burst.at("petal", p, 18); w.burst.at("star", { ...p, y: 1 }, 10); if (!calm) w.follow.kick(0.5); }
      else if (event.type === "dive" || event.type === "rapids") { w.burst.at("drop", { ...pos, y: 0.4 }, 24); if (!calm) w.follow.kick(0.4); }
      else if (event.type === "stomp") { const { x, z } = event.pos, k = event.power; w.water?.ripple(x, z, 0.5 + 1.1 * k); w.burst.at("drop", { x, y: 0.25, z }, Math.round(6 + 16 * k)); if (k === 1) w.crown.at(event.pos, 2.2); if (!calm) w.follow.kick(0.12 + 0.4 * k * k); }
      else if (event.type === "surf" || event.type === "jelly") { if (!calm) w.follow.kick(0.45); }
      else if (event.type === "lift") { w.burst.at("cotton", { ...pos, y: 1 }, 20); if (!calm) w.follow.kick(0.35); }
      else if (event.type === "smash") { w.burst.at("cotton", event.pos, event.great ? 20 : 5); if (event.great) { w.burst.at("star", event.pos, 6); if (!calm) w.follow.kick(0.45); } }
      else if (event.type === "lane") w.burst.at("leaf", { ...pos, y: pos.y + 0.5 }, 2);
      else if (event.type === "crown") { const at = { ...pos, z: pos.z + 0.5 }; w.burst.at("gold", at, 8); if (event.back) w.burst.at("petal", at, 12); }
      else if (event.type === "tag") { const p = w.opening.leader(); if (p) { w.burst.at("star", p, 6); w.burst.at("banana", p, 8); } if (!calm) w.follow.kick(0.5); }
      else if (event.type === "catch") w.burst.at("petal", pos, 16);
    },
    spot(who) {
      const w = world, s = frame.state as GameState | null, r = s?.rush; if (!w || !s || !r) return null;
      const next = r.queens[r.queens.map((q) => q.here).lastIndexOf(true)]; toView(who === "monkey" ? s.monkey.pos : next?.pos ?? s.queen.pos, v); v.project(w.follow.camera);
      return v.z > 1 ? null : { x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height };
    },
    screen(name, view) {
      const w = world, was = page; page = name === "pause" || name === "result" ? page : name; wanted = view?.stop && page === "map" ? Math.floor((Math.max(1, Math.min(12, view.stop)) - 1) / 3) : page === "pick" ? 0 : -1; if (!w) return;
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
