import { lamplit, type Build, type Loom } from "./loom.ts";

const gold = 0xeaa544, cream = 0xffe7b3, walnut = 0x76404b;
const tau = Math.PI * 2;
const petals = [0xf6758d, 0xffca61, 0xc098ff, 0xff9580, 0xffefd1];

function blossom(m: Loom, color: number, count: number) {
  for (let i = 0; i < count; i++) {
    m.local([0, 0, 0], [0, .09 * Math.sin(i * 5), i * tau / count], () =>
      m.pillow(color, [0, 1.53, 0], [.96, 1.67, .42], .21, .42));
  }
  m.pillow(0xcf6940, [0, 0, .29], [1.32, 1.32, .38]);
  m.pillow(0xffb240, [0, 0, .49], [1.11, 1.11, .56]);
  for (let i = 0; i < 6; ++i) {
    const a = i * tau / 6;
    m.rod(cream, [.65 * Math.cos(a), .65 * Math.sin(a), .73], [.68 * Math.cos(a), .68 * Math.sin(a), 1], .12, .07, 5);
  }
}

/** A patch of garden on the crown of a tree. The biggest flower of each
 * terrace turns to face the path. */
export const garden: Build = (m, side, feature) => {
  const h = feature === 2 ? 4 : 6.4 + 2.2 * m.random(), color = petals[(feature + m.stage - 1) % petals.length];
  m.vessel(0x8f4b38, [side * 2, 0, 0], [[-13, 3.1], [-4, 2.1], [-2, 3.4], [-1.7, 6.1], [-.4, 6.9], [0, 6.6]]);
  for (let i = -1; i <= 1; i++) {
    const x = side * (i === 0 ? 1.4 : 2.2);
    m.pillow(i === 0 ? 0x499a65 : 0x64b075, [x, -.23, i * 4.4], [5.9, 1.75, 4.4]);
    m.pillow(i === 0 ? 0x8dbc5e : 0x9bc95b, [x - side * 2, .79, i * 4.26], [3.2, 1.04, 2.57]);
  }
  const x = -side * .87;
  m.rod(0x428856, [1.4 * side, .8, -.6], [x, h, 0], .53, .34, 9);
  for (const s of [-1, 1]) {
    m.local([s * 1.38, h * .52, .16], [.4, 0, -.83 * s], () => {
      m.pillow(0x7bb846, [0, 0, 0], [1.04, 2.7, .48], -.32, .69);
      m.rod(0xd1d86e, [0, -1.8, .37], [0, 1.8, .41], .082, .032);
    });
  }
  if (feature === 2) {
    // Five petals wrapped around a tall tulip.
    m.pillow(0xffc26a, [x, h + 1.83, 0], [1.58, 2.49, 1.58]);
    for (let i = 0; i < 5; i++) m.local([x, h, 0], [0, i * tau / 5, 0], () =>
      m.pillow(i % 2 ? color : 0xff8964, [0, 1.81, 1.35], [1.65, 2.69, .94], -.32, -.5));
  } else if (feature === 3) {
    for (const s of [-1, 1]) {
      const y = h + s * 1.3;
      m.rod(0x468859, [0, h * .62, 0], [s * 1.74, y, 0], .24);
      m.local([s * 1.74, y, 0], [-.23, -.42 * side, .28 * s], () =>
        blossom(m, s === 1 ? color : cream, 6), [.69, .69, .69]);
    }
  } else m.local([x, h, 0], [-.16, -side * .46, m.random() - .5], () => blossom(m, color, m.stage === 2 ? 5 : 7));
  // A lower bed of buds, with open sky between the tall flowers.
  for (let j = 0; j < 3; j++) {
    const z = 3.5 + j * 1.17;
    m.pillow(petals[(feature + j + m.stage) % petals.length], [-side * (2.3 - j * .73), 2, z], [.71, 1 + j * .3, .7], .23);
  }
  m.pillow(0x3e8669, [11 * side, 2.5, -5], [8.4, feature === 0 ? 9 : 5, 9]);
};

