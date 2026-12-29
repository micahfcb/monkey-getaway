import { encoreCourse } from './course.ts'

/** The monkey kart races alongside another driver. Drive through a
 * chevron strip to overtake and make up ground on a friend. */
export const turbo = {
  turbo1: encoreCourse('turbo', 1, [5.1, 5.45], 3.6, `
    3 @3 3 3 24 ..B..! 4 3 . U! 3 24 . D
    F3 24 @24 24 24 24 B.B.B 24 . D! 24 . U 3 4 . D 35 C5
    F4 3 @3 3 3 3 .B.B. 3 . U 24 . D 3 . U 3 . D.D.D 24 3 3`),
  turbo2: encoreCourse('turbo', 2, [5.2, 5.55], 3.6, `
    3 24 2 ..B..! 2 @2 2 1 2 B.B.B 2 3 . D! 3 . U
    F24 4 @4 4 5 4 .BB.. 4 3 . U 3 2 . D 2 C2 24 . U
    F3 24 . B.B.B 24 @24 24 3 3 D 3 . U 24 . D! 3 . U 24 3 3`),
  turbo3: encoreCourse('turbo', 3, [5.25, 5.7], 3.65, `
    3 24 4 B.B.B! 4 3 . D! 3 @3 24 15 24 ..B.. 24 . U! 3 . D
    F24 @24 15 15 24 B.B.B 24 . D 2 . U 3 4 C4 . D.D.D
    F3 2 @2 2 3 3 .B.B. 3 . U 24 . D 24 3 . U 4 24 3`),
  turbo4: encoreCourse('turbo', 4, [5.35, 5.8], 3.6, `
    3 24 2 ..B..! 2 @2 2 3 4 B.B.B 4 . D! 4 @4 4 3 2 U 2 . D
    F3 24 . U 24 . D! 4 @24 15 15 24 ..B.. 24 C2 2 . U
    F3 4 . D 4 3 @3 24 15 24 B.B.B 24 . U 24 . D 3 24 3`),
}

/** Gravity turns every time he changes lanes. Follow the floating
 * fruit from floor to ceiling, or jump and duck as usual. */
export const dream = {
  dream1: encoreCourse('dream', 1, [5.3, 5.7], 3.45, `
    3 ^3 A3 A3 U 3 24 . ..B..! 24 4 . D! 3 . U 24 3 . D
    F3 24 ^24 A24 V3 D 3 . U 24 2 . B.B.B 24 . D 4 C4
    F3 ^3 A3 V24 D 3 . U! 2 24 . D 3 . U 24 3 . D 3 24 3`),
  dream2: encoreCourse('dream', 2, [5.4, 5.8], 3.45, `
    3 24 2 B.B.B! 2 v2 V2 A3 U 3 . D 3 24 . U 24 3 . D.D.D
    F3 ^3 A3 V24 A15 U 3 . D 2 3 . .B.B. 3 C3 24 . U
    F3 4 v4 V4 A3 V2 D 2 3 . U 4 3 . D 3 . U 3 24 . D.D.D 3 24 3`),
  dream3: encoreCourse('dream', 3, [5.55, 5.95], 3.4, `
    3 24 4 ..B..! 4 ^4 A4 V3 A2 DUDUD 24 . U! 3 . D 24 . B.B.B
    F24 v24 V24 A3 U 3 . D 24 . U 3 ^3 A3 V24 D 24 C4
    F4 3 . D! 2 . U 24 v24 V24 A15 UDUDU 24 . D 3 . U 3 24 3`),
  dream4: encoreCourse('dream', 4, [5.65, 6.1], 3.5, `
    3 24 2 B.B.B! 2 v2 V2 A3 V4 UDUDU 4 3 . U! 4 . D 4 ^4 A4 V3 D
    F3 24 . U 24 3 . D! 3 ^3 A3 V24 A15 V24 UDUDU 24 C2 3 . ..B..
    F4 3 . D 24 3 v3 V3 A24 V15 A24 DUDUD 24 . U 3 . D 3 24 3`),
}
