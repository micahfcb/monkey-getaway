# The picture

`createScene(canvas, quality)` in `index.ts` draws the game. It reads the state of the rules and never changes it.

| File | Job |
| --- | --- |
| `index.ts` | Builds a level, draws each frame, answers events, recovers a lost graphics context |
| `shade.ts` | The one light of the game. Every material goes through `finish` or `SHADE` |
| `kit.ts`, `parts.ts` | What `cast/` and `things/` may use, and what they must return |
| `places/` | One file per place with `light` (sun, haze, colours of the cloth) and `lay` (banks, hills, lighthouse, stream, stones, plants). Pond and river are finished, ocean and volcano are drafts. `light.ts` and `lay.ts` hold the types and the tables |
| `camera.ts`, `views.ts` | The camera behind the hero, and the calm views behind the menu |
| `view/` | How a level opens (`opening.ts`), and what dissolves before the queens (`windows.ts`) |
| `jungle/` | Great trees, boughs, bushes and big leaves along the way. It knows nothing of the rules (`input.ts` is the door) |
| `veil.ts` | The curtain of leaves between two rounds of a boss |
| `terrain.ts` | Shape of the land: distance to the shore, height, patchwork. All other files ask here |
| `stream.ts` | How the water runs: metres across and along the river for each point, and where stones lie in it |
| `ground.ts`, `water.ts`, `floats.ts`, `sky.ts` | Cloth hills, quilted satin, lilies and drifting leaves, sky with toy sun |
| `falls.ts`, `rocks.ts` | The small waterfall, and stuffed boulders with moss |
| `ahead.ts` | Long meshes draw only the part before the camera |
| `fall.ts`, `contact.ts` | Shade on ground and water, without shadow maps |
| `casters.ts` | Light twins of toys, vines and skins for the moving shade, so that it costs few triangles |
| `burst.ts`, `crown.ts` | Flying cotton and petals, the splash |
| `dressing.ts` | Where trees and plants stand. `things/` decides how they look |
| `picture.ts` | Size, tiers and the last pass |

## Rules that are easy to break

- Axes: the rules use z forward, the renderer looks along -z. Use `toView` and `turn`.
- In `build` the files of the toys start first, and the land is built in small steps between them. Keep it so: it is half of the time to the title.
- Create nothing after `load`: no material, texture or geometry. A level compiles and uploads behind the loading picture.
- Add no THREE light. Change `places/light.ts` instead.
- The camera follows the way and never the swing. Its numbers are at the top of `camera.ts`.

## A new place

1. Fill its file in `places/`. It needs no other code. `flow` above 0 turns still water into a stream: seams follow the banks, and arrows point down the river (+z of the rules). `falls` adds the waterfall, `leaf` dyes trees but never vines.
2. Look at it with the test page: `/src/dev/world.html?level=pond1&tier=low`, then `tier=high`.
3. Compare the numbers of `world.numbers()` with `TIERS` in `kit.ts`.

The test page steps the real rules by hand: `world.run(2)` plays two seconds, `world.to(12)` goes to a row, `world.jpeg()` gives the picture.
