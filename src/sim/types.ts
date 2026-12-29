// The shared contract. The rules own the state. Scene, sound, and interface only read it.
// Units: 1 = the height of the monkey. Axes: x right, y up, z forward (toward the friends).
// The scene maps z to -Z of the renderer in one place. Change this file only through the lead.

export type Vec3 = { x: number; y: number; z: number }
export type PlaceId = 'pond' | 'river' | 'ocean' | 'volcano'
export type MonkeyId = 'yaya' | 'tiny' | 'long' | 'heavy' | 'bouncy'
export type BossId = 'beaver' | 'loop' | 'soccer' | 'poop'
/** `thrown`: what a boss of the rush throws. The scene of that boss draws it. */
export type HazardKind = 'truck' | 'jeep' | 'ball' | 'horse' | 'trex' | 'pig' | 'cow' | 'rock' | 'thrown'
export type BlockerKind = 'farmhouse' | 'barn' | 'bigTree' | 'cliff' | 'crates' | 'branch'

/** A vine hangs from `anchor`. With `drift` that is the middle of its way: `anchorAt(vine, time)` tells where it hangs now. `seen` is computed once from blockers and the queen's path: it is the only truth about her sight. */
export type Vine = {
  id: number
  anchor: Vec3
  length: number
  way: 'main' | 'hidden' | /** The rush: it hangs from a cloud. */ 'sky'
  seen: boolean
  flag: boolean          // a flag tree stands here: restart point
  banana: boolean        // a bunch hangs here at the start
  bunch?: number         // bananas in this bunch. Missing: 1
  /** Vines that a normal player is meant to reach from here. Used by hints, bots, and tests. */
  next: number[]
  /** The view on this vine looks along this heading, and pull and aim count from it. Missing: 0, toward the friends. Only around a boss. */
  base?: number
  /** Behind a small hole: only Tiny gets here. */
  small?: true
  /** It swims to and fro with the current: amplitude * sin(2 pi * time / period + phase) along one axis. Over 2 m it is a ferry that carries him. */
  drift?: { axis: 'x' | 'z'; amplitude: number; period: number; phase: number }
}

/** Repeats: away -> sign -> active -> away. It can hurt only while `active`. */
export type HazardSpec = {
  id: number
  kind: HazardKind
  from: Vec3
  to: Vec3
  height: number         // top of the jump or throw
  sign: number           // seconds of warning
  active: number
  away: number
  offset: number         // start time inside the cycle
  radius: number
  /** The rush: so many times bigger than others of its kind, and it flies over all paths. */
  giant?: number
  /** The rush: not a ball, but a hay roll, so many metres wide, that comes rolling along the way. */
  rolls?: number
  color?: number         // vehicles may have any color, except trucks (red and yellow) and jeeps (red)
  /** It drives over `level.bridges[bridge]` instead of jumping. `deck`: the shares of its way, from `from` to `to`, where the bridge begins and ends. */
  bridge?: number
  deck?: [start: number, end: number]
  /** It always comes from `from`, drives on out of the picture, and the next one rolls up. Missing: it turns around and comes back. */
  oneWay?: true
  /** It hops on the spot, so nobody stands on a bank and throws it. */
  still?: true
  /** Bananas on its roof. The first peel that hits it on its bridge makes it drop them into his arms. */
  cargo?: number
  /**
   * It takes a nap at `from`, right in the way, and there it is as solid as a wall. The nap lasts so many seconds from the moment when somebody waits
   * before it (Infinity: only a peel moves it). Then `sign`, a jump to `to`, a rest of `away` seconds, and it comes back, but not behind a player who
   * is past it. After a peel it stays gone.
   */
  parks?: number
  /** Not a vehicle: this boss rolls by, upright like a wheel. `radius` is his outside, `hole` his middle, and one can fly through it. */
  guest?: BossId
  hole?: number
}

