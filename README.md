# Monkey Getaway

A plushie monkey was left behind. Swing through the jungle on five rows of vines, dodge what comes, and catch your friends one by one.

Play it at https://micahfcb.github.io/monkey-getaway/. Hold the tablet or phone sideways.

**How to play:** he swings by himself. Swipe left or right to change the row, up to leap, and down to slide, anywhere on the glass. The first place teaches it. Whoever likes buttons better can switch them on in the settings. On a keyboard: the arrow keys. Queens watch over you, and each one saves you once. A golden crown calls one back.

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

Finished places, prizes, saved monkeys, and settings stay in this browser under `monkey-getaway:v2`. Nothing is sent anywhere.
