/** The real director on a sound engine that only counts. */
import { Director } from '../../src/audio/director.ts'
import type { Recipe } from '../../src/audio/render/recipe.ts'
import { PACKS } from '../../src/audio/sounds/packs.ts'
import type { Store } from '../../src/audio/store.ts'
import type { Play, Voice } from '../../src/audio/voices.ts'
import type { GameEvent, GameState } from '../../src/sim/types.ts'

const param = () => ({ value: 1, setValueAtTime() {}, setTargetAtTime() {}, linearRampToValueAtTime() {}, cancelScheduledValues() {} })
const node = (): unknown => ({ gain: param(), frequency: param(), Q: param(), pan: param(), playbackRate: param(), threshold: param(), knee: param(), ratio: param(), attack: param(), release: param(), connect: (n: unknown) => n, start() {}, stop() {} })
export const RECIPES: Recipe[] = Object.values(PACKS).flat()
const sounds = new Map(RECIPES.map((r) => [r.name, { takes: Array.from({ length: r.takes ?? 1 }, () => ({ duration: r.seconds })), gains: Array<number>(r.takes ?? 1).fill(1), note: r.note, loop: r.loop }]))

export type Hit = { t: number; name: string; p: Play; voice: Voice | null }
export function desk() {
  const clock = { t: 0 }, hits: Hit[] = [], missing = new Set<string>()
  const ctx = { get currentTime() { return clock.t }, destination: {}, createGain: node, createWaveShaper: node, createDynamicsCompressor: node, createBufferSource: node, createBiquadFilter: node, createStereoPanner: node } as unknown as BaseAudioContext
  const store = { get: (n: string) => sounds.get(n), zones: (i: string) => RECIPES.filter((r) => r.name.startsWith(`${i}.`) && r.note !== undefined).map((r) => r.note!) } as unknown as Store
  const d = new Director(ctx, store), play = d.voices.play.bind(d.voices), bed = d.voices.bed.bind(d.voices), beds = new Map<string, { gain: number; rate: number }>()
  d.voices.play = (name, p) => { if (!sounds.has(name)) missing.add(name); const voice = play(name, p); hits.push({ t: clock.t, name, p, voice }); return voice }
  d.voices.bed = (name, group, gain, rate = 1, ...rest) => { if (!sounds.has(name)) missing.add(name); beds.set(name, { gain, rate }); bed(name, group, gain, rate, ...rest) }
  /** One frame of 1/60 s, as the game does it. */
  let n = 0
  const screen = d.screen.bind(d); d.screen = (name) => { n = 0; screen(name) }
  const frame = (s: GameState | null, events: readonly GameEvent[] = []) => { if (s) { for (const e of events) d.event(e, s); if (n++ % 6 === 0) d.update(s) } d.tick(0.12); d.voices.count(); clock.t += 1 / 60 }
  /** Notes of effects go through the player too, but they are more important than the notes of the music. */
  const effects = () => hits.filter((h) => h.p.group !== 'music' || h.p.rank! >= 4)
  return { d, hits, beds, missing, frame, effects, clock, named: (x: string) => hits.filter((h) => h.name.startsWith(x)) }
}