/** A humpback bridge from bank to bank. Its top is at 4 * height * u * (1 - u), where u goes from 0 at `from` to 1 at `to`. Whoever falls on it bounces off. */
export type Bridge = { from: Vec3; to: Vec3; height: number; width: number; /** The rush: how flat its top is. Missing: 2, a hump. */ flat?: number }

export type Blocker = {
  kind: BlockerKind; pos: Vec3; size: Vec3; yaw: number
  /** A round hole through its depth, in the middle of its width. `y`: height of its middle. Only Tiny fits through. */
  hole?: { y: number; radius: number }
}

/** One big, slow wave after the other. They come from ahead, `length` apart, one each `period` seconds. Before z = `from` and behind `until` the sea is calm. In the rush it is only a picture. */
export type Swell = { height: number; period: number; length: number; from: number; until: number }

export type Level = {
  swell?: Swell
  id: string             // 'pond-1'
  number: number         // 1 to 12
  /** The moves that he can do here. Missing: all four. Any other press does nothing, so its button is not shown. */
  moves?: readonly Move[]
  /** The moves that are new here. */
  teaches?: readonly Move[]
  /** The place where he learns: he cannot fall there. */
  practice?: true
  place: PlaceId
  /** The rush: the jungle along the way, from so many metres on. */
  sections?: import('../scene/jungle/plan.ts').Section[]
  seed: number
  vines: Vine[]
  hazards: HazardSpec[]
  blockers: Blocker[]
  /** Outline of the water (or lava field) as a closed polygon on the ground plane, y = 0. */
  shore: { x: number; z: number }[]
  /** Land inside the water, for example the farm between two ways. Closed outlines like `shore`. */
  islands?: { x: number; z: number }[][]
  bridges?: Bridge[]
  queenPath: Vec3[]      // she glides along it, level with the player's progress
  goal: Vec3             // where the friends wait
  boss?: BossId
  /** The rush: this boss peeps out from behind the goal, far away and only for fun. */
  peek?: BossId
  /** The ring of vines around the boss, after the last vine of the way. `first`: id of the vine where he comes in. */
  arena?: { center: Vec3; radius: number; first: number; count: number }
  bananaGoal: number     // for the second picture goal
  /** The rush only: bananas in the air, and the notes of the way. See rush/course.ts. */
  trail?: Vec3[]
  course?: import('./rush/course.ts').Course
}

export type Phase = 'ready' | 'hang' | 'pull' | 'swing' | 'fly' | 'caught' | 'splash' | 'arrive' | 'bossIntro' | 'bossWon' | 'won'

export type HazardState = {
  id: number
  kind: HazardKind
  phase: 'away' | 'sign' | 'active' | 'slipped'
  phaseTime: number
  pos: Vec3
  vel: Vec3
  /** A jeep that slipped off its bridge: it swims with the current, and dives under at the end. */
  afloat?: boolean
  /** A rolling guest: 1 when somebody has just flown through his middle, then it falls to 0 in 3 s. An `eat` event tells it the first time. */
  dizzy?: number
}

export type PeelState = { id: number; pos: Vec3; vel: Vec3; target: number | null; landed: boolean }

export type AimState = {
  pull: number           // 0 to 1
  yaw: number            // radians, 0 = forward, positive = right
  pumps: number          // 0 to 2
  ready: boolean         // pulled far enough to fly
  base?: number          // heading that the view looks along. `yaw` stays absolute. Missing: 0
  targetVine: number | null
  landing: Vec3 | null
  path: Vec3[]           // sampled flight. The scene draws the first third as dots
  /** From the thumbs, for the picture only: the picked vine (-1: the friends), what a peel would hit, whether a press throws, and how many choices there are. */
  picked?: number | null
  mark?: Vec3 | null
  throws?: boolean
  choices?: number
}

