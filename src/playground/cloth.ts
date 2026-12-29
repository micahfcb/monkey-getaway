/** Photographs of sewn cloth and of the models of the game, made by `art/sew.py`. */
import badge0 from './art/badge-0.webp'
import badge1 from './art/badge-1.webp'
import bee from './art/bee.webp'
import cap from './art/cap.webp'
import card0 from './art/card-0.webp'
import card1 from './art/card-1.webp'
import card2 from './art/card-2.webp'
import finish from './art/finish.webp'
import kart0 from './art/kart-0.webp'
import kart1 from './art/kart-1.webp'
import tree from './art/prop-0.webp'
import flowers from './art/prop-1.webp'
import palm from './art/prop-2.webp'
import ball from './art/prop-3.webp'
import lantern from './art/prop-4.webp'
import jelly from './art/prop-5.webp'
import road0 from './art/road-0.webp'
import road1 from './art/road-1.webp'
import road2 from './art/road-2.webp'
import star from './art/star.webp'
import world0 from './art/world-0.webp'
import world1 from './art/world-1.webp'
import world2 from './art/world-2.webp'

export const toys = { star, cap, bee }
export const karts = [kart0, kart1]
export const badges = [badge0, badge1]
export const line = finish
/** What belongs to each place: its button, the land, the road, and what stands beside the road. */
export const places = [
  { card: card0, land: world0, road: road0, beside: [tree, flowers] },
  { card: card1, land: world1, road: road1, beside: [palm, ball] },
  { card: card2, land: world2, road: road2, beside: [lantern, jelly] },
]

const kept = new Map<string, HTMLImageElement>()
/** Fetches and decodes a picture once, so that nothing pops in when the race begins. */
export function picture(url: string) {
  let img = kept.get(url)
  if (!img) {
    img = new Image()
    img.src = url
    img.decode().catch(() => { /* The land has a colour of its own, and the race can be driven without a picture. */ })
    kept.set(url, img)
  }
  return img
}
/** Only the chosen place is kept: three lands at once are too much for a small tablet. */
export function prepare(world: number) {
  places.forEach((p, i) => { if (i !== world) for (const url of [p.land, p.road]) kept.delete(url) })
  for (const url of [places[world].land, places[world].road, ...places[world].beside, ...Object.values(toys), ...karts, line]) picture(url)
}
