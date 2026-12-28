# Things

Everything in the world that is not ground, water, sky or an animal: trees, vines, houses, toys, fruit, and the places of the beaver and of Lu.

| File | What it holds |
| --- | --- |
| `index.ts` | `createThings(kit)`: joins all of the below, plus lighthouse and planet |
| `land.ts` | What stands still, one draw call per slab of land. The triangle knobs per tier are in `FORMS` |
| `hosts.ts`, `vines.ts` | The trees that hold the vines, and all vines in one call |
| `rig.ts` | Toys with loose parts, all in one call. Used by `movers.ts` (hazards), `yard.ts` (farm, parked toys) and `fruit.ts` (bananas, peels) |
| `den.ts` | The place of the beaver, a part of its own. `ring.ts` has the layout, `chips.ts` the felt wood chips |
| `river.ts` | Only at the rivers, one draw call: bridges, mill, rails and ropes of the drifting vines. `deck.ts` bends the flat bridge, `drivers.ts` moves the jeeps |
| `loopden.ts` | The place of Lu the loop, a part of its own. `cages.ts` has the floors of both cages |
| `beam.ts` | Light of the lighthouse. On at the oceans and the volcano, see `beacon` in `index.ts` |
| `sew.ts`, `skin.ts` | Joins models into one mesh, and the materials |

## The place of the beaver

```ts
import { createDen, CAGE } from "./things/den.ts";
const den = createDen(kit);   // a Part, see ../parts.ts
await den.prepare(setup);     // make: loads models/world/dam.*, only call it for a level with this boss
den.frame(frame);             // update: every frame
den.event(event, state);      // only "restart" matters
den.clear();                  // dispose
```

- **It only reads.** All motion follows from `state.boss.mode`, `modeTime`, `pos` and `parts`. The places in `parts` are in `PART` (`ring.ts`). If the rules move a part, change it there.
- **`CAGE`** is the floor of the cage, measured from `level.arena.center` in the axes of the rules. The cast puts the small monkey there.
- **Split of work:** the dam, cage, trees, logs, pale hint peel and chips are here. Peels on logs are in `fruit.ts`. Vines that drop are in `vines.ts` (`state.down`). The beaver and the small monkey are in `cast/`.
- **Colour of a copy in the wood batch:** red is how far a bite went (0 to 1). Green 1 keeps the copy solid when the camera looks through things.

## The rivers

- **Mill:** two houses in a row in `level.blockers` become the mill and its barn (`isMill` in `hosts.ts`). The wheel looks to the player. It stands up to 0.9 beside and before the box of the rules.
- **Drifting vines:** a small drift hangs on a rail, a long one (more than 2) on a rope between two masts, without a tree. The camera often cuts the rail off. So a swim ring slides on the water right below the vine, between two buoys that show how far it goes.
- **Jeeps:** `drivers.ts` draws every hazard with a `bridge`. A hazard with a `guest` is drawn by `cast/`. A slipped jeep swims while `afloat` is true, and dives at `BOAT.dive`. Its load flies to the player from the first peel on.
- **Bridges:** the model is flat, and `bend` fits it to each bridge. `lighten.mjs` bends it too before it takes triangles away, or the far bridge would be a flat wall.
- **`footOf`** lets houses, cliffs and crates reach down to the lowest corner of their ground. The top stays where the rules have it.

## The place of Lu the loop

`createLoopDen(kit)` is a `Part` like the den of the beaver: stage, cage, masts, the golden mark where he rolls to (`goal`), and the pale peel (`hint`). `CAGE_LU` is the floor of the cage. Lu, his stars, the butterfly and Long arms are in `cast/`.

## Gate with the small hole

A blocker with `hole` uses the model `gate`: crates with a round stitched opening. `level` data decides where it stands. The bananas behind it are ordinary fruit.

## Making the models

The sources are in `art/world` (Python with Blender's `bpy`). Bake one file at a time:

```sh
python art/world/scenery.py <out> bake   # also toys.py, dam.py, river.py. "look" instead of "bake" only makes pictures in <out>
node art/world/lighten.mjs                # always, after every bake
```

`lighten.mjs` writes the `.mid`, `.soft`, `.light` and `.tiny` forms for distance. Crowns are even nets that share one picture, so stitches and round normals stay in every form.

## Traps

- The shade on the ground is painted before the first frame. Everything must stand in its place at the end of `prepare`.
- A black spot in a bake means that a ray starts inside the detailed form. Raise `cage` for that piece.
- Draw one distance form at a time. All forms at once lie inside each other and look like dark patches.
