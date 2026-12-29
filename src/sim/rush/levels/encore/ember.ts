import { encoreCourse } from './course.ts'

/** Ember crosses warm vent paths and follows the great stone through successive walls. */
export const ember = {
  ember1: encoreCourse('ember', 1, {
    speed: [6, 6.4], chase: 4.6, parts: [
      ['terrace', '3 24 2 qkKkq:..o.. 3 . ttttt:uuuuu 24 .'],
      ['seams', 'rrrrr:ddddd 24 . kKkkk:.o... 2 3 . qkKkk:..o.. 3 F'],
      ['smoke', '24 .v.z.:.A... .....:.C... t.t.t:.o.o. . 35 .'],
      ['ribs', 'bbbbb:ddddd 35 . hh.hh:..o.. 3 . kkkKq:...o. 4 F'],
      ['terrace', 'MMMMM:ddddd 24 . w.w.w:.o.o. 24 . jJJjj:uuuuu 3 234 234'],
    ],
  }),
  ember2: encoreCourse('ember', 2, {
    speed: [6.1, 6.45], chase: 4.6, parts: [
      ['terrace', '3 24 4 w.w..:.o.oo 4 . bbbbb:ddddd 24 .'],
      ['smoke', 'hhhhh:uuuuu 2 3 . kkKqk:..o.. 24 4 . qkkKk:...o. 4 F'],
      ['seams', '2 4 .z.v.:...A. .....:...C. .h.h.:o.o.o . 4 3'],
      ['ribs', 'rrrrr:ddddd 24 . .w.w.:o.o.o 3 . ttttt:uuuuu 24 F'],
      ['terrace', '2 3 . kKkkq:.o... 2 . NNNNN:ddddd 3 234 234'],
    ],
  }),
  ember3: encoreCourse('ember', 3, {
    speed: [5.97, 6.31], chase: 3.4, parts: [
      ['terrace', '3 24 2 w.w.w:.o.o.:! 3 . bbbbb:ddddd 24 .'],
      ['ribs', 'w.w.w:.o.o. 24 3 . qkKkk:..o.. 3 4 . kkkKq:...o. 4 F'],
      ['smoke', '2 35 .z.v.:...A. .....:...C. tt.tt:..o.. . 24 3'],
      ['terrace', 'rrrrr:ddddd 24 2 . qKkkk:.o... 2 3 . kkKkq:..o.. 3 F'],
      ['seams', 'hhhhh:uuuuu 24 . w.w.w:.o.o. 24 . NNNNN:ddddd 3 234 234'],
    ],
  }),
  ember4: encoreCourse('ember', 4, {
    speed: [6.2, 6.55], chase: 3, parts: [
      ['terrace', '3 24 2 .w..w:o.oo. 2 . ttttt:uuuuu 24 .'],
      ['ribs', 'oOoOo:ddddd 3 24 . kkKqk:..o.. 3 2 . kKkkq:.o... 2 F'],
      ['smoke', '3 15 v...z:A.... .....:C.... .h.h.:o.o.o . 3 4'],
      ['seams', 'rrrrr:ddddd 3 4 . qkkKk:...o. 4 3 . kqKkk:..o.. 3 2 . qKkkk:.o... 2 F'],
      ['terrace', '4 35 MMMMM:ddddd 24 . tt.tt:..o.. 3 . bbbbb:ddddd 3 234 234'],
    ],
  }),
}
