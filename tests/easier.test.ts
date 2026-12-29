/** What makes the game easy to enter: the practice, forgiving presses, help after falls, and flags. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createGame, flagOf, helpAfter, NO_HELP, step, type Help } from '../src/sim/index.ts'
import { buildCourse } from '../src/sim/rush/course.ts'
import { queensFor } from '../src/sim/rush/help.ts'
import { LEVELS_BY_NAME } from '../src/sim/rush/levels/index.ts'
import { blind, person, play } from '../src/sim/rush/players.ts'
import type { Run } from '../src/sim/rush/run.ts'
import { midOf, REACH, zOf } from '../src/sim/rush/shape.ts'
import { ADAPT, FOE, QUEENS } from '../src/sim/rush/tuning.ts'
import type { Command, GameEvent, GameState, Level, Move } from '../src/sim/types.ts'

const { swings, pond1, pond2, pond3, beaver } = LEVELS_BY_NAME, press = (m: Move): Command => (m === 'left' || m === 'right' ? { type: 'lane', way: m === 'left' ? -1 : 1 } : { type: m })
const open = (n: number) => '..... .....\n'.repeat(n)
/** Steps until `done`, at most so many seconds, and collects the events. */
function run(s: GameState, done: () => boolean, hand: () => Command[] = () => [], most = 90): GameEvent[] {
  const all: GameEvent[] = []; for (let t = 0; t < most * 60 && !done(); t++) all.push(...step(s, hand())); return all
}
/** He has really played: once to each side at the start. Without that a run counts for nothing. */
const plays = (s: GameState): GameState => { run(s, () => s.phase === 'swing'); step(s, [press('left')]); run(s, () => false, () => [], 0.5); step(s, [press('right')]); return s }
const falls = (events: GameEvent[]) => events.filter((e) => e.type === 'fall').length

