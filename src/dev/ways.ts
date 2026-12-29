/** The way of the jungle test page: the stretch of v4, with a new picture about every 6 seconds. He gets faster, so the later sections are longer. */
import { stretch } from "../sim/rush/stretch.ts";
import type { Level } from "../sim/types.ts";
export const v4: Level = { ...stretch, sections: [
  { from: -50, kind: "dense" }, { from: 47, kind: "clearing" }, { from: 91, kind: "roots" }, { from: 138, kind: "tunnel" }, { from: 187, kind: "clearing" }, { from: 238, kind: "trunk" },
  { from: 293, kind: "dense" }, { from: 349, kind: "roots" }, { from: 406, kind: "clearing" }, { from: 464, kind: "tunnel" }, { from: 523, kind: "dense" },
] };
/** The same stretch in the three later worlds. */
export const river: Level = { ...stretch, id: "rush-river", place: "river", number: 4, sections: [
  { from: -50, kind: "canyon" }, { from: 47, kind: "bank" }, { from: 91, kind: "bridges" }, { from: 138, kind: "falls" }, { from: 187, kind: "canyon" }, { from: 238, kind: "bank" },
  { from: 293, kind: "bridges" }, { from: 349, kind: "canyon" }, { from: 406, kind: "falls" }, { from: 464, kind: "bank" }, { from: 523, kind: "bridges" },
] };
export const ocean: Level = { ...stretch, id: "rush-ocean", place: "ocean", number: 7, swell: { height: 0.34, period: 6.5, length: 26, from: -20, until: 575 }, sections: [
  { from: -50, kind: "palms" }, { from: 47, kind: "open" }, { from: 91, kind: "masts" }, { from: 138, kind: "kelp" }, { from: 187, kind: "palms" }, { from: 238, kind: "masts" },
  { from: 293, kind: "kelp" }, { from: 349, kind: "open" }, { from: 406, kind: "palms" }, { from: 464, kind: "kelp" }, { from: 523, kind: "masts" },
] };
export const volcano: Level = { ...stretch, id: "rush-volcano", place: "volcano", number: 10, sections: [
  { from: -50, kind: "ribs" }, { from: 47, kind: "terrace" }, { from: 91, kind: "seams" }, { from: 138, kind: "smoke" }, { from: 187, kind: "ribs" }, { from: 238, kind: "terrace" },
  { from: 293, kind: "seams" }, { from: 349, kind: "ribs" }, { from: 406, kind: "smoke" }, { from: 464, kind: "terrace" }, { from: 523, kind: "seams" },
] };
