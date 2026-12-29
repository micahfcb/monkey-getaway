/**
 * The table of scripted players, and the check of the way.
 *   node scripts/rush.ts [name of a level, default: stretch] [name of a monkey] [rounds] [x: where they fall]
 */
import { check } from '../src/sim/rush/check.ts'
import { LEVELS_BY_NAME } from '../src/sim/rush/levels/index.ts'
import { MONKEYS } from '../src/sim/rush/way.ts'
import type { MonkeyId } from '../src/sim/types.ts'
import { blind, person, play, type Player } from '../src/sim/rush/players.ts'

const args = process.argv.slice(2), name = args[0] && !/^\d+$/.test(args[0]) ? args.shift()! : 'stretch', monkey = MONKEYS.includes(args[0] as MonkeyId) ? (args.shift() as MonkeyId) : 'yaya', rounds = +(args[0] ?? 200), where = !!args[1], level = LEVELS_BY_NAME[name]
if (!level) throw new Error(`No level "${name}". There are: ${Object.keys(LEVELS_BY_NAME).join(', ')}`)
const boss = !!level.course!.foe
const PLAYERS: [string, (seed: number) => Player][] = [
  ...(boss ? [['only dodges, perfect', (n) => person(0.2, 0, n, { shaky: 0.03 })]] as [string, (n: number) => Player][] : []),
  ['perfect', (n) => person(0.2, 0, n, { shaky: 0.03, greedy: 0.9, knows: boss })], ['careful', (n) => person(0.35, 0.05, n, { knows: boss })], ['child', (n) => person(0.6, 0.25, n, { shaky: 0.18, knows: boss })], ['child who notices', (n) => person(0.6, 0.25, n, { shaky: 0.18, notices: 0.5, knows: boss })], ['child, tired', (n) => person(0.75, 0.35, n, { shaky: 0.22, knows: boss })],
  ['small', (n) => person(1.1, 0.35, n, { shaky: 0.22, notices: 0.5, sees: 3.2, knows: boss })],
  ...(['up', 'down', 'up and down', 'sides', 'wild', 'nothing'] as const).map((k): [string, (n: number) => Player] => [`blind: ${k}`, (n) => blind(k, n)]),
]
const mid = (a: number[]) => (a.length ? a.sort((x, y) => x - y)[a.length >> 1] : NaN)
for (const line of check(level)) console.log(line)
for (const [who, make] of PLAYERS) {
  const all = Array.from({ length: rounds }, (_, n) => play(level, make(n + 1), monkey)), won = all.filter((r) => r.done), p = won.length / rounds
  const falls = new Map<string, number>(); for (const r of all) for (const w of r.where) falls.set(w, (falls.get(w) ?? 0) + 1)
  console.log(who.padEnd(21), `${(100 * p).toFixed(1)} %`.padStart(7), `in 3 tries ${(100 * (1 - (1 - p) ** 3)).toFixed(0)} %`.padStart(17), `time ${mid(won.map((r) => r.time)).toFixed(0)} s`.padStart(11), `falls ${(all.reduce((a, r) => a + r.falls, 0) / rounds).toFixed(1)}`, `bananas ${mid(all.map((r) => r.bananas))}/${level.trail!.length}`, boss ? `hits ${[0, 1, 2, 3].map((k) => all.filter((r) => r.hits === k).length).join('/')} missed ${(all.reduce((a, r) => a + r.missed, 0) / rounds).toFixed(1)}` : `friends ${[0, 1, 2, 3, 4].map((k) => all.filter((r) => r.friends === k).length).join('/')}`, `queens back ${(all.reduce((a, r) => a + r.crowns, 0) / rounds).toFixed(2)}`, `lost at row ${mid(all.filter((r) => !r.done).map((r) => r.reached))}`, where ? [...falls].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${v}`).join(', ') : '')
}
