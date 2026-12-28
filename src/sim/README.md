# Rules

No browser code. `createGame(level, monkey, skill, bossStage?)` makes a state (with `bossStage` it begins right at the boss), `step(state, commands)` moves it by 1/60 s and returns the events. The same commands always give the same run.

| File | Owns |
| --- | --- |
| `types.ts` | The contract with scene, sound, and screens |
| `tuning.ts` | Every number, except the tricks of a boss |
| `swing.ts` | How far a pull carries, and the way through the swing |
| `flight.ts` | One step of flight, grabbing, walls. The aim line and the real flight both use it |
| `aim.ts` | Which vine the player means, the help, and `state.aim` |
| `monkey.ts` | One function per phase: hang, pull, swing, fly, caught, arrive |
| `hazards.ts` | Jumps, peels |
| `sight.ts` | What the queen sees. `Vine.seen` comes only from here |
| `gesture.ts` | From a finger movement to pull and aim |
| `state.ts` | The private memory of the rules (`own`), and the copy for the picture |
| `bosses/` | `frame.ts`: ring, vines that drop, bananas that grow back, stages. One file per boss. `index.ts` is the only door |
| `levels/` | One file per level. `build.ts` computes sight, banks, and jumps from short notes |
| `players/` | Scripted players, and the balance table |

## Things that surprise
- `monkey.pos` is the hand on a vine, and the middle of the body in the air. They differ by `HAND`.
- `aim.path` holds the middle of the body. It starts under the vine, goes through the forward swing, and then follows the flight. It ends at a wall.
- `aim.landing` is null when he would fall. It is set without a `targetVine` only for the last flight to the friends.
- `queen.sees` is about the vine that he holds, or held last. So the crown eye and the flowers always agree.
- A hazard with `parks` naps on crates in the middle of a hop. There its phase is `away` or `sign`, and it is solid: the aim line ends at it, and `landing` is null. Its nap counts only while somebody waits before it. A peel removes it for good, and a bump wakes it. With `parks: Infinity` only a peel moves it, so it may stand only before a hidden way.
- After a peel a hazard is `slipped` for 9 s (`PEELS.away`), one that parks for the rest of the round. It slides less than 3 m.
- A hazard hurts only in the air. On a vine he is safe, also when he is pulled back.
- `Vine.drift` is in the contract, but no rule moves a vine yet.

- One firm flick counts in full (`SWING.flick`), but only if no other pull ended just before (`SWING.rest`). This keeps blind mashing out.
- A pull right after another one shows its line at once. It flies when the finger rests for a moment (`SWING.rested`) or has pulled for 0.5 s (`SWING.hold`). Before that it is a short sway.
- `state.hint` comes after 6 s, after 3 s for whoever misses often (`TIMES.hintMissed`), after two misses from one vine, and in levels 1 and 2 at once at the first wide turn (`TEACH`). After the two misses `aim.base` is half of the turn toward the hint vine (`NUDGE`), so a straight pull already goes partly there. A grab ends it.
- `Blocker.hole` lets only Tiny through. The aim help of the others ignores the vine behind it (`Vine.small`).

## Around a boss
`level.arena` is a ring of six vines. He is in the middle. The game goes: last vine of the way, first vine of the ring, phase `bossIntro` (3.4 s, no input), three stages, phase `bossWon` (4.6 s), `won`. There is no `arrive`.

- Each vine of the ring has a `base`: the heading of the view, past the boss, a little toward the next vine. `aim.base` has the one of the vine that he holds. The finger counts from there. `aim.yaw`, `monkey.heading`, and `boss.yaw` stay absolute.
- `state.down[vine]`: this vine has dropped. It grows back after the round. `state.hint` shows the way out while his tree is gnawed.
- `taken` goes back to false when a bunch has grown back. Such a bunch gives a peel, and does not count as a banana again.
- A fall costs time, and no bananas.
- The trucks rest, and send no events.
- A throw at `boss.parts[i]` is `{ type: 'throw', hazard: BOSS_PART + i }`, and `flying[].target` has the same number. `SceneApi.pick` returns it for `belly` and `log0` to `log5` while they are `on`. A log should count along its whole length, and win over the beaver when both are near.
- Without a number, the button throws at his belly. If the player pulls, it takes what lies closest to the aim.

### The beaver
His modes, and what the picture shows, are at the top of `bosses/beaver.ts`. `boss.pos` is the lowest point of his body. `parts`, always in this order:

| Place | `id` | `pos` | `on` |
| --- | --- | --- | --- |
| 0 | `belly` | middle of his belly, moves with him | a peel can bounce there. Off while he slips, is dizzy, or bows |
| 1 to 6 | `log0` to `log5` | middle of the log, on top of it | the log lies there. It goes from radius 6.4 to 1.4 around `arena.center`, on the line from its tree |
| 7 to 12 | `tree0` to `tree5` | foot of the tree on the bank, radius 7.4 | the tree stands. Off from the moment it tips over (`crack`, 0.9 s, toward the center), then the log is on |
| 13 to 15 | `dam1` to `dam3` | middle of the dam | this third of the dam is whole. Stage n breaks `dam` n |
| 16, 17 | `peel0`, `peel1` | a peel on a log | it lies there |
| 18 | `hint` | the place on the log where a peel helps | after a failed round, while it helps: a ghost of a peel |
| 19 | `tiny` | Tiny in his cage, in the dam | still caught. Off when the beaver opens the cage |

Tree n and log n belong to the vine `arena.first + n`. The tree stands between this vine and the next one.

### A new boss
Write `bosses/<id>.ts` with the five functions of `BossRules`, add it to `bosses/index.ts`, and give the level `boss` and `ring(center, first)`. Pick mode names with the words that `src/audio/boss.ts` knows.

## A new level
Copy `levels/pond2.ts`, change the hops, and add it to `levels/index.ts`. `tests/sim-levels.test.ts` then finds unfair crossings, walls in the way, and wrong sight. Look at the balance:

```sh
node src/sim/players/table.ts 300 0          # rounds, skill
node src/sim/players/table.ts 100 0 beginner,strong
node src/sim/players/table.ts 200 0 beginner,strong boss   # the boss alone, up to three attempts
```

Play it in gray with `npm run dev`: `/src/dev/feel.html?level=2`, or `?level=3&boss=1` for the beaver at stage 1.
