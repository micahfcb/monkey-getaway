/** Mint and white are for things to touch. Their shape is repeated while the
 * effect lasts, by his hand or travelling towards the row that it affects. */
import { lamplit, type Loom } from '../../chapters/loom.ts'
import { arrow } from './toys.ts'

const sea = 0x0c858b, aqua = 0x29e2c2, white = 0xf5ffdf, gold = 0xffbb35, ink = 0x383267
const both = [-1, 1], half = Math.PI / 2

export function switchToy(m: Loom, direction = 1) {
  switch (m.chapter) {
    case 'bloom':
      for (let i = 0; i < 6; i++) m.local([0, 0, 0], [0, 0, i * Math.PI / 3], () =>
        m.pillow(i % 2 ? aqua : white, [0, .5, 0], [.29, .43, .18], .22, .43))
      m.pillow(sea, [0, 0, .13], [.53, .53, .27])
      m.pillow(lamplit(gold), [0, 0, .23], [.39, .39, .23])
      break
    case 'silk':
      m.ring(gold, [0, .91, 0], .22, .08, 10)
      m.pillow(sea, [0, 0, 0], [.89, .89, .31])
      m.ring(aqua, [0, 0, .18], .76, .12, 14)
      m.pillow(white, [0, 0, .17], [.7, .7, .17])
      m.rod(ink, [0, 0, .38], [0, .52, .38], .075)
      m.rod(ink, [0, 0, .38], [.42, -.04, .38], .08)
      m.pillow(gold, [0, 0, .42], [.13, .13, .09])
      break
    case 'lantern':
      // A satin gas balloon, two-tone gores pinched at the base.
      m.vessel(aqua, [0, .36, 0], [[-.98, .04, sea], [-.54, .59], [.12, .83], [.62, .66], [.88, .32, white], [.94, 0, white]], 16,
        (a, r, y, i) => [Math.cos(a) * r, y, Math.sin(a) * r * (i % 2 ? .82 : .94)])
      m.rod(white, [0, -.62, 0], [0, -1.53, 0], .032)
      m.pad(gold, [0, -.62, 0], .17, .15)
      arrow(m, 0, .77, .85, 0, .38)
      break
    case 'ember':
      m.block(sea, [0, -.11, 0], [2.2, .82, 1.12])
      m.block(aqua, [0, .26, 0], [2.22, .15, 1.13])
      for (const s of both) {
        m.pillow(gold, [.92 * s, -.09, .56], [.134, .134, .075])
        arrow(m, -direction * half, .61, .76, s * .34, -.08)
      }
      break
    case 'honey':
      // Paired quavers on the drum that remembers the move.
      m.rod(sea, [-.4, .49, 0], [.45, .68, 0], .135)
      for (const s of both) {
        m.rod(aqua, [.42 * s, .58 + .09 * s, 0], [.42 * s, -.3 + .09 * s, 0], .075)
        m.local([.42 * s - .2, -.28 + .09 * s, 0], [0, 0, .37], () =>
          m.pillow(lamplit(aqua), [0, 0, 0], [.36, .25, .2]))
      }
      break
    case 'frost':
      m.local([0, 0, 0], [0, 0, .785], () => {
        m.block(sea, [0, 0, 0], [1.4, 1.4, .35])
        m.block(aqua, [0, 0, .18], [1.21, 1.21, .28])
      })
      for (const side of both) arrow(m, -half * side, .36, .74, side * .38)
      break
    case 'comet':
      m.ring(sea, [0, 0, 0], 1.05, .15, 16)
      m.ring(lamplit(aqua), [0, 0, .1], .96, .06, 16)
      for (const side of both) {
        m.pillow(sea, [0, .81 * side, .12], [.62, .42, .2])
        arrow(m, side > 0 ? 0 : Math.PI, .37, .77, 0, .84 * side)
      }
  }
}
