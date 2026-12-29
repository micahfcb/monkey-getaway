import { useEffect, useState } from 'react'
import type { GameState } from '../sim/types.ts'
import { Pic } from '../ui/pic.tsx'
import { games, type SideGame } from './modes.ts'

function Chain({session,state}:{session:SideGame;state:GameState}) {
  // Catch and expiry need not change the score. Only repaint if the multiplier changes.
  const [,refresh] = useState(0)
  const value = Math.max(1,session.chainAt(state.time))
  useEffect(()=>{
    if (value === 1) return
    const timer = window.setInterval(()=>{
      if (session.chainAt(state.time) !== value) refresh(n=>n+1)
    },100)
    return ()=>window.clearInterval(timer)
  },[session,state,value])
  return <span className="fruit-chain" data-active={value>1}><Pic name="banana"/>×{value}</span>
}

export function SideScore({session,state,score}:{session:SideGame;state:GameState;score:number}) {
  const { mode, round, pool } = session
  return <output className="score-ribbon" aria-label={games[mode][0]}>
    {mode==='fruit' ? <Chain session={session} state={state}/> :
      <span>{games[mode][0]} · {round+1}{mode==='rush' && ' / '+pool.length}</span>}
    <strong>{score}</strong>
  </output>
}
