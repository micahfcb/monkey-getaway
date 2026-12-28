/** The two length units of the interface. The style sheet gets them as `--u` and `--s`. */

/** Millimetres of glass in the height of the 8 inch tablet that the game is made for. */
const TABLET_MM = 107.7
/** Every full page fits in this many `--s` units. */
export const PAGE = { w: 160, h: 90 }

export type Units = {
  /** About one millimetre under the thumb. Hands do not grow with the screen, so neither do the play controls. */
  hand: number
  /** Unit of the full pages: they grow with the screen. */
  page: number
}

/** `fine`: a touch screen with many pixels for each point, so a phone or a large tablet. */
export function unitsFor(w: number, h: number, fine: boolean): Units {
  const least = Math.min(5.2, h / 72, w / 130), most = fine && h > 640 ? 6.4 : 9
  return { hand: Math.min(most, Math.max(least, h / TABLET_MM)), page: Math.min(w / PAGE.w, h / PAGE.h) }
}

/** The vine along the upper edge is at least this wide, in page units, and its picture is this much lower than wide. */
export const VINE = { least: 176, top: -6.5, ratio: 0.1625 }
/** How far down a vine hangs at a place, in shares of its width below its upper edge. `t`: -1 at the left end, 0 in the middle, 1 at the right end. The same curve as in art/ui/title.py. */
export const droop = (t: number): number => VINE.ratio / 2 + 0.006 - (0.42 * t * t - 0.16 + 0.03 * Math.cos(t * 11.5)) / 10
/** The same as a height in page units, `x` page units right of the middle of a page that is `wide` units wide. */
export function vineAt(x: number, wide: number): number { const w = Math.max(wide, VINE.least); return VINE.top + droop(x / (w / 2)) * w }

export function measure(): Units {
  const fine = matchMedia('(pointer: coarse)').matches && devicePixelRatio >= 1.8
  return unitsFor(innerWidth, innerHeight, fine)
}

/** An upright touch screen gets the page that asks to turn the device. A narrow window with a mouse does too: the game is wide. */
export const isUpright = (w = innerWidth, h = innerHeight): boolean => h > w
