/** The rules of one swing, a fall, a peel, and a whole trip. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isFerry } from '../src/sim/drift.ts'
import { gesture } from '../src/sim/gesture.ts'
import { copyInto, copyOf, createGame, LEVELS, step, STEP } from '../src/sim/index.ts'
import { flat, yawTo } from '../src/sim/math.ts'
import { createPlayer, type PlayerName } from '../src/sim/players/hands.ts'
import { inTheWay } from '../src/sim/hazards.ts'
import { playRound } from '../src/sim/players/run.ts'
import { hangOn } from '../src/sim/monkey.ts'
import type { Sim } from '../src/sim/state.ts'
import { FLIGHT, PEELS, QUEEN } from '../src/sim/tuning.ts'
import type { Command, GameEvent, GameState } from '../src/sim/types.ts'

const [pond1, pond2] = LEVELS
/** The commands of one finger: pull, hold, let go. Then nothing until the phase is one of `until`. */
function hop(s: GameState, pull: number, yaw: number, until: GameState['phase'][] = ['hang', 'arrive']): GameEvent[] {
  const all: GameEvent[] = []
  const go = (c: Command[] = []) => all.push(...step(s, c))
  for (let i = 1; i <= 45; i++) go([{ type: 'aim', pull: Math.min(1, i / 24) * pull, yaw }])
  go([{ type: 'release' }])
  for (let i = 0; i < 20; i++) go()
  for (let i = 0; i < 400 && !until.includes(s.phase); i++) go()
  return all
}
const toNext = (s: GameState, which = 0) => {
  const v = s.level.vines[s.monkey.vine!], to = v.next.length ? s.level.vines[v.next[which]].anchor : s.level.goal
  return { yaw: yawTo(v.anchor, to), far: flat(v.anchor, to) }
}
/** No vehicles, so that a test is about one thing. */
const calm = (n: number): GameState => createGame({ ...LEVELS[n], hazards: [] })
const has = (events: GameEvent[], type: GameEvent['type']) => events.some((e) => e.type === type)

test('a pull, a release, a flight, a grab, a banana', () => {
  const s = calm(0), events = hop(s, 0.9, toNext(s).yaw)
  assert.deepEqual(events.map((e) => e.type).filter((t) => t !== 'sight'), ['pullStart', 'release', 'takeoff', 'grab', 'eat'])
  assert.equal(s.monkey.vine, 1); assert.equal(s.bananas, 1); assert.equal(s.peels, 1)
})

test('the monkey answers in the first step after the finger moves', () => {
  const s = calm(0), z = s.monkey.pos.z
  step(s, [{ type: 'aim', pull: 1, yaw: 0 }]); step(s, [])
  assert.equal(s.phase, 'pull'); assert.ok(s.monkey.pos.z < z)
})

test('what the aim line shows is what happens', () => {
  for (const [pull, turn] of [[0.6, 0], [0.8, 0.2], [1, -0.25], [1, 0.6], [0.45, 0]]) {
    const s = calm(0)
    for (let i = 0; i < 60; i++) step(s, [{ type: 'aim', pull, yaw: turn }])
    const { targetVine } = s.aim, end = { ...s.aim.path[s.aim.path.length - 1] }
    let last = { ...s.monkey.pos }
    step(s, [{ type: 'release' }])
    for (let i = 0; i < 300 && !['hang', 'caught'].includes(s.phase); i++) { if (s.phase === 'fly') last = { ...s.monkey.pos }; step(s, []) }
    assert.equal(s.phase === 'hang' ? s.monkey.vine : null, targetVine, `pull ${pull}, turn ${turn}`)
    if (targetVine !== null) assert.ok(Math.hypot(last.x - end.x, last.z - end.z) < 0.35)
  }
})

test('he bounces off a house, and the aim line ends there', () => {
  const s = calm(0)
  for (let i = 0; i < 3; i++) hop(s, 1, toNext(s).yaw)
  for (let i = 0; i < 60; i++) step(s, [{ type: 'aim', pull: 1, yaw: 0 }])
  const house = s.level.blockers[0], front = house.pos.z - house.size.z / 2
  assert.equal(s.aim.landing, null); assert.ok(s.aim.path[s.aim.path.length - 1].z < front)
  step(s, [{ type: 'release' }])
  for (let i = 0; i < 300 && s.phase !== 'hang'; i++) { step(s, []); assert.ok(s.monkey.pos.z < front) }
  assert.equal(s.monkey.vine, 3)
})