test('nobody can lose the practice, whatever he presses', () => {
  for (const kind of ['up', 'down', 'up and down', 'sides', 'wild'] as const) for (let n = 1; n <= 20; n++) { const r = play(swings, blind(kind, n)); assert.equal(r.end.stats.resets, 0); if (kind === 'wild') assert.ok(r.done, `${n}`) }
})
test('the practice waits for the press that it asks for, and for no other', () => {
  const s = createGame(swings); run(s, () => !!s.rush!.lesson?.waiting); const { wants } = s.rush!.lesson!, z = s.rush!.z
  const events = run(s, () => false, () => [], 30); assert.equal(falls(events), 0); assert.ok(s.rush!.lesson?.waiting); assert.ok(s.rush!.z - z < 1.5, `${s.rush!.z - z}`)
  for (const wrong of (['left', 'right', 'up', 'down'] as Move[]).filter((m) => m !== wants && (m === 'up' || m === 'down'))) { step(s, [press(wrong)]); run(s, () => false, () => [], 2); assert.ok(s.rush!.lesson, wrong); assert.equal(falls(events), 0) }
  const right = step(s, [press(s.rush!.lesson!.wants)]); assert.ok([...right, ...run(s, () => false, () => [], 2)].some((e) => e.type === 'learned'))
})
test('each move is learned three times, and all in under a minute', () => {
  const s = createGame(swings), hand = person(0.35, 0, 3, { shaky: 0 }), got: Record<string, number> = {}
  for (const e of run(s, () => s.phase === 'won', () => hand(s as Run, 1 / 60))) if (e.type === 'learned') got[e.move] = Math.max(got[e.move] ?? 0, e.got)
  assert.equal(s.phase, 'won'); assert.ok(s.time < 60, `${s.time}`); for (const m of swings.teaches!) assert.ok(got[m] >= 3, `${m} ${got[m]}`)
})
test('the ponds bring one new move at a time, and the others do nothing before', () => {
  assert.deepEqual([pond2, pond3].map((l) => l.teaches), [['up'], ['down']])
  assert.ok(!pond1.moves!.includes('up') && !pond1.moves!.includes('down')); assert.ok(!pond2.moves!.includes('down'))
  const s = createGame(pond1); run(s, () => s.phase === 'swing'); step(s, [{ type: 'up' }]); run(s, () => false, () => [], 0.2); assert.notEqual(s.rush!.move, 'leap')
})
/** One danger in the middle. He presses `late` seconds after it has touched him. */
function pressed(danger: string, move: Move, late: number): number {
  const s = createGame(buildCourse('test', `${open(6)}${danger} .....\n${open(8)}`, 1, {})); let touch = -1, sent = false
  return falls(run(s, () => s.rush!.z > midOf(6) + 6, () => { if (touch < 0 && (s as Run).own.late >= 0) touch = s.time; if (touch < 0 || sent || s.time - touch < late) return []; sent = true; return [press(move)] }))
}
test('a press a little too late still saves him, and one much too late does not', () => {
  assert.equal(pressed('ttttt', 'up', 0.15), 0); assert.equal(pressed('..w..', 'left', 0.15), 0); assert.equal(pressed('ttttt', 'down', 0.15), 1); assert.equal(pressed('ttttt', 'up', 0.5), 1)
})
test('slower with each fall, but never below the least, and quick again after a clean stretch', () => {
  const s = plays(createGame(buildCourse('test', `${open(4)}${`ttttt .....\n${open(3)}`.repeat(3)}${open(60)}`, 1, {}))) as Run, paces: number[] = []
  run(s, () => s.stats.misses === 3 || s.phase === 'splash', () => { if (paces.at(-1) !== s.own.pace) paces.push(s.own.pace); return [] })
  assert.ok(paces.length >= 2); assert.ok(paces.every((p, i) => p >= ADAPT.least - 1e-9 && (i === 0 || p < paces[i - 1])))
  const low = s.own.pace; run(s, () => false, () => [], ADAPT.rest + 8); assert.ok(s.own.pace > low && s.own.pace <= 1)
})
test('where he fell before, the right press glows', () => {
  const level = buildCourse('test', `${open(6)}ttttt .....\n${open(8)}`, 1, {}), glows = (help: Help) => { const s = createGame(level, 'yaya', { help }), seen = new Set<string>(); run(s, () => s.rush!.z > midOf(6), () => { if (s.rush!.glow) seen.add(s.rush!.glow); return [] }); return [...seen] }
  assert.deepEqual(glows(NO_HELP), []); assert.deepEqual(glows({ lost: 0, falls: [6] }), ['up'])
})
test('more queens after two lost tries, at most five, and a win takes them away', () => {
  assert.deepEqual([0, 1, 2, 3, 9].map((lost) => queensFor({ lost, falls: [] })), [QUEENS, QUEENS, QUEENS + 1, QUEENS + 2, QUEENS + 2])
  const s = plays(createGame(buildCourse('test', `${open(4)}${`ttttt .....\n${open(2)}`.repeat(9)}`, 1, {}))); let help = NO_HELP; run(s, () => s.phase === 'splash'); run(s, () => false, () => [], 3); help = helpAfter(help, s)
  assert.equal(help.lost, 1); assert.ok(help.falls.length > 0 && help.falls.length <= ADAPT.places)
  assert.deepEqual(helpAfter(help, { ...s, phase: 'won' } as GameState), NO_HELP)
})
test('a lost run goes on from the last flag', () => {
  const way = (end: string): Level => buildCourse('test', `${open(8)}..... ..... F\n${open(4)}${`ttttt .....\n${open(2)}`.repeat(6)}${end}`, 1, {}), level = way(open(4)), s = plays(createGame(level))
  assert.ok(run(s, () => s.phase === 'splash').some((e) => e.type === 'flag')); const from = flagOf(s)!; assert.equal(from.flag, 0)
  const next = createGame(level, 'yaya', { from }); assert.ok(next.rush!.z < zOf(8)); assert.equal(next.bananas, from.bananas)
  assert.equal(flagOf(createGame(level)), null)
})
test('passing a flag only saves it after two swipes, including one to the side', () => {
  const level = buildCourse('test', `${open(4)}..... ..... F\n${open(12)}`, 1, {}), s = createGame(level)
  step(s, [press('up')])
  const watched = run(s, () => s.rush!.z > zOf(4) + 1)
  assert.equal(watched.some((e) => e.type === 'flag'), false)
  assert.equal(flagOf(s), null)
  step(s, [press('left')])
  assert.equal(flagOf(s), null)
  const resumed = step(s, [press('up')])
  assert.ok(resumed.some((e) => e.type === 'flag' && e.flag === 0))
  assert.equal(flagOf(s)?.flag, 0)
})
test('an idle retry from a flag waits at the next danger without changing saved help', () => {
  const level = buildCourse('test', `${open(4)}..... ..... F\n${open(4)}ttttt .....\n${open(6)}`, 1, {})
  const from = { flag: 0, bananas: 6, caught: 1, misses: 3, hearts: 0 }, s = createGame(level, 'yaya', { from })
  step(s, [press('up')])
  assert.equal(falls(run(s, () => !!s.rush!.lesson?.waiting)), 0)
  const z = s.rush!.z
  assert.equal(s.rush!.lesson?.wants, 'up')
  assert.equal(falls(run(s, () => false, () => [], 10)), 0)
  assert.ok(s.rush!.z - z < 1)
  assert.deepEqual(helpAfter(NO_HELP, s), NO_HELP)
  assert.deepEqual(flagOf(s), from)
})
test('at a boss the lost hearts stay lost', () => {
  const s = createGame(beaver, 'yaya', { from: { flag: -1, bananas: 0, caught: 0, misses: 0, hearts: 1 } }); assert.equal(s.rush!.foe!.hearts, 1)
  assert.equal(flagOf(createGame(beaver)), null); assert.ok(FOE.hearts > 1)
})
test('at the beaver a leap counts at any moment of the flight, and also just before it', () => {
  for (const early of [0.9, 0.3, 0, -0.5, -1.5]) {
    const s = createGame(beaver, 'yaya', true) as Run, hand = person(0.15, 0, 3, { shaky: 0, knows: true }); let sent = false
    const ends = run(s, () => false, () => {
      const f = s.rush.foe!, key = beaver.course!.foe!.rules.key(s), far = key && f.ride < 0 ? (zOf(key.row) - 0.7 - s.rush.z) / s.rush.speed : 9
      if (sent) return []; if (f.ride >= 0 ? f.ride * 1.9 >= -early : early > 0 && far < early && key!.path === s.rush.path) { sent = true; return [{ type: 'up' }] }
      return f.ride >= 0 ? [] : hand(s, 1 / 60)
    }, 17).filter((e) => e.type === 'bossHit' || e.type === 'bossNo').map((e) => e.type)
    assert.equal(ends[0], 'bossHit', `${early}`)
  }
})
test('each level has one or two flags, with a quiet piece of way behind each, and a run can start there', () => {
  for (const [name, level] of Object.entries(LEVELS_BY_NAME)) {
    const { flags, rows, good } = level.course!; if (level.practice || level.boss || name === 'stretch') { assert.ok(flags.length <= 2, name); continue }
    assert.ok(flags.length === 1 || flags.length === 2, `${name} ${flags.length}`)
    flags.forEach(({ row }, flag) => {
      const quiet = level.place === 'volcano' ? [row] : [row, row + 1]
      for (const r of quiet) assert.ok(rows[r].signs.every((x) => x === '.' || x === '#'), `${name} row ${r}`)
      const s = createGame(level, 'yaya', { from: { flag, bananas: 7, caught: 1, misses: 3, hearts: 3 } }), hand = person(0.35, 0, 2, { shaky: 0 })
      assert.ok(s.rush!.z < zOf(row) && s.rush!.z >= zOf(row) - REACH, `${name} flag ${flag}`)
      assert.equal(s.rush!.path, good[row])
      assert.equal(falls(run(s, () => s.rush!.z > zOf(row + 5), () => hand(s as Run, 1 / 60))), 0, `${name} flag ${flag}`)
      assert.equal(s.rush!.flag, flag); assert.ok(s.bananas >= 7)
    })
  }
})

