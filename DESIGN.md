# Monkey Getaway: design

A plushie monkey was left behind. It rushes from vine to vine through the jungle, and catches its four laughing friends one by one. Landscape, two thumbs, for beginners who read very little.

## The main rule
He swings on by himself at one speed. The way has up to five rows of vines, and the player has four moves: left, right, a leap over what is low, a slide under what is high. A move begins in the same step as the press, and nothing waits for a beat. Every danger shows itself at least two seconds before, and every row has a way through: a machine checks it.
**Lives:** three queen monkeys (pink and yellow) fly along. Each fall costs one: she dives, catches him, and leaves. After the third the way goes on without help. A golden crown calls one back. After the last fall he plays again at once.
**The chase:** clean play brings him closer to the friend ahead, a fall lets the friend get away. All four are caught, one after another, before the end.
**The way:** ponds, rivers, oceans, volcano, each with a boss at its end. One list, `src/sim/rush/way.ts`, holds the order. The map shows one covered place ahead and nothing behind it.
**Prizes of a place:** got through, all four friends caught, no queen used. A boss has the first and the last one.
**Bosses** repeat short rounds until their three hearts are gone. Their hearts are always on the screen. Hints come only after a long time without a hit.
**The monkeys** differ in one small thing each: Tiny darts aside faster, Long arms picks bananas from the next row, Big One bounces off his first bump, Bouncy leaps higher.

## Look
Feature-animation plush with macro toy-world light. Everything is soft and squishes: short dense plush (animals), stretchy fabric that dents (hills), quilted satin (water), felt (leaves), stitched canvas and rubber (vehicles), waxy shine (banana). Never shiny plastic balls, long shaggy fur, real leaves, a flat pastel field, or a black night.
One day passes: ponds in late morning sun, rivers in low gold light, oceans at sunset, the volcano in a bright violet evening with lanterns and hanging stars.
Colors: ground green, sky blue and white, cliffs brown and blue, pond blue, banana yellow, truck red and yellow, jeep red, balls black and white, queen pink and yellow, lighthouse orange and white, planet blue, green, and white. The planet hangs in the sky, and the lighthouse is on the horizon.
Camera: behind the monkey.
Interface: sewn fabric patches in the light of the world. During play only the queens, the friends, the bananas, the four arrows, and pause.

## Pieces
| Folder | Owns |
| --- | --- |
| `src/sim` | Rules, levels, bosses, scripted players. No browser code. `types.ts` is the contract |
| `src/game` | Loop, input, saving, glue |
| `src/scene` | Renderer, camera, light, materials, places, animation, effects |
| `art`, `public/models` | Blender scripts and the models they make |
| `src/ui`, `src/styles.css`, `public/ui` | Screens and icons |
| `src/audio` | Effects and music, made in code |

The picture follows the rules and never changes them.

## Speed budget (8 inch tablet, 2 GB)
Low, middle, high: 60, 85, 110 draw calls. 110k, 180k, 260k triangles. 60, 120, 200 MB of textures. First play downloads at most 3 MB. No shader compiles during play. No full-screen effects on low.
