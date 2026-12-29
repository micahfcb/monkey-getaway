import { encoreCourse } from './course.ts'

/** Lantern goes from anchored boats to lit corridors at the edge of the reef. */
export const lantern = {
  lantern1: encoreCourse('lantern', 1, {
    speed: [6.1, 6.4], chase: 4.6, parts: [
      ['masts', '3 24 4 o.o..:.o.oo:! 3 . bbbbb:ddddd 24 .'],
      ['kelp', 'w.w.w:.o.o. 24 . hhhhh:uuuuu 4 . rrrrr:ddddd 24 F'],
      ['palms', '24 WWWWW:.....|.ooo. .....:..o.. g.g.g:.o.o.|o.o.o t..tt:.oo..|.o.o. 235 3'],
      ['masts', '.....:.....:night:look . jJjJj:uuuuu 24 . ...w.:.oo.o .....:.....:look 3 rrrrr:ddddd 24 F'],
      ['open', '.....:.....:day 3 24 MMMMM:ddddd 4 . tt.tt:..o.. 3 234 234'],
    ],
  }),
  lantern2: encoreCourse('lantern', 2, {
    speed: [6.15, 6.45], chase: 4.6, parts: [
      ['open', '3 24 2 ..b.b:.o.o.:! 3 . hhhhh:uuuuu 2 .'],
      ['masts', 'rrrrr:ddddd 3 .....:.....:night:look .w..w:o.oo. 4 3 .....:.....:look bbbbb:ddddd 24 F'],
      ['palms', '.....:.....:day 24 ..Q.. ..... ..... .....|.....:..o..|..o.. .....|.g.g.:..o..|o.o.o .....|.....:.....|..C.. 24 . . 4'],
      ['kelp', 'jjJJj:uuuuu 35 . w.w.w:.o.o. 24 . MMMMM:ddddd 5 F'],
      ['masts', 't.t.t:.o.o. 4 . oOoOo:ddddd 3 . w...w:.ooo. 3 234 234'],
    ],
  }),
  lantern3: encoreCourse('lantern', 3, {
    speed: [5.41, 5.72], chase: 3.4, parts: [
      ['masts', '3 24 4 ttttt:uuuuu 3 . b.b.b:dodod 24 .'],
      ['kelp', 'w.w.w:.o.o. 4 .....:.....:night:look rrrrr:ddddd 4 . .....:.....:look hhhhh:uuuuu 3 F'],
      ['open', '.....:.....:day 24 GGGGG:.....|.o.o. .....|:.....|..o.. ttttt|:.....|.ooo. .....|:.....|.o.o. g.g.g|:.....|.o.o. .....|:.....|..C.. 24 3'],
      ['palms', 'jjJJj:uuuuu 24 . .w.w.:o.o.o 3 . MMMMM:ddddd 24 F'],
      ['masts', '..w..:.o.o. 4 . hhhhh:uuuuu 24 . rr.rr:ddodd 3 234 234'],
    ],
  }),
  lantern4: encoreCourse('lantern', 4, {
    speed: [6.2, 6.55], chase: 4, parts: [
      ['masts', '3 24 2 .w...:o.ooo 3 . hhhhh:uuuuu 24 .'],
      ['kelp', 'oOoOo:ddddd 24 . w.w.w:.o.o. 4 .....:.....:night:look ttttt:uuuuu 4 F'],
      ['open', '.....:.....:look WWWWW:.....|.o.o. .....:..o.. ttttt:.....|.ooo. .ggg.:o...o|o...o 15 .....:.....:day 3'],
      ['palms', 'rrrrr:ddddd 3 . ...w.:.oo.o 3 . hhhhh:uuuuu 24 F'],
      ['masts', 'bbb.b:...o. 4 . w.w.w:.o.o. 24 . jJjJj:uuuuu 3 234 234'],
    ],
  }),
}

/** Comet follows the beam out across the open sea and into the cloud lanes. */
export const comet = {
  comet1: encoreCourse('comet', 1, {
    speed: [5.6, 5.92], chase: 4.6, parts: [
      ['open', '3 15 5 .r.r.:o.o.o 3 . t.ttt:uouuu 24 .'],
      ['masts', 'w.w.w:.o.o. 24 . bbbbb:ddddd 24 . hhhhh:uuuuu 4 F'],
      ['open', '.....:.....:night:look QQQQQ ..... ..... .....|.....:.....|.o.o. .....|g.g.g:.....|.o.o. .....|.....:.....|..C.. 24 . . 3'],
      ['palms', '.....:.....:day .w.w.:o.o.o 3 . MMMMM:ddddd 24 . jJjJj:uuuuu 24 F'],
      ['masts', '..w..:oo.oo 2 . rrrrr:ddddd 24 . ttttt:uuuuu 3 234 234'],
    ],
  }),
  comet2: encoreCourse('comet', 2, {
    speed: [6.2, 6.55], chase: 4.6, parts: [
      ['open', '3 24 2 .bb..:o..oo:! 4 . ttttt:uuuuu 35 .'],
      ['palms', 'rrrrr:ddddd 4 . .w.w.:o.o.o 3 . hhhhh:uuuuu 24 F'],
      ['open', '.....:.....:night:look 24 GGGGG:.....|.o.o. .....|:.....|.o.o. ttttt|:.....|..o.. g.g.g|:.....|.o.o. .....|:.....|..C.. 35 4 .....:.....:look'],
      ['masts', 'bbbbb:ddddd 35 . .....:.....:day w.w.w:.o.o. 24 . jjJJj:uuuuu 3 F'],
      ['kelp', '.....:...C. b.b.b:.o.o. 4 . NNNNN:ddddd 24 . hhhhh:uuuuu 3 234 234'],
    ],
  }),
  comet3: encoreCourse('comet', 3, {
    speed: [6.25, 6.6], chase: 4.6, parts: [
      ['open', '3 24 2 ..h.h:.o.o.:! 2 . bbbbb:ddddd 24 .'],
      ['kelp', 'ttttt:uuuuu 24 . rrrrr:ddddd 24 . w.w.w:.o.o. 24 F'],
      ['masts', '3 WWWWW:.....|..o.. .....:..o.. t..tt:.oo..|o..oo .....:.....|..C.. 24 3'],
      ['open', '.....:.....:night:look 24 .QQQ. ..... ..... .....|.....:..o..|.o.o. .....|.g.g.:..o..|o.o.o .....|.....:.....|..C.. 24 . . 3 F'],
      ['palms', '.....:.....:look w.w.w:.o.o. 24 . .....:.....:day hhhhh:uuuuu 24 . MMMMM:ddddd 3 234 234'],
    ],
  }),
  comet4: encoreCourse('comet', 4, {
    speed: [6.25, 6.6], chase: 4.6, parts: [
      ['open', '3 24 4 w.w..:.o.oo 35 . hhhhh:uuuuu 3 .'],
      ['masts', 'rrrrr:ddddd 24 . .ww..:o..oo 45 . ttttt:uuuuu 24 F'],
      ['kelp', '.....:.....:night:look 24 rr.rr:ddodd 24 . .....:.....:look ttttt:uuuuu 3 .'],
      ['open', 'QQQQQ ..... ..... .....|.....:.....|.o.o. .....|.g.g.:.....|o.o.o .....|.....:.....|.ooo. .....|g...g:.....|.ooo. .....|.....:.....|..C.. 24 . . F'],
      ['palms', '.....:.....:day bbbbb:ddddd 24 . w.w.w:.o.o. 4 . ttttt:uuuuu 3 234 234'],
    ],
  }),
}
