import type { GameState, MonkeyId, Vec3 } from "../sim/types.ts";
import type { Group, Mixer } from "./mixer.ts";
import type { Player } from "./music/player.ts";
import type { Play, Voice, Voices } from "./voices.ts";

/** Smaller plushies speak higher and faster. */
const THROAT: Record<MonkeyId, number> = { yaya: 1, tiny: 1.24, long: 0.92, heavy: 0.78, bouncy: 1.12 };
type Say = Partial<Omit<Play, "group">> & { from?: Vec3; delay?: number };

/** The hands of the director: a few ways to make a sound. The lists of events use only these. */
export class Desk {
  readonly voices: Voices;
  readonly mixer: Mixer;
  readonly player: Player;
  private readonly ctx: BaseAudioContext;
  private readonly lately = new Map<string, number>();
  private ears: Vec3 = { x: 0, y: 0, z: 0 };
  private throat = 1;
  private lastLine: Voice | null = null;

  constructor(ctx: BaseAudioContext, voices: Voices, mixer: Mixer, player: Player) { this.ctx = ctx; this.voices = voices; this.mixer = mixer; this.player = player; }

  get now() { return this.ctx.currentTime; }
  listen(s: GameState) { this.ears = s.monkey.pos; this.throat = THROAT[s.monkey.id]; }

  /** Farther is softer, a little darker, and to its side. Something ahead is on its way, something behind is over. */
  where(p: Vec3): { near: number; pan: number; cut?: number } {
    const x = p.x - this.ears.x, z = p.z - this.ears.z, d = Math.hypot(x, z < 0 ? z * 2 : z);
    return { near: d < 5 ? 1 : Math.max(0, 1 - (d - 5) / 15), pan: Math.max(-0.6, Math.min(0.6, x / 9)), cut: d > 9 ? Math.max(1800, 7000 - (d - 9) * 450) : undefined };
  }
  /** Every play is a little different: another take, up to half a semitone, up to 1 dB. */
  say(name: string, group: Group, { from, delay = 0, ...p }: Say = {}): Voice | null {
    const w = from ? this.where(from) : null;
    if (w && w.near <= 0.02) return null;
    return this.voices.play(name, { group, ...p, at: delay ? this.now + delay : p.at, rate: (p.rate ?? 1) * 2 ** ((Math.random() - 0.5) / 12), gain: (p.gain ?? 1) * (w ? 0.25 + 0.75 * w.near : 1) * (0.9 + Math.random() * 0.2), pan: p.pan ?? w?.pan, cut: p.cut ?? w?.cut });
  }
  /** The monkey himself. One mouth, one line: a new one ends the old one. */
  speak(what: string, { rate = 1, ...more }: Say = {}) { this.voices.stop(this.lastLine, 0.05); this.lastLine = this.say(`me.${what}`, "voice", { ...more, rate: rate * this.throat }); }
  /** Small talk: at most one line in 6 seconds, or a parent turns the sound off. */
  chat(what: string, more: Say = {}) { if (this.seldom("chat", 6)) this.speak(what, more); }
  /** A note of the present key, in steps of a scale without wrong notes. So nothing that is won ever clashes with the music. */
  step(inst: string, n: number, { gain = 1, delay = 0, length = 0.7, group = "reward" as Group } = {}) { this.player.note(inst, this.player.step(n), this.now + delay, length, gain, 4, this.mixer.out[group]); }
  /** Notes of the chord of this moment. */
  chord(inst: string, near: number[], gap: number, { gain = 1, delay = 0, length = 0.8, group = "reward" as Group } = {}) { near.forEach((m, i) => this.player.note(inst, this.player.tone(m), this.now + delay + i * gap, length, gain, 4, this.mixer.out[group])); }
  /** True at most once in `gap` seconds. */
  seldom(what: string, gap: number): boolean { const t = this.now; if (t - (this.lately.get(what) ?? -99) < gap) return false; this.lately.set(what, t); return true; }
  /** The music steps back. */
  hush(db: number, seconds: number) { this.mixer.duck("music", db, seconds); this.mixer.duck("world", db, seconds); this.mixer.update(); }
}
