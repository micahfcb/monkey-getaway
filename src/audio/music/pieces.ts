/** Music that belongs to the whole game, and not to one place. */
import { drum, drops, figure, ground, sing, stab, tune, type Score } from "./score.ts";
import { SONG, SONG_CHORDS, SWING } from "./motif.ts";

/** Morning, before anybody is up: the song on a flute, and one ukulele. */
export const title: Score = {
  id: "title", bpm: 96, key: 0, minor: false, swing: 0.58, opening: [0, 1, 2],
  phrases: [
    { bars: 8, chords: SONG_CHORDS, tunes: { song: SONG } },
    { bars: 8, chords: ["Am", "Em", "F", "C", "Am", "Em", "Dm", "G"], tunes: { answer: tune("- 1 E5 .5 A5 .5 C6 1 B5 1  G5 1.5 E5 .5 B4 2  - 1 F5 .5 A5 .5 C6 1 A5 1  G5 2 E5 2  - 1 A4 .5 C5 .5 E5 1 A5 1  B5 1.5 G5 .5 E5 2  F5 1 A5 1 D5 1 F5 1  G5 3 - 1") } },
    { bars: 4, rest: true, chords: ["F", "C", "Dm", "G"], tunes: { soft: tune("A4 .5 C5 .5 F5 1 - 2  G4 .5 C5 .5 E5 1 - 2  A4 .5 D5 .5 F5 1 - 2  B4 .5 D5 .5 G5 1 - 2") } },
  ],
  layers: [
    { inst: "flute", gain: 0.95, lead: true, play: sing("song") },
    { inst: ["marimba", "kalimba"], gain: 0.9, lead: true, play: sing("answer") },
    { inst: "uke", gain: 0.85, rest: true, play: sing("soft") },
    { inst: "uke", gain: 0.62, play: figure("0.1.2.1.", 60, 1) },
    { inst: "uke", gain: 0.34, play: stab("....5...", [64, 67, 72], 1) },
    { inst: "tub", gain: 0.6, play: ground("0...5...", 1) },
    { inst: "hum", gain: 0.4, rest: true, play: stab("7...", [62, 67], 3.6) },
    { inst: "shaker", gain: 0.6, drum: true, play: (b) => (b.nth ? drum("5.2.4.2.")(b) : []) },
    { inst: "kalimba", gain: 0.4, play: drops(0.1, 84, 6) },
  ],
};
/** The map: one day in small steps, walked with wooden shoes. */
export const map: Score = {
  id: "map", bpm: 104, key: -2, minor: false, swing: 0.62, opening: [0, 1],
  phrases: [
    { bars: 4, chords: ["C", "Am", "F", "G"], tunes: { walk: tune("C5 .5 E5 .5 G5 1 E5 .5 G5 .5 - 1  A5 .5 G5 .5 E5 1 C5 1 - 1  F5 .5 A5 .5 C6 1 A5 .5 F5 .5 - 1  G5 .5 A5 .5 B5 1 D5 1 - 1") } },
    { bars: 4, chords: ["C F", "C", "Dm", "G"], tunes: { walk: [...SWING, ...tune("- 8 F5 .5 E5 .5 D5 1 A4 1 - 1  B4 .5 D5 .5 G5 2 - 1")] } },
    { bars: 4, rest: true, chords: ["F", "Em", "Dm", "C"] },
  ],
  layers: [
    { inst: ["marimba", "kalimba"], gain: 0.85, lead: true, play: sing("walk") },
    { inst: "uke", gain: 0.5, rest: true, play: stab("..5...5.", [60, 64, 69], 0.4) },
    { inst: "tub", gain: 0.7, rest: true, play: ground("0...5...", 0.7) },
    { inst: "block", gain: 0.6, drum: true, play: drum("5..3..4.") },
    { inst: "shaker", gain: 0.6, drum: true, rest: true, play: drum("4.6.4.6.") },
  ],
};
/** All friends dance with a banana: short, round and round. */
export const dance: Score = {
  id: "dance", bpm: 132, key: 2, minor: false, swing: 0.6, opening: [0],
  phrases: [{ bars: 4, chords: ["C F", "C G", "C F", "G C"], tunes: { tune: tune("C5 .5 C5 .5 E5 .5 E5 .5 A5 1! G5 1  E5 .5 E5 .5 C5 .5 C5 .5 D5 1! G4 1  C5 .5 C5 .5 E5 .5 E5 .5 A5 1! C6 1  B5 .5 G5 .5 D5 .5 B4 .5 C5 1! - 1") } }],
  layers: [
    { inst: "marimba", gain: 1, lead: true, play: sing("tune") }, { inst: "flute", gain: 0.6, play: sing("tune", 0, 0.8) },
    { inst: "uke", gain: 0.6, play: stab("6.46.46.", [62, 67, 71], 0.3) }, { inst: "tub", gain: 0.9, play: ground("0.5.0.5.", 0.4) },
    { inst: "drum", gain: 0.7, drum: true, play: drum("9...8...") }, { inst: "clap", gain: 0.85, drum: true, play: drum("..8...8.") }, { inst: "shaker", gain: 0.8, drum: true, play: drum("66666666") },
  ],
};
/** Three seconds: the swing of the motif, and this time it lands on top. */
export const win: Score = {
  id: "win", bpm: 126, key: 2, minor: false, once: true,
  phrases: [{ bars: 2, chords: ["C F", "C"], tunes: { tune: tune("C5 .5 B4 .25 C5 .25 E5 .5 A5 1! G5 .5 B5 .5 D6 .5 C6 3!"), run: tune("- 4 C5 .125 E5 .125 G5 .125 C6 .125 E6 2") } }],
  layers: [
    { inst: "marimba", gain: 1.05, lead: true, play: sing("tune") }, { inst: "flute", gain: 0.8, lead: true, play: sing("tune") }, { inst: "kalimba", gain: 0.9, play: sing("run") },
    { inst: "uke", gain: 0.8, play: (b) => stab(b.n ? "9......." : "6.6.6.7.", [60, 64, 67, 72], b.n ? 3 : 0.5)(b) }, { inst: "tub", gain: 1, play: (b) => ground(b.n ? "0..." : "0.0.5.5.", b.n ? 2 : 0.5)(b) },
    { inst: "drum", gain: 0.8, drum: true, play: (b) => drum(b.n ? "9......." : "7.5.7.57")(b) }, { inst: "hum", gain: 0.8, play: (b) => (b.n ? stab("9...", [64, 67, 72], 3)(b) : []) }, { inst: "clap", gain: 0.9, drum: true, play: (b) => drum(b.n ? "9......." : "..6...68")(b) },
  ],
};
/** Dripping wet, and nothing worse than that. It comes over the music, so it is only a tune: down the steps, plip, plop. */
export const WET = [4, 3, 1, 0];
/** The page with the result: nobody hurries. */
export const after: Score = {
  id: "after", bpm: 88, key: 2, minor: false, swing: 0.58, opening: [0],
  phrases: [
    { bars: 4, chords: ["C F", "C G", "Am F", "G C"], tunes: { slow: tune("- 2 E5 1 G5 1  - 2 D5 1 G5 1  - 2 C5 1 A5 1  B5 1.5 G5 .5 C5 2") } },
    { bars: 4, rest: true, chords: ["F", "C", "F", "G"] },
  ],
  layers: [
    { inst: "kalimba", gain: 0.8, lead: true, play: sing("slow") }, { inst: "uke", gain: 0.62, rest: true, play: figure("0.1.2.1.", 60, 1) }, { inst: "tub", gain: 0.5, play: ground("0...", 1.5) }, { inst: "hum", gain: 0.45, rest: true, play: stab("7...", [62, 69], 3.6) },
  ],
};
