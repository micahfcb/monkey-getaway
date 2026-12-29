/** The new obstacles have the same hem height and white direction stitches
 * as the old ones. Larger red panels sit behind the arrows at a distance. */
import { lamplit, type Loom } from '../../chapters/loom.ts'

const red = 0xe0394c, jam = 0x982349, coral = 0xff6957, gold = 0xffb52b
const chalk = 0xffecb6, dark = 0x47254e, plum = 0x734378, indigo = 0x374e89
const sides = [-1, 1], half = Math.PI / 2

function badge(m: Loom, z: number) {
  m.pillow(jam, [0, 0, z], [.71, .59, .16])
  return z + .18
}

function fossil(m: Loom, high: boolean) {
  // A giant rib under a double row of padded teeth.
  const s = high ? 1 : -1
  for (const x of sides) {
    m.rod(0x89402d, [x * .84, 0, 0], [x * .91, 3.6 * s, 0], .21)
    for (const y of sides) m.pillow(chalk, [x * .95, y * .29, 0], [.32, .4, .37])
  }
  m.block(red, [0, 0, 0], [1.9, 1.23, .69])
  for (let j = -2; j <= 2; j++) m.pillow(chalk, [j * .38, s * .65, .1], [.21, .44, .21], -.49 * s)
  return badge(m, .34)
}

function chest(m: Loom, high: boolean) {
  if (high) {
    // An anchor with two turned flukes, hanging from the yardarm.
    m.ring(gold, [0, .88, 0], .28, .12, 10)
    m.rod(chalk, [0, 1.1, 0], [0, 4, 0], .07)
    m.block(indigo, [0, .46, 0], [1.88, .25, .42])
    for (const s of sides) {
      m.rod(red, [0, -.47, 0], [s * .98, -.15, 0], .25, .2)
      m.local([s * .96, .02, 0], [0, 0, .55 * s], () => m.pillow(coral, [0, 0, 0], [.26, .44, .25], -.44))
    }
    return badge(m, .27)
  }
  m.block(0x70313d, [0, -1.42, 0], [1.58, 1.91, .91])
  m.block(red, [0, -.22, 0], [2.06, .81, 1.24])
  m.pillow(coral, [0, .18, 0], [1.09, .61, .71])
  for (const s of sides) m.block(gold, [.78 * s, -.01, 0], [.18, 1.3, 1.31])
  m.block(gold, [0, -.02, 0], [2.12, .13, 1.36])
  return badge(m, .68)
}

function temple(m: Loom, high: boolean) {
  const s = high ? 1 : -1
  for (let i = 0; i < 4; i++) m.block(i % 2 ? 0xbe5534 : 0xeb8b46, [0, (.79 + i * .87) * s, 0], [1.52, .85, 1.06])
  m.block(red, [0, 0, 0], [2.09, 1.28, 1.26], .2)
  for (const side of sides) {
    m.block(gold, [0, side * .54, 0], [2.26, .22, 1.38])
    m.local([side * .84, 0, .65], [0, 0, .785], () => m.block(indigo, [0, 0, 0], [.27, .27, .13]))
  }
  m.rod(dark, [-.37, .66, .69], [-.16, .33, .69], .039)
  m.rod(dark, [-.16, .33, .69], [-.32, .06, .69], .038)
  return badge(m, .66)
}

function sweet(m: Loom, high: boolean) {
  // A striped lollipop below and a wrapped sweet above.
  const s = high ? 1 : -1
  m.rod(chalk, [0, 0, 0], [0, 3.7 * s, 0], high ? .04 : .16)
  if (high) {
    m.pillow(red, [0, 0, 0], [.94, .76, .64])
    for (const side of sides) m.local([.8 * side, 0, 0], [0, 0, -half * side], () =>
      m.vessel(coral, [0, 0, 0], [[-.16, .23], [.06, .18], [.39, .63, gold], [.42, 0, gold]], 12,
        (a, r, y, i) => [Math.cos(a) * r, y, Math.sin(a) * r * (i % 2 ? .42 : .86)]))
    return badge(m, .59)
  }
  m.ring(red, [0, 0, 0], .71, .31, 20)
  for (let i = 0; i < 8; i++) m.local([0, 0, 0], [0, 0, i * Math.PI / 4], () =>
    m.rod(chalk, [-.15, .92, .18], [.16, .58, .27], .087))
  return badge(m, .26)
}

