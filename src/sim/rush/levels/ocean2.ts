/**
 * Ocean 2, about 70 seconds, five paths. New: a jellyfish throws him up to the vines of the clouds. Up there hang the most bananas and the crown, but there are fewer
 * paths, vines are missing, and gulls fly by. Below it is the usual way, with less to get. So each jellyfish asks: do you dare?
 * Its great moment: the whale. First she leaps over the whole river while he ducks under her belly. Then she lies across it, and blows everybody up to the clouds.
 */
import { buildCourse } from '../course.ts'
import { zOf } from '../shape.ts'

export const ocean2 = buildCourse('rush-ocean-2', `
#.... ..o..
#.... ..o..
#.... ..o..
#t.t. ..o..
#.... ..o..
#.... ..o..
// The first jellyfish, with free paths beside it, and a small way up there.
#.Q.. ..o..
#.... .....
#.... .....
#....|#...# .....|.ooo.
#b..b|#...# ..o..|.ooo.
#....|#...# .....|..o..
#....|#-..# ..o..|..uo.
#.t.t ..o..
#.... ..o..
#.... .....
#rr.r ...o.
#.... ...o.
#.... .....
#tt.t ...o.
#.... .....
#.... .....
// The second one: a missing vine up there, and a rock below.
#Q..Q .o..o
#.... .....
#.... .....
#....|#...# .....|.o.o.
#.w..|#...# ..oo.|.ooo.
#....|#---# .....|.uuu.
#....|#...# ..o..|..o..
#t..t|#...# ..o..|..C..
#.... .....
#.... ..o..
..... .....
..... ..o..
// She leaps over the river.
MMMMM ..d..
..... ..... F
..... .o.o.
w..wt .oo..
..... .....
..... .....
h.hh. .oo..
..... .....
..... .....
.Q.Q. .o.o.
..... .....
..... ..o..
.....|..... .....|.o.o.
b...b|#...# .o.o.|.o.o.
.....|#g.g# .....|..o..
.....|#...# ..o..|..o..
--.--|#...# ..o..|..o..
.....|#ggg# .....|.uuu.
.....|#...# .....|.ooo.
..... .....
..... ..o..
..... ..o..
jw.jj ..o..
..... .....
..... ..o.. F
// The whale.
QQQQQ .....
..... .....
..... .....
.....|..... .....|.ooo.
.....|..... .....|.ooo.
.....|.--.. .....|.uuo.
.....|..... .....|..oo.
.....|gg.gg .....|..o..
.....|..... .....|..o..
.....|..... .....|.oCo.
..... .....
..... ..o..
..... .....
.ww.. o..o.
..... .....
..... ..o..
b.wbb .o...
..... .....
#...# ..o..
#...# .....
#...# .ooo.
#...# .ooo.
`, 52, { place: 'ocean', number: 8, speed: [6.3, 6.7], chase: 1.7,
  // No palms at rows 22 to 31: their tops would reach up to him in the clouds.
  sections: [{ from: -20, kind: 'open' }, { from: zOf(5), kind: 'masts' }, { from: zOf(14), kind: 'kelp' }, { from: zOf(20), kind: 'open' }, { from: zOf(30), kind: 'kelp' }, { from: zOf(34), kind: 'palms' }, { from: zOf(42), kind: 'open' }, { from: zOf(53), kind: 'masts' }, { from: zOf(58), kind: 'open' }, { from: zOf(70), kind: 'kelp' }, { from: zOf(75), kind: 'palms' }] })
