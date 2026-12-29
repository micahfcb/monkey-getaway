/** Every word that the player sees or hears. At most four words in a line, and always beside a picture. Only the answers to a tap are longer: the voice reads them out. */
import type { Best } from '../game/progress.ts'
import { titles } from '../sim/rush/chapters.ts'
import type { Stop } from '../sim/rush/way.ts'
import type { BossId, MonkeyId } from '../sim/types.ts'

export const TITLE = 'Monkey Getaway'
export const MONKEY_NAMES: Record<MonkeyId, string> = { yaya: 'Ya Ya Ya', tiny: 'Tiny', long: 'Long Arms', heavy: 'Big One', bouncy: 'Bouncy' }
/** What each of them can do better (src/sim/rush/monkeys.ts). */
export const GIFT_LINES: Record<MonkeyId, string> = {
  yaya: 'He leads the way!', tiny: 'Tiny darts to the side, very fast!', long: 'Long Arms grabs bananas from the next path!', heavy: 'Big One is soft. Flying balls bounce off!', bouncy: 'Bouncy jumps very high!',
}
export const BOSS_NAMES: Record<BossId, string> = { beaver: 'Beaver', loop: 'Lu the Loop', soccer: 'Soccer Ball', poop: 'Giant Poop' }
export const PLACE_NAMES = { pond: 'Pond', river: 'River', ocean: 'Ocean', volcano: 'Volcano' } as const
export const nameOf = (stop: Stop): string => stop.chapter ? (stop.boss ? titles[stop.chapter].boss : `${titles[stop.chapter].world} ${stop.number}`) : (stop.level.practice ? 'First swings' : stop.boss ? BOSS_NAMES[stop.boss] : `${PLACE_NAMES[stop.place]} ${stop.number}`)

export const WORDS = {
  play: 'Play', next: 'Next', again: 'Again', back: 'Back', map: 'Map', pause: 'Pause', settings: 'Settings', goOn: 'Go on',
  music: 'Music', sound: 'Sound', calm: 'Calm', buttons: 'Buttons', startOver: 'Start over', reallyStartOver: 'Lose all badges?', keep: 'Keep',
  monkeys: 'Monkeys', previous: 'Before', following: 'After', newFriend: 'New friend!', notYet: 'Not yet', secret: 'A secret!', broken: 'Oh no! Again?', turn: 'Turn me sideways',
  sewn: 'More is coming!', allFree: 'All friends are free!', prizes: 'Find more prizes', stillSewing: 'Somebody is still sewing here. Come back soon!',
  up: 'Swipe up!', down: 'Swipe down!', left: 'Swipe left!', right: 'Swipe right!', key: 'Grab that vine!', hole: 'Go through his middle!', goal: 'Wait at the goal!', string: 'Jump for his bananas!', way: 'Someone is in the way!', learned: 'You can do it!', skip: 'Skip', flag: 'A flag! You go on from here.', fromFlag: 'Go on from the flag',
  queens: 'Queens', careful: 'The queens are gone. Be careful!', queenBack: 'A queen is back!', bananas: 'Bananas', friends: 'Friends', loading: 'Loading',
} as const

/** The same with the buttons on. */
export const PRESSES = { up: 'Jump up!', down: 'Slide down!', left: 'Go left!', right: 'Go right!' } as const

const bananas = (n: number): string => `${n} ${n === 1 ? 'banana' : 'bananas'}`
export type Prize = 'through' | 'friends' | 'queens'
/** What a prize is for. `best`: what he has done there so far. */
export function prizeLine(kind: Prize, best: Best | undefined, stop: Stop): string {
  if (kind === 'friends') return best?.friends ? 'You did it! You caught all four friends.' : 'Catch all four friends on one way!'
  if (kind === 'queens') return best?.queens ? 'You did it! No queen had to catch you.' : 'Get through, and no queen has to catch you!'
  const { boss, chapter } = stop
  if (boss && chapter) return best ? `You beat ${titles[chapter].boss}!` : 'Win here!'
  if (boss) return best ? `You did it! You beat ${boss === 'loop' ? '' : 'the '}${BOSS_NAMES[boss]}.` : 'Win here!'
  return best ? `You got through! Your most: ${bananas(best.bananas)}.` : 'Get through to the end!'
}
/** The answers in the pause. */
export const queensLine = (n: number): string => (n ? `${n === 1 ? 'One queen watches' : `${n} queens watch`} over you.` : WORDS.careful)
export const friendsLine = (n: number): string => (n === 4 ? 'You caught all four friends!' : `You caught ${n} of 4 friends.`)
export const countLine = (n: number): string => `You have ${bananas(n)}.`
