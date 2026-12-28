/** One tap, one answer: a short line on sewn cloth, and the voice says it too. It goes away by itself or with the next tap, and nothing on the page moves. */
import { useCallback, useEffect, useRef, useState } from 'react'
import { Pic } from './pic.tsx'
import { hush, speak } from './voice.ts'

/** Seconds that a line stays: at least so long, and long enough to be read out. */
const LEAST = 4, LETTER = 0.075
type Line = { id: string; line: string; n: number }

/** `page`: whatever the lines are about. With another one the last line goes. */
export function useTold(page?: unknown) {
  const [told, setTold] = useState<Line | null>(null), clock = useRef(0), count = useRef(0)
  const clear = useCallback(() => { if (!clock.current) return; clearTimeout(clock.current); clock.current = 0; hush(); setTold(null) }, [])
  useEffect(() => { addEventListener('pointerdown', clear, true); return () => { removeEventListener('pointerdown', clear, true); clear() } }, [clear, page])
  const tell = (id: string, line: string) => {
    clear(); setTold({ id, line, n: ++count.current }); speak(line, 0, true)
    clock.current = window.setTimeout(() => { clock.current = 0; setTold(null) }, Math.max(LEAST, line.length * LETTER) * 1000)
  }
  /** The thing that was asked about hops. Two names, so a second tap starts the hop again. */
  return { told, tell, hop: (id: string) => (told?.id === id ? `hop${told.n % 2}` : '') }
}
export const Told = ({ told }: { told: Line | null }) => <div className="told" role="status">{told && <p key={told.n}><Pic name="tag-long" /><span>{told.line}</span></p>}</div>
