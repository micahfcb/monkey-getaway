import type { Level } from '../../../types.ts'
import { chapters, type Chapter } from '../../chapters.ts'
import { ALL, buildCourse } from '../../course.ts'
import type { Switch } from '../../gadgets.ts'
import { bendOf, heightAt, midOf, xOf } from '../../shape.ts'

/**
 * A token is a row. U and D stand all the way across, or write out all
 * five lanes (B is a tall barrier). ! offers a hand. F is two quiet rows. F3 saves on an existing fruit row.
 * Numbers lead him with fruit. C4 is a crown. A24 puts fruit in the air.
 * @24 sets a toy on lanes 2 and 4 for the next obstacle. Belts use < or >
 * instead. A drum (+) records how he crossed that obstacle for the next one.
 */
export function encoreCourse(key: Chapter, index: number, speed: readonly [number, number], chase: number, chart: string): Level {
  const order = chapters.findIndex(([chapter]) => chapter === key)
  const [, place] = chapters[order]
  const number = 12 + 4 * order + index - 1
  const notes: string[] = [], switches: (Switch | undefined)[] = [], air: { row: number; path: number }[] = []
  const digits = (word: string) => [...word].map(d => Number(d) - 1)
  let waiting: Switch | undefined
  for (const token of chart.trim().split(/\s+/)) {
    const row = notes.length
    if (token === 'F') { notes.push('..... ..o.. F', '.....'); continue }
    if (token === '.') { notes.push('.....'); continue }
    if (/^[CAF]?[1-5]+$/.test(token)) {
      if (token.startsWith('A')) {
        for (const path of digits(token.slice(1))) air.push({ row, path })
        notes.push('.....')
      } else notes.push('..... ' + ALL.map(p => token.includes(String(p + 1)) ? token.startsWith('C') ? 'C' : 'o' : '.').join('') + (token.startsWith('F') ? ' F' : ''))
      continue
    }
    const pad = /^([@<>])([1-5]+)$/.exec(token)
    if (!pad) {
      const pattern = token.replace(/[!+]/g, ''), signs = pattern.length === 1 ? pattern.repeat(5) : pattern
      if (!/^[UDB.]{5}$/.test(signs)) throw new Error(`Bad obstacle ${token} in ${key}${index}`)
      if (waiting) { waiting.target = row; waiting = undefined }
      const fruit = [...signs].map((s, i) => s === '.' ? 'o' : s === 'B' || i % 2 === 1 ? '.' : s.toLowerCase()).join('')
      notes.push(`${signs} ${fruit}${token.endsWith('!') ? ' !' : ''}`)
    } else notes.push('.....')
    if (!pad && !token.endsWith('+')) continue
    if (waiting) throw new Error(`Two toys for one obstacle in ${key}${index}`)
    const push = pad?.[1] === '<' ? -1 : pad?.[1] === '>' ? 1 : undefined
    const lanes = pad ? digits(pad[2]) : ALL
    if (push && lanes.some(p => !ALL.includes(p + push))) throw new Error(`Belt off course at row ${row}`)
    waiting = switches[row] = { row, lanes, target: -1, push }
  }
  if (waiting) throw new Error(`Missing obstacle in ${key}${index}`)
  const level = buildCourse(`rush-${key}-${index}`, notes.join('\n'), 101 + number, { number, place, speed, chase })
  level.course!.gadgets = { chapter: key, switches }
  for (const { row, path } of air) for (const dz of [-1.8, 0, 1.8]) {
    const z = midOf(row) + dz
    level.trail!.push({ x: bendOf(z) + xOf(path), y: heightAt(z) + 2, z })
  }
  level.trail!.sort((a, b) => a.z - b.z)
  level.bananaGoal = Math.round(level.trail!.length / 2)
  return level
}
