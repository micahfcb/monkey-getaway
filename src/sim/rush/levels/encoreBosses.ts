import type { Level } from '../../types.ts'
import { chapters, type Chapter } from '../chapters.ts'
import type { bossLevel } from '../foe.ts'
import { ballRematch } from './ball.ts'
import { beaverRematch } from './beaver.ts'
import { loopRematch } from './loop.ts'
import { poopRematch } from './poop.ts'

export type RematchCourse = Omit<Parameters<typeof bossLevel>[0], 'boss' | 'place' | 'rules'>
type Charts = readonly [readonly string[], readonly string[], readonly string[]]
type Scene = NonNullable<Level['sections']>[number]['kind']

/** Each token is a course row. A single dot is open all the way across. A colon introduces the fruit. */
function rows(chart: string): string {
  return chart.trim().split(/\s+/).map((row) => row === '.' ? '.....' : row.replaceAll(':', ' ')).join('\n')
}

function course(key: Chapter, speed: RematchCourse['speed'], scene: Scene, approach: string, [first, second, third]: Charts): RematchCourse {
  const order = chapters.findIndex(([chapter]) => chapter === key)
  return {
    id: `rush-${key}-boss`, number: chapters[order][3] + 2, seed: 211 + order, speed,
    way: rows(approach), stages: [first.map(rows), second.map(rows), third.map(rows)], mirror: true,
    sections: [{ from: -20, kind: scene, amount: 0.55 }],
  }
}

/** Bloom alternates a leap and a duck off the torn vine, with logs to the outsides. */
const bloomBoss = beaverRematch(course('bloom', [5.5, 5.65, 5.85], 'roots', '.....:..o.. . .....:.ooo. . .....:o...o .', [
  ['. .....:.o.o. ..l.. . .....:..u.. . ...~. . .....:..o.. . .*-.. . . .'],
  ['. .....:oo... . L...L:..d.. . . . ..l.. . .....:...o. ...-* . . .'],
  ['. .....:..o.. ....l . . L...L:.d.d. . . .....:..u.. . *-... . . .'],
]), { time: 2.55, dismounts: ['up', 'down', 'up'] })

/** Silk keeps the butterfly as a guide while Lu sinks, hops, and sinks again. */
const silkBoss = loopRematch(course('silk', [5.65, 5.9, 6], 'bridges', '. .....:.oo.. . .....:...o. . .', [
  ['. .....:..o.. ..ww. . . L...L:..d.. . . .....:.o.o. . w*w.. . . .'],
  ['. .....:oo... . .ww.. . l.l.l:..u.. . . . .....:..u.. ..w*w . . .'],
  ['. .....:...o. .ww.. . . l...l . . . .....:..d.. .w*w. . . .'],
]), { heights: [['down'], ['up'], ['down']], preview: [true, true, true], ride: 1.35 })

/** Lantern asks for a duck before the sidestep on the first and last nets. */
const lanternBoss = ballRematch(course('lantern', [5.6, 5.8, 6.05], 'masts', '. .....:..o.. . .....:o...o . .....:.o.o. .', [
  ['. .....:...o. ...~. . . .l.ll . . .....:..d.. . ..*.. . . .'],
  ['. .....:..o.. .ll.. . . .....:.o.o. . L..L. . . ....* . . .'],
  ['. .....:..o.. ....L . . l.l.. . . .....:.d... . *..*. . . .'],
]), { approach: 2.3, dodges: ['down', 'side', 'down'], timings: [{ sit: 0.7, hop: 0.65, fly: 0.9 }, { sit: 0.55, hop: 0.48, fly: 1.05 }, { sit: 0.75, hop: 0.6, fly: 0.9 }] })

/** Ember staggers the strings. The last bend has two puddles with clear strands between them. */
const emberBoss = poopRematch(course('ember', [6.1, 6.25, 6.45], 'terrace', '. .....:..o.. . .....:.o.o. . .....:..o.. .', [
  ['. . ....&:....g . .....:g.... .....:g.g.. .....:g.g.. .l..l:g.g.. .....:g.g.. ..%..:g.g.. ..%..:g.g.. .L%..:g.g.. . . L...L .'],
  ['. . .....:..g.. .....:.gg.. .....:.gg.. .....:.gg.g l..l.:.gg.g .....:.gg.g .....:.gg.g .%...:.gg.g .%...:.gg.g .%L..:.gg.g . . l...l .'],
  ['. . .....:g.... .....:gg... .....:gg... ..L..:gg.g. .....:gg.gg .....:gg.gg .....:gg.gg %...%:gg.gg %...%:gg.gg %...%:gg.gg . . L...L .'],
]), { decide: [1.5, 1.7, 1.7], eat: [1.15, 1.02, 0.92], puddles: [1, 1, 2] })

/** Honey starts low and ends with a sideways dismount. The longest ride leaves time to turn. */
const honeyBoss = beaverRematch(course('honey', [5.85, 6.1, 6.3], 'trunk', '. .....:o...o . .....:.ooo. . .....:..o.. .', [
  ['. .....:..o.. .LL.. . . ..~.. . .....:o...o . .....:..d.. ...*- . . .'],
  ['. .....:..o.. l...l . . . L...L . . .....:..o.. ..*.. . . .'],
  ['. .....:o...o ....L . . l...l . . .....:.C... . *...- . . .'],
]), { time: 2.65, dismounts: ['down', 'side', 'side'] })

/** Frost changes the opening height between bends and leaves out the butterfly on the later ones. */
const frostBoss = loopRematch(course('frost', [5.9, 6.1, 6.35], 'canyon', '. .....:o...o . .....:..o.. . .....:..o.. .', [
  ['. .....:..o.. .ww.. . . .....:...o. . ..l.. . .....:..u.. .w*w. . . .'],
  ['. .....:..o.. .ww.. . . l.l.l . . .....:.o.o. . ..w*w . . .',
   '. .....:...o. ..ww. . . .LLL. . . .....:.d.d. . w*w.. . . .'],
  ['. .....:.o.o. .ww.. . . L.L.L . . .....:..d.. . .w*w. . . .',
   '. .....:..o.. ..ww. . . ll.ll . . .....:..u.. . w*w.. . . .'],
]), { heights: [['up'], ['up', 'down'], ['down', 'up']], preview: [true, false, false], ride: 1.6 })

/** Comet adds two-lane escapes, separated by a short leap-and-dodge round. */
const cometBoss = ballRematch(course('comet', [5.95, 6.2, 6.45], 'kelp', '. .....:.o.o. . .....:..o.. . .....:o...o .', [
  ['. .....:..o.. .~... . . LLL.. . .....:.o.o. . . .*..* . . .'],
  ['. .....:..o.. ll.l. . . .L.L. . .....:...u. . . ...*. . . .'],
  ['. .....:o...o ....L . . l...l . .....:.C... . . *..*. . . .'],
]), { approach: 1.9, dodges: ['double', 'up', 'double'], timings: [{ sit: 0.4, hop: 0.48, fly: 1.23 }, { sit: 0.55, hop: 0.49, fly: 0.83 }, { sit: 0.38, hop: 0.65, fly: 1.08 }] })

export const encoreBosses: Record<string, Level> = { bloomBoss, silkBoss, lanternBoss, emberBoss, honeyBoss, frostBoss, cometBoss }
