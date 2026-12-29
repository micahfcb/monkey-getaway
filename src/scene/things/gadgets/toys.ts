/** A danger fills the middle of a lane. Thick contrasting embroidery
 * shows the safe move even when a whole row is still a few pixels high. */
import { lamplit, type Loom } from '../../chapters/loom.ts'
import { gates } from "./gates.ts"

export type Barrier = 'U' | 'D' | 'B' | 'west' | 'east'
const red = 0xe73444, coral = 0xff6453, gold = 0xffbb42, cream = 0xffedb5
const ink = 0x562044, jam = 0x9a1845, blue = 0x434488, leaf = 0x328653
const both = [-1, 1], half = Math.PI / 2
const origin = [0, 0, 0] as [number, number, number]

export function arrow(m: Loom, angle: number, z: number, size = 1, x = 0, y = 0) {
  m.local([x, y, z], [0, 0, angle], () => {
    for (const s of both) {
      m.local([s * .205, 0, 0], [0, 0, -s * .69], () => {
        m.block(0xfff8d7, origin, [.69, .23, .13], .1)
      })
    }
  }, [size, size, size])
}

function flower(m: Loom, high: boolean) {
  const stem = high ? 1 : -1
  m.rod(leaf, origin, [0, stem * 3, 0], .16, .21)
  for (const s of both) m.local([s * .46, stem * 1.16, 0], [0, 0, s * stem * .98], () =>
    m.pillow(0x87bf40, origin, [.31, .73, .18], -.3, .45))
  for (let i = 0; i < 8; i++) m.local(origin, [0, 0, Math.PI * i / 4], () =>
    m.pillow(i % 2 ? red : coral, [0, .71, 0], [.41, .52, .28], .23, .35))
  m.pillow(gold, [0, 0, .18], [.78, .76, .28])
  m.pillow(jam, [0, 0, .25], [.62, .6, .3])
  return .58
}

function clock(m: Loom, high: boolean) {
  const s = high ? 1 : -1
  m.rod(ink, origin, [0, s * 3.5, 0], .12)
  m.rod(gold, [0, 0, .11], [0, s * 3.5, .11], .045)
  m.local(origin, [half, 0, 0], () => {
    m.vessel(0xbd5230, origin, [[-.3, 0], [-.3, .86], [-.17, 1], [.18, 1], [.32, .9, gold], [.32, 0, gold]], 32,
      (a, r, y, i) => {
        const k = (i + 1) % 4 < 2 ? .93 : 1.19
        return [Math.cos(a) * r * k, y, Math.sin(a) * r * k]
      })
    m.pad(red, [0, .31, 0], .84, .22)
    for (let i = 0; i < 8; i++) m.local([0, 0, 0], [0, i * Math.PI / 4, 0], () =>
      m.rod(cream, [0, .425, .6], [0, .425, .76], .034))
  })
  m.ring(cream, [0, 0, .42], .73, .05, 14)
  for (const s of both) m.pillow(ink, [.63 * s, 0, .42], [.065, .065, .04])
  return .46
}

function lantern(m: Loom, high: boolean) {
  m.rod(ink, origin, [0, high ? 3.5 : -3, 0], .055)
  m.vessel(red, origin, [[-.93, .4], [-.66, .87], [-.12, 1.06, coral], [.48, .98], [.91, .56]], 16,
    (a, r, y, i) => [Math.cos(a) * r, y, Math.sin(a) * r * (i % 2 ? .74 : .87)])
  for (const s of both) {
    m.pad(jam, [0, .9 * s, 0], .64, .2, 10)
    m.pad(gold, [0, .86 * s, 0], .67, .084, 10)
    m.rod(cream, [.9 * s, 0, .34], [.41 * s, .85, .28], .048)
    m.rod(cream, [.9 * s, 0, .34], [.41 * s, -.85, .28], .048)
  }
  m.pillow(jam, [0, -.04, .8], [.6, .58, .2])
  return 1.02
}

