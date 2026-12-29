# Things

Everything in the world that is not ground, water, sky or an animal: trees, vines, houses, toys, fruit, and the place of the beaver, and what only some levels have.

| File | What it holds |
| --- | --- |
| `index.ts` | `createThings(kit)`: joins all of the below, plus lighthouse and planet |
| `land.ts` | What stands still, one draw call per slab of land. The triangle knobs per tier are in `FORMS` |
| `hosts.ts`, `vines.ts` | The trees that hold the vines, and all vines in one call |
| `rig.ts` | Toys with loose parts, all in one call. Used by `movers.ts` (hazards), `yard.ts` (farm, parked toys) and `fruit.ts` (bananas) |
| `rushden.ts` | The place of the beaver, a part of its own that travels with him. `raft.ts` has the raft and the cage, `chips.ts` the felt wood chips |
| `rushtoys.ts`, `prize.ts` | Lily pads and giant hay rolls. The golden crown |
| `river.ts` | Only at the rivers, one draw call: bridges, mill, rails and ropes of the drifting vines. `deck.ts` bends the flat bridge, `drivers.ts` moves the jeeps |
| `beam.ts` | Light of the lighthouse. On at the oceans and the volcano, see `beacon` in `index.ts` |
| `sew.ts`, `skin.ts` | Joins models into one mesh, and the materials |

## The place of a boss

A `Part` (`../parts.ts`) that `makeDen` there loads only for his level. It only reads: all motion follows from `state.boss` and `state.rush.foe`. The boss and the caught monkey are in `cast/`, and both sides ask `raft.ts` where the cage is.

## The rivers

- **Mill:** two houses in a row in `level.blockers` become the mill and its barn (`isMill` in `hosts.ts`). The wheel looks to the player. It stands up to 0.9 beside and before the box of the rules.
- **Drifting vines:** a small drift hangs on a rail, a long one (more than 2) on a rope between two masts, without a tree. The camera often cuts the rail off. So a swim ring slides on the water right below the vine, between two buoys that show how far it goes.
- **Jeeps:** `drivers.ts` draws every hazard with a `bridge`. A hazard with a `guest` is drawn by `cast/`. A slipped jeep swims while `afloat` is true, and dives at `BOAT.dive`. Its load flies to the player from the first peel on.
- **Bridges:** the model is flat, and `bend` fits it to each bridge. `lighten.mjs` bends it too before it takes triangles away, or the far bridge would be a flat wall.
- **`footOf`** lets houses, cliffs and crates reach down to the lowest corner of their ground. The top stays where the rules have it.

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
