import { encoreCourse } from './course.ts'

/** Jelly. The mat squashes, then gives one big bounce every two rows.
 * A down swipe pops it. The last stretch strings the jumps together. */
export const candy = {
  candy1: encoreCourse('candy', 1, [5.4, 5.85], 3.5, `
    3 @3 A3 3 U 3 24 . B.B.B! 24 2 . D 2 24 . U 24 3 . D
    F3 24 @24 A24 24 U.U.U 24 . U 3 2 . D 24 . .B.B. 3 C3
    F3 @3 A3 3 A3 3 U 3 . D 3 24 . U 4 . D 3 24 3`),
  candy2: encoreCourse('candy', 2, [5.5, 5.9], 3.45, `
    3 24 2 ..B..! 24 @24 A24 3 U 4 . D 3 . U 24 2 . D.D.D
    F24 2 @2 A2 1 A1 2 UU.UU 24 3 . D 3 . U 24 4 C4 . B.B.B
    F4 3 . D 4 @4 A4 5 A5 4 ...UU 4 24 . D 3 . U 3 . D 3 24 3`),
  candy3: encoreCourse('candy', 3, [5.6, 6.05], 3.45, `
    3 24 4 ..B..! 4 . U 3 @3 A3 24 UUU.. 24 . D 3 . U 24 4 . .D.D.
    F3 24 @24 A24 3 D 24 . U 24 3 . B.B.B 24 @24 A24 15 U...U 15 C5
    F4 3 . D 24 2 . U 2 @2 A2 3 A4 4 U 3 . D 24 . U.U.U 3 24 3`),
  candy4: encoreCourse('candy', 4, [5.7, 6.15], 3.4, `
    3 24 2 B.B.B! 2 @2 A2 3 A4 5 ...UU 4 . D 3 . U 24 @24 A24 3 D
    F3 4 . U.U.U 24 3 . D 3 @3 A24 15 A15 24 U 24 C2 2 . D.D.D
    F3 24 . U 3 . D 4 @4 A4 3 A2 1 UU... 24 . D 3 2 . U 3 24 3`),
}

/** Wind funnels rise in a spiral and carry you over to the line of
 * fruit. Steering takes over at once. The taller funnels cross two lanes. */
export const storm = {
  storm1: encoreCourse('storm', 1, [5.1, 5.45], 3.5, `
    3 >3 A4 A4 ..B.. 4 3 . D! 3 24 . U! 24 3 . D
    F3 4 <4 A3 A3 .B.B. 3 24 . D 24 2 . U 24 4 C4 . B.B.B
    F24 2 >2 A3 A3 U 3 . D 3 4 . U 24 . D 3 . U 24 3 3`),
  storm2: encoreCourse('storm', 2, [5.2, 5.55], 3.5, `
    3 24 4 ..B..! 4 <4 A3 A3 U 24 . D 2 3 . U 24 3 . .D.D.
    F3 >3 A4 A4 A5 U 35 . D 24 4 . B.B.B 4 C4 3 . U
    F3 24 . D 24 <24 A13 A13 .B.B. 3 . U 2 . D 3 24 . U 3 . D 3 3 3`),
  storm3: encoreCourse('storm', 3, [5.25, 5.6], 3.55, `
    3 24 2 B.B.B! 2 . U 24 >24 A35 A35 .U.U. 3 . D! 3 24 . U
    F3 <3 A2 A2 A1 .B.B. 13 . D 24 . U 24 2 C2 . B.B.B
    F24 >2 A3 A3 A4 U 24 4 . D 4 <4 A3 A3 U.U.U 3 . D 3 . U 3 24 3`),
  storm4: encoreCourse('storm', 4, [5.35, 5.8], 3.45, `
    3 24 2 ..B..! 2 >2 A3 A3 A4 B.B.B 4 . D! 3 24 . U 4 <4 A3 A3 U
    F3 24 . D 2 3 . U 3 >3 A4 A4 A5 .B.B. 5 C5 4 . D
    F4 . U! 24 . D 3 <3 A2 A2 A1 U 24 . D 3 24 . U 3 24 3`),
}

/** Winding a magnetic switch repels gates of the same polarity, every
 * second lane. Try crossing the workshop to find another matching gate. */
export const robot = {
  robot1: encoreCourse('robot', 1, [5.25, 5.7], 3.5, `
    3 @3 3 B.B.B 3 24 . U! 24 3 . D 3 2 . ..B.. 24 . U
    F24 @24 24 .B.B. 24 3 . D 3 24 . U 3 24 . D 24 C2
    F3 @3 3 15 B.B.B 3 . U 24 3 . D 24 . U 3 24 3`),
  robot2: encoreCourse('robot', 2, [5.35, 5.8], 3.45, `
    3 24 4 ..B..! 4 @4 4 2 UB.BU 2 3 . D! 3 . U 4 3 . D
    F24 3 @3 13 1 B.B.B 1 24 . U! 3 4 . D 4 35 C5 . .B.B.
    F3 24 . U 3 4 . D 3 @34 34 34 ..BB. 24 . U 3 . D 3 24 3`),
  robot3: encoreCourse('robot', 3, [5.45, 5.95], 3.45, `
    3 24 2 B.B.B! 2 3 . U 3 @23 23 23 .BB.. 24 . D! 3 4 . U
    F3 24 @24 24 .B.B. 3 24 . D 24 3 . U 3 @3 3 5 UUBUB 5 C5
    F4 3 . D 4 . U! 3 @34 34 34 ..BB. 24 . U 4 3 . D.D.D 3 24 3`),
  robot4: encoreCourse('robot', 4, [5.6, 6.05], 3.55, `
    3 24 4 ..B..! 4 @4 4 2 DB.BD 2 3 . U! 24 . D 3 24 . U.U.U
    F3 @3 15 15 B.B.B 24 . U 3 @23 23 23 .BB.. 2 C2 3 . D
    F24 4 . U 3 . D! 4 @34 34 34 ..BB. 3 . U 24 . D 3 . U 3 24 3`),
}
