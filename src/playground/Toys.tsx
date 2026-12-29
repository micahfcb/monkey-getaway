import { Pic } from '../ui/pic.tsx'
import type { Tile } from './rally.ts'
import { karts, toys } from './cloth.ts'

export function Toy({ tile }: { tile: Tile }) {
  if (tile === 'banana') return <Pic name="banana" />
  if (tile === 'empty') return null
  return <img className="pg-toy" src={toys[tile]} alt="" draggable={false}/>
}

export function Kart({ player }: { player: number }) {
  return <img className="pg-car" src={karts[player]} alt="" draggable={false}/>
}
