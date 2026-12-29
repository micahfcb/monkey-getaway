# Monkey Getaway

A plushie monkey was left behind. Swing through the jungle on five rows of vines, dodge what comes, and catch your friends one by one.

Play it at https://micahfcb.github.io/monkey-getaway/. Hold the tablet or phone sideways.

**How to play:** he swings by himself, and you swipe anywhere on the glass.

- Swipe left or right: he changes the row.
- Swipe up: he leaps. Swipe down: he slides.
- On a keyboard: the arrow keys. Escape is pause.

The first place teaches the moves one at a time. If you like buttons better, switch them on in the settings.

Queens watch over you, and each one saves you once. A golden crown calls one back. When all of them have gone and you fall, you go on from the last flag. At a boss, the hearts that he has lost stay lost.

There are 50 stages plus practice. After the first celebration, tap the arrow to find Garden on the map. The seven new chapters each have four courses and an original boss. If you finished the original adventure, Garden is already open in the same browser.

## Work on it

Vite, React for the pages, TypeScript, and Three.js. Needs Node 24 (`.tool-versions`).

```sh
npm install
npm run dev      # play while you change it
npm test
npm run build    # writes docs/, which GitHub Pages serves
node scripts/rush.ts pond1    # can the level be passed, and how often do scripted players win?
```

`DESIGN.md` says what the game is and which folder owns what. `src/sim/types.ts` is the contract between the parts.

## Saved data

Finished places, prizes, the last flag of a place, saved monkeys, and settings stay in this browser under `monkey-getaway:v2`. Nothing is sent anywhere.
