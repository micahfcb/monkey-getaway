/** The three test games: other ways to swing, each a small page of its own under `try/`. */
import type { PicName } from './pic.tsx'

export type TestGame = { id: 'a' | 'b' | 'c'; name: string; pic: PicName; /** The same card before it is sewn. */ off: PicName; ready: boolean }
/** `ready: true` opens a card. Until then it shows that it is still being sewn. */
export const TESTS: readonly TestGame[] = [
  { id: 'a', name: 'Big Swing', pic: 'card-1', off: 'card-1-off', ready: true },
  { id: 'b', name: 'Grab and Fly', pic: 'card-2', off: 'card-2-off', ready: true },
  { id: 'c', name: 'Vine Rush', pic: 'card-3', off: 'card-3-off', ready: true },
]
export const addressOf = (id: TestGame['id']): string => `./try/${id}/index.html`

/** With `?test=1` the game opens at the cards. The way back from a test game uses it. */
export const asksForTests = (search = location.search): boolean => new URLSearchParams(search).get('test') === '1'
/** Writes that into the address of this page, or takes it out, without a new step in the history. */
export function rememberTests(on: boolean): void {
  const url = new URL(location.href)
  if (asksForTests(url.search) === on) return
  if (on) url.searchParams.set('test', '1'); else url.searchParams.delete('test')
  history.replaceState(history.state, '', url)
}
