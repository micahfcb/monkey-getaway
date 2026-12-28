/** The ring around the beaver, as src/sim/bosses/beaver.ts lays it out: tree n stands on the bank, between vine n and the next one. */
import type { GameState, Level } from "../../sim/types.ts";

export const TREES = 6;
/** Places in `boss.parts`. */
export const PART = { log: 1, tree: 7, dam: 13, hint: 18, tiny: 19 };
/** Heading of a tree from the middle of the ring. */
export const headingOf = (tree: number): number => Math.PI * (1 - (2 * tree + 1) / TREES);

/** The tree where the beaver bites now, or -1. The rules do not name it, but he always stands beside it. */
export function busyTree({ boss, level }: GameState): number {
  if (!boss || boss.id !== "beaver" || !/^(gnaw|chew|crack)$/.test(boss.mode)) return -1;
  return nearestTree(boss.pos.x, boss.pos.z, level);
}
export function nearestTree(x: number, z: number, level: Level): number {
  const { center } = level.arena!, turn = (Math.PI - Math.atan2(x - center.x, z - center.z)) / (Math.PI * 2);
  return Math.floor(turn * TREES) % TREES;
}
