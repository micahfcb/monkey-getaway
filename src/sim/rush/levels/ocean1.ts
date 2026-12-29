/**
 * Ocean 1, about 60 seconds, four paths and then five. New: waves. Up on a wave he surfs three rows: trucks, animals and missing vines pass below him, but gulls fly
 * right at his height. So before each wave he has to look what comes behind it: trucks, then up; gulls, then stay. In a mixed row the free path of the one is the trap of the other.
 * Its great moment: the giant wave. It comes from behind, lifts everybody, and carries him over a whole reef between the gulls.
 */
import { buildCourse } from '../course.ts'
import { zOf } from '../shape.ts'

export const ocean1 = buildCourse('rush-ocean-1', `
#.... ..o..
#.... ..o..
#.... ..o..
#.t.. .o.o.
#.... ...o.
#.... ..o..
// The first wave, with nothing but bananas on it.
#WWWW .....|..o..
#.... .....|..o..
#.... ..o..|.oooo
#.... .....|..o..
#.... .....
#tw.b ...o.
#.... ..o..
#.... .....
// Behind this one: trucks. Up there they are nothing.
#WWWW .....|..o..
#.... .....
#tttt .....|.oooo
#.... .....|..o..
#.... .....
#.ww. ....o
#.... ..o..
#.... .....
// And behind this one: gulls. Whoever stays below keeps his bananas.
#WWWW ..o..
#.... ..o..
#gwgg .o.oo
#.... ...o.
#.... .....
#rrrr ..d..
#.... .....
..... ..o.. F
WWWWW .....|..o..
..... .....
----- .....|.ooo.
..... .....|..o..
..... .....
h.hh. .oo.o
..... .....
..... ..o..
// Both at once: on the wave the bananas hang on the other side.
WWWWW ..o..
..... ..o..
wgggh .o.o.|....o
..... ..o..
..... .....
..... ..o.. F
// The giant wave.
GGGGG .....|..o..
.....| .....|..o..
-----| .....|..o..
.....| .....|..o..
.w.w.| .....|o.o.o
-----| .....|o.o.o
.....| .....|..o..
.ggg.| .....|o.u.o
-----| .....|o...o
.....| .....|..C..
..... .....
..... ..o..
b.ww. .o...
..... .....
..... ..o..
t.wtt .o...
..... .....
..... ..o..
#...# ..o..
#...# .....
#...# .ooo.
#...# .ooo.
`, 41, { place: 'ocean', number: 7, speed: [6.2, 6.6], chase: 2.45,
  sections: [{ from: -20, kind: 'open' }, { from: zOf(4), kind: 'palms' }, { from: zOf(12), kind: 'masts' }, { from: zOf(19), kind: 'kelp' }, { from: zOf(27), kind: 'palms' }, { from: zOf(36), kind: 'masts' }, { from: zOf(42), kind: 'open' }, { from: zOf(55), kind: 'kelp' }, { from: zOf(60), kind: 'palms' }] })
