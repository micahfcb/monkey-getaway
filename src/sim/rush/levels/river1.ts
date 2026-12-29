/**
 * River 1, about 70 seconds on five paths. New: the river forks around islands, and he sees both arms before he has to choose. One arm is calm and long.
 * The other one is rapids: faster, full of dangers and bananas, and the friend ahead gets nearer there.
 * Its great moment: the river splits in three. In the wildest arm there is only one path, up and down and up, and a crown hangs at its end.
 */
import { buildCourse } from '../course.ts'
import { zOf } from '../shape.ts'

export const river1 = buildCourse('rush-river-1', `
..... ..o..
..... .o...
..... .oo..
.t.t. ..o..
..... .....
..... ..o..
bbb.. ...o.
..... .....
..... ...o.
// The first island. Left the rapids, right the calm arm.
..... .ooo.
..... .o.o.
..#.. .o...
..#.. .o...
t.#.. .o...
..#.. .....
..#.. o....
.b#.. o....
..#.. o....
..... .o... F
..... .....
rr..r ..o..
..... .....
..... ..o..
.jj.. ..uo.
..... .....
..... ..oo.
// The second one: now the wild arm is on the other side.
..... ..oo.
.#... ...oo
.#... ...oo
.#.tt ..o..
.#... .....
.#... .....
.#b.. ...o.
.#... ...o.
..... .....
..... ..o..
hh..h ..oo.
..... .....
..... ..o..
o.o.. .o.o.
..... .....
..... ..o..
rrrr. ..d..
..... ..... F
// Three arms. Left calm, in the middle trucks and balls, right the wild one with a single path.
..... ..ooo
..... ..o.o
.#.#. ..o.o
.#.#. ....o
.#.#. ....o
.#.#. ....o
.#.#h ....u
.#.#. ....o
.#t#. ....o
.#.#b ....d
.#.#. ....o
.#.#. ....o
.#.#t ....u
.#.#. ....C
..... .....
..... ..o..
.wt.. o..o.
..... .....
..... ..o..
ttttt .uuu.
..... .....
..... ..o..
#...# ..o..
#...# ..o..
#...# .....
#rrr# .ddd.
#...# .....
#...# .ooo.
#...# .ooo.
`, 21, { place: 'river', number: 4, speed: [5.8, 6], rapids: [{ from: 11, to: 18, paths: [0, 1] }, { from: 27, to: 34, paths: [2, 3, 4] }, { from: 47, to: 58, paths: [4] }], chase: 1.35,
  sections: [{ from: -20, kind: 'clearing' }, { from: zOf(8), kind: 'dense' }, { from: zOf(18), kind: 'clearing' }, { from: zOf(25), kind: 'roots' }, { from: zOf(34), kind: 'dense' }, { from: zOf(43), kind: 'trunk' }, { from: zOf(55), kind: 'clearing' }] })
