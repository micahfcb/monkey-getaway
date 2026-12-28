/** The interface without a browser: sizes, the trip, the helping hand, words, pictures, and the page around it. */
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'
import { fresh, type Progress } from '../src/game/progress.ts'
import { createGame, LEVELS } from '../src/sim/index.ts'
import { gesture } from '../src/sim/gesture.ts'
import { DEG, wrap, yawTo } from '../src/sim/math.ts'
import type { BossId, Level } from '../src/sim/types.ts'
import { createCoach, FAILED, FIRST, PEEL_TIME, STUCK } from '../src/ui/coach.ts'
import { createPace, firstStep, LADDER } from '../src/ui/device.ts'
import { CUTS, SHEETS } from '../src/ui/sheet.ts'
import { unitsFor, VINE, vineAt } from '../src/ui/size.ts'
import { addressOf, asksForTests, TESTS } from '../src/ui/tests.ts'
import { firstStop, FRIEND_OF, isStopDone, isStopOpen, secretStop, STOPS, stopOf, withFriend } from '../src/ui/trip.ts'
import { BOSS_NAMES, countLine, goalLine, MONKEY_NAMES, nameOf, queenLine, WORDS } from '../src/ui/words.ts'

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const styles = read('src/styles.css'), sources = readdirSync(new URL('../src/ui', import.meta.url), { recursive: true }).map(String).filter((f) => f.endsWith('.tsx')).map((f) => read(`src/ui/${f}`)).join('\n') + read('src/App.tsx')
/** Page units of a rule in the style sheet. */
const units = (rule: RegExp) => Number(styles.match(rule)![1])
/** All twelve levels, also those that are not built yet. */
const all: Level[] = Array.from({ length: 12 }, (_, i) => ({ ...LEVELS[i % LEVELS.length], id: `x${i}`, boss: (['beaver', 'loop', 'soccer', 'poop'] as BossId[])[i % 3 === 2 ? (i - 2) / 3 : 9] }))
const after = (n: number, more: Partial<Progress> = {}): Progress => ({ ...fresh(), levels: Object.fromEntries(all.slice(0, n).map((l) => [l.id, { goals: { friends: true, bananas: false, hiddenWay: false }, bananas: 1 }])), ...more })

test('controls are large enough for a child', () => {
  // The 8 inch tablet shows 960 x 600 points on 172 x 108 mm.
  const cm = 960 / 17.2, tablet = unitsFor(960, 600, true)
  const peel = units(/\.go \{[^}]*width: calc\(var\(--u\) \* (\d+)\)/), miss = units(/\.go::before \{[^}]*inset: calc\(var\(--u\) \* -(\d+)\)/)
  assert.ok(peel * tablet.hand >= 64 && (peel + 2 * miss) * tablet.hand > 1.8 * cm, 'the big button: 64 px, and 1.8 cm for the finger')
  assert.ok(units(/\.halt \{[^}]*width: calc\(var\(--u\) \* (\d+)\)/) * tablet.hand > cm, 'pause: 1 cm')
  for (const size of sources.matchAll(/<Hang[^>]*?size=\{([\d.]+)\}/g)) assert.ok(Number(size[1]) * tablet.page > cm, `a hanging button of ${size[1]} units`)
  for (const size of styles.matchAll(/^\.(?:big|low|who|page > \.turn) \{[^}]*?width: calc\(var\(--s\) \* (\d+)\)/gm)) assert.ok(Number(size[1]) * tablet.page > cm, size[0])
  // On a phone the thumb is as large as on a tablet, so the controls of play do not shrink with the screen.
  assert.ok(unitsFor(844, 390, true).hand * 13 >= 64)
})
test('full pages fit every screen, and the vine reaches both edges', () => {
  for (const [w, h] of [[1280, 800], [1180, 820], [960, 600], [844, 390], [667, 375], [2560, 1080]]) {
    const { page } = unitsFor(w, h, false), wide = w / page
    assert.ok(page * 90 <= h + 0.01 && page * 160 <= w + 0.01)
    assert.ok(Math.max(wide, VINE.least) >= wide)
    for (const x of [-wide / 2, 0, wide / 2]) assert.ok(vineAt(x, wide) > 0 && vineAt(x, wide) < 16, `vine at ${x} of ${w} x ${h}`)
  }
})