test('one swipe just before, on or after contact dodges exactly once', () => {
  for (const [sign, move] of [['ttttt', 'up'], ['bbbbb', 'down'], ['..w..', 'left']] as const) {
    const level = buildCourse('timing', `${open(6)}${sign} .....\n${open(8)}`, 1, {})
    const reference = createGame(level) as Run
    run(reference, () => reference.own.late >= 0)
    assert.ok(reference.own.by)
    const contact = Math.round(reference.time * 60) - 1
    for (const offset of [-2, -1, 0, 1, 2, 8]) {
      const s = createGame(level)
      let frame = 0
      const events = run(s, () => s.rush!.z > midOf(6) + 8, () => frame++ === contact + offset ? [press(move)] : [])
      assert.equal(falls(events), 0, move + ' ' + offset)
      assert.equal(events.filter(e => e.type === 'near').length, 1, move + ' ' + offset)
    }
  }
})

test('a lesson can guide the player across two lanes without asking for a locked jump', () => {
  const level = buildCourse('narrow', `${open(5)}.tttt ..... !\n${open(6)}`, 1, { moves: ['left', 'right'] })
  const s = createGame(level)
  for (let i = 0; i < 2; i++) {
    run(s, () => !!s.rush!.lesson?.waiting)
    assert.equal(s.rush!.lesson?.wants, 'left')
    step(s, [press('left')])
  }
  const events = run(s, () => s.phase === 'won')
  assert.equal(falls(events), 0)
  assert.equal(s.phase, 'won')
})

test('extra queens never turn one opening swipe into a full run', () => {
  for (const [level, move] of [[pond1, 'left'], [LEVELS_BY_NAME.silk2, 'right']] as const) {
    const s = createGame(level, 'yaya', { help: { lost: 3, falls: [] } })
    step(s, [press(move)])
    run(s, () => s.rush!.lesson?.waiting === true)
    assert.ok(s.rush!.lesson?.waiting, level.id)
    const z = s.rush!.z
    run(s, () => false, () => [], 4)
    assert.ok(s.rush!.z - z < 1, level.id)
    step(s, [press(s.rush!.lesson!.wants)])
    run(s, () => s.rush!.z > z + 2, () => [], 4)
    assert.ok(s.rush!.z > z + 2, level.id)
  }
})

test('a repeated left-right beat cannot coast through the first pond', () => {
  for (const sequence of [[-1, 1], [1, -1], [-1, -1, 1, 1], [1, 1, -1, -1], [-1, 1, 1, -1], [1, -1, -1, 1]] as const) {
    for (let phase = 0; phase < 4; phase++) {
      let next = 1 + phase * .95 / 4, i = 0
      const result = play(pond1, s => {
        if (s.time < next) return []
        next += .95
        return [{ type: 'lane', way: sequence[i++ % sequence.length] }]
      }, 'yaya', 120)
      assert.equal(result.done, false, `${sequence} phase ${phase}`)
    }
  }
})