test('a short pull only sways, a canceled touch never lets go, and a slip of the lifting finger does not count', () => {
  const s = calm(0)
  assert.ok(!has(hop(s, 0.3, 0), 'release'))
  for (let i = 0; i < 40; i++) step(s, [{ type: 'aim', pull: 1, yaw: 0 }])
  step(s, [{ type: 'cancel' }])
  for (let i = 0; i < 60; i++) assert.ok(!has(step(s, []), 'takeoff'))
  assert.equal(s.monkey.vine, 0)
  for (let i = 0; i < 40; i++) step(s, [{ type: 'aim', pull: 1, yaw: 0 }])
  for (let i = 1; i <= 5; i++) step(s, [{ type: 'aim', pull: 1 - i * 0.18, yaw: 0 }])
  const events = step(s, [{ type: 'release' }])
  for (let i = 0; i < 10; i++) events.push(...step(s, []))
  assert.ok(has(events, 'release'))
})

test('back and forth: each pump reaches further, up to two', () => {
  const reach = (pumps: number) => {
    const s = calm(0)
    const swing = (pull: number, steps: number) => { for (let i = 0; i < steps; i++) step(s, [{ type: 'aim', pull, yaw: 1.1 }]) }
    swing(1, 24)
    for (let i = 0; i < pumps; i++) { swing(0, 18); swing(1, 24) }
    const end = s.aim.path[s.aim.path.length - 1]
    return { far: Math.hypot(end.x, end.z), pumps: s.aim.pumps }
  }
  const [none, one, two, three] = [0, 1, 2, 3].map(reach)
  assert.ok(one.far > none.far + 0.4 && two.far > one.far + 0.4)
  assert.deepEqual([none.pumps, one.pumps, two.pumps, three.pumps], [0, 1, 2, 2])
})

test('a release just before the grab counts, an old one does not', () => {
  for (const [early, flies] of [[0.1, true], [0.4, false]] as const) {
    const s = calm(0)
    for (let i = 0; i < 45; i++) step(s, [{ type: 'aim', pull: 0.9, yaw: 0.05 }])
    step(s, [{ type: 'release' }])
    // A twin tells when the grab comes.
    const twin = structuredClone(s) as Sim
    let steps = 0
    while (twin.phase !== 'hang') { step(twin, []); steps++ }
    for (let i = 0; i < steps; i++) step(s, i === steps - Math.round(early / STEP) ? [{ type: 'aim', pull: 1, yaw: 0.3 }, { type: 'release' }] : [])
    const events: GameEvent[] = []
    for (let i = 0; i < 40; i++) events.push(...step(s, []))
    assert.equal(has(events, 'pullStart') || s.phase !== 'hang', flies, `${early} s before`)
  }
})

test('the queen catches 20 of 20 falls that she sees', () => {
  let catches = 0
  for (let i = 0; i < 20; i++) {
    const s = calm(i % 3) as Sim, open = s.level.vines.filter((v) => v.seen && v.base === undefined && !v.next.some((n) => s.level.vines[n].way === 'hidden')), at = open[(i * 7) % open.length]
    s.monkey.vine = at.id; s.own.from = at.id; s.bananas = 5
    Object.assign(s.monkey.pos, at.anchor, { y: at.anchor.y - at.length })
    // To the side, where no vine is.
    const events = hop(s, 0.5 + (i % 5) * 0.1, i % 2 ? 1.2 : -1.2)
    if (has(events, 'grab') || has(events, 'arrive')) { assert.fail(`fall ${i} was a flight`) }
    assert.ok(!has(events, 'splash')); assert.equal(s.monkey.vine, at.id); assert.equal(s.bananas, 3)
    if (has(events, 'catch')) catches++
  }
  assert.equal(catches, 20)
})

test('a fall that she does not see: splash, back to the flag tree, and everything as it was there', () => {
  const s = calm(0)
  for (let i = 0; i < 3; i++) hop(s, 1, toNext(s).yaw)
  assert.equal(s.lastFlag, 3)
  const { bananas, peels } = s
  hop(s, 1, toNext(s, 1).yaw)
  assert.equal(s.monkey.vine, 14); assert.equal(s.queen.sees, false); assert.ok(s.bananas > bananas)
  const events = hop(s, 1, 1.2)
  assert.deepEqual(events.filter((e) => ['fall', 'splash', 'restart', 'sight', 'catch'].includes(e.type)).map((e) => e.type), ['fall', 'splash', 'restart', 'sight'])
  assert.equal(s.monkey.vine, 3); assert.equal(s.bananas, bananas); assert.equal(s.peels, peels); assert.equal(s.taken[14], false); assert.equal(s.queen.sees, true)
})

