/**
 * Turns events and states of the game into sound and music. It works on any sound clock, so a test can run it faster than time.
 * Who is loud: danger, then what the player does, then what he wins, then all others.
 */
import type { AudioApi, GameEvent, GameState, Level, Settings } from "../sim/types.ts";
import { BOSSES, bossBeds } from "./boss.ts";
import { Desk } from "./desk.ts";
import { TELL, type Memory } from "./events.ts";
import { Hazards } from "./hazards.ts";
import { Mixer } from "./mixer.ts";
import { BOSS_MUSIC } from "./music/bosses.ts";
import { after, map, title } from "./music/pieces.ts";
import { PLACES } from "./music/places.ts";
import { Player } from "./music/player.ts";
import type { Score } from "./music/score.ts";
import type { Store } from "./store.ts";
import { Voices } from "./voices.ts";

export type Screen = Parameters<AudioApi["screen"]>[0];
type Goals = GameState["goals"];
/** Phases in which the music belongs to the event that began them. */
const ENDING: readonly GameState["phase"][] = ["arrive", "bossWon", "won"];

export class Director {
  readonly mixer: Mixer;
  readonly voices: Voices;
  readonly player: Player;
  private readonly desk: Desk;
  private readonly memory: Memory;
  private screenNow: Screen | null = null;
  private level: Level | null = null;
  private phase: GameState["phase"] | null = null;
  private goals: Goals | null = null;
  private seen = -9;
  /** The clock of the rules at the last look. When it jumps back, the same level has begun again. */
  private clock = 0;
  /** The last tight seam that was heard, and what the aim showed. */
  private stitches = 0;
  private ready = false;
  private target: number | null = null;
  /** The music of the level is over, and the quiet page after it may begin. */
  private ended = false;
  private readonly ctx: BaseAudioContext;

  constructor(ctx: BaseAudioContext, store: Store, to?: AudioNode) {
    this.ctx = ctx;
    this.mixer = new Mixer(ctx, to); this.voices = new Voices(ctx, this.mixer, store); this.player = new Player(ctx, this.voices, this.mixer);
    this.desk = new Desk(ctx, this.voices, this.mixer, this.player);
    this.memory = { chain: 0, hazards: new Hazards(this.desk) };
  }

  event(e: GameEvent, s: GameState) {
    if (this.screenNow !== "play" && this.screenNow !== "result") return;
    this.sync(s);
    (TELL[e.type] as (d: Desk, e: GameEvent, s: GameState, m: Memory) => void)(this.desk, e, s, this.memory);
    if (e.type === "won") this.ended = true;
  }
  update(s: GameState) {
    if (this.screenNow !== "play") return; // behind a menu the world may move, but it is silent
    this.sync(s); this.seen = this.desk.now;
    this.feel(s);
    if (s.phase !== this.phase) this.enter(s);
    this.pull(s);
    this.goal(s);
    const playing = !ENDING.includes(s.phase);
    this.desk.voices.bed(`air.${s.level.place}`, "world", 1);
    this.memory.hazards.engine(s);
    bossBeds(this.desk, s.boss, playing);
  }
  screen(name: Screen) {
    if (name === this.screenNow) return;
    const from = this.screenNow; this.screenNow = name;
    this.mixer.hold(name === "pause");
    if (name === "pause") { this.memory.hazards.calm(); this.voices.hush(); return; }
    if (from === "pause" && name === "play") return;
    if (name === "title" || name === "map") { this.level = null; this.voices.hush(); this.player.change(name === "title" ? title : map, "beat", 0.3); }
    else if (name === "result") { this.voices.hush(); this.ended = true; }
  }
  ui(kind: Parameters<AudioApi["ui"]>[0], stars: number) {
    this.voices.play(`ui.${kind}`, { group: "screen", rate: 0.98 + Math.random() * 0.04 });
    const on = { group: "screen", gain: 0.8 } as const;
    if (kind === "tap") this.desk.step("marimba", 2, { ...on, gain: 0.5 });
    if (kind === "back") this.desk.step("marimba", 0, { ...on, gain: 0.5 });
    if (kind === "star") { const n = [2, 4, 7][stars % 3]; for (const [i, k] of [n, n + 1, n + 3].entries()) this.desk.step("kalimba", k, { ...on, delay: 0.05 * i, gain: 0.95 }); }
    if (kind === "unlock") { [0, 1, 2, 4, 5, 7].forEach((n, i) => this.desk.step("kalimba", n, { ...on, delay: 0.46 + 0.075 * i })); this.voices.play("pals.cheer", { group: "screen", at: this.desk.now + 1, gain: 0.8 }); }
  }
  settings(s: Settings) { this.mixer.set(s.music, s.sound); }

