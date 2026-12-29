import type { Mode } from './modes.ts'

// Personal bests live outside adventure flags. Never require storage for a race.
const prefix = 'monkey-getaway:score:'
const memory = new Map<Mode, number>()
export function record(mode:Mode, score=0){
  let previous = memory.get(mode) ?? 0
  try {
    const saved=Number(localStorage.getItem(prefix+mode))
    if(Number.isSafeInteger(saved) && saved>previous) previous=saved
  } catch { /* keep scores until the tab closes */ }
  if(!Number.isSafeInteger(score)||score<=previous) return previous
  memory.set(mode,score)
  try {localStorage.setItem(prefix+mode,String(score))} catch { /* memory only */ }
  return score
}
export function resetRecords(){
  memory.clear()
  for(const mode of ['free','rush','endless','fruit']) {
    try {localStorage.removeItem(prefix+mode)} catch { /* storage blocked */ }
  }
}
