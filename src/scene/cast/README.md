# Cast

The played monkey, his four friends, and the queen on her flower swing. `createCast` in `index.ts` is the only thing that others use.

| File | What it does |
|---|---|
| `index.ts` | Loads the six toys, and tells hero, queen, friends and the choosing page what to do. `MANNERS` holds how each monkey moves. |
| `hero.ts` | Reads the state of the rules, picks an act, and adds weight: late sway, overshoot, stretch, wet cloth. |
| `queen.ts` | Floating, greeting, cape, and the place where she carries him. |
| `friends.ts` | They wave until he comes, and then they dance. Far away they use the light mesh. |
| `show.ts` | The page where the player picks a monkey. |
| `acts.ts` | Key poses: hang, pull, swing, fly, eat, throw, tumble, carried, swim, dance, wave. |
| `pose.ts` | A pose as named numbers, and the springs that follow it. |
| `figure.ts` | Turns a pose into joints. Hands reach their places by themselves, sleeves stretch. Also the cloth of the toys. |
| `alive.ts` | Blinks, breath, eyes first and head later, and how tail, ears and tuft trail. |
| `files.ts`, `spring.ts` | Reading the model files. Springs that do not depend on the frame rate. |

**Change how a pose looks:** edit the act in `acts.ts`. Places are written for the hero, and the figure fits them to the others.

**Change a toy:** edit `art/cast/monkey.py` (shape and cloth), `art/cast/cast.py` (measures and colours of each) or `art/cast/queen.py`, then run
`python art/cast/cast.py <name> <folder for pictures>` with Blender's Python module. It takes about a minute. `quick files` takes 15 seconds.

**Look at it:** `/src/dev/cast.html` shows the toys alone, and `/src/dev/world.html` plays the real rules. Each file explains its console commands.
