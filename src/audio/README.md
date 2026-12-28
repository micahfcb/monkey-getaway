# Sound and music

All sound is original and made by code, in a worker, while the title is on. No files, no samples. The palette: stuffed fabric, rope, wood, water and breath. The band: ukulele, marimba, a breathy flute, a tub with one string, plushies who hum, and hands on wood.

| File | What it owns |
| --- | --- |
| `index.ts` | `createAudio()`: the first touch, sleep and wake, which packs of sounds are made when |
| `director.ts` | What the game says between two events: screens, music, the pull, picture goals |
| `events.ts` | One line for each `GameEvent`. The type refuses a missing one |
| `hazards.ts`, `boss.ts` | Dangers by distance, and what a boss does |
| `desk.ts` | The ways to make a sound: distance, voice, notes in the key of the music |
| `mixer.ts`, `voices.ts`, `store.ts` | Groups, ducking, limiter. At most 24 voices |
| `music/` | `motif.ts` is the tune of the game. `places.ts`, `bosses.ts`, `pieces.ts` use it. `score.ts` is how music is written, `player.ts` plays it |
| `sounds/` | The recipes. `materials.ts` is what everything is made of |
| `render/` | The workbench: waves, noise, strings, throats, loudness |
| `lab/` | Measuring. The game never loads it |

The game calls `unlock()` in the first tap, `screen()` when a screen opens, `event()` for each event, and `update()` about 10 times per second while a level is played. Events and updates are silent on the title, the map, and in a pause.

## Change something

- **A sound:** change its recipe, then run `node src/audio/lab/measure.ts --write`. It prints loudness, sharpness, and how much a small speaker loses. `lufs` in the recipe decides how loud it stands in the mix.
- **The music of a place:** `music/places.ts`. River, ocean and volcano are complete but small: give each a third phrase and an instrument of its own. Tunes are written in C as note and beats: `"C5 .5 E5 1 - 2"`. `on` says when a layer plays: by the way (`progress`), in hiding, in danger.
- **A boss:** write his piece in `music/bosses.ts`, his sounds in `sounds/`, and his line in `BOSSES` in `boss.ts`. A word in the name of a mode, such as "chew", picks the sound of that mode. Until then `loop`, `soccer` and `poop` borrow the sounds of the beaver and the piece `showdown`.

## Check it

- `node --test tests/audio*.test.ts`
- `npx vite`, then `/src/dev/sound.html`: a button for each sound. It is silent on this computer without `?sound=1`. In its console: `await lab.real("beginner", 5)` plays a round by the real rules, `lab.session()`, `lab.tunes()`, `lab.events()`, `lab.warnings()`. Goals: near -18 LUFS, peak under -1 dB, a warning 6 dB over the music from 1 to 4 kHz.
