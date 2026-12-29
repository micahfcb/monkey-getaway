# Monkey Getaway: design

A plushie monkey was left behind. It rushes from vine to vine through the jungle, and catches its four laughing friends one by one. Landscape, one thumb or two, for beginners who read very little.

## The main rule
He swings on by himself, calm and steady. The way has up to five rows of vines, and the player has four moves: left, right, a leap over what is low, a slide under what is high. A move begins in the same step as the swipe, and nothing waits for a beat. Every danger shows itself at least two seconds before, and every row has a way through: a machine checks it.
**Controls:** a swipe anywhere on the glass, with either thumb. No buttons during play, except pause. Four buttons are an option in the settings, and it is off. On a keyboard: the arrow keys.
**One move at a time:** the first place is a practice that cannot be lost. The way waits until the right swipe comes, and a sewn hand shows it. It can be skipped, and played again from the map. The first pond uses left and right, the second adds up, the third adds down. From the rivers on he needs all four.
**Lives:** three queen monkeys (pink and yellow) fly along. Each fall costs one: she dives, catches him, and leaves. After the third the way goes on without help. A golden crown calls one back.
**Flags:** a level has one or two. After the last fall he goes on from the last flag with new queens, also on another day. At a boss, the hearts that are gone stay gone. To begin again from the start is a small button.
**Easy to get through:** surviving is never the challenge. The game becomes calmer where he has trouble, and it never says so. Whoever wants more finds it in the prizes and on the risky rows.
**The chase:** clean play brings him closer to the friend ahead, a fall lets the friend get away. All four are caught, one after another, before the end.
**The way:** ponds, rivers, oceans, volcano, each with a boss at its end. The first celebration opens seven more chapters. Each has four courses and an original boss. The second celebration follows stage 50. Ten more chapters with four courses and a boss each lead to the final celebration at 100. `src/sim/rush/way.ts` builds the route from the original stops and `chapters.ts`. The map shows one covered place ahead and nothing behind it.
**Prizes of a place:** got through, all four friends caught, no queen used. A boss has the first and the last one.
**Bosses** repeat short rounds until their three hearts are gone. Their hearts are always on the screen. Hints come only after a long time without a hit.
**The monkeys** differ in one small thing each: Tiny darts aside faster, Long arms picks bananas from the next row, flying balls bounce off Big One, Bouncy leaps higher.

## Look
Feature-animation plush with macro toy-world light. Everything is soft and squishes: short dense plush (animals), stretchy fabric that dents (hills), quilted satin (water), felt (leaves), stitched canvas and rubber (vehicles), waxy shine (banana). Never shiny plastic balls, long shaggy fur, real leaves, a flat pastel field, or a black night.
One day passes: ponds in late morning sun, rivers in low gold light, oceans at sunset, the volcano in a bright violet evening with lanterns and hanging stars.
Colors: ground green, sky blue and white, cliffs brown and blue, pond blue, banana yellow, truck red and yellow, jeep red, balls black and white, queen pink and yellow, lighthouse orange and white, planet blue, green, and white. The planet hangs in the sky, and the lighthouse is on the horizon.
Camera: behind the monkey.
Interface: sewn fabric patches in the light of the world. During play only the queens, the friends, the bananas, the flags, and pause. At a boss his hearts take the place of friends and flags. In a lesson also the sewn hand.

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

## The second adventure

Garden, Clockwork, Sky Fair, Bakery, Bandstand, Crystal and Star Rail each have four courses and a puzzle boss. The same four swipes work everywhere. Each chapter introduces a toy that changes how the monkey moves or how the path responds.

Use `chapterOf(level.id)` to select the scenery, character, cues and sounds. Existing save IDs keep their original names. The older `place` and `boss` values still select shared physics, music and friend slots. Map patches use 1 through 4 for courses and 0 for each boss.

## Clubhouse

The hub in `src/club/Hub.tsx` loads the village, outfit picker and race editor on demand. Adventure saves remain separate from those features. Playroom sessions use the same simulation with their own score and recovery rules. Keep all optional powers out of practice and boss puzzles. Check both touch halves of the race with comfort settings enabled.

## Learning by playing

- The first pond rewards steering. Compare purposeful beginners with idle, random and steady alternating swipes, including after multiple losses. Keep practice safe.
- Feedback follows the current lane. A change from duck to jump can replace an earlier cue after the cooldown. Keep every danger readable with the device muted.
- Chapter bosses give the player a chance to solve each beat. The final hand follows the current puzzle state and never forces a pause. Test from a saved heart count too.
- Celebrate the stage just won. Tapping all five friends completes an optional reunion. The sticker book points back to earned places and unfinished goals.
- In solo rally use the course's reachable fruit for a goal. If a custom course offers no choices, leave it open for free play. Both players share a fixed simulation step.
- Honor device motion preferences without writing them into a save. Retry prompts report only the checkpoint or hearts actually kept.
