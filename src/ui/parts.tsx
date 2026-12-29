/** The few pieces that every page is made of: a stuffed button, a vine with things that hang from it, badges, labels. */
import { createContext, useContext, useEffect, useRef, useSyncExternalStore, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import type { AudioApi } from '../sim/types.ts'
import type { Stop } from '../sim/rush/way.ts'
import { Pic, type PicName } from './pic.tsx'
import { measure, vineAt } from './size.ts'
import type { Prize } from './words.ts'

export type UiSound = Parameters<AudioApi['ui']>[0]
export const Sounds = createContext<(kind: UiSound) => void>(() => {})
/** `--s` units as a CSS length. */
export const s = (n: number): string => `calc(var(--s) * ${n})`

/** A finger that comes too late for the last page must not press something on the new one. */
const GUARD = 250
/** After play the thumbs still press moves. So these pages wait longer, until all fingers of the game are up, and each early press makes them wait a little more. But never longer than `most`. */
const PLAYED = { pages: ['over', 'result', 'pause'], first: 900, quiet: 450, most: 2500 }
let openedAt = -1e9, readyAt = -1e9
/** The fingers on the glass, and those of them that were there when the page came. */
const fingers = new Set<number>(), old = new Set<number>()
addEventListener('pointerdown', (e) => fingers.add(e.pointerId), true)
for (const t of ['pointerup', 'pointercancel'] as const) addEventListener(t, (e) => { fingers.delete(e.pointerId); old.delete(e.pointerId) }, true)
const early = () => {
  const now = performance.now(); if (now >= openedAt + PLAYED.most || (now >= readyAt && !old.size)) return false
  readyAt = Math.min(openedAt + PLAYED.most, Math.max(readyAt, now + (readyAt - openedAt > GUARD ? PLAYED.quiet : 0)))
  return true
}
function opened(name: string): void {
  const played = PLAYED.pages.includes(name); openedAt = performance.now(); readyAt = openedAt + (played ? PLAYED.first : GUARD)
  old.clear(); if (played) for (const f of fingers) old.add(f)
}

type PressProps = {
  pic: PicName; label: string; onTap(): void
  /** Width in page units. Without it the style sheet decides. */
  size?: number
  sound?: UiSound | null
  /** Gets the keys first. One for each page. */
  main?: boolean
  className?: string; style?: CSSProperties; children?: ReactNode
}
/** It sinks at the touch and acts when the finger lifts, so a slip can be taken back. */
export function Press({ pic, label, onTap, size, sound = 'tap', main, className = '', style, children }: PressProps) {
  const play = useContext(Sounds), el = useRef<HTMLButtonElement>(null), finger = useRef(-1)
  useEffect(() => { if (main) el.current?.focus({ preventScroll: true }) }, [main])
  const set = (down: boolean) => el.current?.classList.toggle('down', down)
  const go = () => { if (sound) play(sound); onTap() }
  const inside = (e: PointerEvent) => {
    const r = el.current!.getBoundingClientRect(), slop = 12
    return e.clientX > r.left - slop && e.clientX < r.right + slop && e.clientY > r.top - slop && e.clientY < r.bottom + slop
  }
  const end = (e: PointerEvent, act: boolean) => {
    if (e.pointerId !== finger.current) return
    finger.current = -1; set(false)
    if (act && inside(e)) go()
  }
  return (
    <button ref={el} type="button" aria-label={label} className={`press ${main ? 'main' : ''} ${className}`} style={size ? { width: s(size), ...style } : style}
      onPointerDown={(e) => { if (e.button > 0 || finger.current !== -1 || early()) return; finger.current = e.pointerId; try { el.current!.setPointerCapture(e.pointerId) } catch { /* the finger is gone */ } set(true) }}
      onPointerMove={(e) => { if (e.pointerId === finger.current) set(inside(e)) }}
      onPointerUp={(e) => end(e, true)} onPointerCancel={(e) => end(e, false)}
      onClick={(e) => { if (e.detail === 0 && !early()) go() /* a key, or a helper program */ }}>
      <Pic name={pic} />{children}
    </button>
  )
}

/** One full page over the picture of the world. */
export function Page({ name, children, ...rest }: { name: string; children: ReactNode } & React.HTMLAttributes<HTMLElement>) {
  useEffect(() => { opened(name) }, [name])
  return <section className={`page ${name}`} data-screen={name} {...rest}>{children}</section>
}

const onResize = (f: () => void) => { addEventListener('resize', f); return () => removeEventListener('resize', f) }
/** Width of the page in page units. */
export const usePageWidth = (): number => useSyncExternalStore(onResize, () => Math.round((innerWidth / measure().page) * 10) / 10)

/** The vine along the upper edge. Every page hangs from it: that is the one idea of the interface. */
export const Garland = ({ children }: { children?: ReactNode }) => <div className="garland"><Pic name="vine" className="rope" />{children}</div>

/** Hangs from the vine: `x` in units from the middle of the page, `drop` how far under the upper edge of the page it hangs. It falls in, swings, and calms down. */
export function Hang({ x, drop, size, late = 0, side, bare, children }: { x: number; drop: number; size: number; late?: number; /** Measures `x` from this edge. */ side?: 'left' | 'right'; /** It brings its own cords. */ bare?: boolean; children: ReactNode }) {
  const wide = usePageWidth(), top = vineAt(side ? wide / 2 - x : x, wide)
  const at: CSSProperties = side ? { [side]: `calc(${s(x - size / 2)} + env(safe-area-inset-${side}))` } : { left: `calc(50% + ${s(x - size / 2)})` }
  return (
    <div className="hang" style={{ ...at, width: s(size), top: s(top), '--late': `${late}s`, '--drop': s(drop - top) } as CSSProperties}>
      <div className="falls"><div className="sway">{!bare && <Pic name="cord" className="cord" />}{children}</div></div>
    </div>
  )
}

/** Text on a cloth label. The words stay real text. */
export const Label = ({ children, long, className = '' }: { children: ReactNode; long?: boolean; className?: string }) => (
  <p className={`label ${long ? 'long' : ''} ${className}`}><Pic name={long ? 'tag-long' : 'tag'} /><span>{children}</span></p>
)

/** The cover opens: the knot comes loose, and the leaves drop away from what was hidden. */
export const Unwrap = () => <span className="flies">{(['left', 'right', 'front', 'knot'] as const).map((n) => <Pic key={n} name={`cover-${n}`} className={n} />)}</span>

/** The three prizes of a place. A boss has no friends to catch on his way, and in the practice nobody can fall. */
export const prizesOfPlace = ({ boss, level }: Stop): readonly Prize[] => (level.practice ? PRACTICE : boss ? BOSS : ALL)
const ALL = ['through', 'friends', 'queens'] as const, BOSS = ['through', 'queens'] as const, PRACTICE = ['through'] as const
/** A tap tells what a prize is for. Not won yet: only the drawing of the tailor. `late`: seconds until it is sewn on. */
export const Badge = ({ kind, got, late, line, hop, onTap }: { kind: Prize; got: boolean; late?: number; line: string; hop: string; onTap(): void }) => (
  <Press pic={`goal-${kind}-off`} label={line} className={`badge ${hop}`} onTap={onTap}>{got && <Pic name={`goal-${kind}`} className={late === undefined ? 'on' : 'on lands'} style={late === undefined ? undefined : { animationDelay: `${late}s` }} />}</Press>
)
/** The picture of a place on the map. */
export const hoopOf = (stop: { pic: string }): PicName => `hoop-${stop.pic}` as PicName
