import type { BossId } from "../../sim/types.ts";
import { SONG, SONG_CHORDS } from "./motif.ts";
import { drops, drum, figure, ground, sing, stab, tune, type Mood, type Score } from "./score.ts";

const stage = (n: number) => (m: Mood) => (m.stage >= n && !m.open ? 1 : 0), dizzy = (m: Mood) => (m.open ? 1 : 0);

/** A belly, two teeth and a hollow log. He stomps in a minor key that nobody can take seriously. Each stage is a little faster and brings more hands. When he is dizzy, the song of the monkey breaks in. */
const beaver: Score = {
  id: "beaver", bpm: (m) => [116, 116, 124, 132][m.stage] ?? 132, key: 2, minor: true, swing: 0.56, opening: [0, 1, 0, 2],
  phrases: [
    { bars: 4, chords: ["Cm", "Cm", "F", "G"], tunes: { stomp: tune("C4 .5 C4 .5 Eb4 .5 C4 .5 G4 1! Gb4 .5 F4 .5  Eb4 .5 C4 .5 Bb3 .5 B3 .5 C4 1! - 1  F4 .5 F4 .5 A4 .5 F4 .5 C5 1! B4 .5 Bb4 .5  A4 .5 G4 .5 F4 .5 D4 .5 G4 1! - 1"), reply: tune("- 2 - 1 G5 .5 Eb5 .5  C5 1 - 3  - 3 C6 .5 A5 .5  F5 .5 D5 .5 B4 1 - 2") } },
    { bars: 4, chords: ["Cm Bb", "Ab G", "Cm Bb", "G Cm"], tunes: { stomp: tune("C4 1! G4 .5 G4 .5 Bb3 1! F4 .5 F4 .5  Ab3 1! Eb4 .5 Eb4 .5 G3 1! D4 .5 D4 .5  C4 1! G4 .5 G4 .5 Bb3 1! F4 .5 F4 .5  G3 .5 B3 .5 D4 .5 F4 .5 Eb4 1! - 1"), reply: tune("Eb5 .5 D5 .5 Eb5 1 D5 .5 C5 .5 D5 1  C5 .5 Bb4 .5 C5 1 B4 .5 C5 .5 D5 1  Eb5 .5 F5 .5 G5 1 F5 .5 Eb5 .5 D5 1  B4 .5 D5 .5 G5 .5 F5 .5 Eb5 2") } },
    { bars: 2, rest: true, chords: ["Cm", "G"] }, // only teeth and a log
  ],
  layers: [
    { inst: "reed", gain: 0.95, lead: true, on: (m) => (m.open ? 0 : 1), play: sing("stomp") },
    { inst: "log", gain: 0.8, rest: true, on: (m) => (m.open ? 0.5 : 1), play: figure("0..0a.1.", 57, 0.4) },
    { inst: "tub", gain: 0.85, on: () => 1, play: ground("0...5...", 0.6) },
    { inst: "block", gain: 0.62, drum: true, rest: true, play: drum("9.55.55.9.55.5.7") }, // gnawing
    { inst: "uke", gain: 0.5, on: stage(1), play: stab("..6...6.", [62, 67, 71], 0.2) },
    { inst: "marimba", gain: 0.85, on: stage(2), play: sing("reply") }, { inst: "clap", gain: 0.8, drum: true, on: stage(2), play: drum("..7...7.") }, { inst: "drum", gain: 0.85, drum: true, on: stage(2), play: drum("9..69...") },
    { inst: "shaker", gain: 0.9, drum: true, on: stage(3), play: drum("6464646464646464") }, { inst: "flute", gain: 0.55, on: stage(3), play: sing("reply") },
    // dizzy: now
    { inst: "uke", gain: 0.8, on: dizzy, play: figure("01210121", 67, 0.4) }, { inst: "kalimba", gain: 0.7, on: dizzy, play: drops(0.5, 84, 7) }, { inst: "clap", gain: 0.7, drum: true, on: dizzy, play: drum("..6...6.") },
  ],
};
/** Until a boss has his own piece, the monkey meets him with his own song, quick and bold. */
const showdown: Score = {
  id: "showdown", bpm: (m) => [118, 118, 126, 134][m.stage] ?? 134, key: 2, minor: false, swing: 0.56,
  phrases: [{ bars: 8, chords: SONG_CHORDS, tunes: { song: SONG } }, { bars: 4, chords: ["Am", "F", "Dm", "G"] }],
  layers: [
    { inst: "marimba", gain: 1, lead: true, play: sing("song") }, { inst: "flute", gain: 0.6, on: stage(3), play: sing("song") }, { inst: "marimba", gain: 0.7, play: figure("0..0..a.", 54, 0.5) }, { inst: "tub", gain: 0.9, play: ground("0.0.5.0.", 0.4) },
    { inst: "uke", gain: 0.55, play: stab("..6..6.6", [62, 67, 71], 0.25) }, { inst: "drum", gain: 0.85, drum: true, play: drum("9..69...") }, { inst: "clap", gain: 0.8, drum: true, on: stage(2), play: drum("..7...7.") }, { inst: "shaker", gain: 0.9, drum: true, on: stage(2), play: drum("64646464") }, { inst: "kalimba", gain: 0.6, on: dizzy, play: drops(0.5, 84, 7) },
  ],
};
export const BOSS_MUSIC: Record<BossId, Score> = { beaver, loop: showdown, soccer: showdown, poop: showdown };
