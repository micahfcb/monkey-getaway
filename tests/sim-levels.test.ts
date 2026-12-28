/** Each level is fair before anybody plays it. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ALL_LEVELS as LEVELS } from '../src/sim/index.ts'
import { isFerry } from '../src/sim/drift.ts'
import { inTheWay, jumpAt, touches } from '../src/sim/hazards.ts'
import { DEG, flat, inside, vec, wrap, yawTo } from '../src/sim/math.ts'
import { crosses } from '../src/sim/players/hands.ts'
import { blocks, queenAt } from '../src/sim/sight.ts'
import { createGame, step } from '../src/sim/index.ts'
import type { Blocker, Level, Vec3, Vine } from '../src/sim/types.ts'
import { AIM, FLIGHT, HAND, STEP, SWING } from '../src/sim/tuning.ts'

const wet = (l: Level, p: { x: number; z: number }) => inside(l.shore, p.x, p.z) && !(l.islands ?? []).some((i) => inside(i, p.x, p.z))
/** The ring around a boss looks in all directions, and has its own test. */
const inRing = (v: Vine) => v.base !== undefined
/** Crates under a parked truck: whoever may fly there flies over them. */
const low = (b: Blocker) => b.size.y < 1.5
/** A parked truck stands across, so it needs more room beside it than its radius says. */
const LONG = 0.7
/** Drifting vines are measured at the middle of their way here, and ferries not at all. `sim-river.test.ts` follows them through their whole rhythm. */
const hops = (l: Level) => l.vines.filter((v) => !inRing(v)).flatMap((v) => v.next.map((n) => [v, l.vines[n]] as const)).filter((hop) => !hop.some(isFerry))
const along = (a: Vec3, b: Vec3, parts: number) => Array.from({ length: parts + 1 }, (_, i) => ({ x: a.x + ((b.x - a.x) * i) / parts, y: a.y + ((b.y - a.y) * i) / parts, z: a.z + ((b.z - a.z) * i) / parts }))
const outside = (b: Blocker, p: { x: number; z: number }) => {
  const x = p.x - b.pos.x, z = p.z - b.pos.z, c = Math.cos(b.yaw), s = Math.sin(b.yaw)
  return Math.hypot(Math.max(0, Math.abs(x * c - z * s) - b.size.x / 2), Math.max(0, Math.abs(x * s + z * c) - b.size.z / 2))
}

