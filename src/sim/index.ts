/**
 * The rules of Monkey Getaway. No browser code here: the same commands always give the same run.
 * createGame() makes a state, step() moves it by one fixed step and says what happened.
 */
import type { Command, GameEvent, GameState, Level, MonkeyId } from './types.ts'
import { clampYaw, clearLanding } from './aim.ts'
import { bossNudges, meetBoss, moveBoss } from './bosses/index.ts'
import { inTheWay, moveHazards, movePeels, passGuest, standsInWay, startHazards, throwPeel, touches, wake } from './hazards.ts'
import { clamp, vec, yawTo } from './math.ts'
import { arrive, bodyOf, caught, enter, fly, hang, hangOn, letGo, onVine, pull, restart, swing } from './monkey.ts'
import { queenAt } from './sight.ts'
import { newState, type Sim } from './state.ts'
import { BANANA, BOSS, MISSES_BEFORE_HINT, NUDGE, QUEEN, STEP, SWING, TEACH, TIMES } from './tuning.ts'

export { ALL_LEVELS, LEVELS } from './levels/index.ts'
export { copyInto, copyOf } from './state.ts'
export { anchorAt } from './drift.ts'
export { BOSS_PART, HAND, STEP } from './tuning.ts'

/** `skill` from 0 to 1 only fades the aim help. The rules stay the same for everybody. */
/** `bossStage`: begin right at the boss of this level, at the stage that was reached before. */
export function createGame(level: Level, monkey: MonkeyId = 'yaya', skill = 0, bossStage?: 1 | 2 | 3): GameState {
  const s = newState(level, monkey, clamp(skill, 0, 1))
  startHazards(s)
  if (bossStage && level.arena) {
    hangOn(s, level.arena.first)
    s.lastFlag = level.arena.first; s.peels = BOSS.start
    queenAt(level.queenPath, s.monkey.pos.z, s.queen.pos); s.queen.sees = level.vines[level.arena.first].seen
    meetBoss(s, bossStage)
  }
  return s
}

export function step(state: GameState, commands: readonly Command[], dt: number = STEP): GameEvent[] {
  const s = state as Sim, events: GameEvent[] = []
  s.time += dt; s.phaseTime += dt
  for (const c of commands) obey(s, c, events)
  s.monkey.safe = Math.max(0, s.monkey.safe - dt)
  s.monkey.eating = Math.max(0, s.monkey.eating - dt / BANANA.eating)
  // Around a boss the road is behind him: the trucks have the evening off.
  if (!s.boss) moveHazards(s, dt, events)
  movePeels(s, dt, events)
  moveBoss(s, dt, events)
  const own = dt * s.own.stats.pace
  switch (s.phase) {
    case 'ready': case 'hang': hang(s, dt, events); break
    case 'pull': pull(s, dt, events); break
    case 'swing': swing(s, own, events); break
    case 'fly': fly(s, own, events); break
    case 'caught': caught(s, dt, events); break
    case 'splash': if (s.phaseTime >= TIMES.splash) restart(s, events); break
    case 'bossIntro': hang(s, dt, events); break
    case 'bossWon':
      hang(s, dt, events)
      if (s.phaseTime >= BOSS.bye) { enter(s, 'won'); events.push({ type: 'won' }) }
      break
    case 'arrive':
      arrive(s, dt)
      if (s.phaseTime >= TIMES.arrive) { enter(s, 'won'); events.push({ type: 'won' }) }
      break
  }
  if (!s.boss && s.level.boss && onVine(s) && s.monkey.vine === s.level.arena?.first) meetBoss(s)
  bump(s, events)
  glide(s, dt)
  hint(s, dt, events)
  return events
}

