import { encoreCourse } from './course.ts'

/** Bakery. Stay on the belt for a free step sideways. A leap skips it. */
export const ember = {
  // Belt delivery. It shows both directions before the first fork.
  ember1: encoreCourse('ember', 1, [5.5, 5.95], 3.5, `
    3 >3 4 4 ..B.. 4 <4 3 . U! 3 . D 24 4 . B.B.B
    24 F 24 2 U 2 >24 35 . D 3 4 . .U.U. 3 2 . D
    F3 >3 4 C4 . U 3 . D 4 <24 13 . U 3 . D 3 24 3`),
  // Ride the belt to an outside gap and jump over the inward one.
  ember2: encoreCourse('ember', 2, [5.65, 6.1], 3.4, `
    3 24 2 B.B.B! 2 <24 15 . .BB.. 15 . U 3 . D 24 2 . .U.U.
    3 F 3 >34 45 . D 4 <45 45 . ..U.. 4 C5 35 . D 3 24 . U.U.U
    F24 <24 13 . .B.B. 3 . D 3 >3 4 . U 24 3 . .D.D. 3 . U..U. 3 24 3`),
  // Sort the biscuits. Each belt delivers to a different height.
  ember3: encoreCourse('ember', 3, [5.7, 6.2], 3.4, `
    3 24 4 ..B..! 4 <24 13 . UUDDD 2 3 . DD..D 24 3 UU..U 3 >34 45 . DDDUU
    3 F 3 2 .D..D 24 3 U 3 <34 23 . B.B.B 2 C2 24 . D
    F3 >23 34 . UUDDD 4 3 . U.U.U 24 3 .D.D. 3 <3 2 . U 24 . D 3 24 3`),
  // Follow the moving line. Stay aboard to reach the crown on the last tray.
  ember4: encoreCourse('ember', 4, [5.9, 6.4], 3.4, `
    3 24 2 B.B.B! 2 >24 35 . U! 3 >34 45 . D 4 . U..U. 3 24 D
    3 F 24 4 ..U.. 4 <45 34 . D..D. 3 <34 23 . .U.U. 2 <23 12 C1 . D
    3 F 24 3 U.U.U 3 . D 3 >3 4 . B.B.B 4 . .U.U. 4 3 . D 3 24 3`),
}
