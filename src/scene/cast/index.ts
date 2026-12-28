/** The cast: the played monkey, his friends on the bank, and the queen. See README.md beside this file. */
import { Group, Vector3 } from "three";
import type { GameState, MonkeyId } from "../../sim/types.ts";
import type { Kit } from "../kit.ts";
import type { Cast } from "../parts.ts";
import { Figure } from "./figure.ts";
import { loadPattern, type Pattern } from "./files.ts";
import { Friend } from "./friends.ts";
import { Hero, type Manner } from "./hero.ts";
import { Queen } from "./queen.ts";
import { Show } from "./show.ts";

const ALL: MonkeyId[] = ["tiny", "long", "yaya", "heavy", "bouncy"];
export const MANNERS: Record<MonkeyId, Manner> = {
  yaya: { pace: 1, firm: 1, jump: 1 }, tiny: { pace: 1.35, firm: 1.25, jump: 1.5 }, long: { pace: 0.8, firm: 0.8, jump: 0.7 }, heavy: { pace: 0.75, firm: 0.85, jump: 0.45 }, bouncy: { pace: 1.1, firm: 0.9, jump: 1.8 },
};

/** How often the shared tile of pile repeats over the pictures of a toy: hairs near 1 % of its height. Not on low, where a third texture read costs too much. */
export const PILE = 5;

/** Where the friends stand around the goal. The middle stays free: there he lands, before them. */
const PLACES = [[-1.85, 0.6], [-0.85, 1.1], [0.9, 1.0], [1.9, 0.5]];

export function createCast(kit: Kit): Cast {
  const root = new Group(), seat = new Vector3(), middle = new Vector3(); let patterns: Pattern[] = [], figures: Figure[] = [], hero: Hero | null = null, queen: Queen | null = null, friends: Friend[] = [], show: Show | null = null, prepared = 0;
  const byName = new Map<MonkeyId, Figure>();
  const clear = () => { prepared++; root.clear(); for (const f of figures) f.dispose(); for (const p of patterns) p.dispose(); figures = []; patterns = []; friends = []; hero = queen = show = null; byName.clear(); };
  return {
    root,
    async prepare({ level, monkey }) {
      const mine = prepared, others = ALL.filter((x) => x !== monkey), loaded = await Promise.all([monkey, "queen", ...others].map((n) => loadPattern(n, kit.quality)));
      if (mine !== prepared) { for (const p of loaded) p.dispose(); return; }
      patterns = loaded; const make = (p: Pattern, rim: number) => { const f = new Figure(p, rim, kit.quality === "low" ? 0 : PILE); figures.push(f); root.add(f.root); return f; }, [own, crown, ...rest] = loaded;
      hero = new Hero(make(own, 1.7), kit, MANNERS[monkey]); byName.set(monkey, hero.figure); queen = new Queen(make(crown, 1.1), kit);
      friends = rest.map((p, i) => { const f = new Friend(make(p, 1), MANNERS[others[i]], i / rest.length + 0.1); byName.set(others[i], f.figure); f.stand(kit, level.goal.x + PLACES[i][0], level.goal.z + PLACES[i][1]); return f; });
    },
    frame(f) {
      if (!hero || !queen) return; const s: GameState = f.state; hero.eye.copy(f.camera.position);
      queen.frame(f); if (show) { show.frame(f); middle.copy(show.figure.root.position); for (const x of friends) if (x.figure !== show.figure) x.frame(f, s, middle); return; }
      hero.frame(f, (out) => queen!.seat(out)); hero.middle(middle); for (const x of friends) x.frame(f, s, middle);
    },
    event(e, s) { hero?.event(e, s); queen?.event(e); },
    pick(monkey) {
      const f = monkey && byName.get(monkey); if (!hero || (f && show?.figure === f)) return;
      show?.end(); show = f && monkey ? new Show(f, MANNERS[monkey], kit) : null; hero.figure.root.visible = !show || show.figure === hero.figure;
    },
    clear, body: (out) => out.copy(hero ? middle : seat),
  };
}