test('the trip has twelve levels and four bosses, and each boss follows the third level of his place', () => {
  assert.equal(STOPS.filter((s) => !s.boss).length, 12)
  assert.deepEqual(STOPS.map((s, i) => (s.boss ? i : -1)).filter((i) => i >= 0), [3, 7, 11, 15])
  for (const s of STOPS) if (s.boss) assert.equal(s.level, STOPS[STOPS.indexOf(s) - 1].level)
  assert.equal(stopOf(3), 4); assert.equal(stopOf(2), 2); assert.equal(stopOf(2, true), 3)
})
test('stops open one after the other', () => {
  const open = (p: Progress) => STOPS.map((s) => (isStopOpen(p, s, all) ? 'o' : '.')).join('')
  assert.equal(open(after(0)), 'o...............'); assert.equal(open(after(2)), 'ooo.............'); assert.equal(open(after(3)), 'ooooo...........'); assert.equal(open(after(12)), 'oooooooooooooooo')
  assert.equal(open(after(2, { stages: { beaver: 2 } })), 'oooo............', 'a boss who was met waits on the map')
  assert.equal(isStopDone(after(2), STOPS[1], all), true); assert.equal(isStopDone(after(2), STOPS[2], all), false)
})
test('levels that are not built yet stay closed', () => { for (const s of STOPS) if (!LEVELS[s.level]) assert.equal(isStopOpen(after(12), s, LEVELS), false) })
test('the map opens at the boss who was met, or else at the next level', () => {
  assert.equal(firstStop(after(0), all), 0); assert.equal(firstStop(after(3), all), 4); assert.equal(firstStop(after(2, { stages: { beaver: 1 } }), all), 3)
})
test('the map shows one secret after the last open stop, and nothing behind it', () => {
  assert.equal(secretStop(after(0), all), 1); assert.equal(STOPS[secretStop(after(2), all)].boss, 'beaver'); assert.equal(secretStop(after(3), all), 5)
  assert.equal(secretStop(after(12), all), STOPS.length - 1)
})
test('each boss brings one friend, once', () => {
  let p = fresh()
  for (const boss of ['beaver', 'loop', 'soccer', 'poop'] as BossId[]) { const n = withFriend(p, boss); assert.ok(n.monkeys.includes(FRIEND_OF[boss])); assert.equal(withFriend(n, boss), n); p = n }
  assert.equal(p.monkeys.length, 5)
})

