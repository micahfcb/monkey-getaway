# Rules

No browser code. `createGame(level, monkey, known)` makes a state, `step(state, commands)` moves it by 1/60 s and returns the events. The same commands always give the same run. `known`: the boss is not new to the player, so the short way to him is left out.

| File | Owns |
| --- | --- |
| `types.ts` | The contract with scene, sound, and screens |
| `copy.ts` | The copy of the state for the picture |
| `drift.ts` | Vines that swim with the current |
| `rush/run.ts` | One step of the way: moves, falls, queens, friends, bananas |
| `rush/tuning.ts` | Every number, in metres and seconds |
| `rush/shape.ts` | Where he is at each place of the way. Rules and picture both ask here |
| `rush/course.ts` | From notes to a level. The signs are explained at its top |
| `rush/dangers.ts` | What is in his way, and what touches him |
| `rush/foe.ts` | The frame of every boss: hearts, rounds, hints |
| `rush/monkeys.ts` | What is special about each playable monkey |
| `rush/way.ts` | The order of the places, and whom each boss holds |
| `rush/levels/` | One file for each place, and `index.ts` with their names |
| `rush/check.ts`, `rush/players.ts` | The machine check, and scripted players |

## Things that surprise
- `rush.z` is how far he is along the way, `rush.path` the row that he goes to, `rush.side` where he is between the rows. `monkey.pos` follows from them.
- Dangers follow his own progress and not the clock. So a warning is always as long, and nothing depends on luck.
- A press shortly before he is free is kept (`KIND.keep`), and a leap that would end just before a danger lasts a little longer (`KIND.longer`).
- A lesson (`!` in the notes) slows the way before the first danger of a kind until the player does what helps.
- `GameState` still has fields that no rule fills now (`aim`, `peels`, `flying`). Do not build on them.

## A new place
Copy `rush/levels/pond2.ts`, change its notes, and add one line to `rush/levels/index.ts`, under the name that `way.ts` has for it. The place is then open on the map after the one before it. Look at the check and at the scripted players:

```sh
node scripts/rush.ts pond2            # also: a monkey, the number of rounds, x for where they fall
npm test                              # tests/levels.test.ts does the same for every place and every monkey
```

A careful player should win at least 85 of 100 rounds, a child 40 or more, and somebody who presses without looking at most 10.

## A new boss
Write `rush/levels/<name>.ts` with `bossLevel` and the functions of `FoeRules` (`foe.ts`). Give its picture a line in `DEN` in `src/scene/parts.ts`, and its sounds a line in `BOSSES` in `src/audio/boss.ts`. Pick mode names with the words that `boss.ts` knows.

Look at it: `/src/dev/world.html?level=pond2` steps the real rules by hand with a scripted player.
