/**
 * First swings: the practice before the first pond, under a minute. He cannot fall here. Rocks close the way, and it waits in front of them until he presses the right
 * button: left, left, right, right, right, left. Then a free piece full of bananas, and the friends.
 */
import { buildCourse } from '../course.ts'
import { zOf } from '../shape.ts'

export const swings = buildCourse('rush-swings', `
..... ..o..
..... ..o..
..... .....
..ww. .o... !left
..... .o...
..... .....
.ww.. o.... !left
..... o....
..... .....
w.... .o... !right
..... .o...
..... .....
ww... ..o.. !right
..... ..o..
..... .....
.ww.. ...o. !right
..... ...o.
..... .....
...ww ..o.. !left
..... ..o..
// Now he plays.
..... .o.o.
..... o...o
..... .o.o.
..... ..o..
..... .ooo.
`, 7, { place: 'pond', number: 0, speed: [4, 4], chase: 3.4, practice: true, moves: ['left', 'right'], teaches: ['left', 'right'], sections: [{ from: -20, kind: 'clearing' }, { from: zOf(9), kind: 'dense' }, { from: zOf(17), kind: 'clearing' }] })
