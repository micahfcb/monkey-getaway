# Monkey Getaway

A plushie monkey was left behind. Swing through the jungle on five rows of vines, dodge what comes, and catch your friends one by one.

Play it at https://micahfcb.github.io/monkey-getaway/. Hold the tablet or phone sideways.

**How to play:** he swings by himself, and you swipe anywhere on the glass.

- Swipe left or right: he changes the row.
- Swipe up: he leaps. Swipe down: he slides.
- On a keyboard: the arrow keys. Escape is pause.

The first place teaches the moves one at a time. If you like buttons better, switch them on in the settings.

Queens watch over you, and each one saves you once. A golden crown calls one back. When all of them have gone and you fall, you go on from the last flag. At a boss, the hearts that he has lost stay lost.

There are 100 stages plus practice. Follow the arrows after the celebrations at 15 and 50. Existing saves open the next chapter automatically.

## Clubhouse

- Islands lets you jump between open chapters. The Book shows stickers and stars.
- Village lets you build a home, explore and meet pets. Adventure banana bests pay for upgrades.
- Heroes lets any monkey wear an outfit. Its power works on normal courses. Practice and boss puzzles keep their original rules.
- Playroom offers Free Play, Boss Rush, Endless Escape and Banana Bonanza. Each keeps a separate personal best. Adventure checkpoints stay safe.
- Race & build lets two people race on one screen. Each uses their half. Edit any of the three tracks and try it together. Starting the adventure over keeps custom tracks.

Turn on Short Swipes or Slow Play in Settings for a gentler pace. Open the published game online once and let the offline download finish before travelling. The drawing gallery needs a connection on first view. Saves and cached files belong to this browser and device.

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