function lightning(m: Loom, high: boolean) {
  const s = high ? 1 : -1
  m.rod(indigo, [0, .58 * s, 0], [0, 3.6 * s, 0], .055)
  for (const x of [-1, 0, 1]) m.pillow(x ? red : coral, [x * .69, (x ? .02 : .27) * s, 0], [.61, .59, .54])
  for (const x of sides) {
    const spark = lamplit(gold)
    m.rod(spark, [x * .95, .37, .34], [x * .78, 0, .45], .074)
    m.rod(spark, [x * .78, .03, .45], [x, .05, .43], .088)
    m.rod(spark, [x, .08, .44], [x * .81, -.46, .39], .11, .04)
  }
  return badge(m, .52)
}

function piston(m: Loom, high: boolean) {
  const s = high ? 1 : -1
  m.pad(dark, [0, 2 * s, 0], .41, 3.4, 8)
  m.block(indigo, [0, .58 * s, 0], [2.07, .59, 1.23])
  m.block(red, [0, -.06 * s, 0], [2.24, 1.19, 1.34])
  for (const x of sides) {
    m.block(dark, [x * .88, 0, .69], [.34, .91, .14])
    m.pillow(lamplit(gold), [x * .88, 0, .76], [.14, .31, .1])
  }
  return badge(m, .68)
}

function library(m: Loom, high: boolean) {
  const s = high ? 1 : -1
  m.block(dark, [0, 1.49 * s, 0], [1.67, 3.9, .71])
  for (const y of sides) m.block(0x793347, [0, y * .59, 0], [2.29, .21, 1.27])
  for (let i = -2; i <= 2; i++) {
    m.block(i % 2 ? jam : red, [i * .4, 0, .36], [.39, 1.1, .58])
    m.block(gold, [i * .4, i % 2 ? .36 : -.31, .65], [.37, .092, .084])
  }
  return badge(m, .69)
}

function reef(m: Loom, high: boolean) {
  if (high) {
    m.vessel(coral, [0, 0, 0], [[-.38, 0], [-.43, 1.14, jam], [.1, 1.06], [.69, .7], [.84, 0]], 16,
      (a, r, h, i) => [Math.cos(a) * r, h + (i % 2 ? .1 : 0), Math.sin(a) * r * .62])
    for (const x of [-1, 0, 1]) m.pillow(red, [.68 * x, -.48, 0], [.19, .41, .24], .1, .45)
    return badge(m, .62)
  }
  m.rod(jam, [0, -2.3, 0], [0, 0, 0], .37, .51)
  for (const x of sides) {
    m.rod(red, [0, -.92, 0], [x * .84, -.55, 0], .31)
    m.pillow(coral, [x * .85, -.09, 0], [.32, .77, .33], -.08, .33)
    m.pillow(chalk, [x * .85, .48, .04], [.22, .2, .24])
  }
  return badge(m, .48)
}

function race(m: Loom, high: boolean) {
  if (high) {
    m.rod(indigo, [0, 0, 0], [0, 4, 0], .22)
    m.block(dark, [0, 0, 0], [2.48, 1.28, .99])
    for (const x of sides) for (const y of sides) m.pillow(lamplit(red), [.89 * x, .23 * y, .47], [.22, .22, .13])
    return badge(m, .49)
  }
  for (let i = 0; i < 4; i++) m.pad(i === 1 ? chalk : i % 2 ? dark : red, [0, .37 - i * .74, 0], 1.05, .72, 14)
  return badge(m, 1.04)
}

function star(m: Loom, high: boolean) {
  m.rod(gold, [0, 0, 0], [0, high ? 3.8 : -2.4, 0], .058)
  m.local([0, 0, 0], [half, -.31, 0], () => m.vessel(red, [0, 0, 0],
    [[-.29, 0], [-.16, .84], [0, 1.16], [.17, 1, coral], [.29, 0]], 10,
    (a, r, y, i) => [Math.cos(a) * r * (i % 2 ? .61 : 1), y, Math.sin(a) * r * (i % 2 ? .61 : 1)]))
  return badge(m, .31)
}

export const gates = { dino: fossil, pirate: chest, egypt: temple, candy: sweet, storm: lightning,
  robot: piston, ghost: library, whale: reef, turbo: race, dream: star }