  /** Runs on a timer of its own, 40 times per second. `ahead` is how far the music is planned. */
  tick(ahead?: number) {
    if (this.ended && !this.player.wanted) this.player.change(after, "now", 0.5);
    if (this.screenNow === "title" || this.screenNow === "map") this.voices.bed("air.pond", "world", 0.8);
    this.player.tick(ahead); this.mixer.update(); this.voices.sweep();
    if (this.screenNow === "play" && this.desk.now - this.seen > 0.5) this.voices.hush(); // nobody plays now
  }

  // ---------------------------------------------------------- what the state says between two events

  private sync(s: GameState) {
    this.desk.listen(s);
    const again = s.time < this.clock - 0.5; this.clock = s.time;
    if (s.level === this.level && !again) return;
    this.level = s.level; this.phase = null; this.goals = null; this.ended = false; this.memory.chain = 0; this.target = null; this.stitches = 0; this.ready = false;
    this.memory.hazards.calm();
    this.feel(s); this.player.change(this.music(s), "beat", 0.3);
  }
  private music(s: GameState): Score { return s.boss ? BOSS_MUSIC[s.boss.id] : PLACES[s.level.place]; }
  private feel(s: GameState) {
    const m = this.player.mood, z0 = s.level.vines[0]?.anchor.z ?? 0, way = s.level.goal.z - z0;
    m.progress = way > 0 ? Math.max(0, Math.min(1, (s.monkey.pos.z - z0) / way)) : 0;
    m.hidden = !s.queen.sees && !s.boss; m.danger = this.memory.hazards.threat(s); m.stage = s.boss?.stage ?? 0; m.open = (s.boss?.dizzy ?? 0) > 0.15;
    this.mixer.hide(m.hidden);
  }
  private enter(s: GameState) {
    const first = this.phase === null; this.phase = s.phase;
    if (s.phase === "bossIntro") { // silence, one voice, and then his music
      this.player.change(BOSS_MUSIC[s.boss?.id ?? s.level.boss ?? "beaver"], "beat", 1.6); this.desk.say(BOSSES[s.boss?.id ?? s.level.boss ?? "beaver"].hello, "others", { delay: 0.5 });
    } else if (!first && !ENDING.includes(s.phase) && this.player.wanted !== this.music(s).id) { this.ended = false; this.player.change(this.music(s), "beat"); } // the level begins again after its end
  }
  /** The tension of the pull. It sounds while the finger moves, each tight seam is a little higher, and a wooden knock says: far enough. */
  private pull(s: GameState) {
    const pulling = s.phase === "pull", { pull, ready, targetVine } = s.aim, d = this.desk;
    d.voices.bed("pull.bed", "action", pulling ? 0.15 + 0.6 * pull : 0, 0.8 + 0.75 * pull, 1500 + 5000 * pull);
    const speed = Math.hypot(s.monkey.vel.x, s.monkey.vel.y, s.monkey.vel.z), air = s.phase === "fly" ? 0.35 + 0.65 * Math.min(1, speed / 9) : s.phase === "swing" ? 0.3 : 0;
    d.voices.bed("air", "action", air, 0.85 + 0.03 * Math.min(12, speed), 9000);
    if (!pulling) { this.stitches = 0; this.ready = false; this.target = null; if (s.phase === "hang" && d.seldom("creak", 3.5)) d.say("creak", "world"); return; }
    const n = Math.floor(pull * 8);
    if (n > this.stitches) d.say("pull.stitch", "action", { rate: 0.8 + 0.09 * n, gain: 0.6 + 0.05 * n });
    this.stitches = n;
    if (ready && !this.ready && d.seldom("ready", 0.5)) d.say("pull.ready", "action");
    this.ready = ready;
    if (targetVine !== null && targetVine !== this.target && d.seldom("aim", 0.12)) d.say("aim", "action");
    this.target = targetVine;
  }
  /** A picture goal is reached: a patch is sewn on. */
  private goal(s: GameState) {
    const was = this.goals; this.goals = { ...s.goals };
    if (!was) return;
    for (const k of ["bananas", "hiddenWay", "friends"] as const) if (s.goals[k] && !was[k]) { this.desk.say("goal", "reward", { delay: 0.25 }); [2, 4, 5, 7].forEach((n, i) => this.desk.step("kalimba", n, { delay: 0.3 + 0.08 * i, gain: 0.9 })); return; }
  }
}
