/** Copies the state for the picture, which blends between the two latest steps. */
import type { BossState, GameState, Vec3 } from './types.ts'
import { put, vec } from './math.ts'

/** A place for one more copy of the state. The picture blends between two of them. */
export const copyOf = (s: GameState): GameState => copyInto(
  { ...s, ...(s.rush && { rush: structuredClone(s.rush) }), monkey: { ...s.monkey, pos: vec(), vel: vec() }, aim: { ...s.aim, landing: null, path: [] }, taken: [], ...(s.down && { down: [] }), boss: null, hazards: s.hazards.map((h) => ({ ...h, pos: vec(), vel: vec() })), flying: [], queen: { ...s.queen, pos: vec() }, stats: { ...s.stats }, goals: { ...s.goals } }, s)

/** Copies everything the picture reads. It reuses the objects of `to`, so play makes almost no garbage. */
export function copyInto(to: GameState, from: GameState): GameState {
  to.time = from.time; to.phase = from.phase; to.phaseTime = from.phaseTime
  const { pos, vel } = to.monkey
  put(pos, from.monkey.pos); put(vel, from.monkey.vel)
  Object.assign(to.monkey, from.monkey); to.monkey.pos = pos; to.monkey.vel = vel
  const { path } = to.aim, landing = to.aim.landing ?? vec()
  Object.assign(to.aim, from.aim); to.aim.path = path
  to.aim.landing = from.aim.landing && (put(landing, from.aim.landing), landing)
  putAll(path, from.aim.path)
  to.bananas = from.bananas; to.peels = from.peels
  to.taken.length = from.taken.length
  for (let i = 0; i < from.taken.length; i++) to.taken[i] = from.taken[i]
  from.hazards.forEach((h, i) => {
    const mine = to.hazards[i]
    mine.phase = h.phase; mine.phaseTime = h.phaseTime; put(mine.pos, h.pos); put(mine.vel, h.vel)
    if (h.afloat !== undefined) mine.afloat = h.afloat
    if (h.dizzy !== undefined) mine.dizzy = h.dizzy
  })
  to.flying.length = Math.min(to.flying.length, from.flying.length)
  from.flying.forEach((p, i) => {
    const mine = (to.flying[i] ??= { ...p, pos: vec(), vel: vec() })
    mine.id = p.id; mine.target = p.target; mine.landed = p.landed; put(mine.pos, p.pos); put(mine.vel, p.vel)
  })
  put(to.queen.pos, from.queen.pos); to.queen.sees = from.queen.sees; to.queen.catching = from.queen.catching
  to.lastFlag = from.lastFlag; to.hint = from.hint; to.hiddenFalls = from.hiddenFalls
  Object.assign(to.stats, from.stats); Object.assign(to.goals, from.goals)
  if (from.down) (to.down ??= []).splice(0, Infinity, ...from.down)
  if (from.rush && to.rush) {
    const { eaten, queens, crowns } = to.rush; Object.assign(to.rush, from.rush); to.rush.eaten = eaten; to.rush.queens = queens; to.rush.crowns = crowns
    from.rush.eaten.forEach((e, i) => { eaten[i] = e })
    from.rush.queens.forEach((q, i) => { queens[i].here = q.here; put(queens[i].pos, q.pos) })
    from.rush.crowns.forEach((c, i) => { const mine = (crowns[i] ??= { pos: vec(), taken: false }); mine.taken = c.taken; put(mine.pos, c.pos) }); crowns.length = from.rush.crowns.length
  }
  to.boss = from.boss && copyBoss(to.boss, from.boss)
  return to
}
function copyBoss(to: BossState | null, from: BossState): BossState {
  if (!to) return structuredClone(from)
  const { pos, parts } = to
  Object.assign(to, from); to.pos = pos; to.parts = parts
  put(pos, from.pos)
  from.parts.forEach((p, i) => { parts[i].on = p.on; put(parts[i].pos, p.pos) })
  return to
}
function putAll(to: Vec3[], from: Vec3[]): void {
  to.length = Math.min(to.length, from.length)
  for (let i = 0; i < from.length; i++) put((to[i] ??= vec()), from[i])
}
