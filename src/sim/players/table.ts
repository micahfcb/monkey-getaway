/** The balance table: node src/sim/players/table.ts [rounds] [skill] [players] [boss] [part of the level ids] */
import { ALL_LEVELS } from '../levels/index.ts'
import type { PlayerName } from './hands.ts'
import { playRound } from './run.ts'

const rounds = Number(process.argv[2] ?? 300), skill = Number(process.argv[3] ?? 0)
const names = (process.argv[4]?.split(',') ?? ['none', 'masher', 'wild', 'releaser', 'beginner', 'weak', 'average', 'strong', 'openWay']) as PlayerName[]
const levels = ALL_LEVELS.filter((l) => l.id.includes(process.argv[6] ?? ''))
const middle = (list: number[]) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)] ?? NaN
const mean = (list: number[]) => list.reduce((a, b) => a + b, 0) / Math.max(1, list.length)

if (process.argv[5] === 'boss') bossTable()
else for (const level of levels) {
  console.log(`\n${level.id}, ${rounds} rounds, skill ${skill}\n| player | finished | time s | misses per hop | bumps | catches | restarts | bananas | goal bananas | goal hidden | longest wait s |\n|---|---|---|---|---|---|---|---|---|---|---|`)
  for (const name of names) {
    const all = Array.from({ length: rounds }, (_, i) => playRound(level, name, i, skill)), won = all.filter((r) => r.won)
    const stat = (f: (r: (typeof all)[0]) => number, digits = 1) => mean(all.map(f)).toFixed(digits)
    const share = (f: (r: (typeof all)[0]) => boolean) => `${Math.round((100 * all.filter(f).length) / rounds)}%`
    console.log(`| ${name} | ${share((r) => r.won)} | ${middle(won.map((r) => r.time)).toFixed(0)} | ${(100 * mean(all.map((r) => r.state.stats.misses / Math.max(1, r.state.stats.hops)))).toFixed(0)}% | ${stat((r) => r.state.stats.bumps)} | ${stat((r) => r.state.stats.catches)} | ${stat((r) => r.state.stats.resets)} | ${mean(won.map((r) => r.state.bananas)).toFixed(1)} | ${share((r) => r.state.goals.bananas)} | ${share((r) => r.state.goals.hiddenWay)} | ${stat((r) => r.longestWait)} |`)
  }
}

/** The bosses alone, up to three attempts, each from the stage that was reached. */
function bossTable(): void {
  for (const level of levels.filter((l) => l.boss)) {
    console.log(`\n${level.boss}, ${rounds} rounds, skill ${skill}\n| player | first attempt | within three | stage 1 s | stage 2 s | stage 3 s | catches | peels thrown |\n|---|---|---|---|---|---|---|---|`)
    for (const name of names) {
      const lasts: number[][] = [[], [], []]
      let first = 0, won = 0, catches = 0, thrown = 0
      for (let i = 0; i < rounds; i++) {
        let stage = 1 as 1 | 2 | 3
        for (let attempt = 0; attempt < 3; attempt++) {
          const r = playRound(level, name, i + 5000 * attempt, skill, (_, events) => { for (const e of events) if (e.type === 'throw') thrown++ }, stage)
          r.boss.slice(1).forEach((t, k) => lasts[stage - 1 + k].push(t - r.boss[k]))
          catches += r.state.stats.catches
          if (r.won) { won++; if (!attempt) first++; break }
          stage = r.state.boss!.stage
        }
      }
      console.log(`| ${name} | ${Math.round((100 * first) / rounds)}% | ${Math.round((100 * won) / rounds)}% | ${lasts.map((l) => middle(l).toFixed(0)).join(' | ')} | ${(catches / rounds).toFixed(1)} | ${(thrown / rounds).toFixed(1)} |`)
    }
  }
}