function clock(m: Loom, stage: number) {
  m.local([0, 0, 0], [Math.PI / 2, 0, 0], () => {
    m.pad(0x542e5a, [0, 0, 0], 4.56, 1.16, 24);
    m.pad(cream, [0, .5, 0], 4, .52, 24);
  });
  m.ring(gold, [0, 0, .7], 4.16, .36, 28);
  for (let t = 0; t < 12; t++) {
    const a = t * tau / 12, dx = Math.cos(a), dy = Math.sin(a);
    m.rod(walnut, [dx * (t % 3 ? 3 : 2.72), dy * (t % 3 ? 3 : 2.72), .79], [dx * 3.55, dy * 3.55, .79], t % 3 ? .102 : .17);
  }
  m.rod(0x553169, [0, 0, .9], [2 * Math.sin(stage), 2 * Math.cos(stage), .9], .24, .14);
  m.move(-.46, () => m.rod(0x433167, [0, -.6, 1.16], [0, 2.89, 1.16], .17, .09));
  m.pillow(gold, [0, 0, 1.3], [.51, .51, .32]);
}

function gear(m: Loom, dye: number, spin: number) {
  m.move(spin, () => {
    m.ring(dye, [0, 0, 0], 3, .58);
    for (let i = 0; i < 12; i++) {
      const a = tau * i / 12, dx = Math.cos(a), dy = Math.sin(a);
      m.rod(dye, [3 * dx, 3 * dy, 0], [4.2 * dx, 4.2 * dy, 0], .59, .43, 5);
      m.rod(dye, [4 * dx, 4 * dy, 0], [4.24 * dx, 4.24 * dy, 0], .46, 0, 5);
      if (!(i % 2)) m.rod(dye, [0, 0, 0], [3 * dx, 3 * dy, 0], .22, .38);
    }
    m.pillow(dye, [0, 0, 0], [1, 1, .83]);
    m.pillow(walnut, [0, 0, .65], [.48, .48, .31]);
  });
}

/** From the inside of a clock tower, the light comes through the dials. */
export const clockwork: Build = (m, side, feature) => {
  const frame = [0x664577, 0x3d5182, 0x744a6c, 0x396679, 0x623c66][m.stage - 1];
  const brass = m.stage % 2 ? gold : 0xeb9360;
  m.block(frame, [8 * side, 5, 0], [1.3, 28, 20]);
  m.block(0x392755, [3 * side, 6, 6], [2.7, 27, 3], .62);
  m.block(0x724763, [2 * side, 1, 6], [4.3, 2, 4], .37);
  m.pad(brass, [3 * side, 2, 6], 2.17, .63);
  m.rod(brass, [2 * side, 1, 6], [2 * side, 18, 6], .53);
  m.local([-side, 5.3, -.24], [0, -side * .26, 0], () => {
    if (feature === 2) {
      // A broad bell and a pair of clappers below the winding shafts.
      m.rod(walnut, [0, 2, 0], [0, 12, 0], .27);
      m.vessel(brass, [0, 0, 0], [[-2.36, 0, walnut], [-2.38, 3.94], [-1.85, 3.89], [-1.21, 2.86], [1.73, 2.29], [2.81, 1.56], [3.19, 0]], 18);
      m.pillow(0xa14543, [0, -2.41, 0], [.93, 1.22, .94]);
      m.pad(cream, [0, 1.48, 0], 2.37, .38, 16);
    } else if (feature === 0) clock(m, m.stage);
    else {
      gear(m, brass, side * .32);
      if (feature === 3) m.local([3.36, 4.29, 0], [0, 0, .22], () => gear(m, 0x6fc3c0, -side * .75), [.44, .44, .44]);
      m.local([1.1, -5.7, 0], [0, 0, .22], () => gear(m, 0xcb6b56, -side * .6), [.56, .56, .56]);
    }
  });
  for (const i of [-1, 1]) {
    m.rod(0xd4934a, [0, 17, i * 5.4], [0, 1.8, i * 5.4], .07);
    m.pillow(lamplit(0xe6aa4a), [0, i + 2.3, i * 5.4], [.67, 1.24, .67]);
  }
  m.block(0x392c5f, [0, 14, 0], [36, 1.6, 2]);
};

