import type { Level } from '../../types.ts'
import { dino, pirate, egypt } from './encore/expeditions.ts'
import { candy, storm, robot } from './encore/inventions.ts'
import { ghost, whale } from './encore/wonders.ts'
import { turbo, dream } from './encore/finish.ts'
import { ember } from './encore/ember.ts'
import { comet, lantern } from './encore/ocean.ts'
import { bloom, honey } from './encore/pond.ts'
import { frost, silk } from './encore/river.ts'

export const encoreCourses: Record<string, Level> = {
  ...bloom, ...silk, ...lantern, ...ember, ...honey, ...frost, ...comet,
  ...dino, ...pirate, ...egypt, ...candy, ...storm, ...robot, ...ghost, ...whale, ...turbo, ...dream,
}
