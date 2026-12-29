/**
 * What the jungle knows about a way, and how its sections follow each other. No rules, no drawing: only numbers.
 * Axes of the rules: x right, y up, z forward, in metres.
 */
import { mix, smooth } from "../random.ts";

/**
 * One picture of the way. It lasts until the next one begins.
 *   dense     roof of leaves, dark green sides, shafts of light
 *   clearing  open sky, low bushes, a view to the hills
 *   tunnel    hoops of leaves close over the way, and the light stands at the end
 *   trunk     a giant has fallen over the river. It lies high over all paths, and vines hang from it
 *   roots     old roots reach over the water from both banks and meet: a row of gates
 * River:
 *   canyon    high walls of felt cushions on both sides, boughs and ledges carry the vines
 *   bridges   rope bridges from wall to wall, vines hang from them
 *   falls     satin waterfalls come down the walls
 *   bank      the walls open: low gold land, a road beside the water, jeeps drive along
 * Ocean:
 *   palms     palms on small isles lean over the way
 *   kelp      arches of kelp stand out of the sea and meet over it
 *   masts     sail boats at anchor, nets and pennants from mast to mast
 *   open      wide sea, the sun, hardly anything beside the way
 * Volcano:
 *   ribs      ribs of black rock bend over the way
 *   seams     walls of rock with glowing seams between the cushions
 *   smoke     round stones and vents with warm, soft smoke
 *   terrace   low steps of rock, lanterns, a view to the great cone
 */
export type Section = { from: number; kind: "dense" | "clearing" | "tunnel" | "trunk" | "roots" | "canyon" | "bridges" | "falls" | "bank" | "palms" | "kelp" | "masts" | "open" | "ribs" | "seams" | "smoke" | "terrace"; /** How much stands there, 0.5 to 1. Missing: 1. A boss needs room: 0.6. */ amount?: number };
export type Spot = { x: number; z: number; r: number };
export type JungleInput = {
  seed: number;
  /** Which world: it decides what carries the vines. Missing: pond, the jungle. */
  /** Depths where vines hang in the clouds. There he flies high, and nothing may bend over the way. */ above?: number[];
  place?: "pond" | "river" | "ocean" | "volcano";
  /** Ocean: where the isles of the palms are (spots.ts). */
  palms?: { x: number; z: number; side: 1 | -1; isle: number }[];
  /** The course line: middle of the way and how many paths it has, every few metres, from the start to behind the goal. */
  line: { z: number; x: number; paths: number }[];
  /** Metres from one path to the next. */
  pathWidth: number;
  /** Where each vine is tied. Vines of one row have the same z. */
  vines: { x: number; y: number; z: number }[];
  sections: Section[];
  /** Dangers that stand on the way. A soft light falls behind each, so that its outline is clear from far away. */
  dangers: { x: number; z: number }[];
  /** Places that stay free on the ground: dangers that wait on the bank, the friends at the goal. */
  keep: Spot[];
};

/** How much there is of everything, 0 to 1. `roof`: leaves over the way. `wall`: height of the sides. `gloom`: how much sun is lost under the leaves. `trees`: great trees that carry vines. */
export type Mood = { roof: number; wall: number; gloom: number };
type Kind = Section["kind"];
/** A list with the kinds of the pond works in every world: each kind becomes the one that is most like it there. A boss gets "clearing" by himself. */
const TWIN: Partial<Record<string, Partial<Record<Kind, Kind>>>> = {
  river: { dense: "canyon", clearing: "bank", tunnel: "canyon", trunk: "bridges", roots: "falls" }, ocean: { dense: "palms", clearing: "open", tunnel: "kelp", trunk: "masts", roots: "palms" }, volcano: { dense: "seams", clearing: "terrace", tunnel: "ribs", trunk: "ribs", roots: "smoke" },
};
export const inWorld = (place: string | undefined, sections: Section[]): Section[] => sections.map((s) => ({ ...s, kind: TWIN[place ?? "pond"]?.[s.kind] ?? s.kind }));
const MOOD: Record<Section["kind"], Mood> = {
  dense: { roof: 1, wall: 1, gloom: 1 },
  clearing: { roof: 0, wall: 0.3, gloom: 0 },
  tunnel: { roof: 0.25, wall: 1, gloom: 1 },
  trunk: { roof: 0.15, wall: 0.75, gloom: 0.45 },
  roots: { roof: 0.5, wall: 0.85, gloom: 0.8 },
  canyon: { roof: 0.45, wall: 1, gloom: 0.5 }, bridges: { roof: 0.2, wall: 0.9, gloom: 0.35 }, falls: { roof: 0.2, wall: 0.95, gloom: 0.4 }, bank: { roof: 0, wall: 0.2, gloom: 0 },
  palms: { roof: 0, wall: 0.5, gloom: 0 }, kelp: { roof: 0, wall: 0.8, gloom: 0.3 }, masts: { roof: 0, wall: 0.5, gloom: 0 }, open: { roof: 0, wall: 0.1, gloom: 0 },
  ribs: { roof: 0, wall: 0.9, gloom: 0.5 }, seams: { roof: 0, wall: 1, gloom: 0.6 }, smoke: { roof: 0, wall: 0.6, gloom: 0.3 }, terrace: { roof: 0, wall: 0.25, gloom: 0 },
};
/** Metres in which one section becomes the next. The lighter one of two gets all of its own length: the jungle opens before a clearing begins, and closes only after its end. So no high bush looks into it. */
const BLEND = 22, INTO = 3;

export const kindAt = (sections: Section[], z: number): Section["kind"] => { let kind = sections[0].kind; for (const s of sections) if (z >= s.from) kind = s.kind; return kind; };

/** How much stands at z, 0.5 to 1. It changes with the section. */
export const amountAt = (sections: Section[], z: number): number => { let a = sections[0].amount ?? 1; for (const s of sections) if (z >= s.from - 4) a = s.amount ?? 1; return Math.min(1, Math.max(0.5, a)); };

export type Way = { middle(z: number): number; /** Half of the zone in which nothing of the jungle may stand or hang low. */ half(z: number): number; mood(z: number): Mood; z0: number; z1: number };
export function wayOf({ line, pathWidth, sections }: JungleInput): Way {
  const at = (z: number) => { let i = 1; while (i < line.length - 1 && line[i].z < z) i++; return { a: line[i - 1], b: line[i], t: Math.min(1, Math.max(0, (z - line[i - 1].z) / (line[i].z - line[i - 1].z || 1))) }; };
  return {
    z0: line[0].z, z1: line[line.length - 1].z,
    middle(z) { const { a, b, t } = at(z); return mix(a.x, b.x, t); },
    half(z) { const { a, b, t } = at(z); return ((mix(a.paths, b.paths, t) - 1) / 2) * pathWidth + 1.8; },
    mood(z) {
      let was = MOOD[sections[0].kind], m = was;
      for (const s of sections.slice(1)) { const n = MOOD[s.kind], opens = n.wall < was.wall, t = opens ? smooth(s.from - BLEND, s.from + INTO, z) : smooth(s.from - INTO, s.from + BLEND, z); was = n; if (t > 0) m = { roof: mix(m.roof, n.roof, t), wall: mix(m.wall, n.wall, t), gloom: mix(m.gloom, n.gloom, t) }; }
      return m;
    },
  };
}
