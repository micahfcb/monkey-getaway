# The picture

`createScene(canvas, quality)` in `index.ts` draws the game. It reads the state of the rules and never changes it.

| File | Job |
| --- | --- |
| `index.ts` | Builds a level, draws each frame, answers events, recovers a lost graphics context |
| `shade.ts` | The one light of the game. Every material goes through `finish` or `SHADE` |
| `kit.ts`, `parts.ts` | What `cast/` and `things/` may use, and what they must return |
| `places/light.ts` | The light of each place, as data. The pond is finished, the others are drafts |
| `camera.ts`, `views.ts` | The camera behind the hero, and the calm views behind the menu |
| `terrain.ts` | Shape of the land: distance to the shore, height, patchwork. All other files ask here |
| `ground.ts`, `water.ts`, `floats.ts`, `sky.ts` | Cloth hills, quilted satin, water lilies, sky with toy sun |
| `fall.ts`, `contact.ts` | Shade on ground and water, without shadow maps |
| `aim.ts`, `burst.ts`, `crown.ts` | Dots and landing ring, flying cotton and petals, the splash |
| `dressing.ts` | Where trees and plants stand. `things/` decides how they look |
| `picture.ts` | Size, tiers and the last pass |

## Rules that are easy to break

- Axes: the rules use z forward, the renderer looks along -z. Use `toView` and `turn`.
- Create nothing after `load`: no material, texture or geometry. A level compiles and uploads behind the loading picture.
- Add no THREE light. Change `places/light.ts` instead.
- The camera follows the way and never the swing. All its numbers are in `VIEW`.
- A thing that can come between the camera and the hero needs `near: true`. It then opens a round window.

## A new place

1. Finish its entry in `places/light.ts`.
2. Look at it with the test page: `/src/dev/world.html?level=4&tier=low`, then `tier=high`.
3. Compare the numbers of `world.numbers()` with `TIERS` in `kit.ts`.

The test page steps the real rules by hand: `world.at(3)`, `world.hop(4)`, `world.run(2)`, `world.jpeg()`.