test('the hand shows the pull to a new player, and later only to a stuck one', () => {
  const s = createGame(LEVELS[0]); s.phase = 'hang'; s.hazards.length = 0
  const waits = (c: ReturnType<typeof createCoach>, seconds: number) => { let h = null as ReturnType<typeof c.frame>; for (let t = 0; t < seconds; t += 0.1) h = c.frame(s, 0.1, 0); return h }
  const c = createCoach({ pull: true, peel: true })
  assert.equal(waits(c, FIRST - 0.2), null); assert.equal(waits(c, 0.6), 'pull')
  assert.equal(c.event({ type: 'takeoff' }), 'pull'); assert.equal(c.event({ type: 'takeoff' }), null, 'learned once')
  assert.equal(waits(c, STUCK - 0.5), null); assert.equal(waits(c, 1), 'pull')
  c.event({ type: 'takeoff' }); s.hint = 1; assert.equal(waits(c, FIRST + 0.3), 'pull', 'sooner when the rules name a vine')
})
test('the hand shows the peel where a press throws one, and goes away by itself', () => {
  const s = createGame(LEVELS[0]), c = createCoach({ pull: false, peel: true }); s.phase = 'hang'; s.peels = 1; s.aim.throws = true
  assert.equal(c.frame(s, 0.1, 0), null, 'the peel still flies to the button')
  assert.equal(c.frame(s, 0.1, 1), 'peel')
  for (let t = 0; t < PEEL_TIME; t += 0.1) c.frame(s, 0.1, 1)
  assert.equal(c.frame(s, 0.1, 1), null)
})
test('the beaver keeps his secret until three rounds in a row have failed, and after each hit again', () => {
  const s = createGame(LEVELS[2], 'yaya', 0, 1), c = createCoach({ pull: false, peel: false }); s.phase = 'hang'; s.peels = 2; s.stats.hops = 3
  const round = () => { s.boss!.mode = 'laugh'; c.frame(s, 0.1, 2); s.boss!.mode = 'proud'; return c.frame(s, 0.1, 2) }
  for (let i = 0; i <= FAILED - 1; i++) assert.equal(round(), null)
  assert.equal(round(), 'slippery'); c.event({ type: 'bossHit', stage: 2 } as never); assert.equal(round(), null)
})
test('a line has at most four words', () => {
  const lines = [...Object.values(WORDS), ...Object.values(MONKEY_NAMES), ...Object.values(BOSS_NAMES), ...STOPS.map(nameOf), ...TESTS.map((x) => x.name)]
  for (const line of lines) assert.ok(line.split(' ').length <= 4, line)
})
test('a badge says what it is for, with the numbers of its level', () => {
  assert.equal(goalLine('friends', false, 17), 'Catch up with your friends!'); assert.equal(goalLine('friends', true, 17), 'You did it! Catch up with your friends!')
  assert.equal(goalLine('bananas', false, 17), 'Eat 17 bananas!'); assert.equal(goalLine('bananas', false, 17, 12), 'Eat 17 bananas! Best: 12'); assert.equal(goalLine('bananas', true, 17, 19), 'You did it! Eat 17 bananas! Best: 19')
  assert.match(goalLine('hidden', false, 17), /secret way.*queen can't see you/)
  // The line is true in every level: the queen sees no vine of a secret way, and each way is long enough to count.
  for (const l of LEVELS) { const way = l.vines.filter((v) => v.way === 'hidden'); assert.ok(way.length >= 3, l.id); assert.ok(way.every((v) => !v.seen), l.id) }
})
test('the pause tells what the crown and the counter mean', () => {
  assert.equal(queenLine(true), 'The queen sees you. She will catch you!'); assert.equal(queenLine(false), "The queen can't see you. Don't fall!")
  assert.equal(countLine(1, 17), 'You have 1 banana. Eat 17!'); assert.equal(countLine(17, 17), 'You have 17 bananas. That is enough!'); assert.equal(countLine(0), 'You have 0 bananas.')
})
test('every picture that a page asks for lies inside its sheet', () => {
  const asked = [...sources.matchAll(/(?:pic|picOff|name)="([a-z][\w-]*)"/g)].map((m) => m[1])
  for (const n of [...asked, ...STOPS.flatMap((s) => [s.pic, s.picOff]), ...['tiny', 'long', 'heavy', 'bouncy'].flatMap((m) => [`face-${m}`, `face-${m}-off`]), ...['friends', 'bananas', 'hidden'].flatMap((g) => [`goal-${g}`, `goal-${g}-off`])]) if (!['name', 'testing', 'result', 'broken', 'reveal', 'options', 'pause', 'pick', 'trip', 'friend-page'].includes(n)) assert.ok(n in CUTS, n)
  for (const [n, [sheet, x, y, w, h]] of Object.entries(CUTS)) assert.ok(x >= 0 && y >= 0 && x + w <= SHEETS[sheet][0] && y + h <= SHEETS[sheet][1], n)
})
test('the first page needs little to download', () => {
  const kB = (f: string) => statSync(new URL(`../public/ui/${f}`, import.meta.url)).size / 1000
  assert.ok(kB('play.webp') + kB('andika-700.woff2') < 480); assert.ok(kB('menu.webp') + kB('trip.webp') < 760, 'the pages after the title')
})

test('three test games wait behind the cards, and each has a picture for ready and for not ready', () => {
  assert.deepEqual(TESTS.map((x) => addressOf(x.id)), ['./try/a/index.html', './try/b/index.html', './try/c/index.html'])
  for (const x of TESTS) { assert.ok(x.pic in CUTS); assert.ok(x.off in CUTS); assert.equal(typeof x.ready, 'boolean') }
  assert.equal(asksForTests('?test=1'), true); assert.equal(asksForTests('?sound=1&test=1'), true); assert.equal(asksForTests(''), false)
  assert.ok(statSync(new URL('../public/ui/test.webp', import.meta.url)).size < 290_000)
})
test('a slow device gets a lighter picture, a sleeping tab does not', () => {
  let steps = 0; const pace = createPace(() => steps++)
  for (let i = 0; i < 600; i++) pace(1 / 60); assert.equal(steps, 0)
  for (let i = 0; i < 600; i++) pace(0.4); assert.equal(steps, 0)
  for (let i = 0; i < 240; i++) pace(1 / 30); assert.equal(steps, 1)
  assert.equal(LADDER[firstStep({ memory: 3, cores: 8, touch: true })].quality, 'low'); assert.equal(LADDER[firstStep({ touch: false })].quality, 'high')
})

test('the page is ready for a tablet and has no words of the template', () => {
  const html = read('index.html'), app = JSON.parse(read('public/manifest.webmanifest')), about = JSON.parse(read('package.json')).description as string
  assert.ok(html.includes('<meta name="build" content="dev">')); assert.ok(html.includes(about)); assert.match(html, /user-scalable=no/)
  for (const text of [html, JSON.stringify(app)]) assert.doesNotMatch(text, /ghp-template|__[A-Z_]+__/)
  assert.equal(app.orientation, 'landscape'); assert.match(app.display, /fullscreen|standalone/)
  for (const icon of app.icons) assert.ok(existsSync(new URL(`../public/${icon.src}`, import.meta.url)), icon.src)
})
