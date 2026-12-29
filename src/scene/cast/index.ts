/** The cast: the played monkey, his friends on the bank, and the queen. See README.md beside this file. */
import { Group, Vector3 } from "three";
import type { BossId, GameState, MonkeyId } from "../../sim/types.ts";
import { chapterOf } from "../../sim/rush/chapters.ts";
import type { ChapterToy } from "./toys/index.ts";
import { CREW } from "../../sim/rush/monkeys.ts";
import type { Kit } from "../kit.ts";
import type { Cast, Frame } from "../parts.ts";
import { Ball } from "./ball.ts";
import { Beaver } from "./beaver.ts";
import { Figure } from "./figure.ts";
import { loadPattern, type Pattern } from "./files.ts";
import { Friend } from "./friends.ts";
import { Hero, type Manner } from "./hero.ts";
import { Loop } from "./loop.ts";
import { Peek } from "./peek.ts";
import { Poop } from "./poop.ts";
import { Queen, type Seat } from "./queen.ts";
import { outfit } from "../../heroes/outfit.ts";
import { Show } from "./show.ts";

const ALL: MonkeyId[] = ["tiny", "long", "yaya", "heavy", "bouncy"];
export const MANNERS: Record<MonkeyId, Manner> = {
  yaya: { pace: 1, firm: 1, jump: 1 }, tiny: { pace: 1.35, firm: 1.25, jump: 1.5 }, long: { pace: 0.8, firm: 0.8, jump: 0.7 }, heavy: { pace: 0.75, firm: 0.85, jump: 0.45 }, bouncy: { pace: 1.1, firm: 0.9, jump: 1.8 },
};

/** How often the shared tile of pile repeats over the pictures of a toy: hairs near 1 % of its height. Not on low, where a third texture read costs too much. */
export const PILE = 5;

/** Where the friends stand around the goal. The middle stays free: there he lands, before them. */
const PLACES = [[-1.85, 0.6], [-0.85, 1.1], [0.9, 1.0], [1.9, 0.5]];

/** Metres before the goal, from where on the bank is in the picture. */
const NEAR = 60;

/** Who sits in the cage of a boss. When the player plays this very monkey, the next one in the row sits there. */
const PRISONER: Partial<Record<BossId, MonkeyId>> = { beaver: "tiny", loop: "long", poop: "bouncy", soccer: "heavy" };
/** His pile looks finer than that of the small toys, because he is bigger. */
const BIG = 1.8;