export type BossState = {
  id: BossId
  stage: 1 | 2 | 3
  mode: string           // named by the boss's own file, listed at its top
  modeTime: number
  pos: Vec3
  yaw: number
  dizzy: number          // 0 to 1
  /** Lu only: how far his middle is open, 1 to 0, and how far he has turned like a wheel, in radians. */
  open?: number
  spin?: number
  parts: { id: string; pos: Vec3; on: boolean }[]
}

/** The rush: he goes on by himself, at one speed. The thumbs change his path at any moment, and send him up or down. */
/** A higher way for some rows. `row`: where it took him. It holds him until `to`, metres along the way. `whole`: nobody can miss it, and a slide does not end it. */
export type Ride = { on: 'wave' | 'sky'; row: number; from: number; to: number; whole: boolean }
export type RushState = {
  /** Seconds since the first touch, and metres along the way: the middle of his body. */
  clock: number; z: number
  /** Metres per second now, and how clean he plays, 0 to 1. */
  speed: number; clean: number
  /** The path that he is on or goes to, 0 to 4, metres from the middle of the way, and metres per second to the side. */
  path: number; side: number; slip: number
  /** He goes under his own power: he has not fallen, nobody carries him, and it is not the last flight. */
  free: boolean
  /** What he does, for how long already, and metres over (or below) his usual way. */
  move: 'swing' | 'leap' | 'slide'; since: number; up: number
  /** How far a slippery vine has let him down, 0 to 1. At 1 he falls off its end. */
  goo: number
  /** He flies high from a lily pad or a vent: the share of the flight, or below 0. */
  fling: number
  /** It is the warm breath of a vent that carries him on this flight. */
  warm: boolean
  /** The zip line of the rivers that carries him, or below 0. */
  zip: number
  /** Only in the oceans (rush/ocean.ts): the wave that he rides, or his way in the clouds, and metres that it lifts him. */
  high: Ride | null; lift: number
  /** The queens, who are his lives. `here`: she still watches him. `saver`: the one who carries him or flies off now. */
  queens: { here: boolean; pos: Vec3 }[]; saver: number | null
  /** No queen is left: one more fall, and the level begins again. */
  last: boolean
  /** Golden crowns: those of the level, and one that comes after the last queen has gone. */
  crowns: { pos: Vec3; taken: boolean }[]
  /** How far the friend is on the way, in rows, and how many of the four he has caught. */
  friend: number; caught: number
  /** Per banana of `level.trail`: is it gone? */
  eaten: boolean[]
  /** The lesson that comes next or waits now, and the one button that should glow now, or null. The glow also comes at a place where he fell before, and when a boss can be hit. */
  lesson: LessonState | null; glow: Move | null
  /** The last flag that he has passed: its number in `course.flags`, or -1. */
  flag: number
  /** Optional outfit for one course. Pulse records when the power fired. */
  hero?: { id: import('../heroes/gear.ts').HeroId; pulse: number; doubled: boolean; converted: number; gate?: { row: number; path: number } }
  /** A toy on the course that is helping him now, until the marked obstacle. */
  gadget?: import('./rush/gadgets.ts').Active
  /** Only at a boss. */
  foe?: FoeState
}
/** The fight with a boss of the rush: rush/foe.ts. What is drawn of the boss himself is in `GameState.boss`. */
export type FoeState = {
  /** The current chapter riddle, also read by the actor and the arena. */
  puzzle?: import('./rush/levels/puzzle.ts').Puzzle
  /** Hearts that are left, and rounds that were played. */
  hearts: number; round: number
  /** Leaves before the lens: 0 open, 1 closed. While they are closed he is set to the next bend. */
  veil: number
  /** The boss on the way: metres along it, how far he is ahead of the monkey, and to the side of the middle. */
  z: number; lead: number; side: number
  /** He turns to something beside him: -1 left, 1 right, 0 to the monkey. */
  look: number
  /** Per mark of the course (`Course.marks`): the boss has passed it, and it is ready. */
  ready: boolean[]
  /** The key turns: 0 to 1 while the boss carries, pulls or throws him, else -1. `right`: he has done the right thing at its end. */
  ride: number; right: boolean
  /** Seconds since the last hit of the player, or -1. */
  struck: number
  /** Seconds without a hit, and how much is told by now: 1 the friend points, 2 the thing glows, 3 words. */
  idle: number; hint: 0 | 1 | 2 | 3
  /** The mark that is the key now, or -1. */
  key: number
  /** Only the giant poop: the strings of bananas on this bend. `over`: what lies under it. `taken`: seconds since the monkey has pulled it down, or -1. */
  strings?: { path: number; from: number; to: number; over: 'water' | 'puddle' | 'little'; taken: number }[]
  /** The string that he wants or eats, or -1. */
  pick?: number
}

