/** The stuffed buttons of the rooms. They stay plain `click` buttons: a room opens inside of a dialog, and a finger that lifts must not press the next page. */
import { useContext, type ReactNode } from 'react'
import { Pic, type PicName } from '../ui/pic.tsx'
import { Sounds, type UiSound } from '../ui/parts.tsx'
import './cloth.css'

type Common = { onTap(): void; sound?: UiSound | null; disabled?: boolean; className?: string }
function useTap(onTap: () => void, sound: UiSound | null) {
  const play = useContext(Sounds)
  return () => { if (sound) play(sound); onTap() }
}

/** A round button that is only a picture. */
export function Round({ pic, label, onTap, sound = 'tap', disabled, className = '' }: Common & { pic: PicName; label: string }) {
  return <button type="button" aria-label={label} disabled={disabled} className={`round sinks ${className}`} onClick={useTap(onTap, sound)}><Pic name={pic} /></button>
}

/** A long cushion with a word on it, and mostly a picture before the word. */
export function Pill({ children, onTap, sound = 'tap', disabled, className = 'gold' }: Common & { children: ReactNode }) {
  return <button type="button" disabled={disabled} className={`sewn-pill sinks ${className}`} onClick={useTap(onTap, sound)}>{children}</button>
}
