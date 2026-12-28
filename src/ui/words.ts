/** Every word that the player sees or hears. At most four words in a line, and always beside a picture. */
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
  sees: 'The queen sees you', hides: 'The queen cannot see', loading: 'Loading',
} as const
