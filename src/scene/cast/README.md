# Cast

The played monkey, his four friends, the queen on her flower swing, and two bosses: the beaver and Lu the loop. `createCast` in `index.ts` is the only thing that others use.

| File | What it does |
|---|---|
| `index.ts` | Loads the hero and the queen first, and a boss with his prisoner only for his level. The files of the friends come after the first picture (`fetchFriends`, `welcome`). It tells hero, queen, friends and the choosing page what to do. `MANNERS` holds how each monkey moves. |
| `hero.ts` | Reads the state of the rules, picks an act, and adds weight: late sway, overshoot, stretch, wet cloth. |
| `queen.ts` | Floating, greeting, cape, and the place where she carries him. |
| `beaver.ts` | The beaver: his place, hops, tail, belly and teeth, and the smallest friend in his cage (`CAGE` in `../things/cages.ts`). |
| `beaver-acts.ts` | One key pose per `mode` of `src/sim/bosses/beaver.ts`. |
| `loop.ts` | Lu: the wheel, his ring of twelve soft bones, the curtain, face, arms, the friend who slides out of the cage, and butterfly, stars and ghost. He is also the guest on the bridge of river 3 (`roleOf`). |
| `loop-acts.ts` | One key pose per `mode` of `src/sim/bosses/loop.ts`, and how fast each part of him moves (`FEEL`). |
| `friends.ts` | They wave until he comes, and then they dance. Far away they use the light mesh. |
| `show.ts` | The page where the player picks a monkey. |
| `acts.ts` | Key poses: hang, pull, swing, fly, eat, throw, tumble, carried, swim, dance, wave. |
| `pose.ts` | A pose as named numbers, and the springs that follow it. |
| `figure.ts` | Turns a pose into joints. Hands reach their places by themselves, sleeves stretch. Also the cloth of the toys. |
| `alive.ts` | Blinks, breath, eyes first and head later, and how tail, ears and tuft trail. |
| `files.ts`, `spring.ts` | Reading the model files. Springs that do not depend on the frame rate. |

**Change how a pose looks:** edit the act in `acts.ts`. Places are written for the hero, and the figure fits them to the others.

**Change the beaver:** a pose is one function in `beaver-acts.ts`. His places are in his own measure, so `f.put(p, "hand", "L", x, y, z)` means metres of the sewn toy over his soles. `SIZE` in `beaver.ts` makes him big. A new boss toy: a file like `art/cast/beaver.py`, a line in `cast.py`, and a class like `Beaver`.

**Change Lu:** a pose is one function in `loop-acts.ts`, a list of plain numbers such as `lean`, `droop` and `shut`. The curtain has three states that must look different in gray: shut, a broad hem (`still`: he can snap), and hidden (`turn`: fly through).

**Change a toy:** edit `art/cast/monkey.py` (shape and cloth), `art/cast/cast.py` (measures and colours of each), `art/cast/queen.py`, `art/cast/beaver.py` or `art/cast/loop.py`, then run
`python art/cast/cast.py <name> <folder for pictures>` with Blender's Python module. It takes about a minute. `quick files` takes 15 seconds.

**Look at it:** `/src/dev/cast.html` shows the toys alone, and `/src/dev/world.html` plays the real rules. Each file explains its console commands.