function cake(m: Loom, high: boolean) {
  if (high) {
    // A glazed doughnut swinging on a liquorice string.
    m.rod(ink, [0, .62, 0], [0, 4, 0], .05)
    m.ring(0xcc6a32, origin, .71, .48, 15)
    m.ring(red, [0, 0, .17], .71, .43, 15)
    for (let i = 0; i < 9; i++) m.local(origin, [0, 0, i * 2.4], () =>
      m.rod(i % 2 ? cream : gold, [0, .81, .57], [.16, .74, .57], .045))
    m.pillow(jam, [0, 0, .37], [.69, .66, .3])
    return .69
  }
  m.vessel(0xaa482f, origin, [[-2.35, .78], [-1.25, .92, gold], [-.9, .94, cream], [-.68, 1, 0xcd7333], [.3, 1.08, red], [.58, 1, coral], [.68, .08, cream]], 12)
  m.pad(red, [0, -.2, 0], 1.1, .89)
  for (let i = 0; i < 7; i++) m.local(origin, [0, i * 2 * Math.PI / 7, 0], () =>
    m.pillow(cream, [0, .48, .86], [.47, .3, .33], -.2))
  m.pillow(jam, [0, .87, 0], [.29, .29, .29])
  return 1.12
}

function instrument(m: Loom, high: boolean) {
  if (high) {
    // A hanging bell, with the clapper just visible.
    m.rod(blue, [0, 1, 0], [0, 4, 0], .054)
    m.vessel(red, origin, [[-.56, 1.18, gold], [-.33, .93, coral], [.52, .75], [.84, .51], [.94, 0]], 12)
    m.pad(gold, [0, -.54, 0], 1.19, .19)
    m.pillow(ink, [0, -.64, 0], [.94, .15, .94])
    m.pillow(gold, [0, -.76, 0], [.25, .33, .25])
    return .92
  }
  m.pad(blue, [0, -1.72, 0], .38, 1.6, 8)
  m.pad(red, origin, 1, 1.35)
  for (const s of both) {
    m.pad(gold, [0, s * .65, 0], 1.1, .17)
    m.rod(cream, [s * .55, -.58, .84], [s * .94, .65, .39], .05)
  }
  m.pad(cream, [0, .73, 0], .97, .14)
  return 1.04
}

function ice(m: Loom, high: boolean) {
  const dir = high ? -1 : 1
  for (const s of [-1, 1, 0]) {
    m.local([s * .72, s ? -dir * .84 : 0, s ? -.3 : 0], [0, 0, -dir * s * .26], () => {
      m.vessel(s ? 0xc8427e : red, origin, [[-2.96, .61, blue], [-.62, .86], [.5, .77, coral], [1.08, .12, 0xffcab4], [1.11, 0, cream]], 6,
        (a, r, y) => [Math.cos(a) * r, y, Math.sin(a) * r])
    }, [s ? .56 : 1, dir, dir])
  }
  for (const s of both) m.rod(cream, [.65 * s, -.22, .32], [.53 * s, .43, .41], .048)
  return .74
}

function rail(m: Loom, high: boolean) {
  if (high) {
    m.rod(blue, [0, .38, 0], [0, 4, 0], .23)
    m.block(blue, origin, [2.4, 1.34, .95])
    for (const s of both) m.pillow(lamplit(red), [s * .9, 0, .45], [.22, .23, .12])
    m.ring(gold, [0, 0, .45], .69, .13, 10)
    m.pillow(red, [0, 0, .46], [.69, .69, .24])
    return .73
  }
  m.block(red, [0, -.25, 0], [2.16, 1.66, 1.48], .28)
  m.block(blue, [0, -1, 0], [2.34, .26, 1.53])
  m.block(gold, [0, .57, 0], [2.34, .27, 1.55])
  for (const s of both) {
    m.local([s * .77, -1.45, 0], [0, half, 0], () => m.ring(ink, origin, .37, .2, 10))
    m.pillow(lamplit(cream), [.79 * s, .07, .72], [.13, .14, .09])
  }
  return .78
}

const shapes = { ...gates, bloom: flower, silk: clock, lantern, ember: cake, honey: instrument, frost: ice, comet: rail }
export function obstacle(m: Loom, sign: Barrier) {
  const high = sign === 'D'
  if (sign !== 'U' && sign !== 'D') {
    // A whole stack blocks even a leap.
    m.block(ink, [0, -.1, -.44], [1.5, 5.85, .9], .3)
    for (const s of both) m.local([0, s * 1.6, 0], [0, 0, 0], () => shapes[m.chapter](m, s > 0), [.98, .88, .96])
    m.pillow(jam, [0, 0, .5], [1.1, 1.03, .3])
    if (sign === 'B') for (const side of both) arrow(m, -half * side, .86, .82, .44 * side)
    else arrow(m, sign === 'west' ? half : -half, .86, 1.45)
  } else {
    const depth = shapes[m.chapter](m, high)
    arrow(m, high ? Math.PI : 0, depth)
  }
}