function obey(s: Sim, c: Command, events: GameEvent[]): void {
  const { finger, trail } = s.own
  switch (c.type) {
    case 'aim':
      if (s.phase === 'bossIntro' || s.phase === 'bossWon') break
      finger.down = true; finger.pull = clamp(c.pull, 0, 1); finger.yaw = clampYaw(c.yaw)
      break
    case 'cancel':
      finger.down = false; s.own.lastPull = s.time
      if (s.phase === 'pull' && !s.own.commit) letGo(s, 0, 0)
      break
    case 'release': {
      if (!finger.down) break
      finger.down = false
      // The strongest moment of the last instant counts. The newest one wins when they are equal.
      let best = { pull: finger.pull, yaw: finger.yaw }
      if (s.phase === 'pull') for (let i = trail.length - 1; i >= 0; i--) if (trail[i].pull > best.pull + 0.03) best = trail[i]
      const flick = s.phase === 'pull' && s.phaseTime < SWING.windUp && best.pull >= SWING.flick && s.own.meant
      const rested = s.own.settled >= SWING.rested
      s.own.lastPull = s.time
      if (flick) s.own.settled = 1
      if (s.phase === 'pull' && !s.own.commit) letGo(s, s.own.meant || s.phaseTime >= SWING.hold || rested ? best.pull : 0, best.yaw, flick ? SWING.windUp : SWING.commit)
      else if (s.phase === 'ready' || s.phase === 'hang') letGo(s, best.pull, best.yaw)
      else if (s.phase === 'fly') s.own.early = { ...best, time: s.time }
      break
    }
    case 'throw': throwPeel(s, c.hazard, events); break
  }
}

const body = vec()
/**
 * Only a vehicle in its jump, or one that stands in the way, can hurt, and only once: he loses his flight, never more.
 * On a vine he is safe, also pulled far back: there the player looks ahead and cannot see what crosses behind him.
 */
function bump(s: Sim, events: GameEvent[]): void {
  const forward = s.phase === 'fly' || (s.phase === 'swing' && s.monkey.swing > 0)
  if (!forward || s.own.fell || s.monkey.safe > 0) return
  bodyOf(s, body)
  passGuest(s, body, events)
  for (const h of s.hazards) {
    if ((h.phase !== 'active' && !standsInWay(s, h)) || !touches(s.level.hazards[h.id], h.pos, body)) continue
    if (s.monkey.vine !== null) { s.own.from = s.monkey.vine; s.monkey.vine = null; s.own.sank = false; Object.assign(s.monkey.pos, body); enter(s, 'fly') }
    s.own.fell = true; s.stats.bumps++; s.own.bumped[h.id]++; s.monkey.safe = TIMES.safe
    const { vel } = s.monkey
    vel.x = vel.x * 0.2 + h.vel.x * 0.25; vel.z = vel.z * 0.2 + h.vel.z * 0.25; vel.y = 3.2
    clearLanding(s)
    events.push({ type: 'bump', hazard: h.id })
    wake(s, h, events)
    return
  }
}

const goal = vec()
/** She glides level with the player, a little ahead. */
function glide(s: Sim, dt: number): void {
  if (s.queen.catching) return
  queenAt(s.level.queenPath, s.monkey.pos.z, goal)
  const k = 1 - Math.exp(-QUEEN.follow * dt), { pos } = s.queen
  pos.x += (goal.x - pos.x) * k; pos.y += (goal.y - pos.y) * k; pos.z += (goal.z - pos.z) * k
}

/** Whoever gets no further for a while, or falls twice, sees where to go. */
function hint(s: Sim, dt: number, events: GameEvent[]): void {
  if (!onVine(s)) return
  s.own.sinceProgress += dt
  const from = s.level.vines[s.monkey.vine!], { next } = from, failed = s.own.misses[from.id] >= MISSES_BEFORE_HINT
  const turn = next.length ? yawTo(from.anchor, s.level.vines[next[0]].anchor) : 0
  // The view and the finger begin turned. It changes only while no finger pulls.
  if (s.phase !== 'pull' && from.base === undefined) s.aim.base = failed ? NUDGE * turn : 0
  const lesson = s.level.number <= TEACH.levels && !s.own.diagonal && Math.abs(turn) > TEACH.turn && s.own.sinceProgress >= TEACH.after
  // Around a boss only a vine that is about to drop sends him on, or the boss himself.
  const called = !!s.boss && (s.own.shaky === s.monkey.vine || bossNudges(s))
  if (s.boss && !called) s.hint = null
  const missing = s.own.misses[from.id] > 0 || 3 * s.stats.misses > s.stats.hops
  const stuck = s.boss ? called : s.own.sinceProgress >= (missing ? TIMES.hintMissed : TIMES.hint) || failed || lesson
  if (!stuck || !next.length) return
  // Nobody is sent into a truck that stands there.
  if (s.hazards.some((h) => standsInWay(s, h) && inTheWay(from.anchor, s.level.vines[next[0]].anchor, h.pos))) { s.hint = null; return }
  if (s.hint === next[0]) return
  s.hint = next[0]
  events.push({ type: 'hint', vine: next[0] })
}
