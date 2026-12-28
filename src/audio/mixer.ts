/**
 * Groups of sounds, ducking and the master chain. Everything runs through a gentle compressor and a ceiling.
 * Danger skips the compressor, so no crowd of sounds can push a warning down.
 */
export const GROUPS = ["danger", "action", "reward", "voice", "others", "screen", "music", "world"] as const;
export type Group = (typeof GROUPS)[number];
/** Level of each group against its recipes, in decibels. */
const TRIM: Record<Group, number> = { danger: 0, action: 0, reward: 0, voice: 0, others: 0, screen: 0, music: 0, world: 0 };
/** The whole mix, in decibels: a cheap tablet is not loud. */
const MASTER = 2;
/** Nothing of the music lies above this, so the veil is not heard while it is open. */
const OPEN = 11000;
const linear = (db: number) => 10 ** (db / 20);

export class Mixer {
  readonly out: Record<Group, GainNode>;
  private readonly musicSwitch: GainNode;
  private readonly soundSwitches: GainNode[];
  private readonly rest: GainNode;
  private readonly quiet: GainNode;
  private readonly veil: BiquadFilterNode;
  private veilNow = OPEN;
  private held = false;
  private underUntil = 0;
  private hidden = false;
  private readonly ducks = Object.fromEntries(GROUPS.map((g) => [g, []])) as unknown as Record<Group, { level: number; until: number }[]>;
  private readonly now = Object.fromEntries(GROUPS.map((g) => [g, 1])) as Record<Group, number>;
  private readonly ctx: BaseAudioContext;

  constructor(ctx: BaseAudioContext, to: AudioNode = ctx.destination) {
    this.ctx = ctx;
    const node = (next: AudioNode, value = 1) => { const g = ctx.createGain(); g.gain.value = value; g.connect(next); return g; };
    // Straight up to 0.55, then it bends to 0.82. No sample can pass that.
    const ceiling = ctx.createWaveShaper(), curve = new Float32Array(4097);
    for (let i = 0; i < curve.length; i++) { const x = (i / 2048 - 1) * 4, a = Math.abs(x); curve[i] = Math.sign(x) * (a < 0.55 ? a : 0.55 + 0.27 * Math.tanh((a - 0.55) / 0.27)); }
    ceiling.curve = curve; ceiling.connect(to);
    const part = node(ceiling, 0.25); // the curve covers -4 to 4
    const press = ctx.createDynamicsCompressor();
    press.threshold.value = -12; press.knee.value = 6; press.ratio.value = 4; press.attack.value = 0.004; press.release.value = 0.18;
    press.connect(node(part, 0.61)); // takes back the hidden gain of the compressor
    const sum = node(press, linear(MASTER)), warn = node(part, linear(MASTER)), effects = node(sum);
    this.musicSwitch = node(sum); this.soundSwitches = [effects, warn];
    this.quiet = node(this.musicSwitch); this.rest = node(effects);
    this.veil = ctx.createBiquadFilter(); this.veil.type = "lowpass"; this.veil.frequency.value = OPEN; this.veil.Q.value = 0.4; this.veil.connect(this.quiet);
    const way = (g: Group): AudioNode => (g === "danger" ? warn : g === "music" ? this.veil : g === "screen" ? effects : this.rest);
    this.out = Object.fromEntries(GROUPS.map((g) => [g, node(way(g), linear(TRIM[g]))])) as Record<Group, GainNode>;
  }

  /** Lowers a group by `db` for `seconds`. Several at once do not add up: the deepest one counts. */
  duck(group: Group, db: number, seconds: number) { const list = this.ducks[group]; if (list.length < 8) list.push({ level: linear(-db), until: this.ctx.currentTime + seconds }); }
  /** Call it often: down in about 40 ms, back in about 400 ms. */
  update() {
    const t = this.ctx.currentTime;
    for (const g of GROUPS) {
      const list = this.ducks[g];
      let goal = 1;
      for (let i = list.length - 1; i >= 0; i--) if (list[i].until <= t) list.splice(i, 1); else goal = Math.min(goal, list[i].level);
      if (goal === this.now[g]) continue;
      this.out[g].gain.setTargetAtTime(goal * linear(TRIM[g]), t, goal < this.now[g] ? 0.014 : 0.14);
      this.now[g] = goal;
    }
    const veil = t < this.underUntil ? 480 : this.held ? 900 : this.hidden ? 4200 : OPEN;
    if (veil !== this.veilNow) { this.veil.frequency.setTargetAtTime(veil, t, veil < this.veilNow ? 0.05 : 0.3); this.veilNow = veil; }
  }
  /** Ears under water: the music goes dull for a moment. */
  under(seconds: number) { this.underUntil = this.ctx.currentTime + seconds; }
  surface() { this.underUntil = 0; }
  /** Behind a house the band is a little farther away, so the player hears himself. */
  hide(on: boolean) { this.hidden = on; }
  /** Pause: the world stands still, the music plays on from another room, and the buttons still answer. Also stops a warning. */
  hold(on: boolean) {
    this.held = on; const t = this.ctx.currentTime;
    this.rest.gain.setTargetAtTime(on ? 0 : 1, t, 0.04); this.quiet.gain.setTargetAtTime(on ? 0.4 : 1, t, 0.12);
    this.update();
  }
  set(music: boolean, sound: boolean) {
    const t = this.ctx.currentTime;
    this.musicSwitch.gain.setTargetAtTime(music ? 1 : 0, t, 0.03);
    for (const n of this.soundSwitches) n.gain.setTargetAtTime(sound ? 1 : 0, t, 0.03);
  }
}
