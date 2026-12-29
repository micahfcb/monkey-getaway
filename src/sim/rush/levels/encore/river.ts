import { encoreCourse } from './course.ts'

/** Silk moves between rope bridges, sliding vines, and braids of zip lines. */
export const silk = {
  silk1: encoreCourse('silk', 1, {
    speed: [5.1, 5.37], chase: 4.6, parts: [
      ['bank', '3 24 2 w.r..:.o.oo:! 24 . rrrrr:ddddd 2 .'],
      ['bridges', 'x====:.uuuu 3 . .->..:...o. 4 . .w.w.:o.o.o 3 F'],
      ['falls', String.raw`2 15 \.../:o...o .\./.:.o.o. ..X..:..o.. ./.\.:.o.o. /...\:o...o 15 3`],
      ['canyon', 'ttttt:uuuuu 24 . ...w.:.oo.o 2 . bbbbb:ddddd 24 F'],
      ['bridges', '===x=:uuu.u 3 . ..w..:.o.o. 2 . hhhhh:uuuuu 3 234 234'],
    ],
  }),
  silk2: encoreCourse('silk', 2, {
    speed: [5.14, 5.46], chase: 4, parts: [
      ['bank', '3 2 13 ..w.w:.o.o. 2 . hhhhh:uuuuu 2 .'],
      ['bridges', '=x===:u.uuu 35 . rrrrr:ddddd 35 . .ww..:o..oo 45 F'],
      ['falls', '3 15 VVVVV:.A.A. .....:...C. . . . 35'],
      ['canyon', '..<-.:..o.. 3 . bbbbb:ddddd 24 . ttttt:uuuuu 24 F'],
      ['bridges', '====x:uuuu. 2 . w.w.w:.o.o. 24 . NNNNN:ddddd 3 234 234'],
    ],
  }),
  silk3: encoreCourse('silk', 3, {
    speed: [5.36, 5.64], chase: 3, parts: [
      ['bank', '3 24 4 ..->-:...o.:! 4 . rr.rr:ddodd 24 .'],
      ['canyon', 'w.w.w:.o.o. 4 . t.ttt:uouuu 4 . bb.bb:ddodd 24 .....:.C... F'],
      ['bridges', String.raw`15 \.../:o...o w\./w:.o.o. w.X.w:..o.. w/.\w:.o.o. /w.w\:o...o 15 .`],
      ['bank', 'w..ww:.oo.. 2 . ==x==:uu.uu 2 . b.b.b:dodod 3 F'],
      ['falls', String.raw`15 \.../:o...o .\./.:.o.o. ..X..:..o.. ./.\.:.o.o. /...\:o...o 24 3`],
      ['canyon', 'ttttt:uuuuu 2 . rrrrr:ddddd 3 . .w.w.:o.o.o 3 234 234'],
    ],
  }),
  silk4: encoreCourse('silk', 4, {
    speed: [5.53, 5.87], chase: 4.6, rapids: [{ from: 20, to: 27, paths: [0, 1] }], parts: [
      ['bank', '3 24 4 w.w.w:.o.o.:! 3 . ttttt:uuuuu 24 .'],
      ['bridges', '===x=:uuu.u 2 . rrrrr:ddddd 24 . .w..w:o.oo. 4 F'],
      ['falls', '3 15 VVVVV:A.A.A .....:C.... . . . 15'],
      ['canyon', 'w.w.w:.o.o. 4 . .->-.:...o. 4 . hhhhh:uuuuu 4 F'],
      ['bridges', 'x====:.uuuu 35 . MMMMM:ddddd 35 . .ww..:o..oo 4 234 234'],
    ],
  }),
}

/** Frost alternates calm canyon ledges with the fast water beneath the crossings. */
export const frost = {
  frost1: encoreCourse('frost', 1, {
    speed: [5.14, 5.46], chase: 4.6, rapids: [{ from: 4, to: 11, paths: [3, 4] }, { from: 29, to: 37, paths: [0, 1] }], parts: [
      ['bank', '3 24 45 ..w..:oo.oo:! 45 . w.w..:.o.oo 45 .'],
      ['canyon', 'ttttt:uuuuu 4 . .w.w.:o.o.o 3 . b.b.b:dodod 2 F'],
      ['falls', '4 35 VVVVV:A...A .....:...C. . . . 12'],
      ['bank', 'hhhhh:uuuuu 12 2 ..ww.:oo..o 12 . oOoOo:ddddd 3 F'],
      ['bridges', '=x===:u.uuu 3 . ww.ww:..o.. 3 . MMMMM:ddddd 3 234 234'],
    ],
  }),
  frost2: encoreCourse('frost', 2, {
    speed: [5.7, 6.05], chase: 4, rapids: [{ from: 7, to: 17, paths: [0, 1] }], parts: [
      ['bank', '3 24 2 .w.w.:o.o.o 13 . rrrrr:ddddd 12 .'],
      ['falls', 'hhhhh:uuuuu 12 . .<--.:.o... 2 . bbbbb:ddddd 2 F'],
      ['bridges', String.raw`24 15 \.../:o...o w\w/w:.o.o. wwXww:..o.. w/w\w:.o.o. /www\:o...o 15 3`],
      ['canyon', 'w.w.w:.o.o. 24 . ttttt:uuuuu 3 . oOoOo:ddddd 24 F'],
      ['falls', '5 35 VVVVV:A...A .....:....C . . . 24'],
      ['bank', '....w:.ooo. 3 . NNNNN:ddddd 3 . jJjJj:uuuuu 3 234 234'],
    ],
  }),
  frost3: encoreCourse('frost', 3, {
    speed: [5.06, 5.37], chase: 3, rapids: [{ from: 19, to: 26, paths: [2, 3, 4] }, { from: 32, to: 42, paths: [0, 1, 2] }], parts: [
      ['bank', '3 24 4 ..w..:.o.o.:! 25 . ttttt:uuuuu 3 .'],
      ['canyon', 'b.b.b:.o.o. 4 . rrrrr:ddddd 24 . hh.hh:..o.. .....:..C.. F'],
      ['falls', '35 5 VVVVV:A...A .....:...C. . . . 345'],
      ['bridges', '===x=:uuu.u 35 . .w.w.:o.o.o 3 . r.r.r:dodod 24 F'],
      ['canyon', '2 12 .<--.:.o... 2 . jJjJj:uuuuu 24 . w.w.w:.o.o. 2'],
      ['bank', '4 35 b.b.b:dodod 3 . h.h.h:uouou 3 234 234'],
    ],
  }),
  frost4: encoreCourse('frost', 4, {
    speed: [5.23, 5.6], chase: 2.6, rapids: [{ from: 3, to: 10, paths: [0, 1, 2] }, { from: 38, to: 47, paths: [2, 3, 4] }], parts: [
      ['bank', '3 24 3 ..w..:.o.o.:! 45 . ttttt:uuuuu 35 .'],
      ['canyon', 'rrrrr:ddddd 24 . ...w.:ooo.o 24 . hhhhh:uuuuu 3 F'],
      ['bridges', String.raw`15 \.../:o...o .\./.:.o.o. ..X..:..o.. ./.\.:.o.o. /...\:o...o 15 3`],
      ['falls', '3 bbbbb:ddddd 24 . ====x:uuuu. 2 . .w..w:o.oo. 3 F'],
      ['bank', '3 35 VVVVV:A...A .....:....C . . . 345'],
      ['canyon', '===x=:uuu.u 35 . MMMMM:ddddd 24 . tt.tt:..o.. 3 234 234'],
    ],
  }),
}
