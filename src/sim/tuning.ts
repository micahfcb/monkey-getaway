/** Every number of the rules has its one place here. Units: 1 = height of the monkey, seconds, radians. */
import type { MonkeyId } from './types.ts'
import { DEG } from './math.ts'

export const STEP = 1 / 60

/** From the gripping hand to the middle of the body. `monkey.pos` changes its meaning by this much at takeoff and grab. */
export const HAND = 0.75
export const BODY_RADIUS = 0.45

export const SWING = {
  /** Vines of the ponds. The hand hangs at `gripHeight` above the water. */
  length: 4.3, gripHeight: 3.2,
  /** Angle at full pull, and the share of it at which he lets go on the other side. */
  pullAngle: 56 * DEG, offShare: 0.62,
  /** He pushes off: the flight starts this much steeper than the swing. From behind, height is easier to see than distance, so a near hop rises 0.8 over the takeoff. */
  lift: 32 * DEG,
  /** Below this pull he only sways. Every pull that lets him go can reach a near vine, so a weak pull is never a trap. */
  leastPull: 0.42,
  /** How fast the body follows the finger (1/s). Full pull is there after about 0.35 s. */
  follow: 12.5,
  /** After letting go he moves on toward the finger for this long. He flies as far as he was really pulled, so quick wild flicks only sway. */
  commit: 0.07,
  /** After a release that was remembered from the air, he has this long to swing back. */
  windUp: 0.4,
  /** A flick is quicker than the body can follow. A firm one counts with its full pull if it is meant: many in a row are fiddling, one alone is not. */
  flick: 0.6,
  /** Seconds since the last pull that make a pull a meant one. */
  rest: 1,
  /** A pull right after another one flies when it has lasted this long, or as soon as the finger rests: `rested` is a share of the help that comes with rest. Fiddling does neither. */
  hold: 0.5, rested: 0.4,
  /** The vine springs back: he has this speed in the first frame after letting go. */
  kick: 3, gravity: 21,
  /** Free swinging on the vine after a grab. */
  hangGravity: 14, hangDamping: 0.9,
  /** A grab stretches the vine, and it springs back. */
  stretch: 11, stretchDamping: 0.55,
}

export const FLIGHT = {
  /** With the lift of the swing it gives a near hop 0.7 s in the air. The reach does not depend on it. */
  gravity: 21,
  /** How far one swing carries, at the least and at the full pull. Each pump adds a share. */
  reachLeast: 4.3, reachFull: 7.2, pump: 0.1, mostPumps: 2,
  /** He catches a vine this far from his hand. */
  grab: 1.2, cleanGrab: 0.4,
  /** Room below the anchor where nobody can grab, and how far he can stretch down under the ring. */
  top: 0.9, below: 0.35,
  /** Radius around the friends in which he lands on the bank. */
  goal: 2.2,
}

export const AIM = {
  yawMost: 70 * DEG,
  /** Full help inside `near`, no help outside `far`. Both shrink as the help fades. */
  near: 13 * DEG, far: 28 * DEG,
  /** Help left for a perfect player, and what each level starts with. */
  least: 0.55, perLevel: [1, 1, 0.95],
  /** The help takes hold when the finger calms down: under `calm` radians per second it is full after `settle` seconds. A blind stroke gets none. */
  calm: 45 * DEG, settle: 0.22,
  /** One stroke right after another gets the help only when the pull rests too, slower than this per second. */
  calmPull: 1,
  /** Another vine must be this much closer to the aim before the help changes its mind. */
  hold: 4 * DEG,
  /** The strongest pull of the last moment counts: a finger slips when it lifts, and a child throws forward. */
  memory: 0.2,
  /** A release in the air counts when the grab comes within this time. */
  early: 0.15,
  /** A pump: back over `pumpBack`, forward under `pumpFront`, and back again. */
  pumpBack: 0.75, pumpFront: 0.3,
}

/** A throw at `boss.parts[i]` has the number BOSS_PART + i, so it never meets the number of a hazard. */
export const BOSS_PART = 1000

/** `spin`: seconds that it tumbles after a hit. `push`: speed of a standing one after the hit. `keep`: share of its speed that a jumping one keeps, so that it stays in the picture. `close`: so near somebody must wait before one that naps in the way counts its seconds. */
export const PEELS = { most: 5, speed: 15, range: 26, away: 9, spin: 1.4, push: 3, keep: 0.35, close: 6 }
/** Kind to whoever aims: only a real hit counts, not a graze. Each bump makes a truck rest longer (`rest`, up to `most` times), and after `wakes` bumps even the sleeper drives off. */
export const TRUCK = { hit: 0.78, rest: 0.8, most: 3, wakes: 2 }
/**
 * A jeep in the water: how hard it is pushed off its bridge, how fast it swims, and when it dives under.
 * From the bank it slides so far past the foot of the bridge (`in`), a little `aside`. `slide`: seconds of speed until it lies still.
 */
export const BOAT = { push: 4.5, in: 2.2, aside: 3.6, slide: 0.76, speed: 0.9, dive: 7.8 }
/** A boss who rolls by on the way: half of his thickness, the bananas that he drops when one flies through him, how long he staggers, how long his rim cannot catch the flier, and how long he reels after a peel. */
export const GUEST = { reel: 4, safe: 0.4, thick: 0.3, gift: 3, dizzy: 3 }
export const BANANA = { eating: 3, catchCost: 2 }
export const QUEEN = {
  /** She glides this far ahead, so that the player sees her. */
  lead: 6, follow: 2.2,
  catchTime: 1.5, reach: 0.38,
  /** Falling below this height, he has missed. She takes him just above the water. */
  height: 1.25,
}
/** Around a boss: seconds of his entrance and of his farewell, and until an eaten bunch has grown back. Each boss file has the times of its own tricks. */
export const BOSS = { intro: 3.4, bye: 4.6, grow: 6, start: 2 }
/** `hint`: seconds without a new vine until the hand shows the way. `hintMissed`: the same for whoever just missed here, or misses more than every third hop. */
export const TIMES = { splash: 1.35, arrive: 1.8, safe: 1.5, hint: 6, hintMissed: 3 }
/** After this many misses in a row from one vine, the hint comes at once, and the aim begins partly turned. */
export const MISSES_BEFORE_HINT = 2
/** The first time that a straight pull is not enough: in the first `levels`, a turn over `turn` shows the hint after `after` seconds, until he has flown one. */
export const TEACH = { levels: 2, turn: 23 * DEG, after: 0.8 }
/** After those misses the aim begins this share of the way toward the hint vine. A blind rhythm must still fall at the wide turns. */
export const NUDGE = 0.5

export type MonkeyStats = { pace: number; reach: number; grab: number; small?: true }
/** `pace` speeds up swing and flight, `reach` stretches the distance, `small` fits through holes. */
export const MONKEYS: Record<MonkeyId, MonkeyStats> = {
  yaya: { pace: 1, reach: 1, grab: 1 },
  tiny: { pace: 1.33, reach: 0.92, grab: 1, small: true },
  long: { pace: 0.9, reach: 1, grab: 1.5 },
  heavy: { pace: 0.94, reach: 1.04, grab: 1 },
  bouncy: { pace: 1, reach: 1.03, grab: 1 },
}