export type GameState = {
  rush?: RushState
  level: Level
  time: number
  phase: Phase
  phaseTime: number
  monkey: {
    id: MonkeyId
    pos: Vec3            // the gripping hand while hanging, the body center in flight
    vel: Vec3
    vine: number | null
    swing: number        // radians along the aim direction, negative = pulled back
    heading: number
    eating: number       // 1 = just grabbed a banana, 0 = done
    safe: number         // seconds of safety after a hit
    bounces: number
  }
  aim: AimState
  bananas: number
  peels: number
  taken: boolean[]       // per vine: is its banana gone?
  down?: boolean[]       // per vine: has it dropped? Only around a boss, and it grows back
  hazards: HazardState[]
  flying: PeelState[]
  queen: { pos: Vec3; sees: boolean; catching: boolean }
  lastFlag: number
  hint: number | null    // vine to point at when the player is lost
  hiddenFalls: number
  stats: { hops: number; misses: number; bumps: number; catches: number; resets: number }
  boss: BossState | null
  goals: { friends: boolean; bananas: boolean; hiddenWay: boolean }
}

export type GameEvent =
  | { type: 'gadget'; chapter: import('./rush/chapters.ts').Chapter }
  | { type: 'grab'; vine: number; clean: boolean }
  | { type: 'sign'; hazard: number } | { type: 'active'; hazard: number } | { type: 'land'; hazard: number }
  | { type: 'bump'; hazard: number } | { type: 'fall'; seen: boolean } | { type: 'catch' } | { type: 'splash'; pos: Vec3; /** False: he plops onto land. */ water: boolean } | { type: 'wall'; pos: Vec3 }
  | { type: 'restart'; vine: number } | { type: 'arrive' }
  | { type: 'bossMode'; mode: string } | { type: 'bossHit'; stage: number } | { type: 'bossNo'; pos: Vec3 } | { type: 'bossWon' }
  | { type: 'won' }
  /** The rush: a banana in passing, another path, up and down, a press against the bank, and a danger that he passed very closely. */
  | { type: 'snack'; bananas: number } | { type: 'lane'; way: -1 | 1 } | { type: 'leap' } | { type: 'slide' } | { type: 'edge'; way: -1 | 1 } | { type: 'near' }
  /** A lily pad throws him over the trees. */
  | { type: 'fling' }
  /** He flies over the edge of a waterfall, holds on to a zip line, or comes into the rapids. */
  | { type: 'dive' }
  | { type: 'zip' }
  | { type: 'rapids' }
  /** The oceans: he jumps onto a wave, a wave only washes over him, and a jellyfish (or the whale) throws him to the clouds. */
  | { type: 'surf'; giant: boolean } | { type: 'foam' } | { type: 'jelly'; whale: boolean }
  /** The lighthouse shows the next rows. */
  | { type: 'beam' }
  /** The volcano: a vent lifts him, and the great ball ahead breaks a wall, or a small one bounces off. */
  | { type: 'lift' }
  | { type: 'smash'; great: boolean; pos: Vec3 }
  /** He has caught up with a friend: which one of the four. */
  | { type: 'tag'; friend: number }
  /** A golden crown: a queen comes back, or all are still here and he gets bananas. The last queen has gone. The level is lost and begins again. */
  | { type: 'crown'; back: boolean } | { type: 'last' } | { type: 'lost' }
  /** A boss of the rush: a vine tears and takes him along, and he bursts through the leaves into the next bend. */
  /** The giant poop: the monkey has pulled down a string of bananas. `good`: not the one over the puddle. */
  | { type: 'string'; path: number; good: boolean }
  | { type: 'tear'; vine: number } | { type: 'bend' }
  /** The half gnawed vine, which beats him, swings and creaks. */
  | { type: 'creak'; vine: number }
  /** A lesson: the right press came, the `got`th of `of`. Another button than the one that is wanted: nothing happens. */
  | { type: 'learned'; move: Move; got: number; of: number } | { type: 'nope'; move: Move }
  /** He passes a flag. From there he goes on after his last life. */
  | { type: 'flag'; flag: number }
  /** A heavy boss lands on the water. Power from 0 to 1. */
  | { type: 'stomp'; pos: Vec3; power: number }