function lantern(m: Loom, dye: number, x: number, y: number, z: number) {
  m.vessel(lamplit(dye), [x, y, z], [[-1, .43], [-.9, .74], [-.33, .94], [.33, .94], [.9, .74], [1, .43]], 10);
  m.rod(walnut, [x, y - 1.14, z], [x, y - .86, z], .58);
  m.rod(gold, [x, y + .87, z], [x, y + 1.14, z], .56);
  m.rod(0xe07450, [x, y - 1.08, z], [x, y - 1.79, z], .08, .21);
}

export const fair: Build = (m, side, feature) => {
  const cloth = [0xc6547a, 0x3fa8b3, 0xa675cb, 0x5168ba, 0xf69571][m.stage - 1];
  for (let i = 0; i < 4; i++)
    m.pillow(i === 1 ? 0xfecacc : 0xffe3db, [side * (i % 2 ? 0 : -1), -2.6 + m.random(), i * 4 - 6], [4.9, 2.3 + m.random(), 4.7]);
  if (feature === 2) {
    // A carousel suspended above the cloud bank.
    m.pad(cream, [0, 1, 0], 4.51, 1.03, 16);
    m.vessel(cloth, [0, 0, 0], [[5.77, 0], [5.89, 4.8], [6.57, 5], [9.7, .36]], 16);
    for (let i = 0; i < 8; i++) {
      const a = tau * i / 8, x = 3.68 * Math.cos(a), z = 3.68 * Math.sin(a);
      m.rod(gold, [x, 1, z], [x, 6, z], .118);
      m.pillow(i % 2 ? 0xffaca2 : cloth, [x, 2.8, z], [.96, .56, 1.04]);
      m.rod(cream, [x * 1.28, 6.64, z * 1.28], [0, 9.88, 0], .39, .11);
    }
    m.pillow(gold, [0, 9.79, 0], [.72, .72, .72]);
  } else if (feature === 0) {
    // A ferris wheel of glowing gondolas.
    for (const s of [-1, 1]) m.rod(gold, [0, 5.4, 0], [s * 2.66, 0, 0], .21, .41);
    m.local([0, 5.4, .35], [0, 0, 0], () => m.move(side * .14, () => {
      m.ring(cloth, [0, 0, 0], 4.31, .37, 24);
      m.ring(cream, [0, 0, .29], 4.31, .13, 24);
      m.pillow(gold, [0, 0, .23], [1, 1, .6]);
      for (let i = 0; i < 8; i++) {
        const a = i * tau / 8, x = 4.34 * Math.cos(a), y = 4.34 * Math.sin(a);
        m.rod(cream, [0, 0, 0], [x, y, 0], .12);
        m.pillow(lamplit(i % 2 ? 0xff9781 : 0xffce63), [x, y, .39], [.7, .7, .59]);
      }
    }));
  } else {
    m.local([0, 5.85, 0], [0, 0, .12 * side], () => m.move(2.84, () => {
      m.vessel(cloth, [0, 0, 0], [[-3.5, 1.05], [-1.2, 2.95], [.6, 3.48], [2.28, 3.08], [3.34, 1.75], [3.68, 0]], 24);
      for (let i = 0; i < 7; i++) m.local([0, 0, 0], [0, i * tau / 7, 0], () => {
        m.pillow(i % 2 ? 0xffb56a : cream, [0, .36, 2.08], [1.06, 3.37, 1.48], .28);
      });
      m.pad(gold, [0, -3.29, 0], 1.11, .51);
      for (const s of [-1, 1]) m.rod(walnut, [s, -3, 0], [s * .65, -4.7, 0], .067);
      m.pad(0xba7140, [0, -4.78, 0], 1.05, 1.2);
    }));
  }
  if (feature === 3) for (let j = 0; j < 3; ++j)
    m.local([2 - j * 2, 6.6 + j * 1.42, -5], [0, 0, .17], () => m.move(2.92, () => lantern(m, 0xffb853, 0, 0, 0)));
  m.local([-side * 3.95, 4 + m.random() * 3, 5.48], [0, 0, 0], () => m.move(3.2, () => lantern(m, 0xff8952, 0, 0, 0)));
  m.pillow(0xf1b1c3, [10 * side, 0, 5], [7, 2.4 + m.random() * 4, 9]);
};
