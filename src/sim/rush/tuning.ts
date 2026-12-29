/** Every number that decides how the rush feels. Units: 1 is the height of the monkey, times in seconds. */

/** At most five paths side by side, so far apart. A row is the way from one vine to the next one. The vines hang from `top`. */
export const PATHS = { most: 5, wide: 2.7, row: 6, top: 7.5, vine: 4.3 }
/** The bends of the way: how far to the side, and how long. */
export const BEND = { wide: 3.4, long: 21 }
/** Metres per second at the start and at the end of a level, and how much faster clean play makes him. He never stops and never waits for a beat. */
export const SPEED = { from: 7.2, to: 8.8, clean: 0.12 }
/** Seconds to another path. He moves in the first step after the press. `under`: so near to a path he holds its vines, as a share of the distance between two. */
export const SIDE = { time: 0.2, under: 0.3 }
/** Up: how high, how long, and how flat the top is (2 is a thrown ball). Down: how deep, how long, and how fast he is there and back. */
export const LEAP = { high: 2, time: 0.74, flat: 2.6 }
export const SLIDE = { deep: 1.15, time: 0.72, down: 0.09, back: 0.13 }
/**
 * In case of doubt for the player. `keep`: a press so early is kept until he is free. `longer`: a leap or a slide that would end just before a danger lasts so much longer.
 * `ahead`: and so near that danger must be, in metres.
 */
export const KIND = { keep: 0.2, longer: 0.28, ahead: 2.4 }
/** What touches him: half the depth and half the width of a danger, and how high he must be over a low one, or how deep under a high one. The edges do not count. */
export const TOUCH = { deep: 0.55, wide: 0.85, over: 0.95, under: 0.55, gap: 0.8, rock: 0.9 }
/** Dangers that cross. Seconds: when it shows itself, and how long before and after him it is in the air. `low`, `ball`: heights. `giant`: how much bigger the giant truck is. */
export const DANGER = { sign: 2.3, leap: 0.55, low: 1.6, ball: 3.35, round: 1.05, giant: 1.75 }
/** A lily pad: he comes down on it (`dip` metres, in the first share `low` of the flight), and it throws him so high. `far`: metres of all that, over so many rows. `flat`: the top of the arch. */
export const FLING = { high: 6.6, far: 20, rows: 3, flat: 2.3, dip: 2, low: 0.12 }
/** A hay roll: how high, how far ahead it begins to roll, and seconds before he meets it. So it comes at `ahead / time` metres per second. */
export const ROLL = { high: 4, ahead: 24, time: 3.4 }
/** A lesson: seconds before the danger when the way begins to stand still, seconds before it when it is slowest, and the share of his speed that is left. */
export const LESSON = { from: 1.15, full: 0.6, slow: 0.07 }
/** Clean play from 0 to 1: what each danger adds, what a close one adds, and how close that is in seconds. A fall costs all of it. */
export const CLEAN = { pass: 0.07, near: 0.14, close: 0.42 }
/** The queens are his lives. Seconds: he tumbles, she dives, she carries him on, and then nothing can hurt him for a while. `leave`: she waves and flies off. */
export const QUEENS = 3
export const FALL = { tumble: 0.3, dive: 0.28, carry: 0.72, safe: 1.5, leave: 1.7, splash: 1.2 }
/** The golden crown: how near he must be, how many rows after the last queen has gone it hangs there, and what it is worth when all three are still here. */
export const CROWN = { near: 1.35, after: 5, gift: 10 }
/**
 * The chase, in rows. `flees`, `closes`: how fast the gap grows with a clumsy player and shrinks with a clean one, per second. `fall`: what a fall costs.
 * `touch`: so near, and he has caught him. Then the next friend comes flying past from behind (`past`) and is `ahead` after `dash` seconds.
 */
export const FRIEND = { all: 4, ahead: 3, most: 3.8, flees: 0.06, closes: 0.27, fall: 0.9, touch: 0.7, past: -0.5, dash: 1.2, gift: 5 }
/** Bananas are eaten in passing, from so far away. */
export const FRUIT = { near: 1.2 }
/** A boss. Seconds: leaves close and open before the lens, the moment after a hit, the walk after the last one. Without a hit, so many seconds until the friend points, the key glows, and words come. */
export const FOE = { hearts: 3, close: 0.3, open: 0.4, struck: 1.7, bow: 4.2, hints: [40, 80, 115] as const }
/** What a boss throws: seconds that it is on its way, and how high its middle is when it is low or high. */
export const THROWN = { time: 1.55, low: 0.5, high: 3.3 }
/** Seconds of the last flight to the friends, and of the first dance. */
export const END = { fly: 0.9, dance: 1.8 }
