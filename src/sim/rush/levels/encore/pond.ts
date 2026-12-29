import { encoreCourse } from './course.ts'

/** Bloom follows bright flower beds between a pair of lily-pad flights. */
export const bloom = {
  bloom1: encoreCourse('bloom', 1, {
    speed: [4.85, 5.14], chase: 2.6, parts: [
      ['clearing', '#...#:..o.. #...#:.o.o. #...#:...o. #.w.#:.o.o.:! 24 4 ttttt:uuuuu 3 .'],
      ['dense', 'rrrrr:ddddd 24 . .ww..:o..oo 4 . hhhhh:uuuuu 35 F'],
      ['clearing', '3 24 ^^^^^:.A.A. .....:.C... . . . 135'],
      ['trunk', 'b.b.b:.o.o. 4 45 jJJjj:uuuuu 3 . NNNNN:ddddd 2 3'],
      ['roots', 'tt.tt:..o.. 3 . bbbbb:ddddd 3 234 234'],
    ],
  }),
  bloom2: encoreCourse('bloom', 2, {
    speed: [4.79, 5.08], chase: 4.6, parts: [
      ['clearing', '24 4 4 ..h..:oo.oo:! 3 . bbbbb:ddddd 3 .'],
      ['trunk', 'ttttt:uuuuu 24 2 w..ww:.oo.. 2 3 MMMMM:ddddd 234 F'],
      ['clearing', '5 4 .....:....C ^^^^^:A...A . . . . 135'],
      ['dense', 'rrrrr:ddddd 3 . jjJJj:uuuuu 24 4 ..ww.:oo..o 15 F'],
      ['roots', 'oOoOo:ddddd 4 . hhhhh:uuuuu 3 234 234'],
    ],
  }),
  bloom3: encoreCourse('bloom', 3, {
    speed: [4.73, 5.01], chase: 3, parts: [
      ['clearing', '3 2 13 t.t.t:.o.o. 2 . b.b.b:dodod 24 .'],
      ['tunnel', 'hhhhh:uuuuu 3 4 .w.w.:o.o.o 3 . rrrrr:ddddd 24 F'],
      ['clearing', '4 5 ^^^^^:..A.A .....:...C. . . . 35'],
      ['trunk', 'jJjJj:uuuuu 35 . ..w..:.o.o. 24 . NNNNN:ddddd 24 F'],
      ['dense', 'ttttt:uuuuu 2 . bbb.b:...o. 4 35 MMMMM:ddddd 3 234 234'],
    ],
  }),
  bloom4: encoreCourse('bloom', 4, {
    speed: [4.98, 5.26], chase: 4.6, parts: [
      ['clearing', '3 3 24 ..w..:.o.o.:! 2 . rrrrr:ddddd 3 .'],
      ['dense', 'jjjjj:uuuuu 24 . oOoOo:ddddd 24 135 w.w.w:.o.o. 2 F'],
      ['clearing', '3 15 ^^^^^:A...A .....:C.... . . . 25'],
      ['roots', 'bb.bb:..o.. 3 . MMMMM:ddddd 24 15 ttttt:uuuuu 34 F'],
      ['trunk', 'r.r.r:dodod 4 . hhhhh:uuuuu 3 . NNNNN:ddddd 3 234 234'],
    ],
  }),
}

/** Honey has low flying hay, quiet pools, and choices around the rolling bales. */
export const honey = {
  honey1: encoreCourse('honey', 1, {
    speed: [4.85, 5.24], chase: 4.6, parts: [
      ['clearing', '3 24 4 h.h..:.o.oo 3 . hhhhh:uuuuu 3 .'],
      ['roots', 'bbbbb:ddddd 35 .....:...C. . HHH..:...oo 4 3 . F'],
      ['trunk', 'jJ.Jj:uuouu 35 . .b.b.:o.o.o 3 . ttttt:uuuuu 3 F'],
      ['clearing', '24 2 . ..HHH:oo... 2 3 4 .'],
      ['dense', 'MMMMM:ddddd 3 . hhhhh:uuuuu 3 . rrrrr:ddddd 24 234 234'],
    ],
  }),
  honey2: encoreCourse('honey', 2, {
    speed: [5.04, 5.34], chase: 2.5, parts: [
      ['clearing', '3 2 12 w.w.w:.o.o.:! 2 . rrrrr:ddddd 2 .'],
      ['trunk', 'hhhhh:uuuuu 35 45 4 HH..H:..oo. 34 3 2 F'],
      ['roots', 'oOoOo:ddddd 24 . -...-:o...o 3 . jjJJj:uuuuu 24 F'],
      ['clearing', '3 24 ^^^^^:.A.A. .....:.C... . . . 4'],
      ['dense', 'b.bb.:.o..o 24 . NNNNN:ddddd 3 . ttttt:uuuuu 24 234 234'],
    ],
  }),
  honey3: encoreCourse('honey', 3, {
    speed: [4.73, 5.1], chase: 4.6, parts: [
      ['clearing', '3 3 24 ..h..:.o.o. 24 . bbbbb:ddddd 4 . .'],
      ['dense', 'HH.HH:..o.. 3 24 2 ttttt:uuuuu 24 . ww..w:..oo. F'],
      ['trunk', '3 15 4 H..HH:.oo.. 2 3 24 . F'],
      ['roots', 'jJjJj:uuuuu 3 4 .....:...C. ..r..:.o.o. 4 . MMMMM:ddddd 3'],
      ['clearing', '2 24 rrrrr:ddddd 35 . hhhhh:uuuuu 3 234 234'],
    ],
  }),
  honey4: encoreCourse('honey', 4, {
    speed: [5.14, 5.53], chase: 3.4, parts: [
      ['clearing', '3 24 4 .hh..:o..oo:! 3 . bbbbb:ddddd 2 .'],
      ['roots', 'ttttt:uuuuu 23 12 . ...HH:ooo.. 2 3 .....:..C.. F'],
      ['clearing', '4 5 ^^^^^:A...A .....:C.... . . . 4'],
      ['trunk', 'oOoOo:ddddd 24 . jJJjj:uuuuu 3 2 . HH..H:..oo. 3 4 . F'],
      ['dense', 'MMMMM:ddddd 3 . tt.tt:..o.. 3 . NNNNN:ddddd 3 234 234'],
    ],
  }),
}
