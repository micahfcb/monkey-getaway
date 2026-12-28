/**
 * Two thumbs in the lower corners. The left one picks a vine, and holding down swings back: letting go flies there. Nobody has to aim.
 * Where a peel matters, at a truck that sleeps in the way and around the beaver, the same press throws one.
 * No browser code, so scripted players can use it too.
 */
import type { Command, GameState, Vec3 } from '../sim/types.ts'
import { anchorAt } from '../sim/drift.ts'
import { wrap, yawTo } from '../sim/math.ts'
import { inTheWay } from '../sim/hazards.ts'
import { AIM, BOSS_PART } from '../sim/tuning.ts'
import { PART } from '../sim/bosses/beaver.ts'

/** Seconds from the press to the full swing back, and from the hop to the grab. */
const RISE = 0.45, LEAD = 0.9
/** The friends at the end, as a choice. */
const FRIENDS = -1
const LOGS = 6

export type Thumbs = {
  /** One choice to the left or to the right. */
  pick(way: -1 | 1): void
  press(): void
  lift(): void
  /** Lets go without a flight. */
  drop(): void
  /** The commands of this step. It also writes into `aim` what the picture has to show. */
  read(s: GameState, dt: number): Command[]
}

export function createThumbs(): Thumbs {
  let down = false, pressed = false, lifted = false, dropped = false, held = 0, vine: number | null = -9, choice: number | null = null, log: number | null = null, turn = 0, pulling = false, spent = false
  const spot = (s: GameState, id: number, ahead = 0): Vec3 => (id === FRIENDS ? s.level.goal : anchorAt(s.level.vines[id], s.time + ahead))
  const yawOf = (s: GameState, id: number, ahead = 0) => { const v = s.level.vines[s.monkey.vine!], moves = !!v.drift || (id >= 0 && !!s.level.vines[id].drift); return wrap(yawTo(anchorAt(v, s.time), spot(s, id, moves ? ahead : 0)) - (s.aim.base ?? v.base ?? 0)) }
  /** Everything that he can fly to from here, from left to right. */
  const choices = (s: GameState): number[] => {
    const from = s.level.vines[s.monkey.vine!], ids: number[] = from.next.length ? from.next.filter((n) => !s.down?.[n]) : [FRIENDS]
    for (const v of s.level.vines) if (v.next.includes(from.id) && !s.down?.[v.id] && !v.small && !ids.includes(v.id)) ids.push(v.id)
    return ids.filter((id) => Math.abs(yawOf(s, id)) < AIM.yawMost).sort((a, b) => yawOf(s, a) - yawOf(s, b))
  }
  /** At the beaver: himself and each log. Where a peel does something is his secret, so the first one is always he himself. */
  const logsOf = (s: GameState): number[] => {
    const { boss } = s
    if (boss?.id !== 'beaver' || (boss.mode !== 'proud' && boss.mode !== 'look' && boss.mode !== 'run')) return []
    return [PART.belly, ...Array.from({ length: LOGS }, (_, i) => PART.log + i)].filter((i) => boss.parts[i].on).sort((a, b) => yawTo(s.monkey.pos, boss.parts[a].pos) - yawTo(s.monkey.pos, boss.parts[b].pos))
  }
  const step = (list: number[], now: number | null) => list[Math.min(list.length - 1, Math.max(0, Math.max(0, list.indexOf(now!)) + turn))]
  return {
    pick(way) { turn = way },
    press() { if (!down) { down = pressed = true; held = 0 } },
    lift() { if (down) { down = false; lifted = true } },
    drop() { down = pressed = lifted = false; dropped = true },
    read(s, dt) {
      const { aim } = s, out: Command[] = [], hangs = s.phase === 'ready' || s.phase === 'hang' || s.phase === 'pull'
      const stop = () => { if (pulling) out.push({ type: 'cancel' }); pulling = false }
      aim.mark = null; aim.throws = false; aim.choices = 0
      if (dropped) { stop(); dropped = false }
      if (!hangs || s.monkey.vine === null) { aim.picked = null; pulling = false; turn = 0; if (lifted) lifted = pressed = false; if (s.phase !== 'swing' && s.phase !== 'fly') spent = down; return out }
      const list = choices(s), logs = logsOf(s)
      if (s.monkey.vine !== vine || !list.includes(choice!)) { vine = s.monkey.vine; choice = s.level.vines[vine].next.find((n) => list.includes(n)) ?? list[0] ?? null; held = 0 }
      if (turn && list.length && !(logs.length && s.peels)) choice = step(list, choice)
      // What a press means now.
      const nap = choice === null || !s.peels ? undefined : s.hazards.find((h) => s.level.hazards[h.id].parks !== undefined && (h.phase === 'away' || h.phase === 'sign') && Math.hypot(h.pos.x - s.level.hazards[h.id].from.x, h.pos.z - s.level.hazards[h.id].from.z) < 0.1 && inTheWay(spot(s, vine!), spot(s, choice!), h.pos))
      const throwsLog = logs.length > 0 && s.peels > 0
      if (throwsLog) {
        if (!logs.includes(log!)) log = logs.includes(PART.belly) ? PART.belly : logs[0]
        if (turn) log = step(logs, log)
        aim.choices = logs.length; aim.mark = s.boss!.parts[log!].pos
      } else {
        log = null
        aim.choices = list.length
        if (nap) aim.mark = nap.pos
      }
      turn = 0
      aim.picked = choice; aim.throws = throwsLog || !!nap
      const flying = s.flying.length > 0
      if (pressed && aim.throws && !pulling) {
        pressed = lifted = false; spent = true
        if (!flying) out.push({ type: 'throw', hazard: throwsLog ? BOSS_PART + log! : nap!.id })
      }
      pressed = false
      if (lifted) {
        lifted = false
        if (pulling) out.push({ type: 'release' })
        pulling = spent = false
        return out
      }
      if (!down) { spent = false; return out }
      if (spent || choice === null) return out
      held += dt; pulling = true
      out.push({ type: 'aim', pull: Math.max(0.05, Math.min(1, held / RISE)), yaw: yawOf(s, choice, LEAD) })
      return out
    },
  }
}