test('he lands on his feet beside his friends', () => {
  const { state: s } = playRound(pond1, 'strong', 2)
  assert.equal(s.phase, 'won'); assert.ok(Math.abs(s.monkey.pos.y - pond1.goal.y - 0.5) < 0.05); assert.ok(flat(s.monkey.pos, pond1.goal) < 1.3)
})

test('the crown eye always equals the flowers of the vine he holds, or held last', () => {
  for (const l of LEVELS) playRound(l, 'average', 3, 0, (s) => assert.equal(s.queen.sees, l.vines[(s as Sim).monkey.vine ?? (s as Sim).own.from].seen))
})

test('a peel makes a truck slip away, and nothing to hit keeps the peel', () => {
  const s = createGame(pond1)
  assert.ok(has(step(s, [{ type: 'throw' }]), 'noPeel'))
  s.peels = 2
  assert.ok(has(step(s, [{ type: 'throw', hazard: 0 }]), 'throw')); assert.equal(s.peels, 1)
  // A second tap on the same truck does not waste a peel.
  step(s, [{ type: 'throw', hazard: 0 }]); assert.equal(s.peels, 1)
  let slipped = false
  for (let i = 0; i < 180; i++) slipped ||= has(step(s, []), 'slip')
  assert.ok(slipped); assert.equal(s.hazards[0].phase, 'slipped')
  for (let i = 0; i < PEELS.away / STEP - 200; i++) step(s, [])
  assert.equal(s.hazards[0].phase, 'slipped')
  assert.ok(has(step(calm(0), [{ type: 'throw' }]), 'noPeel'))
})

test('a truck that a peel hits in the air spins near that place for a second', () => {
  const s = createGame(pond1)
  s.peels = 1; hangOn(s as Sim, 4)
  while (s.hazards[0].phase !== 'active' || s.hazards[0].phaseTime < 0.6) step(s, [])
  step(s, [{ type: 'throw', hazard: 0 }])
  for (let i = 0; i < 120 && (s.hazards[0].phase as string) !== 'slipped'; i++) step(s, [])
  const at = { ...s.hazards[0].pos }
  for (let i = 0; i < 1 / STEP; i++) { step(s, []); assert.ok(flat(s.hazards[0].pos, at) < 3.2) }
  assert.equal(s.hazards[0].phase, 'slipped')
})

/** The truck that parks on the hop from a to b. */
const parker = (s: GameState, a: number, b: number) => s.hazards.find((h) => s.level.hazards[h.id].parks !== undefined && inTheWay(s.level.vines[a].anchor, s.level.vines[b].anchor, s.level.hazards[h.id].from))!
const headOf = (s: GameState, to: number) => yawTo(s.level.vines[s.monkey.vine!].anchor, s.level.vines[to].anchor)

test('a parked truck is solid, the line ends at it, and one peel opens the banana way for good', () => {
  for (const pull of [0.6, 0.8, 1]) for (const id of ['yaya', 'tiny', 'long', 'heavy', 'bouncy'] as const) {
    const s = createGame(pond1, id), truck = parker(s, 3, 14)
    hangOn(s as Sim, 3)
    for (let i = 0; i < 20 / STEP; i++) step(s, [])
    for (let i = 0; i < 40; i++) step(s, [{ type: 'aim', pull, yaw: headOf(s, 14) }])
    assert.equal(s.aim.landing, null); assert.ok(s.aim.ready)
    assert.ok(flat(s.aim.path[s.aim.path.length - 1], truck.pos) < 1.8, 'the line ends at the truck')
    const events = [...step(s, [{ type: 'release' }])]
    for (let i = 0; i < 200 && s.phase !== 'hang'; i++) events.push(...step(s, []))
    assert.ok(has(events, 'bump')); assert.equal(s.monkey.vine, 3)
  }
  const s = createGame(pond1), truck = parker(s, 3, 14)
  hangOn(s as Sim, 3); s.peels = 1
  for (let i = 0; i < 90; i++) step(s, i ? [] : [{ type: 'throw' }])
  assert.equal(truck.phase, 'slipped')
  for (let i = 0; i < 30 / STEP; i++) step(s, [])
  assert.equal(truck.phase, 'slipped')
  hop(s, 1, headOf(s, 14)); assert.equal(s.monkey.vine, 14)
})