/** A move by the name of its button. */
export type Move = 'left' | 'right' | 'up' | 'down'
/** A lesson: the way waits for this press. `got` of `of` are done. `waiting`: he hangs still now, for so many seconds (`waits`). */
export type LessonState = { wants: Move; got: number; of: number; waiting: boolean; waits: number }
/** The four moves of the thumbs. */
export type Command = { type: 'lane'; way: -1 | 1 } | { type: 'up' } | { type: 'down' }

/** `buttons`: four buttons on the glass instead of swipes. */
export type Settings = { music: boolean; sound: boolean; reducedMotion: boolean; buttons?: boolean; shortSwipe?: boolean; gentle?: boolean }
export type Quality = 'low' | 'middle' | 'high'

/** src/sim/index.ts exports: createGame(level, monkey, known), step(state, commands, dt) -> GameEvent[]. Fixed step 1/60. */
/** src/scene/index.ts exports: createScene(canvas, quality): SceneApi */
export type SceneApi = {
  load(level: Level, monkey: MonkeyId, onProgress: (done: number) => void, hero?: import('../heroes/gear.ts').HeroId | null): Promise<void>
  /** This level comes next: its files are fetched early. */
  expect?(level: Level): void
  /** `before` and `now` are the two latest steps, `alpha` blends them. */
  render(before: GameState, now: GameState, alpha: number, dt: number): void
  event(event: GameEvent, state: GameState): void
  /** Where the queen who comes now, or the monkey, was in the last picture, in CSS px. Null: behind the lens. */
  spot?(who: 'queen' | 'monkey'): { x: number; y: number } | null
  resize(width: number, height: number, ratio: number): void
  /** Which page lies over the picture. Behind `title`, `map`, and `pick` the scene keeps drawing the loaded level with `render`, from a calm view of its own:
   *  title = the pond with the lighthouse, map = high over the way, in the light of `stop` (level 1 to 12), pick = the front of this monkey, right of the middle. `play` glides back behind the monkey. */
  screen?(name: 'title' | 'map' | 'pick' | 'play' | 'pause' | 'result', view?: { stop?: number; monkey?: MonkeyId }): void
  /** True while a level opens, up to 3 seconds: the rules and the display wait, and any touch or key ends it. `restart` at time 0 and then `screen('play')` start it. */
  opening?(): boolean
  setQuality(quality: Quality): void
  setReducedMotion(on: boolean): void
  stats(): { calls: number; triangles: number; textures: number; frameMs: number }
  dispose(): void
}
/** src/audio/index.ts exports: createAudio(): AudioApi */
export type AudioApi = {
  unlock(): Promise<void>
  event(event: GameEvent, state: GameState): void
  /** Called about 10 times per second. Drives music layers and loops. */
  update(state: GameState): void
  screen(name: 'title' | 'map' | 'play' | 'pause' | 'result'): void
  ui(kind: 'tap' | 'back' | 'open' | 'star' | 'unlock'): void
  settings(settings: Settings): void
  dispose(): void
}
