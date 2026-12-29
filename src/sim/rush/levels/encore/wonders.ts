import { encoreCourse } from './course.ts'

/** A candle lights a secret passage in the mirror lane. Follow the
 * hidden bananas that appear through the bookcase when it turns. */
export const ghost = {
  ghost1: encoreCourse('ghost', 1, [5.25, 5.7], 3.5, `
    3 @3 . . ..B.. 3 24 . U! 24 . D 3 24 . B.B.B 2 3 . U
    F3 @3 . . B.B.B 3 4 . D 4 3 . U 3 . D 2 C2
    F24 @24 . . .B.B. 24 . U 3 24 . D 3 . U 3 2 . D 24 3 3`),
  ghost2: encoreCourse('ghost', 2, [5.4, 5.8], 3.5, `
    3 24 2 ..B..! 2 @2 . . . .B.B. 24 . D 24 3 . U 3 24 . D.D.D
    F24 4 @4 . . . .B.B. 2 . U 3 . D 3 24 . U.U.U 4 C4 3 B.B.B
    F3 2 . D 2 3 . U 3 @3 . . ..BB. 3 . D 3 . U 24 3 3`),
  ghost3: encoreCourse('ghost', 3, [5.5, 5.95], 3.4, `
    3 24 4 B.B.B! 4 . U! 24 @24 . . . .B.B. 3 . D 4 3 . U 3 . D
    F3 24 . U 24 4 . D 3 @3 . . DDBDD 3 C3 24 . B.B.B
    F24 @24 . . . UB.BU 3 . D 3 24 . U 3 . U 24 3 3`),
  ghost4: encoreCourse('ghost', 4, [5.55, 6.1], 3.45, `
    3 24 2 ..B..! 2 . D! 3 @3 . . UUBUU 3 . U 24 . D 4 35 . .U.U.
    F4 @4 . . . .B.B. 2 . U 3 24 . D 3 @2 . . . DB.BD 4 C4
    F24 3 . U 3 4 . D 3 @3 . . B.B.B 3 . U 24 . D 3 24 3`),
}

/** Currents. A rising bubble stream carries a swimmer up, a whirlpool
 * carries them down. A stroke against the flow lets you swim out. */
export const whale = {
  whale1: encoreCourse('whale', 1, [5.35, 5.8], 3.5, `
    3 ^3 A3 A3 U 3 24 . ..B..! 24 . D 24 3 . U 3 24 . D
    F3 24 v24 V24 V24 D 24 . U 4 3 . B.B.B 24 . D 2 C2
    F24 ^24 A24 A3 U 3 . D 3 2 . U 3 24 . D 3 . U.U.U 24 3 3`),
  whale2: encoreCourse('whale', 2, [5.45, 5.9], 3.4, `
    3 24 2 B.B.B! 24 v24 V24 V3 D 3 . U 3 24 . D 3 . U
    F3 ^3 A3 A24 A15 U...U 15 . D 24 . U 3 24 . .B.B. 3 C3
    F3 24 . D 24 ^24 A24 A3 U 3 . D 4 v4 V4 V3 D.D.D 3 . U 3 24 3`),
  whale3: encoreCourse('whale', 3, [5.55, 6], 3.45, `
    3 24 4 ..B..! 4 . U 4 v4 V4 V3 V2 DDUUU 2 3 . D 3 . U 2 24 . .D.D.
    F3 2 ^2 A2 A3 A4 DDDUU 4 . U 3 2 . D 24 4 C4 . B.B.B
    F3 24 . U 24 3 . D 3 v3 V3 V24 V15 D...D 24 . U 3 . D 3 24 3`),
  whale4: encoreCourse('whale', 4, [5.65, 6.1], 3.5, `
    3 24 2 ..B..! 2 ^2 A2 A2 UUDDD 2 . D 4 v4 V4 V4 UUUDD 4 . U
    F24 3 . D 3 . U 24 ^24 A24 A3 A3 U 3 C3 24 . B.B.B 24 . D
    F3 24 . U 3 . D 24 v24 V24 V15 V15 DUUUD 24 . U 24 . D 3 . U 24 3 3`),
}