test('a napping truck waits for him, leaves by itself, wakes up from a bump, and never comes back behind him', () => {
  const s = createGame(pond1), truck = parker(s, 11, 12), spec = s.level.hazards[truck.id], standing = () => flat(truck.pos, spec.from) < 0.01, jumping = () => truck.phase === 'active'
  for (let i = 0; i < 20 / STEP; i++) step(s, [])
  assert.ok(standing() && truck.phase === 'away', 'nobody is near, so it sleeps')
  hangOn(s as Sim, 11)
  step(s, [])
  const early = copyOf(s)
  while (early.hazards[truck.id].phase !== 'active') { assert.equal(early.hint, null, 'no hint into a truck'); step(early, []) }
  assert.ok(early.time - s.time < 7)
  for (let i = 0; i < 1 / STEP; i++) step(s, [])
  const events = hop(s, 1, headOf(s, 12), ['hang'])
  assert.ok(has(events, 'bump') && has(events, 'sign')); assert.equal(s.monkey.vine, 11)
  for (let i = 0; i < 5 / STEP && (standing() || jumping()); i++) step(s, [])
  assert.ok(!standing())
  hop(s, 1, headOf(s, 12)); assert.equal(s.monkey.vine, 12)
  for (let i = 0; i < 20 / STEP; i++) { step(s, []); assert.ok(!standing()) }
})

test('a near hop is long enough to see, with a clear high point, and lands where the line ends', () => {
  for (const pull of [0.5, 0.7, 1]) {
    const s = calm(0)
    for (let i = 0; i < 40; i++) step(s, [{ type: 'aim', pull, yaw: 0 }])
    step(s, [{ type: 'release' }])
    const { landing } = s.aim
    assert.ok(landing)
    let takeoff = 0, y = 0, top = 0
    for (let i = 0; i < 200 && s.phase !== 'hang'; i++) {
      if (has(step(s, []), 'takeoff')) { takeoff = s.time; y = s.monkey.pos.y }
      if (s.phase === 'fly') top = Math.max(top, s.monkey.pos.y)
    }
    assert.equal(s.monkey.vine, 1)
    assert.ok(s.time - takeoff > 0.58 && s.time - takeoff < 0.82, `${(s.time - takeoff).toFixed(2)} s in the air`)
    assert.ok(top - y > 0.6, `rises ${(top - y).toFixed(2)}`)
  }
})

test('whoever tries again at once sees the line at once, and flies when his finger rests', () => {
  const again = (pull: (i: number) => number, steps: number) => {
    const s = calm(0)
    for (let i = 0; i < 12; i++) step(s, [{ type: 'aim', pull: 0.2, yaw: 0 }])
    step(s, [{ type: 'release' }]); for (let i = 0; i < 8; i++) step(s, [])
    let line = false
    for (let i = 0; i < steps; i++) { step(s, [{ type: 'aim', pull: pull(i), yaw: 0 }]); if (pull(i) >= 0.5) line ||= s.aim.path.length > 0 }
    assert.ok(line)
    step(s, [{ type: 'release' }]); for (let i = 0; i < 200; i++) step(s, [])
    return s.monkey.vine
  }
  assert.equal(again((i) => Math.min(1, i / 8), 26), 1, 'pull, rest, let go: 0.43 s')
  assert.equal(again((i) => i / 16, 16), 0, 'a stroke without a rest only sways')
})

test('a truck hits only in the air, once, and never on a vine', () => {
  let bumps = 0
  for (let seed = 0; seed < 12; seed++) playRound(pond2, 'wild', seed, 0, (s, events) => {
    for (const e of events) if (e.type === 'bump') { bumps++; assert.equal(s.monkey.vine, null); assert.ok(s.hazards[e.hazard].phase === 'active' || s.level.hazards[e.hazard].parks !== undefined) }
  })
  assert.ok(bumps > 3)
})

test('after six seconds without progress, or two misses, the next vine is shown', () => {
  const s = calm(0)
  for (let i = 0; i < 5.5 / STEP; i++) step(s, [])
  assert.equal(s.hint, null)
  for (let i = 0; i < 1 / STEP; i++) step(s, [])
  assert.equal(s.hint, 1)
  hop(s, 0.9, 0.05); assert.equal(s.hint, null)
  hop(s, 1, -1.1); hop(s, 1, -1.1); step(s, [])
  assert.equal(s.hint, 2)
})

