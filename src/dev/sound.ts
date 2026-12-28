/** A button for every sound. In the console, `await lab.session()`, `lab.tunes()`, `lab.events()` and `lab.warnings()` measure the real mix. */
import { createAudio } from "../audio/index.ts";
import * as lab from "../audio/lab/record.ts";
import { ALL, beside, KINDS, level, still, Walk } from "../audio/lab/script.ts";
import type { AudioApi, GameState, PlaceId } from "../sim/types.ts";

const audio = createAudio(), main = document.getElementById("main")!, now = document.getElementById("now")!;
let playing: { state: GameState; walk?: Walk; drive?: (t: number) => void; start: number } | null = null, last = 0;

function section(name: string, buttons: [string, () => void][]) {
  const box = document.createElement("section"), title = document.createElement("h2"), row = document.createElement("div"); title.textContent = name; box.append(title, row);
  for (const [text, act] of buttons) { const b = document.createElement("button"); b.textContent = text; b.onclick = () => { void audio.unlock().then(() => { now.textContent = `${name}: ${text}`; act(); }); }; row.append(b); }
  main.append(box);
}
const play = (state: GameState, more: { walk?: Walk; drive?: (t: number) => void } = {}) => { audio.screen("map"); audio.screen("play"); playing = { state, ...more, start: performance.now() }; };
const screen = (name: Parameters<AudioApi["screen"]>[0]) => () => { playing = null; audio.screen(name); };
/** The music of a place, frozen at one point of the way. */
const at = (place: PlaceId, progress: number, hidden = false) => () => { const s = still(level(place, [])); s.monkey.pos.z = s.level.goal.z * progress; s.queen.sees = !hidden; play(s); };
section("Whole level", [...(["pond", "river", "ocean", "volcano"] as const).map((p): [string, () => void] => [p, () => { const walk = new Walk(level(p)); play(walk.state, { walk }); }]), ["pond with farm animals", () => { const walk = new Walk(level("pond", ["horse", "pig", "cow", "trex"])); play(walk.state, { walk }); }]]);
section("Music", [["title", screen("title")], ["map", screen("map")], ["pause", () => audio.screen("pause")], ["go on", () => audio.screen("play")], ["result", screen("result")],
  ...(["pond", "river", "ocean", "volcano"] as const).flatMap((p): [string, () => void][] => [[`${p}, begin`, at(p, 0)], [`${p}, half`, at(p, 0.5)], [`${p}, end`, at(p, 0.95)], [`${p}, hidden`, at(p, 0.5, true)]]),
  ...([1, 2, 3] as const).map((stage): [string, () => void] => [`beaver ${stage}`, () => { const s = still(level("pond", [], 14, "beaver")); s.boss!.stage = stage; play(s); }]), ["beaver dizzy", () => { const s = still(level("pond", [], 14, "beaver")); Object.assign(s.boss!, { stage: 2, dizzy: 1, mode: "dizzy" }); play(s); }]]);
section("The pull, slowly", [["pull and hold", () => { const s = still(level("pond", [])); play(s, { drive: (t) => { s.phase = "pull"; s.aim.pull = Math.min(1, t / 1.6); s.aim.ready = s.aim.pull > 0.35; } }); }]]);
section("Events", Object.entries(ALL).map(([name, e]) => [name, () => { const s = beside("truck", name.startsWith("boss") ? "beaver" : undefined); if (!playing || playing.walk || !!playing.state.boss !== !!s.boss) play(s); setTimeout(() => audio.event(e, playing!.state), 60); }]));
section("Dangers", KINDS.flatMap((kind) => (["sign", "active", "land"] as const).map((type): [string, () => void] => [`${kind} ${type}`, () => { const s = beside(kind); if (playing?.state.hazards[0]?.kind !== kind) play(s); setTimeout(() => audio.event({ type, hazard: 0 }, playing!.state), 60); }])));
section("Buttons", (["tap", "back", "open", "star", "unlock"] as const).map((k) => [k, () => audio.ui(k)]));
section("Switches", [["music off", () => audio.settings({ music: false, sound: true, reducedMotion: false })], ["sound off", () => audio.settings({ music: true, sound: false, reducedMotion: false })], ["both on", () => audio.settings({ music: true, sound: true, reducedMotion: false })]]);

setInterval(() => {
  const t = performance.now(), dt = Math.min(0.1, (t - last) / 1000); last = t;
  if (!playing) return;
  playing.drive?.((t - playing.start) / 1000);
  if (playing.walk) for (const e of playing.walk.step(dt)) audio.event(e, playing.state); else playing.state.time += dt;
}, 16);
setInterval(() => { if (playing) audio.update(playing.state); }, 100);
Object.assign(window, { lab, audio });
