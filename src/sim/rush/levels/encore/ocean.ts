import { encoreCourse } from './course.ts'

/** Sky Fair. Take the balloon, steer among high treats. Down drops it early. */
export const lantern = {
  // First a free ride. Then find one on either side.
  lantern1: encoreCourse('lantern', 1, [5.5, 5.9], 3.5, `
    3 @3 A3 A3 U 24 3 . D 24 4 . B.B.B! 24 @24 A24 A3 U 3 . D
    3 F 3 2 U 3 . D 4 35 . U 35 C5 . .B.B.
    F3 @13 A13 A3 U 3 . D 3 24 . U 3 2 . D 24 3 234`),
  // Let go early to slide under the high lanterns.
  lantern2: encoreCourse('lantern', 2, [5.6, 6.05], 3.4, `
    3 24 2 ..B..! 2 @24 A24 A3 D 3 . U 4 35 . D.D.D 4 @4 A4 A3 U
    3 F 3 2 D 13 2 . U 3 @13 A13 A3 D 35 C3 4 B.B.B
    F24 3 . U 4 24 . D 3 @35 A35 A3 D 3 . U 3 24 . D 3 24 3`),
  // Choose the longer trip over the stalls or duck under the outer ones.
  lantern3: encoreCourse('lantern', 3, [5.7, 6.1], 3.4, `
    3 24 4 .BB..! 4 @4 A4 A3 A3 DUUUD 3 . D 4 . ..U.. 3 2 . D
    3 F 3 24 U.U.U 3 24 . B.B.B 24 @24 A24 A15 A15 UDDDU 15 C1 . U
    F3 24 . D 3 @3 A3 A24 A24 DUDUD 3 . UU.UU 24 3 .D.D. 2 3 . U 3 24 3`),
  // Climb along the diagonal archways and change sides on the way down.
  lantern4: encoreCourse('lantern', 4, [5.85, 6.35], 3.4, `
    3 24 2 ..B..! 24 . U 24 @2 A2 A3 A4 DDDUU 4 3 . D 3 24 ..U..
    3 F 3 24 D 4 @4 A4 A3 A2 UUDDD 2 C2 13 . B.B.B 2 24 . U.U.U
    3 F 3 4 D.D.D 4 3 U 3 @24 A24 A3 A3 D 3 . UU.UU 3 24 . D 3 24 3`),
}

/** Star Rail. Switch rails with up or down inside the magnets. The current
 * height holds even when changing lanes. Outside them gravity comes back. */
export const comet = {
  // Single high and low crossings with ordinary swings in between.
  comet1: encoreCourse('comet', 1, [5.6, 6.05], 3.5, `
    3 @3 A3 A3 U! 24 3 . .D.D. 3 24 . ..B.. 24 @24 . . D 3 . U
    3 F 3 24 D 2 3 . .U.U. 3 24 . B.B.B 24 C4 3 . D
    F4 @24 A24 A3 U 3 . D 3 . U 3 @3 . . D 3 24 . U.U.U 3 24 3`),
  // Pick a high or a low ticket. Both sides lead to the same turn.
  comet2: encoreCourse('comet', 2, [5.7, 6.15], 3.5, `
    3 24 2 B.B.B! 24 @24 A2 A2 UUBDD 24 . D 3 . ..U.. 3 24 . D
    3 F 24 @24 A4 A4 DDBUU 4 . U..U. 4 3 . .D.D. 24 C2 4 . B.B.B
    F24 @24 A2 A2 UUDDD 3 . D 3 . U.U.U 3 . D 3 4 . .U.U. 3 24 3`),
  // Ride above the track, change lanes to follow a travelling string of fruit.
  comet3: encoreCourse('comet', 3, [5.85, 6.3], 3.4, `
    3 24 4 ..B..! 24 @24 A24 A3 A4 U 3 . D 4 3 . U.U.U 24 3 . D
    3 F 3 2 ..U.. 4 @4 A4 A3 A2 UUBDD 2 C2 3 . D 4 35 . B.B.B
    F24 @24 A24 A3 A24 U 3 . D 24 . U..UU 3 2 D.D.D 24 3 . U 3 24 3`),
  // Thread a pair of magnet tunnels in each direction, then one long descent.
  comet4: encoreCourse('comet', 4, [5.9, 6.4], 3.5, `
    3 24 4 B.B.B! 4 @24 A4 A3 U 24 @24 . . D 3 4 . .U.U. 24 3 D
    3 F 24 3 U.U.U 24 @24 . . D 3 @3 A3 A24 A24 DUDUD 24 C4 3 . .D.D.
    3 F 24 3 U 3 . D..D. 3 @3 A3 A24 A15 A15 D 3 . UU..U 3 . D 3 24 3`),
}
