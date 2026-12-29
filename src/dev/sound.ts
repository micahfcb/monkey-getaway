/** A button for every sound. In the console, `await lab.real()`, `lab.tunes()`, `lab.events()` and `lab.warnings()` measure the real mix. */
import { createAudio } from "../audio/index.ts";
import * as lab from "../audio/lab/record.ts";
import { ALL, beside, KINDS, level, still } from "../audio/lab/script.ts";
import { createGame, step } from "../sim/index.ts";
import { person } from "../sim/rush/players.ts";
import type { Run } from "../sim/rush/run.ts";
import { WAY } from "../sim/rush/way.ts";
import type { AudioApi, GameEvent, GameState, PlaceId } from "../sim/types.ts";

const audio = createAudio(), main = document.getElementById("main")!, now = document.getElementById("now")!;
let playing: { state: GameState; go?: () => GameEvent[] } | null = null, last = 0, rest = 0;

function section(name: string, buttons: [string, () => void][]) {
  const box = document.createElement("section"), title = document.createElement("h2"), row = document.createElement("div"); title.textContent = name; box.append(title, row);
  for (const [text, act] of buttons) { const b = document.createElement("button"); b.textContent = text; b.onclick = () => { void audio.unlock().then(() => { now.textContent = `${name}: ${text}`; act(); }); }; row.append(b); }
  main.append(box);
}
const play = (state: GameState, go?: () => GameEvent[]) => { audio.screen("map"); audio.screen("play"); playing = { state, go }; };
const screen = (name: Parameters<AudioApi["screen"]>[0]) => () => { playing = null; audio.screen(name); };
/** The music of a place, frozen at one point of the way. */
const at = (place: PlaceId, progress: number, hidden = false) => () => { const s = still(level(place, [])); s.monkey.pos.z = s.level.goal.z * progress; s.queen.sees = !hidden; play(s); };
/** Every stop of the way, played by a careful scripted player. */
section("Whole level", WAY.map(({ level: l }): [string, () => void] => [l.id, () => { const s = createGame(l), act = person(0.35, 0.05, 3, { knows: true }); play(s, () => step(s, act(s as Run, 1 / 60))); }]));
section("Music", [["title", screen("title")], ["map", screen("map")], ["pause", () => audio.screen("pause")], ["go on", () => audio.screen("play")], ["result", screen("result")],
  ...(["pond", "river", "ocean", "volcano"] as const).flatMap((p): [string, () => void][] => [[`${p}, begin`, at(p, 0)], [`${p}, half`, at(p, 0.5)], [`${p}, end`, at(p, 0.95)], [`${p}, hidden`, at(p, 0.5, true)]]),
  ...([1, 2, 3] as const).map((stage): [string, () => void] => [`beaver ${stage}`, () => { const s = still(level("pond", [], 14, "beaver")); s.boss!.stage = stage; play(s); }]), ["beaver dizzy", () => { const s = still(level("pond", [], 14, "beaver")); Object.assign(s.boss!, { stage: 2, dizzy: 1, mode: "dizzy" }); play(s); }]]);
section("Events", Object.entries(ALL).map(([name, e]) => [name, () => { const s = beside("truck", name.startsWith("boss") ? "beaver" : undefined); if (!playing || playing.go || !!playing.state.boss !== !!s.boss) play(s); setTimeout(() => audio.event(e, playing!.state), 60); }]));
section("Dangers", KINDS.flatMap((kind) => (["sign", "active", "land"] as const).map((type): [string, () => void] => [`${kind} ${type}`, () => { const s = beside(kind); if (playing?.state.hazards[0]?.kind !== kind) play(s); setTimeout(() => audio.event({ type, hazard: 0 }, playing!.state), 60); }])));
section("Buttons", (["tap", "back", "open", "star", "unlock"] as const).map((k) => [k, () => audio.ui(k)]));
section("Switches", [["music off", () => audio.settings({ music: false, sound: true, reducedMotion: false })], ["sound off", () => audio.settings({ music: true, sound: false, reducedMotion: false })], ["both on", () => audio.settings({ music: true, sound: true, reducedMotion: false })]]);

setInterval(() => {
  const t = performance.now(), dt = Math.min(0.1, (t - last) / 1000); last = t;
  if (!playing) return;
  if (playing.go) for (rest += dt; rest > 1 / 60; rest -= 1 / 60) for (const e of playing.go()) audio.event(e, playing.state); else playing.state.time += dt;
}, 16);
setInterval(() => { if (playing) audio.update(playing.state); }, 100);
Object.assign(window, { lab, audio });
