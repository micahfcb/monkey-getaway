// The shared contract. The rules own the state. Scene, sound, and interface only read it.
// Units: 1 = the height of the monkey. Axes: x right, y up, z forward (toward the friends).
// The scene maps z to -Z of the renderer in one place. Change this file only through the lead.

export type Vec3 = { x: number; y: number; z: number }
export type PlaceId = 'pond' | 'river' | 'ocean' | 'volcano'
export type MonkeyId = 'yaya' | 'tiny' | 'long' | 'heavy' | 'bouncy'
export type BossId = 'beaver' | 'loop' | 'soccer' | 'poop'
export type HazardKind = 'truck' | 'jeep' | 'ball' | 'horse' | 'trex' | 'pig' | 'cow' | 'rock'
export type BlockerKind = 'farmhouse' | 'barn' | 'bigTree' | 'cliff' | 'crates'

/** A vine hangs from `anchor`. With `drift` that is the middle of its way: `anchorAt(vine, time)` tells where it hangs now. `seen` is computed once from blockers and the queen's path: it is the only truth about her sight. */
export type Vine = {
  id: number
  anchor: Vec3
  length: number
  way: 'main' | 'hidden'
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
  color?: number         // vehicles may have any color, except trucks (red and yellow) and jeeps (red)
  /** It drives over `level.bridges[bridge]` instead of jumping. `deck`: the shares of its way, from `from` to `to`, where the bridge begins and ends. */
  bridge?: number
  deck?: [start: number, end: number]
  /** It always comes from `from`, drives on out of the picture, and the next one rolls up. Missing: it turns around and comes back. */
  oneWay?: true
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
export type Bridge = { from: Vec3; to: Vec3; height: number; width: number }

export type Blocker = {
  kind: BlockerKind; pos: Vec3; size: Vec3; yaw: number
  /** A round hole through its depth, in the middle of its width. `y`: height of its middle. Only Tiny fits through. */
  hole?: { y: number; radius: number }
}

export type Level = {
  id: string             // 'pond-1'
  number: number         // 1 to 12
  place: PlaceId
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
  /** The ring of vines around the boss, after the last vine of the way. `first`: id of the vine where he comes in. */
  arena?: { center: Vec3; radius: number; first: number; count: number }
  bananaGoal: number     // for the second picture goal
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

export type GameState = {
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
  | { type: 'pullStart' } | { type: 'pump'; count: number } | { type: 'release'; power: number }
  | { type: 'takeoff' } | { type: 'grab'; vine: number; clean: boolean }
  | { type: 'eat'; bananas: number; peels: number }
  | { type: 'throw' } | { type: 'noPeel' } | { type: 'slip'; hazard: number } | { type: 'peelBounce'; pos: Vec3 }
  | { type: 'sign'; hazard: number } | { type: 'active'; hazard: number } | { type: 'land'; hazard: number }
  | { type: 'bump'; hazard: number } | { type: 'fall'; seen: boolean } | { type: 'catch' } | { type: 'splash'; pos: Vec3; /** False: he plops onto land. */ water: boolean } | { type: 'wall'; pos: Vec3 }
  | { type: 'restart'; vine: number } | { type: 'flag'; vine: number } | { type: 'sight'; sees: boolean }
  | { type: 'hint'; vine: number } | { type: 'arrive' }
  | { type: 'bossMode'; mode: string } | { type: 'bossHit'; stage: number } | { type: 'bossNo'; pos: Vec3 } | { type: 'bossWon' }
  | { type: 'won' }

/** Pull and yaw are absolute values of the running gesture. The input layer turns pixels into them. */
export type Command =
  | { type: 'aim'; pull: number; yaw: number }
  | { type: 'release' }
  | { type: 'cancel' }
  /** `hazard`: an id, or BOSS_PART (tuning.ts) + the place in `boss.parts`. */
  | { type: 'throw'; hazard?: number }

export type Settings = { music: boolean; sound: boolean; reducedMotion: boolean }
export type Quality = 'low' | 'middle' | 'high'

/** src/sim/index.ts exports: createGame(level, monkey, skill, bossStage?), step(state, commands, dt) -> GameEvent[], LEVELS. Fixed step 1/60. */
/** src/scene/index.ts exports: createScene(canvas, quality): SceneApi */
export type SceneApi = {
  load(level: Level, monkey: MonkeyId, onProgress: (done: number) => void): Promise<void>
  /** `before` and `now` are the two latest steps, `alpha` blends them. */
  render(before: GameState, now: GameState, alpha: number, dt: number): void
  event(event: GameEvent, state: GameState): void
  /** Which hazard is under this point of the canvas, in CSS px? Generous for fingers. For a boss: BOSS_PART + the place in `boss.parts`, only for parts that are `on` and can be hit. */
  pick(x: number, y: number): number | null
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
