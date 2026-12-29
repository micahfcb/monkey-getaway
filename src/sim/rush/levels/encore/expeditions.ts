import { encoreCourse } from './course.ts'

/** Stampede. Mount the green runner. Its herd tramples low fences on
 * contact. A double trail of fruit shows where to catch the next herd. */
export const dino = {
  dino1: encoreCourse('dino', 1, [5, 5.4], 3.5, `
    3 @3 3 3 U 24 . ..B..! 4 3 . D! 24 . U 24 3
    F3 24 @24 24 15 UU.UU 3 . U 24 . B.B.B 24 3 . D 35 C5
    F4 3 @35 35 24 3 U 3 . D 3 . .B.B. 24 . U 3 . D 3 24 3`),
  dino2: encoreCourse('dino', 2, [5.15, 5.55], 3.5, `
    3 24 4 B.B.B! 4 @4 4 3 2 .UUU. 2 . D 4 . U 4 3
    F24 2 @2 2 3 4 U 24 . D 3 24 . ..B.. 4 C4 . U!
    F24 4 . .D.D. 24 @24 24 15 24 UU.UU 3 . D 24 . U 3 . D 3 24 3`),
  dino3: encoreCourse('dino', 3, [5.35, 5.7], 3.4, `
    3 24 2 ..B..! 2 . D! 2 @12 12 2 3 U 24 2 . U.U.U 3 . D
    F3 24 . U 4 @45 45 35 24 3 U.U.U 3 24 . D 4 C4 . .BB..
    F4 2 . D 2 3 . U 3 @3 24 15 15 U...U 24 . B.B.B 24 . D 3 24 3`),
  dino4: encoreCourse('dino', 4, [5.4, 5.8], 3.5, `
    3 24 4 ..B..! 4 @4 3 2 UU... 3 . D 24 . U! 24 @24 35 45 ...UU
    F4 3 . D! 24 3 . U 24 2 . B.B.B 2 @2 12 1 UU.UU 1 C1
    F3 24 . U 3 @24 24 3 24 3 U 24 . D 3 24 . U 24 . D! 3 24 3`),
}

/** Pirate swings. Ride a hull up to the crow's nest, then back down
 * under a row of booms. An ordinary leap is still available on deck. */
export const pirate = {
  pirate1: encoreCourse('pirate', 1, [5.15, 5.6], 3.5, `
    3 @3 A3 . D 3 24 . ..B..! 2 . U 2 3 . D 3 . U
    F3 24 @24 A24 . .D.D. 24 2 . B.B.B 24 . U 24 4 . D 35 C5
    F4 @4 A4 . D 3 2 . U 2 . D 3 24 . U.U.U 3 . D 24 3 3`),
  pirate2: encoreCourse('pirate', 2, [5.3, 5.7], 3.55, `
    3 24 . ..B..! 2 @2 A2 . D 2 3 . U 24 4 . D 4 3 . U.U.U
    F3 2 . D 3 @24 A24 A3 . D.D.D 3 24 . U 24 2 C2 . B.B.B
    F3 @3 A3 . D 3 . U 24 4 . D 24 @24 A24 . DD.DD 24 . U 3 3 3`),
  pirate3: encoreCourse('pirate', 3, [5.4, 5.85], 3.4, `
    3 24 4 B.B.B! 4 . U 3 24 . D 24 @24 A24 A15 . D...D 15 3 . U
    F3 4 . D 4 @4 A4 A3 . ..D.. 3 . U 24 3 . .D.D. 3 C3 2 ..B..
    F2 24 . D 2 @2 A2 A3 . D 3 . U 4 3 . UUU.. 4 . D 3 24 3`),
  pirate4: encoreCourse('pirate', 4, [5.5, 6], 3.5, `
    3 24 2 ..B..! 2 @12 A2 A3 . D 3 . U 4 @45 A4 A3 . .DDD. 3 . U.U.U
    F3 24 . B.B.B 24 3 . D 3 . U 3 @3 A24 A15 . D...D 15 C1 . U
    F3 24 . D 2 13 . U.U.U 3 @13 A13 A24 . D 24 . U 3 24 3`),
}

/** The weight of a landing sinks a temple, block by block, starting
 * at its golden switch. A leap over the switch leaves it standing. */
export const egypt = {
  egypt1: encoreCourse('egypt', 1, [5.4, 5.8], 3.5, `
    3 @3 3 3 .BB.. 24 2 . U! 3 . D 3 24 . ..B.. 24 3 . U
    F3 24 @24 24 3 B.B.B 3 . D 24 . U 24 3 . D 24 C4
    F24 4 . U 3 @3 24 24 .B.B. 24 . D 3 . U 3 2 . D.D.D 3 24 3`),
  egypt2: encoreCourse('egypt', 2, [5.45, 5.95], 3.4, `
    3 24 4 ..B..! 4 @4 4 3 ..BB. 3 . D! 24 . U 24 2 . D
    F3 24 . B.B.B 24 @24 24 3 .BB.. 3 . U 24 4 . D 35 C5 4 . U
    F3 2 @12 2 3 .BB.. 3 . D 3 . U 24 4 . D..DD 3 . U 24 3 3`),
  egypt3: encoreCourse('egypt', 3, [5.55, 6], 3.45, `
    3 24 2 B.B.B! 2 . U 2 @2 2 1 B.BUU 24 . D! 3 24 . U 3 . D
    F3 4 @4 4 5 DD.B. 4 . U 24 3 . D 3 C3 24 ..B..
    F24 3 @3 3 24 UB.BU 24 . D 3 4 . U 4 @45 4 3 .BB.. 3 . D 3 3 3`),
  egypt4: encoreCourse('egypt', 4, [5.65, 6.15], 3.55, `
    3 24 4 ..B..! 4 3 . D 3 @3 24 3 UUBUU 3 . U 3 4 . D.D.D 3 24 . B.B.B
    F24 4 @24 35 35 .B.B. 3 . U 2 @2 2 3 4 .BB.. 4 C4 . D
    F4 3 . U 24 . D 3 @3 3 24 3 .BB.. 3 . D 3 24 . U 24 . D 3 24 3`),
}
