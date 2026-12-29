import { encoreCourse } from './course.ts'

/** Garden. A puff of pollen in one lane unfolds the flower ahead of it. */
export const bloom = {
  // The first flower bows by itself. Then choose between its two neighbours.
  bloom1: encoreCourse('bloom', 1, [4.85, 5.1], 3.5, `
    3 @3 . ..B.. 3 24 . U! 24 . D 3 24 . B.B.B
    24 @24 . U 24 F 3 3 D 24 . U 3 2 . .BB..
    F14 C4 35 @35 . D 24 3 . U 3 24 . D 3 234 3`),
  // Left bud, right bud. The far flower has a crown behind it.
  bloom2: encoreCourse('bloom', 2, [4.95, 5.25], 3.6, `
    3 24 2 ..B..! 12 @2 . D 2 3 . U.U.U 4 @4 . D 4 35 . B.B.B
    2 F 3 24 U 3 2 . D 2 @12 . BB.UU 12 C1 24 . D..DD
    F4 35 . U 35 @45 . DD.BB 45 4 . ..U.. 24 3 D 3 24 3`),
  // Weave between pairs. Open a route instead of doubling back.
  bloom3: encoreCourse('bloom', 3, [5, 5.35], 3.5, `
    3 24 4 .BB..! 4 2 . D 2 . U.U.U 24 @24 . .B.B. 24 3 . D
    3 F 4 3 U 24 @3 . UUBUU 3 C3 24 . ...DD 4 5 . B.B.B
    F35 @35 . D 3 2 . U 12 @12 . D 13 24 . UUU.. 3 24 3`),
  // Double garden. Find the two outside flowers, then the one in the centre.
  bloom4: encoreCourse('bloom', 4, [5.1, 5.45], 3.4, `
    3 24 4 B.B.B! 24 . U 12 @15 . BDDDB 15 24 . U 3 15 . D.D.D
    3 F 24 @24 . UB.BU 24 4 . D 35 @35 . DDB.B 35 C5 4 . U
    3 F 3 24 D 3 @3 . ..B.. 3 24 . U..UU 4 . D.D.D 3 234 24`),
}

/** Bandstand. Leave a leap or a slide in the drum. It plays it back in
 * the same lane. Stepping away lets the next drum play something else. */
export const honey = {
  // Listen and repeat in pairs.
  honey1: encoreCourse('honey', 1, [5.05, 5.35], 3.8, `
    3 24 4 ..B..! 24 . U+ 24 . U 3 4 . D+ 4 3 . D
    3 F 24 2 B.B.B 2 3 U.U.U 3 24 . D 2 C2 . .B.B.
    F3 24 . D+ 3 . D 24 . U+ 24 2 . U 3 24 3`),
  // Call and answer. Stay for the echo or cross over for the other sound.
  honey2: encoreCourse('honey', 2, [5.15, 5.45], 3.5, `
    3 24 2 B.B.B! 2 . D+ 2 . DDUUU 2 3 . U..UU 3 4 . D
    24 F 3 4 U+ 4 . DDUUU 35 4 . .BB.. 45 C4 24 . D.D.D
    F3 24 . U 12 . D+ 12 2 . D 24 . U 3 24 3`),
  // A long roll. Each beat starts the next one.
  honey3: encoreCourse('honey', 3, [5.2, 5.6], 3.6, `
    3 24 2 ..B..! 24 . U+ 24 . U+ 24 . U 3 24 . D!
    3 F 2 3 .B.B. 3 2 . U.U.U 2 3 D+ 3 C3 . D+ 3 . D
    F24 3 . U 24 . B.B.B 24 4 . D 3 24 . U.U.U 3 234 3`),
  // Alternating solos and duets. The crown is on the quiet side.
  honey4: encoreCourse('honey', 4, [5.25, 5.65], 3.5, `
    3 24 4 ..BB.! 3 . D! 24 . U+ 4 . DDDUU 4 . D.D.D 3 24 . ..U..
    2 F 24 3 B.B.B 2 . D+ 2 3 . DD.UU 2 C2 4 . UU...
    3 F 3 24 DD..D 3 . U+ 3 2 U+ 3 . U 3 24 . .D.D. 3 234 3`),
}