export function createCast(kit: Kit): Cast {
  const root = new Group(), seat = new Vector3(), middle = new Vector3(), byName = new Map<MonkeyId, Figure>();
  let patterns: Pattern[] = [], figures: Figure[] = [], hero: Hero | null = null, queen: Queen | null = null, queens: Queen[] = [], friends: Friend[] = [], show: Show | null = null, boss: Beaver | Loop | Poop | Ball | ChapterToy | null = null, peek: Peek | null = null, prepared = 0;
  /** Friends at the goal. Nobody sees them in the first picture, so their files come after it: `coming` are not here yet, `ready` wait for a calm moment. */
  let coming: { name: MonkeyId; place: number }[] = [], ready: { name: MonkeyId; place: number; pattern: Pattern }[] = [], fetching = false, pause = 0, wish: MonkeyId | null = null, due = 0;
  const crew = { get here() { return friends; }, get due() { return due; } };
  let gear: ReturnType<typeof outfit> | null = null;
  const clear = () => { prepared++; gear?.dispose(); gear = null; root.clear(); if (boss && !(boss instanceof Beaver)) boss.dispose(); peek?.dispose(); for (const f of figures) f.dispose(); for (const p of patterns) p.dispose(); figures = []; patterns = []; friends = []; coming = []; ready = []; fetching = false; wish = null; hero = queen = show = boss = peek = null; queens = []; byName.clear(); };
  const pile = kit.quality === "low" ? 0 : PILE, make = (p: Pattern, rim: number, fibre = pile) => { const f = new Figure(p, rim, fibre); figures.push(f); root.add(f.root); return f; };

  /** One after the other, the one that somebody wants to see first. */
  async function fetchFriends(): Promise<void> {
    const mine = prepared; fetching = true;
    while (coming.length) { const at = Math.max(0, coming.findIndex((x) => x.name === wish)), [next] = coming.splice(at, 1), pattern = await loadPattern(next.name, kit.quality); if (mine !== prepared) { pattern.dispose(); return; } patterns.push(pattern); ready.push({ ...next, pattern }); }
  }
  /** Sets one friend on his place. The graphics chip gets his pictures now, so it happens while the hero hangs still, and never two at once. */
  function welcome(f: Frame): void {
    pause -= f.dt; const { phase } = f.state, calm = phase === "ready" || phase === "hang" || phase === "won" || phase === "arrive", at = ready.findIndex((x) => x.name === wish), next = ready[Math.max(0, at)]; if (!next || (at < 0 && (!calm || pause > 0))) return;
    ready.splice(ready.indexOf(next), 1); pause = 0.5; const { goal } = f.state.level, [x, z] = PLACES[next.place], friend = new Friend(make(next.pattern, 1), next.name, MANNERS[next.name], next.place / PLACES.length + 0.1); byName.set(next.name, friend.figure); friend.stand(kit, goal.x + x, goal.z + z); friends.push(friend); if (at >= 0) pick(wish);
  }
  function pick(monkey: MonkeyId | null): void {
    const f = monkey && byName.get(monkey); if (!hero) return; wish = monkey && !f ? monkey : null; if (wish || (f && show?.figure === f)) return;
    show?.end(); if (boss && !boss.root.visible) boss.captive.root.visible = f === boss.captive; show = f && monkey ? new Show(f, MANNERS[monkey], kit) : null; hero.figure.root.visible = !show || show.figure === hero.figure;
  }
  const her: Seat = { pos: { x: 0, y: 0, z: 0 }, catching: false, sees: true };
  function court(f: Frame, rush: NonNullable<GameState["rush"]>): void {
    // Three, or more after lost tries. They are there before the first picture of a try.
    while (queens.length < rush.queens.length) { const q = new Queen(make(patterns[1], 1.1), kit); q.figure.root.name = `queen ${queens.length}`; queens.push(q); }
    queens.forEach((q, i) => {
      const saves = rush.saver === i, seen = !!rush.queens[i]?.here || saves; q.figure.root.visible = seen; if (!seen) return;
      her.pos = rush.queens[i].pos; her.catching = saves && f.state.queen.catching; her.sees = true; her.waves = saves && !her.catching; q.frame(f, her);
    });
  }
  return {
    root, pick, clear, friends: () => crew,
    async prepare({ level, monkey, hero: look }) {
      const mine = prepared, others = ALL.filter((x) => x !== monkey), big = level.boss && level.boss in PRISONER ? level.boss : null, caught = big && (others.find((x) => x === PRISONER[big]) ?? others[0]);
      const chapter = big && chapterOf(level.id)
      const names = big && caught ? (chapter ? [caught] : [big, caught]) : level.peek ? [level.peek] : []
      const [loaded, toys] = await Promise.all([
        Promise.all([monkey, "queen", ...names].map((n) => loadPattern(n, kit.quality))),
        chapter ? import("./toys/index.ts") : null,
      ]); if (mine !== prepared) { for (const p of loaded) p.dispose(); return; }
      patterns = [...loaded]; const [own, crown, giant, small] = loaded; hero = new Hero(make(own, 2.4), kit, MANNERS[monkey]); byName.set(monkey, hero.figure); queen = new Queen(make(crown, 1.1), kit);
      if (look) gear = outfit(look, hero.figure, kit.quality, monkey);
      // In the rush the queens are his lives. They are sewn from one pattern, see `court`.
      if (level.course) { queen.figure.root.name = "queen 0"; queens = [queen]; }
      if (caught && chapter && toys) {
        const captive = make(loaded[2], 1)
        byName.set(caught, captive)
        boss = new toys.ChapterToy(chapter, captive, kit)
        root.add(boss.root)
      } else if (caught) { const captive = make(small, 1); byName.set(caught, captive); boss = big === "loop" ? new Loop(giant, captive, MANNERS[caught], kit, pile * BIG) : big === "poop" ? new Poop(giant, captive, MANNERS[caught], kit, pile * BIG) : big === "soccer" ? new Ball(giant, captive, MANNERS[caught], kit, pile * BIG) : new Beaver(make(giant, 1.1, pile * BIG), captive, MANNERS[caught], kit); root.add(boss.root); }
      if (level.peek && !big) { peek = new Peek(giant, kit, pile * BIG); root.add(peek.root); }
      // Whoever sits in the cage cannot wait at the goal.
      coming = others.filter((x) => x !== caught).map((name, place) => ({ name, place })); due = coming.length;
    },
    frame(f) {
      if (!hero || !queen) return; const s: GameState = f.state; hero.eye.copy(f.camera.position); if (!fetching) void fetchFriends(); welcome(f);
      boss?.frame(f); peek?.frame(f); if (s.rush) court(f, s.rush); else queen.frame(f); if (show) { show.frame(f); middle.copy(show.figure.root.position); for (const x of friends) if (x.figure !== show.figure) x.frame(f, s, middle); return; }
      hero.frame(f, (out) => (queens[s.rush?.saver ?? 0] ?? queen!).seat(out)); hero.middle(middle); gear?.frame(s, kit);
      // On the bank stand only those whom he has caught, as many as the page after it counts. The others are still a secret there.
      const near = s.level.goal.z - s.monkey.pos.z < NEAR; for (const x of friends) { x.figure.root.visible = !near || CREW[s.monkey.id].indexOf(x.name) < (s.rush?.caught ?? 9); if (x.figure.root.visible) x.frame(f, s, middle); }
    },
    event(e, s) { hero?.event(e, s); if (!s.rush) queen?.event(e); else if (e.type === "catch") queens[s.rush.saver ?? 0]?.event(e); boss?.event(e, s); },
    body: (out) => out.copy(hero ? middle : seat),
  };
}
