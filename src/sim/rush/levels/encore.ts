import type { Level } from '../../types.ts'
import { ember } from './encore/ember.ts'
import { comet, lantern } from './encore/ocean.ts'
import { bloom, honey } from './encore/pond.ts'
import { frost, silk } from './encore/river.ts'

export const encoreCourses: Record<string, Level> = { ...bloom, ...silk, ...lantern, ...ember, ...honey, ...frost, ...comet }
