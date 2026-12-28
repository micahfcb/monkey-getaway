# Monkey Getaway: design

A plushie monkey was left behind. It swings from vine to vine, eats bananas, throws the peels, and catches up with its friends. Landscape, one thumb, for beginners who read very little.

## The main rule
The queen monkey (pink and yellow) watches the open vines. In her sight she catches every fall. Behind houses, trees, and cliffs she cannot see you: there a fall means a splash and a restart at the last flag tree. The hidden ways hold the most bananas. Open pink and yellow flowers on a vine mean "she sees you". Closed gray-green buds mean "she does not". A crown with an open or closed eye repeats it.

## Look
Feature-animation plush with macro toy-world light. Everything is soft and squishes: short dense plush (animals), stretchy fabric that dents (hills), quilted satin (water), felt (leaves), stitched canvas and rubber (vehicles), waxy shine (banana). Never shiny plastic balls, long shaggy fur, real leaves, a flat pastel field, or a black night.
One day passes: ponds in late morning sun, rivers in low gold light, oceans at sunset, the volcano in a bright violet evening with lanterns and hanging stars.
Colors: ground green, sky blue and white, cliffs brown and blue, pond blue, banana yellow, truck red and yellow, jeep red, balls black and white, queen pink and yellow, lighthouse orange and white, planet blue, green, and white. The planet hangs over the right way, and the lighthouse is on the horizon.
Camera: behind the monkey.
Interface: sewn fabric patches in the light of the world. During play only bananas, peels, the crown eye, and pause.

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