test('after one miss the hint comes sooner than for somebody who thinks', () => {
  const s = calm(0)
  for (let i = 1; i <= 3; i++) hop(s, 0.9, toNext(s).yaw)
  hangOn(s as Sim, 6)
  hop(s, 1, -1.1); assert.equal(s.monkey.vine, 6)
  for (let i = 0; i < 3.2 / STEP; i++) step(s, [])
  assert.equal(s.hint, 7)
})

/** Pull straight down as the hand shows, hold, let go. */
const plain = (s: GameState, pull = 1) => { for (let i = 0; i < 70; i++) step(s, []); return hop(s, pull, 0) }

test('pond 1 begins with plain pulls, and then one vine teaches the diagonal one', () => {
  for (const pull of [0.8, 1]) {
    const s = createGame(pond1)
    for (let i = 1; i <= 3; i++) { plain(s, pull); assert.equal(s.monkey.vine, i); assert.equal(s.hint, null) }
    assert.equal(s.queen.sees, true)
    const events: GameEvent[] = []
    for (let i = 0; i < 60; i++) events.push(...step(s, []))
    assert.ok(has(events, 'hint'), 'the hint comes at once'); assert.equal(s.hint, 4)
    hop(s, 1, toNext(s).yaw); assert.equal(s.monkey.vine, 4)
    // Learned: the next wide turn has no early hint.
    for (let i = 0; i < 60; i++) step(s, [])
    assert.equal(s.hint, null)
  }
})

test('pond 2 begins with two plain pulls too, and she is near from the start', () => {
  const s = createGame(pond2)
  assert.ok(Math.abs(s.queen.pos.x - s.monkey.pos.x) < 6)
  for (let i = 1; i <= 2; i++) { plain(s); assert.equal(s.monkey.vine, i) }
})

test('after two misses the aim begins turned toward the hint, the line shows it, and a grab ends it', () => {
  const s = calm(0)
  hangOn(s as Sim, 3)
  const { yaw } = toNext(s)
  plain(s); assert.equal(s.aim.base, 0)
  plain(s); step(s, [])
  assert.ok(s.aim.base! > 0.4 * yaw && s.aim.base! < 0.6 * yaw)
  for (let i = 0; i < 70; i++) step(s, [])
  for (let i = 0; i < 40; i++) step(s, [{ type: 'aim', pull: 1, yaw: 0 }])
  const end = s.aim.path[s.aim.path.length - 1], shown = yawTo(s.level.vines[3].anchor, end)
  assert.ok(Math.abs(shown - s.aim.yaw) < 0.01 && s.aim.yaw >= s.aim.base! - 1e-9)
  // The rest of the turn is still up to the player.
  for (let i = 0; i < 30; i++) step(s, [{ type: 'aim', pull: 1, yaw: yaw - s.aim.base! }])
  step(s, [{ type: 'release' }])
  for (let i = 0; i < 200 && s.phase !== 'hang'; i++) step(s, [])
  assert.equal(s.monkey.vine, 4); assert.equal(s.aim.base, 0)
})

test('bananas that grow back after a hidden fall count again', () => {
  const s = calm(1), { vines, bananaGoal } = s.level
  const go = (id: number) => { hop(s, 1, yawTo(vines[s.monkey.vine!].anchor, vines[id].anchor)); assert.equal(s.monkey.vine, id) }
  for (let i = 1; i <= 11; i++) go(i)
  const at = s.bananas
  go(20); go(21)
  const rich = s.bananas
  assert.equal(rich, at + 8)
  hop(s, 1, 1.2, ['splash']); for (let i = 0; i < 120; i++) step(s, [])
  assert.equal(s.monkey.vine, 11); assert.equal(s.bananas, at)
  go(20); go(21); assert.equal(s.bananas, rich)
  go(22); for (let i = 16; i <= 19; i++) go(i)
  hop(s, 1, toNext(s).yaw)
  assert.ok(s.bananas >= bananaGoal && s.goals.bananas, `${s.bananas} of ${bananaGoal}`)
})

test('the same seed gives the same run', () => {
  const tell = (seed: number) => { const events: string[] = []; playRound(pond2, 'weak', seed, 0, (s, e) => { for (const x of e) events.push(`${s.time.toFixed(3)} ${JSON.stringify(x)}`) }); return events.join('\n') }
  assert.equal(tell(5), tell(5)); assert.notEqual(tell(5), tell(6))
})

