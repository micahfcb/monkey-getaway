/**
 * One song, one day, four places. Each keeps its tempo and key, so any of its layers may enter or leave on a beat.
 * Who plays depends on the way: it begins with a ukulele, and each stretch brings another friend of the band.
 * Where the queen cannot see him, the band stays behind: one ukulele and a low flute, close to the ear.
 */
import type { PlaceId } from "../../sim/types.ts";
import { SONG, SONG_CHORDS, SWING } from "./motif.ts";
import { drops, drum, figure, ground, sing, stab, tune, type Layer, type Mood, type Score } from "./score.ts";

/** Plays from this part of the way on, and never in hiding. */
const from = (progress: number) => (m: Mood) => (!m.hidden && m.progress >= progress ? 1 : 0);
const open = from(0), hiding = (m: Mood) => (m.hidden ? 1 : 0);
/** Large feet on tiptoe: somebody dangerous is close. */
const tiptoe: Layer = { inst: "marimba", gain: 0.6, on: (m) => (m.danger > 0.5 ? 0.9 : 0), play: figure("0...a...", 54, 0.6) };

/** A bright morning. A hop from vine to vine takes six of its beats. */
const pond: Score = {
  id: "pond", bpm: 110, key: 2, minor: false, swing: 0.6, opening: [0, 1, 0, 2, 3],
  phrases: [
    { bars: 8, chords: SONG_CHORDS, tunes: { song: SONG, low: tune("- 4 G4 1 E4 1 - 2  - 4 C5 1 A4 1 - 2  - 4 A4 1 G4 1 - 2  - 4 E5 1 C5 1 - 2") } },
    { bars: 8, chords: ["Am", "Em", "F", "C", "Am", "Em", "F", "G"], tunes: { // feet in the water
      pick: tune("A4 .5 C5 .5 E5 .5 C5 .5 A5 1 E5 1  G4 .5 B4 .5 E5 .5 B4 .5 G5 1 E5 1  A4 .5 C5 .5 F5 .5 C5 .5 A5 1 F5 1  G4 .5 C5 .5 E5 .5 G5 .5 E5 2  A4 .5 C5 .5 E5 .5 C5 .5 A5 1 C6 1  B5 .5 G5 .5 E5 .5 G5 .5 B4 2  C5 .5 F5 .5 A5 .5 F5 .5 C6 1 A5 1  B5 .5 A5 .5 G5 .5 D5 .5 G5 2"),
      low: tune("- 2 E5 2  - 2 B4 2  - 2 C5 2  - 4  - 2 E5 2  - 4  - 2 A5 2  - 4") } },
    { bars: 8, chords: ["F", "C", "G", "C", "F", "C", "D7", "G"], tunes: { // one calls from his vine, one answers from the next
      call: tune("A4 .5 C5 .5 F5 1 - 2  G4 .5 C5 .5 E5 1 - 2  B4 .5 D5 .5 G5 1 - 2  C5 .5 E5 .5 G5 1 - 2  F5 .5 A5 .5 C6 1 - 2  E5 .5 G5 .5 C6 1 - 2  D5 .5 Gb5 .5 A5 1 - 2  G5 1 B5 1 - 2"),
      back: tune("- 2 A5 .5 F5 .5 C5 1  - 2 G5 .5 E5 .5 C5 1  - 2 B5 .5 G5 .5 D5 1  - 2 E5 .5 G5 .5 C6 1  - 2 A5 .5 F5 .5 C5 1  - 2 G5 .5 E5 .5 C5 1  - 2 C6 .5 A5 .5 Gb5 1  - 2 D6 .5 B5 .5 G5 1") } },
    { bars: 4, rest: true, chords: ["C", "F", "Dm", "G"], tunes: { slow: tune("G4 .5 C5 .5 E5 1 G5 2  A5 .5 F5 .5 C5 1 A4 2  D5 .5 F5 .5 A5 1 F5 2  G5 .5 D5 .5 B4 1 G4 2") } },
  ],
  layers: [
    { inst: "flute", gain: 0.9, lead: true, on: from(0.12), play: sing("song") },
    { inst: "marimba", gain: 0.95, lead: true, on: (m) => (!m.hidden && m.progress < 0.12 ? 1 : 0), play: sing("song") }, // the first time it is plain
    { inst: "uke", gain: 1.1, lead: true, play: sing("pick") }, { inst: "uke", gain: 0.95, lead: true, rest: true, play: sing("slow") },
    { inst: "marimba", gain: 1, lead: true, on: open, play: sing("call") }, { inst: "flute", gain: 0.75, lead: true, on: open, play: sing("back") },
    { inst: "uke", gain: 0.5, on: open, play: stab("5..34.4.", [62, 67, 71], 0.35) },
    { inst: "tub", gain: 0.8, on: open, play: ground("0..5..0.", 0.7) },
    { inst: "shaker", gain: 0.8, drum: true, on: from(0.1), play: drum("6.4.5.4.", "6.4.5.44") },
    { inst: "marimba", gain: 0.5, on: from(0.3), play: (b) => (b.phrase.tunes?.call ? [] : figure("0..1..2.", 64, 0.4)(b)) },
    { inst: "knee", gain: 0.8, drum: true, on: from(0.3), play: drum("....8...", "....8..5", "....8.78") },
    { inst: "drum", gain: 0.7, drum: true, on: from(0.55), play: drum("8..5....") },
    { inst: "block", gain: 0.6, drum: true, on: from(0.55), play: drum("..5..5..", "..5..55.") },
    { inst: "hum", gain: 0.5, on: from(0.75), play: stab("7...", [64, 69], 3.6) },
    { inst: "clap", gain: 0.7, drum: true, on: from(0.75), play: drum("..6...6.") },
    // in hiding
    { inst: "uke", gain: 0.72, on: hiding, play: (b) => (b.phrase.tunes?.pick ? [] : figure("0.1.2.1.", 60, 1)(b)) },
    { inst: "flute", gain: 0.55, on: hiding, play: sing("low") },
    { inst: "hum", gain: 0.42, on: hiding, rest: true, play: (b) => (b.n % 2 ? [] : stab("6...", [62], 3.6)(b)) },
    { inst: "knee", gain: 0.35, drum: true, on: hiding, play: drum("5...3...") }, // a heart, quite calm
    tiptoe,
  ],
};
/** The same song for every other place, in its own time: these three are sketches that already work. Their second tunes come with the places. */
const sketch = (id: PlaceId, bpm: number, key: number, swing: number, voices: { song: string[]; carpet: Layer[] }, second: Score["phrases"][number]): Score => ({
  id, bpm, key, minor: false, swing, opening: [0, 1],
  phrases: [{ bars: 8, chords: SONG_CHORDS, tunes: { song: SONG } }, second, { bars: 4, rest: true, chords: ["F", "C", "Dm", "G"], tunes: { slow: SWING.map((n) => ({ ...n, vel: n.vel * 0.7 })) } }],
  layers: [
    { inst: voices.song, gain: 0.9, lead: true, on: open, play: sing("song") }, { inst: "flute", gain: 0.8, lead: true, play: sing("air") },
    { inst: "uke", gain: 0.95, lead: true, rest: true, play: sing("slow") }, { inst: "uke", gain: 0.55, rest: true, play: (b) => (b.phrase.rest || b.mood.hidden ? figure("0...2...", 57, 1.8)(b) : []) },
    { inst: "uke", gain: 0.5, on: hiding, play: figure("..1.2.1.", 60, 1) }, { inst: "hum", gain: 0.42, on: hiding, rest: true, play: stab("6...", [62], 3.6) },
    ...voices.carpet, tiptoe,
  ],
});
/** Late in the day, on moving water: the marimba flows, and nothing knocks hard. */
const river = sketch("river", 98, -3, 0.5, { song: ["flute", "marimba"], carpet: [
  { inst: "marimba", gain: 0.42, on: open, play: figure("01210121", 62, 0.6) }, { inst: "uke", gain: 0.6, on: open, play: figure("0...2...", 60, 1.5) }, { inst: "tub", gain: 0.7, on: from(0.1), play: ground("0...5...", 1) },
  { inst: "shaker", gain: 0.7, drum: true, on: from(0.3), play: drum("5.3.5.3.") }, { inst: "block", gain: 0.5, drum: true, on: from(0.55), play: drum("...5..4.") }, { inst: "hum", gain: 0.5, on: from(0.75), play: stab("7...", [62, 67], 3.6) },
] }, { bars: 8, chords: ["Am", "F", "C", "G", "Am", "F", "Dm", "G"], tunes: { air: tune("E5 1.5 C5 .5 A4 2  C5 1 F5 1 A5 2  G5 1.5 E5 .5 C5 2  D5 1 B4 1 G4 2  E5 1.5 C5 .5 A5 2  C6 1 A5 1 F5 2  F5 1 E5 1 D5 2  G5 3 - 1") } });
/** Sunset: long waves and long notes. */
const ocean = sketch("ocean", 84, 3, 0.5, { song: ["flute"], carpet: [
  { inst: "hum", gain: 0.6, on: open, play: stab("7...", [60, 67], 3.8) }, { inst: "uke", gain: 0.62, on: open, play: figure("0123.21.", 57, 2) }, { inst: "tub", gain: 0.62, on: from(0.1), play: ground("0...", 2) },
  { inst: "kalimba", gain: 0.5, on: from(0.3), play: drops(0.22, 84, 7) }, { inst: "drum", gain: 0.5, drum: true, on: from(0.55), play: drum("7.....4.") }, { inst: "shaker", gain: 0.6, drum: true, on: from(0.55), play: drum("3456543.") },
] }, { bars: 8, chords: ["F", "C", "F", "G", "Am", "F", "Dm", "G"], tunes: { air: tune("A5 3 G5 1  E5 4  F5 1 A5 2 C6 1  B5 4  C6 3 A5 1  F5 4  D5 1 F5 2 A5 1  G5 4") } });
/** A bright evening with lanterns: thumbs on a kalimba, and slow friendly feet. Never a threat. */
const volcano = sketch("volcano", 92, -5, 0.62, { song: ["kalimba", "marimba"], carpet: [
  { inst: "marimba", gain: 0.55, on: open, play: figure("0..1..0.", 57, 0.6) }, { inst: "uke", gain: 0.45, on: open, play: stab("..5...4.", [62, 67, 71], 0.5) }, { inst: "tub", gain: 0.8, on: from(0.1), play: ground("0..0..5.", 0.8) },
  { inst: "drum", gain: 0.6, drum: true, on: from(0.3), play: drum("8.....5.") }, { inst: "shaker", gain: 0.7, drum: true, on: from(0.3), play: drum("..5...5.") }, { inst: "hum", gain: 0.6, on: from(0.55), play: stab("7...", [64, 69], 3.6) },
] }, { bars: 8, chords: ["C", "D", "C", "G", "Am", "D", "F", "G"], tunes: { air: tune("G5 1.5 E5 .5 C5 2  A5 1 Gb5 1 D5 2  E5 1.5 G5 .5 C6 2  B5 2 G5 2  A5 1.5 E5 .5 C5 2  Gb5 1 A5 1 D6 2  C6 1 A5 1 F5 2  G5 3 - 1") } });

export const PLACES: Record<PlaceId, Score> = { pond, river, ocean, volcano };
