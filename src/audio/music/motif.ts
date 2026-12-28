import { tune } from "./score.ts";

/**
 * The tune of the monkey is one swing: a small step back, forward, a leap through the air, and he has the vine.
 *   C  B  C  E   A . . G
 * Every place, the boss, and every success is made of it. Written in C, two bars where it stands alone.
 */
export const SWING = tune("C5 .75 B4 .25 C5 .5 E5 .5 A5 1.5! G5 .5 E5 1 D5 .5 C5 .5 G4 2");
/** The queen answers it: G A D C, in steps of the scale without wrong notes. Up, and safely down on the pillow. */
export const QUEEN = [3, 4, 6, 5];
/** The whole song: twice out and back, and home. */
export const SONG = tune(`C5 .75 B4 .25 C5 .5 E5 .5 A5 1.5! G5 .5   E5 1 D5 .5 C5 .5 G4 2
  C5 .75 B4 .25 C5 .5 E5 .5 B5 1.5! A5 .5   G5 1 E5 .5 G5 .5 A5 2
  A5 .5 G5 .5 F5 .5 A5 .5 G5 1 E5 1   F5 .5 E5 .5 D5 .5 F5 .5 E5 1 C5 1
  D5 .75 C5 .25 D5 .5 F5 .5 B5 1.5! A5 .5   G5 .5 B5 .5 C6 2 - 1`);
export const SONG_CHORDS = ["C F", "C G", "C G", "C F", "F C", "Dm Am", "Dm G", "C"];
