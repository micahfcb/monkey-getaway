import type { Section } from '../../../../scene/jungle/plan.ts'
import type { Level } from '../../../types.ts'
import { chapters, type Chapter } from '../../chapters.ts'
import { buildCourse } from '../../course.ts'
import type { Rapid } from '../../river.ts'
import { zOf } from '../../shape.ts'

type Part = readonly [Section['kind'], string]
type Plan = {
  speed: readonly [number, number]
  chase: number
  parts: readonly Part[]
  rapids?: Rapid[]
}

const OPEN = '.....'
/**
 * Each part starts a stretch of scenery. A dot means an open row, a digit places
 * bananas on that lane (1 is leftmost), and F saves a checkpoint on an open row.
 * Other tokens are ordinary course rows with colons between their words.
 */
export function encoreCourse(
  key: Chapter, course: number, { speed, chase, parts, rapids }: Plan,
): Level {
  const notes: string[] = []
  const sections: Section[] = []
  for (const [kind, rows] of parts) {
    sections.push({ from: notes.length === 0 ? -20 : zOf(notes.length), kind, amount: 0.8 })
    for (const token of rows.trim().split(/\s+/)) {
      if (token === '.') notes.push(OPEN)
      else if (token === 'F') notes.push(`${OPEN} ..o.. F`, OPEN)
      else if (/^[1-5]+$/.test(token)) {
        const fruit = [...OPEN].map((_, i) => token.includes(String(i + 1)) ? 'o' : '.').join('')
        notes.push(`${OPEN} ${fruit}`)
      } else notes.push(token.replaceAll(':', ' '))
    }
  }
  const order = chapters.findIndex(([chapter]) => chapter === key)
  const [, place] = chapters[order]
  const number = 12 + 4 * order + course - 1
  return buildCourse(`rush-${key}-${course}`, notes.join('\n'), 101 + number, { number, place, speed, chase, sections, rapids })
}
