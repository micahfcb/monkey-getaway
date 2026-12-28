/**
 * Sound and music of the game. See README.md for the parts, and for adding a place or a boss.
 * All sounds are made by code, in a worker, from the moment that createAudio runs. Nothing sounds before unlock().
 */
import type { AudioApi, GameState, Level, Settings } from "../sim/types.ts";
import { Director, type Screen } from "./director.ts";
import { orders } from "./render/order.ts";
import type { PackId } from "./sounds/packs.ts";
import { Store } from "./store.ts";

/** Events older than this are not worth a sound any more when the output wakes up, in milliseconds. */
const STALL = 400;

/** `director` and `work` (milliseconds for each pack) are for the sound desk and the tests. */
export function createAudio(): AudioApi & { readonly director: Director | null; readonly work: Partial<Record<PackId, number>> } {
  const store = new Store(), work: Partial<Record<PackId, number>> = {}, asked = new Set<PackId>(), shop = orders((made) => store.add(made)), stop = new AbortController();
  let ctx: AudioContext | null = null, director: Director | null = null, timer = 0, settings: Settings = { music: true, sound: true, reducedMotion: false };
  let where: Screen = "title", level: Level | null = null, lastUpdate = 0, stars = 0;

  const order = (pack: PackId) => { if (asked.has(pack)) return; asked.add(pack); void shop.get(pack).then((ms) => { work[pack] = ms; }); };
  order("title"); order("play");
  /** The place and the boss of a level are ready long before he meets them. */
  const visit = (s: GameState) => { if (s.level === level) return; level = s.level; if (level.place !== "pond") order(`place.${level.place}`); if (level.boss) order("boss"); };

  /** After a call or another app the output may sleep. It wakes with the page, or with the next touch. */
  const wake = async () => { if (ctx && ctx.state !== "running" && !document.hidden) await ctx.resume().catch(() => {}); };
  // While a level loads the page may stand still for a moment, so the music plans farther ahead then.
  const beat = () => { if (ctx?.state === "running") director?.tick(performance.now() - lastUpdate > STALL ? 0.4 : 0.16); };

  return {
    get director() { return director; },
    work,
    async unlock() {
      if (!ctx) {
        // The silent switch of an iPhone mutes web sound, unless the page says that it plays media.
        const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
        if (session) session.type = "playback";
        ctx = new AudioContext({ latencyHint: "interactive" });
        director = new Director(ctx, store); director.settings(settings); director.screen(where);
        timer = window.setInterval(beat, 25);
        document.addEventListener("visibilitychange", () => { if (document.hidden) void ctx?.suspend(); else void wake(); }, { signal: stop.signal });
        window.addEventListener("pointerdown", () => void wake(), { passive: true, signal: stop.signal });
      }
      await wake();
    },
    event(e, s) { visit(s); if (ctx?.state === "running") director?.event(e, s); },
    update(s) { visit(s); lastUpdate = performance.now(); if (ctx?.state === "running") director?.update(s); },
    screen(name) { where = name; if (name === "result") stars = 0; director?.screen(name); },
    ui(kind) { if (!ctx || document.hidden) return; const n = kind === "star" ? stars++ : 0; if (ctx.state === "running") director?.ui(kind, n); else void wake().then(() => director?.ui(kind, n)); }, // the very first tap is heard too
    settings(s) { settings = { ...s }; director?.settings(s); },
    dispose() { clearInterval(timer); stop.abort(); shop.close(); void ctx?.close(); ctx = null; director = null; },
  };
}
