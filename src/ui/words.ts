/** Every word that the player sees or hears. At most four words in a line, and always beside a picture. Only the answers to a tap are longer: the voice reads them out. */
import type { BossId, MonkeyId } from '../sim/types.ts'
import type { Stop } from './trip.ts'

export const TITLE = 'Monkey Getaway'
export const MONKEY_NAMES: Record<MonkeyId, string> = { yaya: 'Ya Ya Ya', tiny: 'Tiny', long: 'Long Arms', heavy: 'Big One', bouncy: 'Bouncy' }
export const BOSS_NAMES: Record<BossId, string> = { beaver: 'Beaver', loop: 'Lu the Loop', soccer: 'Soccer Ball', poop: 'Giant Poop' }
export const PLACE_NAMES = { pond: 'Pond', river: 'River', ocean: 'Ocean', volcano: 'Volcano' } as const
export const nameOf = (stop: Stop): string => (stop.boss ? BOSS_NAMES[stop.boss] : `${PLACE_NAMES[stop.place]} ${stop.number}`)

export const WORDS = {
  play: 'Play', next: 'Next', again: 'Again', back: 'Back', map: 'Map', pause: 'Pause', settings: 'Settings', goOn: 'Go on',
  music: 'Music', sound: 'Sound', calm: 'Calm', startOver: 'Start over', reallyStartOver: 'Lose all badges?', keep: 'Keep',
  monkeys: 'Monkeys', previous: 'Before', following: 'After', newFriend: 'New friend!', notYet: 'Not yet', secret: 'A secret!', broken: 'Oh no! Again?', turn: 'Turn me sideways',
  pull: 'Hold, then let go!', swing: 'Swing', left: 'Pick left', right: 'Pick right', peel: 'Throw the peel!', slippery: 'Peels are slippery!', throwPeel: 'Throw a peel', bananas: 'Bananas',
  loading: 'Loading', testing: 'Testing', sewing: 'Still sewing!',
} as const

/** What a badge is for. The rules: the bananas count at the end of the way, and the secret way counts after three hidden vines in a row (src/sim/monkey.ts). */
export function goalLine(kind: 'friends' | 'bananas' | 'hidden', got: boolean, goal: number, best?: number): string {
  const line = kind === 'friends' ? 'Catch up with your friends!' : kind === 'hidden' ? "Take the whole secret way, where the queen can't see you!" : `Eat ${goal} bananas!${best === undefined ? '' : ` Best: ${best}`}`
  return got ? `You did it! ${line}` : line
}
/** What the crown says, in the pause. */
export const queenLine = (sees: boolean): string => (sees ? 'The queen sees you. She will catch you!' : "The queen can't see you. Don't fall!")
/** What the banana counter says there. `goal`: none on a visit to a boss. */
export const countLine = (bananas: number, goal?: number): string => {
  const have = `You have ${bananas} ${bananas === 1 ? 'banana' : 'bananas'}`
  return goal === undefined ? `${have}.` : bananas >= goal ? `${have}. That is enough!` : `${have}. Eat ${goal}!`
}