for (const l of LEVELS) {
  test(`${l.id}: the ways`, () => {
    l.vines.forEach((v, i) => assert.equal(v.id, i))
    for (const v of l.vines) assert.ok(wet(l, v.anchor), `vine ${v.id} hangs over land`)
    for (const [a, b] of hops(l)) {
      const far = flat(a.anchor, b.anchor), turn = Math.abs(yawTo(a.anchor, b.anchor))
      assert.ok(far > 4.8 && far <= FLIGHT.reachFull, `${a.id} to ${b.id} is ${far.toFixed(1)}`)
      assert.ok(turn < AIM.yawMost - 15 * DEG, `${a.id} to ${b.id} turns ${(turn / DEG).toFixed(0)}`)
      for (const block of l.blockers) if (!low(block)) for (const p of along(a.anchor, b.anchor, 20)) assert.ok(outside(block, p) >= 0.75, `${a.id} to ${b.id} flies through the ${block.kind} at ${block.pos.z}`)
    }
    // Pulled back for the next hop, he does not hang inside a house either.
    for (const [a, b] of hops(l)) {
      const turn = yawTo(a.anchor, b.anchor), back = (a.length + HAND) * Math.sin(SWING.pullAngle)
      const end = { ...a.anchor, x: a.anchor.x - back * Math.sin(turn), z: a.anchor.z - back * Math.cos(turn) }
      for (const block of l.blockers) if (!low(block)) for (const p of along(a.anchor, end, 12)) assert.ok(outside(block, p) > 0.4, `pulled back at ${a.id} for ${b.id} he is in the ${block.kind} at ${block.pos.z}`)
    }
    const last = l.vines.find((v) => !v.next.length)
    assert.ok(!wet(l, l.goal) && (l.arena ? !last : flat(last!.anchor, l.goal) <= FLIGHT.reachFull), 'the friends stand on land, in reach or behind the boss')
    for (const h of l.hazards) assert.ok(!wet(l, h.from) && !wet(l, h.to), `hazard ${h.id} starts and lands on a bank`)
    for (const h of l.hazards) for (const b of l.blockers) if (!(low(b) && flat(b.pos, h.from) < 0.01)) for (const p of along(h.from, h.to, 40)) assert.ok(outside(b, p) > h.radius * 0.8, `hazard ${h.id} jumps into the ${b.kind} at ${b.pos.z}`)
    // Two that rest on the same bank stand side by side, so that each sign can be read.
    for (const h of l.hazards) for (const o of l.hazards) if (h.id < o.id) for (const a of [h.from, h.to]) for (const b of [o.from, o.to]) assert.ok(flat(a, b) > h.radius + o.radius + (h.parks ?? o.parks ? LONG : 0), `hazards ${h.id} and ${o.id} stand ${flat(a, b).toFixed(1)} apart`)
    // Nobody waits inside of the crates of another one.
    for (const h of l.hazards) for (const b of l.blockers) if (low(b) && flat(b.pos, h.from) > 0.01) for (const p of [h.from, h.to]) if (h.parks !== Infinity || p === h.from) assert.ok(outside(b, p) > h.radius, `hazard ${h.id} stands in the crates at ${b.pos.z}`)
    for (const b of l.blockers) assert.ok(!wet(l, b.pos), `the ${b.kind} at ${b.pos.z} stands on land`)
  })

  if (l.arena) test(`${l.id}: the ring around the boss`, () => {
    const { center, radius, first, count } = l.arena!, ring = l.vines.slice(first, first + count)
    assert.ok(ring.length === count && ring.every(inRing) && l.vines.filter(inRing).length === count)
    for (const v of ring) {
      const next = l.vines[v.next[0]], turn = wrap(yawTo(v.anchor, next.anchor) - v.base!), him = wrap(yawTo(v.anchor, center) - v.base!)
      assert.ok(v.seen && v.banana && next.base !== undefined && Math.abs(flat(v.anchor, center) - radius) < 0.01, `vine ${v.id}`)
      assert.ok(turn > 20 * DEG && turn < AIM.yawMost - 15 * DEG && him < 0 && him > -30 * DEG, `from ${v.id} the way out is right of him`)
      assert.ok(flat(v.anchor, next.anchor) > 4.8 && flat(v.anchor, next.anchor) < 5.6)
    }
    const s = createGame(l, 'yaya', 0, 1)
    for (const p of s.boss!.parts) if (p.id.startsWith('tree')) assert.ok(!wet(l, p.pos), `${p.id} stands in the water`)
  })

  test(`${l.id}: flags, hidden ways, and bananas`, () => {
    for (const v of l.vines.filter((v) => v.way === 'hidden')) assert.ok(!v.seen, `hidden vine ${v.id} is seen`)
    // Back to the flag: at most 6 vines.
    const deep = (id: number, count: number): void => {
      const v = l.vines[id]
      assert.ok(count <= 6, `vine ${id} is ${count} vines after a flag`)
      for (const n of v.next) if (!l.vines[n].flag) deep(n, count + 1)
    }
    for (const v of l.vines.filter((v) => v.flag)) { assert.ok(v.seen, `flag ${v.id} is hidden`); deep(v.id, 0) }
    const sum = (ids: number[]) => ids.reduce((n, id) => n + (l.vines[id].bunch ?? 0), 0)
    const best = (id: number, hidden: boolean): number[] => {
      const { next } = l.vines[id], n = next.find((k) => (l.vines[k].way === 'hidden') === hidden) ?? next[0]
      return n === undefined || inRing(l.vines[n]) ? [id] : [id, ...best(n, hidden)]
    }
    const open = sum(best(0, false)), brave = sum(best(0, true))
    assert.ok(brave >= 1.45 * open, `hidden ways pay ${brave} against ${open}`)
    assert.ok(l.bananaGoal > open && l.bananaGoal <= brave - 2, 'the banana goal needs a hidden way, and forgives one catch')
  })

  if (l.place === 'pond') test(`${l.id}: in two places or more a peel opens a way or saves five seconds`, () => {
    const places = hops(l).filter(([a, b]) => l.hazards.some((h) => h.parks !== undefined && h.parks + h.sign >= 5 && inTheWay(a.anchor, b.anchor, h.from)))
    assert.ok(places.length >= 2 && places.some(([a, b]) => a.way === 'main' && b.way === 'main'), `${places.length} places`)
    // He has a peel by then, from the bananas on the way since the start or the last place.
    let peels = 0
    for (let v = l.vines[0]; v && !inRing(v); v = l.vines[v.next[0]]) { peels += v.bunch ?? 0; if (places.some(([a]) => a === v)) { assert.ok(peels >= 1, `no peel before ${v.id}`); peels = 0 } }
  })

  if (l.number === 1) test('pond-1: the open way is open: she sees every vine of it', () => {
    for (const v of l.vines) assert.equal(v.seen, v.way === 'main', `vine ${v.id}`)
  })

  test(`${l.id}: her sight agrees with rays that nobody computed for the level`, () => {
    for (const v of l.vines) {
      const queen = queenAt(l.queenPath, v.anchor.z, vec()), body = { ...v.anchor, y: v.anchor.y - v.length - HAND }
      // March along the ray in small steps and look for a wall.
      const wall = along(queen, body, 800).some((p) => l.blockers.some((b) => p.y < b.size.y && outside(b, p) === 0))
      assert.equal(v.seen, !wall, `vine ${v.id}`)
      // The answer is not a close call: 0.4 m more or less changes nothing.
      for (const d of [-0.4, 0.4]) assert.equal(!l.blockers.some((b) => blocks(b, { ...queen, z: queen.z + d }, { ...body, x: body.x + d })), v.seen, `vine ${v.id} is a close call`)
    }
  })

  test(`${l.id}: every crossing opens without a peel, and hanging is safe`, () => {
    const s = createGame(l)
    const longest = Math.max(...l.hazards.map((h) => 2 * (h.away + h.sign + h.active)))
    for (const h of l.hazards) if (h.parks === Infinity) for (const [a, b] of hops(l)) if (inTheWay(a.anchor, b.anchor, h.from)) assert.ok(b.way === 'hidden' && a.next.some((n) => l.vines[n].way === 'main'), 'a way without a peel stays open')
    // Which vines and which moments of a hop does each hazard close? Watched over two full rounds.
    const closed = hops(l).map(([a, b]) => ({ a, b, moments: [] as boolean[] }))
    for (let t = 0; t < longest * 6; t += STEP) {
      step(s, [], STEP)
      for (const h of s.hazards) if (h.phase === 'active') for (const v of l.vines) assert.ok(!touches(l.hazards[h.id], h.pos, { ...v.anchor, y: v.anchor.y - v.length - HAND }), `hazard ${h.id} hits the hanging monkey at ${v.id}`)
      for (const c of closed) c.moments.push(s.hazards.some((h) => h.phase === 'active' && crosses(c.a.anchor, c.b.anchor, l.hazards[h.id].from, l.hazards[h.id].to)))
    }
    // A nap ends only when somebody waits, so its jump is looked at by itself.
    for (const h of l.hazards) if (h.parks !== undefined) for (let t = 0; t <= 1; t += 0.02) {
      const pos = vec()
      jumpAt(h, false, t, pos)
      for (const v of l.vines) assert.ok(!touches(h, pos, { ...v.anchor, y: v.anchor.y - v.length - HAND }), `hazard ${h.id} wakes up into the monkey at ${v.id}`)
    }
    for (const c of closed) {
      if (!c.moments.includes(true)) continue
      let open = 0, best = 0
      for (const m of c.moments) { open = m ? 0 : open + STEP; best = Math.max(best, open) }
      // A hop is in danger for less than 1 s. The rest is time to see the gap.
      assert.ok(best >= 1.8, `${c.a.id} to ${c.b.id} is open for ${best.toFixed(1)} s at most`)
    }
    // On the open way a sign is as long as a careful hop. Only a hidden way may ask for more.
    for (const h of l.hazards) {
      const open = hops(l).some(([a, b]) => a.way === 'main' && b.way === 'main' && crosses(a.anchor, b.anchor, h.from, h.to))
      assert.ok(h.sign >= (open ? 1.3 : 1.1), `sign of ${h.id}`)
    }
  })
}
