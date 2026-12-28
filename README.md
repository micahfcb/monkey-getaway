# Monkey Getaway

Swing a plushie monkey from vine to vine, eat bananas, throw the slippery peels at monster trucks, and catch up with your friends.

Play it at https://micahfcb.github.io/monkey-getaway/. Hold the tablet or phone sideways.

**How to play:** pull down anywhere, aim, and let go. In the queen's sight she catches every fall. Behind houses and big trees she cannot see you, but there are more bananas.

## Work on it

Vite, React for the pages, TypeScript, and Three.js. Needs Node 24 (`.tool-versions`).

```sh
npm install
npm run dev      # play while you change it
npm test
npm run build    # writes docs/, which GitHub Pages serves
```

`DESIGN.md` says what the game is and which folder owns what. `src/sim/types.ts` is the contract between the parts.

## Saved data

Open levels, picture goals, saved monkeys, and settings stay in this browser under `monkey-getaway:v1`. Nothing is sent anywhere.
