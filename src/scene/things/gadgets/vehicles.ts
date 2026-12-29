import { lamplit, type Loom } from '../../chapters/loom.ts'

const ink = 0x312648, bark = 0x8b3f2d, mint = 0x27dcb1, sea = 0x088880
const chalk = 0xffefd4, gold = 0xffb430, sides = [-1, 1], half = Math.PI / 2

/** All three models face into the course (-Z). The top of the saddle is
 * the origin. The runner looks around so a first approach shows its face. */
export function runner(m: Loom, waiting = false) {
  const leaf = 0x49b669, fern = 0x34834c
  // A barrel narrowing into a curved tail, from the neck back.
  m.local([0, -.7, 0], [half, 0, 0], () =>
    m.vessel(leaf, [0, 0, 0], [[-1.3, 0], [-.9, .54], [-.4, .68], [.33, .71], [.92, .48], [1.37, .23], [1.76, .13], [2.08, 0]], 14,
      (a, r, h) => [Math.cos(a) * r + .22 * Math.max(h - .7, 0) ** 2, h, Math.sin(a) * r + .25 * Math.sin(h * 2)]))
  for (const x of sides) for (const z of sides) {
    m.vessel(fern, [.42 * x, 0, .63 * z], [[-2.1, 0], [-2.05, .28], [-1.71, .25], [-1.04, .36], [-.58, .29], [-.43, 0]], 9,
      (a, r, h) => [r * Math.cos(a), h, r * Math.sin(a) + .28 * x * z * (h + 1)])
    m.pillow(chalk, [.43 * x, -1.92, .63 * z - .25 * x * z - .18], [.19, .13, .16])
  }
  m.pillow(sea, [0, -.14, 0], [.69, .2, .61])
  m.pillow(mint, [0, -.08, 0], [.69, .17, .56])
  for (let i = 0; i < 4; i++) m.pillow(gold, [.04 * i, -.12 - i * .12, .81 + i * .28], [.089, .3 - i * .03, .17], -.36)
  m.local([.29, -.22, -.98], [0, waiting ? 2.53 : -.35, 0], () => {
    m.pillow(fern, [0, .13, .14], [.85, .77, .32], .2)
    for (const s of sides) for (let j = 0; j < 3; j++)
      m.pillow(mint, [s * (.81 - .18 * j), .29 + .24 * j, .16], [.21, .2, .19])
    m.pillow(leaf, [0, 0, -.33], [.67, .59, .71])
    m.pillow(0xb6d968, [0, -.17, -.84], [.53, .36, .56])
    for (const s of sides) {
      m.rod(chalk, [s * .32, .32, -.6], [s * .38, .74, -.9], .17, .025, 9)
      m.pillow(ink, [s * .49, .09, -.73], [.11, .15, .12])
      m.pillow(chalk, [s * .5, .15, -.83], [.041, .041, .04])
      m.pillow(fern, [s * .23, -.04, -1.3], [.054, .045, .053])
    }
  })
}

/** A swing cut like a little caravel. Ropes outboard of the rider and
 * a short pennant at the bow leave the view over the rail open. */
export function ship(m: Loom) {
  m.vessel(bark, [0, 0, 0], [[-1.2, 0], [-1, .46], [-.57, .89], [-.23, 1, sea], [.02, 1, mint], [.1, .94, gold], [.07, .86, chalk], [-.05, 0, bark]], 18,
    (a, r, h) => [Math.cos(a) * r, h + .28 * r * Math.sin(a) ** 4, 1.51 * Math.sin(a) * r])
  for (const s of sides) {
    for (const z of sides) m.rod(chalk, [s * .81, .09, z * .66], [s * 1.43, 6.9, z * .04], .048)
    m.ring(gold, [s * .45, -.32, 1.24], .18, .055, 10)
    m.pillow(ink, [s * .45, -.32, 1.2], [.172, .172, .07])
  }
  m.rod(gold, [-.69, .04, -.9], [-.72, 1.65, -.92], .065)
  m.vessel(mint, [-.72, 1.25, -.91], [[-.1, .01], [.07, .31], [.29, .34], [.3, .01]], 9,
    (a, r, h) => [-r * (1 + Math.cos(a)), h, .32 * r * Math.sin(a)])
  m.pillow(gold, [-.72, 1.65, -.92], [.11, .11, .11])
}

/** A canvas kart on four extra-large rubber wheels. Springs under
 * the seat compress on a slide. The rear wing is below the driver's tail. */
export function kart(m: Loom, rival = false) {
  const paint = rival ? 0xa45dc5 : 0xff8e1c, stripes = rival ? 0x44275e : 0xbe3732
  m.block(ink, [0, -1.13, 0], [1.68, .36, 2.33])
  m.block(paint, [0, -.79, -.11], [1.79, .8, 2.48], .27)
  m.block(stripes, [0, -.36, -.67], [1.09, .3, 1.2])
  m.block(chalk, [0, -.2, -.67], [.32, .04, 1.12])
  m.block(ink, [0, -.14, .07], [1.03, .39, 1], .22)
  m.ring(ink, [0, .13, -.57], .33, .054, 14)
  for (const x of sides) {
    for (const z of sides) m.local([.9 * x, -1.52, .81 * z], [0, 0, -half * x], () => {
      m.pad(ink, [0, 0, 0], .61, .51, 14)
      m.pad(stripes, [0, .26, 0], .42, .08)
      m.pad(gold, [0, .31, 0], .25, .1, 8)
    })
    m.block(paint, [.71 * x, -.4, 0], [.39, .47, 1.86])
    m.rod(ink, [.65 * x, -.49, .84], [.65 * x, -.04, 1.2], .082)
    m.pillow(lamplit(0xff543d), [.62 * x, -.78, 1.12], [.21, .14, .09])
    m.pillow(chalk, [.58 * x, -.71, -1.34], [.22, .18, .12])
    m.ring(ink, [.25 * x, -1.03, 1.14], .16, .069, 9)
  }
  m.block(stripes, [0, -.06, 1.2], [2.07, .15, .43])
  for (let i = -4; i <= 4; i += 2) m.block(chalk, [i * .22, -.05, 1.21], [.22, .16, .43])
}
