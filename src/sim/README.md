# Rules

No browser code. `createGame(level, monkey, skill)` makes a state, `step(state, commands)` moves it by 1/60 s and returns the events. The same commands always give the same run.

| File | Owns |
| --- | --- |
| `types.ts` | The contract with scene, sound, and screens |
| `tuning.ts` | Every number |
| `swing.ts` | How far a pull carries, and the way through the swing |
| `flight.ts` | One step of flight, grabbing, walls. The aim line and the real flight both use it |
| `aim.ts` | Which vine the player means, the help, and `state.aim` |
| `monkey.ts` | One function per phase: hang, pull, swing, fly, caught, arrive |
| `hazards.ts` | Jumps, peels |
| `sight.ts` | What the queen sees. `Vine.seen` comes only from here |
| `gesture.ts` | From a finger movement to pull and aim |
| `state.ts` | The private memory of the rules (`own`), and the copy for the picture |
| `levels/` | One file per level. `build.ts` computes sight, banks, and jumps from short notes |
| `players/` | Scripted players, and the balance table |

## Things that surprise
- `monkey.pos` is the hand on a vine, and the middle of the body in the air. They differ by `HAND`.
- `aim.path` holds the middle of the body. It starts under the vine, goes through the forward swing, and then follows the flight. It ends at a wall.
- `aim.landing` is null when he would fall. It is set without a `targetVine` only for the last flight to the friends.
- `queen.sees` is about the vine that he holds, or held last. So the crown eye and the flowers always agree.
- A hazard hurts only in the air. On a vine he is safe, also when he is pulled back.
- `Vine.drift` is in the contract, but no rule moves a vine yet.

## A new level
Copy `levels/pond2.ts`, change the hops, and add it to `levels/index.ts`. `tests/sim-levels.test.ts` then finds unfair crossings, walls in the way, and wrong sight. Look at the balance:

```sh
node src/sim/players/table.ts 300 0          # rounds, skill
node src/sim/players/table.ts 100 0 beginner,strong
```

Play it in gray with `npm run dev`: `/src/dev/feel.html?level=2`.
