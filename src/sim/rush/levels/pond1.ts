/**
 * Pond 1, about a minute, on three paths and then four. Only left and right: each row has a free path. Bananas show it, and there is much time to look.
 * Its great moment: a lily pad throws him over the trees, into a sky full of bananas, where a crown hangs.
 */
import { buildCourse } from '../course.ts'
import { zOf } from '../shape.ts'

export const pond1 = buildCourse('rush-pond-1', `
#...# ..o..
#...# .o...
#...# .o...
#...# .....
#.ww# .o... !
#...# .o...
#...# ..o..
#...# .....
#...# .....
#t..# ..oo.
#...# ...o.
#...# ...o.
#...# .....
#..w# .oo..
#...# .o... F
#...# ..o..
#...# .....
#h.h# ..o..
#...# ..o..
#...# .ooo.
// The lily pads: up into the sky.
#^^^# .AAA.
#...# ..C..
#...# .....
#...# .....
#...# .ooo.
// Four paths.
#.... ..o..
#.... .....
#.w.. ...oo
#.... ...o. F
#.... ..o..
#.... .....
#..tt .oo..
#.... .o...
#.... .oo..
#.... .....
#bb.. ...oo
#.... ....o
#.... ...o.
#.... .....
#.... .oo.o
#.... .oo..
#...# ..o..
#...# .....
#h.h# ..o..
#...# ..o..
#...# .ooo.
#...# .ooo.
`, 11, { place: 'pond', number: 1, speed: [4.8, 5.2], chase: 3.3, moves: ['left', 'right'], sections: [{ from: -20, kind: 'clearing' }, { from: zOf(9), kind: 'dense' }, { from: zOf(17), kind: 'clearing' }, { from: zOf(26), kind: 'trunk' }, { from: zOf(34), kind: 'dense' }, { from: zOf(42), kind: 'roots' }] })
