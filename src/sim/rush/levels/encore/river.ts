import { encoreCourse } from './course.ts'

/** Clockwork. Wind a clock and everything ahead slows until the next tooth. */
export const silk = {
  // Slow pendulums on the centre line, then in the gaps.
  silk1: encoreCourse('silk', 1, [5.45, 5.8], 3.4, `
    3 @3 . U! 3 . D 3 24 . B.B.B 24 @24 . D 3 . UU.UU
    2 F 3 4 D 4 @4 . U 24 . .DDD. 3 2 C2 .B.B.
    F13 24 . U 3 @3 . D 3 2 . UU.UU 24 3 D 3 24 3`),
  // Swing left for a clock, right for a crown.
  silk2: encoreCourse('silk', 2, [5.6, 6], 3.4, `
    3 2 24 ..B..! 12 @12 . U 3 . .DD.. 24 2 . U.U.U 24 @12 . B.B.B
    2 F 24 4 D 4 . .U.U. 24 @2 . DD.UU 4 C4 3 D 3 24 . UU..U
    F24 @24 . D 3 2 . B.B.B 3 4 . U..U. 24 . D 3 24 3`),
  // Race the gears in pairs. Only the first of each pair winds down.
  silk3: encoreCourse('silk', 3, [5.65, 6.1], 3.5, `
    3 24 2 .BB..! 4 @4 . D 3 U.U.U 4 5 . B.B.B 24 @24 . U 24 D
    3 F 2 3 U 13 . ..D.. 4 35 @35 . .B.B. 35 C5 24 U
    F4 24 @24 . D 3 U 24 3 . D.D.D 3 @3 . U 3 .D.D. 3 24 3`),
  // Choose the clock for a split requiring opposite moves.
  silk4: encoreCourse('silk', 4, [5.8, 6.25], 3.4, `
    3 24 2 B.B.B! 24 @24 . DDBUU 4 . D.D.D 24 3 U 24 . D
    3 F 3 @3 . UUDUU 3 . D..DD 24 35 . B.B.B 24 @24 . UUBDD 24 C4 3 UU..U
    3 F 24 3 D 3 4 . U 4 @4 . DDDUU 2 . DD... 24 3 U 3 24 3`),
}

/** Crystal. A lateral swipe through a line of small facets sends a crack
 * running ahead. All the large crystals of that row crumble together. */
export const frost = {
  // Cross the first seam just behind the opening fork.
  frost1: encoreCourse('frost', 1, [5.4, 5.8], 3.4, `
    3 3 24 ..B..! @24 24 U! 24 3 . D! 24 2 . U 3 @3 . B.B.B
    2 F 24 3 .D..D 3 . U 24 4 . D.D.D 4 35 @5 . U 35 C5 4
    F24 . D 2 13 . .B.B. 24 @2 . U 24 . D 3 . U 3 24 3`),
  // Veins alternate left and right. Slip through or break the lot.
  frost2: encoreCourse('frost', 2, [5.55, 5.95], 3.4, `
    3 3 24 B.B.B! 2 . D 2 @34 . U! 4 35 . D.D.D 4 @23 . BB.UU
    3 F 24 3 U..U. 3 . D 4 @345 . U 35 C4 . .BB.. 14 . .D.D.
    F4 @123 . U 13 3 . D 3 24 . U 4 @345 . D 24 3 U.U.U 3 24 3`),
  // Staircases of ice. Cut from the centre to either side twice.
  frost3: encoreCourse('frost', 3, [5.65, 6.1], 3.5, `
    3 24 2 ..B..! 24 . U 3 @24 . ..D.. 24 15 . B.B.B 24 . D
    3 F 3 24 U.U.U 3 @24 . B.B.B 24 @15 . U 15 C1 3 . D
    F4 35 . U 4 @234 . D 3 @24 . U 24 3 . D 3 24 UU..U 3 24 3`),
  // Fracture a whole curtain to reach its crown.
  frost4: encoreCourse('frost', 4, [5.8, 6.3], 3.5, `
    3 24 4 B.B.B! 24 @12345 . D! 24 3 . U.U.U 3 24 D 3 4 . ..U..
    3 F 3 24 .D.D. 3 @24 . UUBUU 24 3 . B.B.B 24 @3 . DDBDD 3 C3 3 UU..U
    3 F 3 2 D 24 3 U.U.U 4 @12345 . D 3 2 . U..UU 24 3 . D 3 24 3`),
}
