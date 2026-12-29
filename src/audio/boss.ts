/** What a boss does is named by his own file in the rules (`BossState.mode`), so his sounds look for a word in that name. */
import type { BossId, BossState } from "../sim/types.ts";
import type { Desk } from "./desk.ts";

type Act = { /** One sound when it begins. */ once?: string; /** An endless one while it lasts. */ bed?: string; danger?: boolean };
type BossSound = { /** How high his voice is, against the throat that he borrows. */ rate?: number; hello: string; no: [thing: string, voice: string]; hit: [thing: string, voice: string]; bye: string; acts: [words: RegExp, act: Act][]; other: Act };

const beaver: BossSound = {
  hello: "beaver.hello", no: ["beaver.belly", "beaver.laugh"], hit: ["beaver.crash", "beaver.ohno"], bye: "beaver.bye",
  acts: [
    [/dizzy|stun|stuck|woozy/i, { bed: "beaver.dizzy" }],
    [/chew|gnaw|bite/i, { bed: "beaver.gnaw" }],
    [/crack|break|snap|fell/i, { once: "beaver.crack" }],
    [/sign|warn|wind|ready|aim|slap/i, { once: "beaver.warn", danger: true }],
    [/slip|slide|skid/i, { once: "beaver.slide" }],
    [/run|dash|charge|rush/i, { bed: "beaver.run" }],
    [/laugh|taunt|show|belly/i, { once: "beaver.laugh" }],
  ],
  other: { once: "beaver.huh" },
};
/** Lu is a swim ring: rubber and springs, water, and a small high voice. What tells the player something has its own sound: his middle opens softly, and it snaps shut. */
const loop: BossSound = {
  rate: 1.42, hello: "beaver.laugh", no: ["ball.land", "beaver.laugh"], hit: ["splash", "beaver.ohno"], bye: "beaver.bye",
  acts: [
    [/dizzy/i, { bed: "beaver.dizzy" }],
    [/still/i, { once: "sight.open" }],
    [/snap/i, { once: "sight.shut" }],
    [/turn/i, { once: "truck.jump" }],
    [/roll/i, { once: "ball.fly" }],
    [/wobble/i, { once: "ball.land" }],
    [/slip/i, { once: "slip" }],
    [/laugh|bow/i, { once: "beaver.laugh" }],
  ],
  other: { once: "beaver.huh" },
};
/** The giant poop has the voice of the beaver until somebody sews him his own. */
const poop: BossSound = {
  ...beaver, other: {}, acts: [
    [/dizzy/, { bed: "beaver.dizzy" }], [/gobble/, { bed: "beaver.gnaw" }], [/toss/, { once: "beaver.warn", danger: true }], [/slip/, { once: "beaver.slide" }],
    [/gasp|torn|wobble|pout/, { once: "beaver.huh" }], [/show|laugh/, { once: "beaver.laugh" }],
  ],
};
/** The ball gets his own sounds with his place. Until then the beaver lends him his. */
export const BOSSES: Record<BossId, BossSound> = { beaver, loop, soccer: beaver, poop };
export const actOf = (id: BossId, mode: string): Act => BOSSES[id].acts.find(([words]) => words.test(mode))?.[1] ?? BOSSES[id].other;
/** Every endless sound of a boss, to let the ones go that he does not make now. */
const BEDS = [...new Set(Object.values(BOSSES).flatMap((b) => b.acts.map(([, a]) => a.bed)).filter((x) => x !== undefined))];

export function bossMode(d: Desk, b: BossState, mode: string) {
  const act = actOf(b.id, mode);
  if (!act.once) return;
  if (act.danger) { d.hush(7, 1.2); d.voices.play(act.once, { group: "danger", take: 0, pan: d.where(b.pos).pan }); }
  else if (d.seldom(act.once, 1.5)) d.say(act.once, "others", { from: b.pos, gain: 1.1, rate: act.once.startsWith("beaver.") ? BOSSES[b.id].rate : undefined });
}
export function bossBeds(d: Desk, b: BossState | null, on: boolean) {
  const bed = b && on ? actOf(b.id, b.mode).bed : undefined, w = b ? d.where(b.pos) : { near: 0, pan: 0, cut: undefined };
  for (const name of BEDS) d.voices.bed(name, "others", name === bed ? 0.4 + 0.6 * w.near : 0, 1, w.cut ?? 9000, name, w.pan);
}
