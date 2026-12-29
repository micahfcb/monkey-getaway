/** Mint and white are for things to touch. Their shape is repeated while the
 * effect lasts, by his hand or travelling towards the row that it affects. */
import { lamplit, type Loom } from '../../chapters/loom.ts'
import { runner, ship } from './vehicles.ts'
import { arrow } from './toys.ts'

const sea = 0x0c858b, aqua = 0x29e2c2, white = 0xf5ffdf, gold = 0xffbb35, ink = 0x383267
const both = [-1, 1], half = Math.PI / 2

export function switchToy(m: Loom, direction = 1) {
  switch (m.chapter) {
    case 'dino':
      runner(m, true)
      break
    case 'pirate':
      ship(m)
      break
    case 'egypt':
      // The round turquoise seal sits proud until stepped on.
      m.block(0xc67532, [0, -.3, 0], [2.17, .45, 1.7])
      m.block(gold, [0, -.05, 0], [2.24, .18, 1.76])
      m.pad(sea, [0, .18, 0], .86, .36)
      m.pad(lamplit(aqua), [0, .36, 0], .75, .16)
      for (const x of both) m.rod(ink, [x * .82, -.2, .88], [x * .59, -.4, .88], .049)
      break
    case 'candy':
      m.vessel(aqua, [0, 0, 0], [[-.64, 0], [-.59, 1.13, sea], [-.34, 1.14], [.45, .89], [.55, .75, white], [.58, 0]], 22,
        (a, r, y, i) => [Math.cos(a) * r, y, Math.sin(a) * r * (i % 2 ? .83 : 1)])
      for (const x of both) m.pillow(white, [.59 * x, .06, .78], [.069, .16, .07])
      arrow(m, 0, 1.01, .97)
      break
    case 'storm':
      funnel(m)
      arrow(m, -direction * half, 1.1, 1.07)
      break
    case 'robot':
      // Horseshoe, two polished tips and a matching pair of pole caps.
      m.vessel(sea, [0, -.32, 0], [[-.64, 0], [-.55, .54], [-.16, .74], [.13, .76], [.11, .38], [-.22, .28], [-.22, 0]], 14,
        (a, r, y) => [Math.cos(a) * r, y, Math.sin(a) * r * .47])
      for (const x of both) {
        m.block(aqua, [.56 * x, .12, 0], [.46, .94, .5])
        m.block(white, [.56 * x, .66, 0], [.46, .31, .5])
        m.rod(gold, [.56 * x, .9, 0], [.68 * x, 1.16, 0], .074, .03)
      }
      break
    case 'ghost':
      m.pad(sea, [0, -.62, 0], .65, .23)
      m.rod(aqua, [0, -.65, 0], [0, .2, 0], .29)
      m.pillow(lamplit(gold), [0, .49, 0], [.26, .52, .31], -.38, .27)
      m.ring(aqua, [0, .16, 0], .92, .082, 14)
      for (const x of both) m.pillow(lamplit(white), [.77 * x, .72, 0], [.11, .18, .11])
      break
    case 'whale':
      m.ring(sea, [0, 0, 0], .92, .17, 16)
      m.ring(aqua, [0, 0, .11], .94, .11, 16)
      for (let i = 0; i < 5; i++) m.pillow(white, [Math.sin(i * 2.4) * .91, Math.cos(i * 2.4) * .91, .22], [.125, .15, .125])
      for (const x of both) arrow(m, direction === 1 ? 0 : Math.PI, .24, .91, 0, .21 * x)
      break
    case 'turbo':
      m.block(sea, [0, 0, 0], [2.26, .86, 2.83])
      for (const x of both) {
        m.block(aqua, [.97 * x, .44, 0], [.18, .15, 2.81])
        arrow(m, 0, 1.44, .8, .52 * x)
      }
      for (const z of [-.8, 0, .8]) m.local([0, .47, z], [-half, 0, 0], () => arrow(m, 0, 0, 1.34))
      break
    case 'dream':
      // A crescent, tapering gently towards the tips.
      for (let i = 0; i <= 9; i++) {
        const a = (i / 9 - .5) * 4.2, r = .32 - .23 * (a / 2.1) ** 2
        m.pillow(i % 2 ? aqua : 0x62ead4, [-.85 * Math.cos(a), .83 * Math.sin(a), 0], [r, r, r])
      }
      m.pillow(0x493375, [.13, 0, -.1], [.69, .7, .19])
      arrow(m, direction === 1 ? 0 : Math.PI, .14, .99, .13)
      break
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

export function funnel(m: Loom) {
  for (let i = 0; i <= 5; i++) {
    m.local([.12 * Math.sin(i), .28 - .42 * i, 0], [half, 0, .19], () =>
      m.ring(i % 2 ? aqua : 0xd1f8fa, [0, 0, 0], .98 - .15 * i, .21, 13))
  }
}