test('a wall and a soft landing are told, and only Tiny fits through the small hole', () => {
  for (const [i, from, small] of [[0, 5, 18], [1, 16, 23], [2, 22, 33]]) for (const id of ['tiny', 'yaya', 'heavy', 'long', 'bouncy'] as const) {
    const s = createGame({ ...LEVELS[i], hazards: [] }, id)
    hangOn(s as Sim, from)
    const events = hop(s, 0.9, yawTo(s.level.vines[from].anchor, s.level.vines[small].anchor))
    assert.equal(has(events, 'wall'), id !== 'tiny', `${id} at ${small}`); assert.equal(s.monkey.vine === small, id === 'tiny')
  }
  const s = calm(0)
  hangOn(s as Sim, 14); s.queen.sees = false
  const splash = hop(s, 0.5, 1.2).find((e) => e.type === 'splash')
  assert.ok(splash?.type === 'splash' && !splash.water, 'behind the farm he falls onto the island')
})

test('one firm flick counts in full, and flicks in a row carry only as far as he was pulled back', () => {
  const flick = (s: GameState) => { for (let i = 1; i <= 3; i++) step(s, [{ type: 'aim', pull: i / 3, yaw: 0.05 }]); return step(s, [{ type: 'release' }]) }
  const s = calm(0), events = flick(s)
  for (let i = 0; i < 180; i++) events.push(...step(s, []))
  assert.ok(has(events, 'grab')); assert.equal(s.monkey.vine, 1)
  // This one has just let go of another pull.
  const fiddler = calm(0) as Sim
  fiddler.own.lastPull = 0
  const more: GameEvent[] = []
  for (let k = 0; k < 6; k++) { more.push(...flick(fiddler)); for (let i = 0; i < 12; i++) more.push(...step(fiddler, [])) }
  assert.ok(more.every((e) => e.type !== 'release' || e.power < 0.6))
})

test('the copy for the picture is equal and separate', () => {
  const s = createGame(pond1), act = createPlayer('strong', 1), copy = copyOf(s)
  for (let i = 0; i < 1500; i++) {
    step(s, act(s)); copyInto(copy, s)
    if (i % 50 === 0) { const { own: _own, ...seen } = s as Sim, { own: _o, ...got } = copy as Sim; assert.deepEqual(got, seen) }
  }
  assert.notEqual(copy.monkey.pos, s.monkey.pos); assert.notEqual(copy.hazards[0].pos, s.hazards[0].pos); assert.notEqual(copy.aim.path, s.aim.path)
})

test('the finger: down pulls, right turns right, and the arc of a thumb does not turn', () => {
  assert.deepEqual(gesture(0.05, 1), { pull: 1, yaw: 0 }); assert.equal(gesture(0, -1).pull, 0)
  assert.ok(gesture(0.6, 1).yaw > 0.4 && gesture(-0.6, 1).yaw < -0.4)
})

/** Few rounds here. The table for 300 rounds: node src/sim/players/table.ts */
const wins = (level: number, name: PlayerName, rounds: number, skill = 0) => Array.from({ length: rounds }, (_, i) => playRound(LEVELS[level], name, i + 1000, skill)).filter((r) => r.won).length / rounds
test('lazy players do not finish, and careful ones do', () => {
  for (const name of ['none', 'masher', 'wild', 'releaser'] as const) assert.ok(wins(0, name, 400) < 0.05, name)
  LEVELS.forEach((l, i) => {
    assert.ok(wins(i, 'strong', 20) >= 0.95, `strong in ${l.id}`)
    assert.ok(wins(i, 'strong', 20, 1) >= 0.95, `strong without help in ${l.id}`)
    assert.ok(wins(i, 'average', 20) >= 0.85, `average in ${l.id}`)
    if (i < 2) assert.ok(wins(i, 'straight', 40) >= 0.85, `straight, then learning, in ${l.id}`)
    assert.ok(wins(i, 'weak', 20) >= 0.65, `weak in ${l.id}`)
  })
})

test('a far vine is in reach of a full pull without a pump', () => {
  for (const l of LEVELS) for (const v of l.vines) for (const n of v.next) if (!isFerry(v) && !isFerry(l.vines[n])) assert.ok(flat(v.anchor, l.vines[n].anchor) < FLIGHT.reachFull + 0.5 * FLIGHT.grab)
  assert.ok(QUEEN.catchTime <= 1.6)
})
