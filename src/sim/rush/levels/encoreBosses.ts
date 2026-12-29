import type { Level } from '../../types.ts'
import { chapters, type Chapter } from '../chapters.ts'
import { bossLevel, type FoeRules } from '../foe.ts'
import { bounce, box, bricks, eyeball, gunk, squirter, vacuum } from './toys.ts'

/** A star is where the toy puts its prop. Keep two free rows for choosing a path,
 * and leave the rest of each round clear for the puzzle and its payoff. */
function arena(key: Chapter, rules: FoeRules, speed: readonly [number, number, number], approach: string, first: string, second: string, third: string) {
  const order = chapters.findIndex(([name]) => name === key)
  const [, place, boss, number] = chapters[order]
  const rows = (notes: string) => notes.split(' ').map(row => row === '.' ? '.....' : row.replace(':', ' ')).join('\n')
  return bossLevel({
    id: `rush-${key}-boss`, number: number + 2, seed: 211 + order, speed, place, boss, rules,
    way: rows(approach), stages: [[rows(first)], [rows(second)], [rows(third)]], mirror: true,
  })
}

export const encoreBosses: Record<string, Level> = {
  bloomBoss: arena('bloom', gunk, [5.6, 5.8, 6],
    '. .....:..o.. .....:..o.. .....:..o.. .',
    '. .....:..o.. lllll . . . .*... . . . .',
    '. . .LL.. .....:...o. . . ...*. . . . .',
    '. .....:..o.. l.l.l . . . *.... . . . . .'),
  silkBoss: arena('silk', bricks, [5.8, 5.95, 6.1],
    '. .....:..o.. . .....:..o.. .',
    '. . LLLLL . . . ...*. . . . .',
    '. . .ll.. .....:..u.. . . *.... . . . .',
    '. .....:...o. L.L.L . . . .*... . . . . .'),
  lanternBoss: arena('lantern', bounce, [5.85, 6, 6.2],
    '. .....:..o.. . .....:..o.. .',
    '. .....:.o.o. lllll . . . .*... . . . .',
    '. . ..LL. . .....:.o... . ....* . . . . .',
    '. . ll.l. . . . ...*. . . . .'),
  emberBoss: arena('ember', box, [5.95, 6.1, 6.3],
    '. .....:..o.. .....:..o.. .....:..o.. .',
    '. . LLLLL . . . ...*. . . . .',
    '. . l.ll. . .....:...o. . .*... . . . . .',
    '. . .LL.L . . . ...*. . . . .'),
  honeyBoss: arena('honey', vacuum, [5.8, 6, 6.15],
    '. .....:..o.. .....:..o.. .....:..o.. .',
    '. . lllll . . . ...*. . . . .',
    '. . L.L.. . .....:..o.. . .*... . . . .',
    '. . .lll. . . . ...*. . . . .'),
  frostBoss: arena('frost', squirter, [6, 6.15, 6.3],
    '. .....:..o.. . .....:..o.. .',
    '. . LLLLL . . . .*... . . . . .',
    '. . .ll.. . .....:...o. . ....* . . . . .',
    '. . LL.L. . . . *.... . . . . .'),
  cometBoss: arena('comet', eyeball, [6.05, 6.2, 6.4],
    '. .....:..o.. . .....:..o.. .',
    '. . lllll . . . ...*. . . . .',
    '. . .L.L. . .....:..o.. . *.... . . . . .',
    '. . .ll.l . . . .*... . . . . .'),
}
