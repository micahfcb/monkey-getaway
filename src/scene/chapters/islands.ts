import { type Build, type Loom, lamplit } from "./loom.ts";

const chalk = 0xffe6ac, wood = 0x8f4a38, jade = 0x28a891, gold = 0xfbb64a;
const sides = [-1, 1];

function palm(m: Loom, h: number, lean: number, green: number) {
  m.vessel(wood, [0, 0, 0], [[0, .84], [h * .35, .54], [h * .69, .43], [h, .55]], 9,
    (a, r, y) => [r * Math.cos(a) + lean * (y / h) ** 2, y, r * Math.sin(a)]);
  for (let i = 0; i < 7; i++) {
    m.local([lean, h, 0], [1.15 + (i % 3) * .23, i * Math.PI * 2 / 7, 0], () => {
      m.pillow(i % 2 ? green : 0x7eba54, [0, 1.55, 0], [.94, 2.23, .38], -.3, 1.5);
      if (m.fine) m.rod(0xadc95c, [0, 0, -.14], [0, 2.8, -.27], .094, .04);
    });
  }
}

function sauropod(m: Loom, green: number) {
  m.pillow(green, [0, 2.54, 0], [2.62, 1.97, 1.7], -.12);
  for (const x of sides) for (const z of sides) {
    m.vessel(green, [x * 1.37, 0, z * .91], [[0, .62, chalk], [.48, .7], [1.45, .61], [2.54, .82]], 8);
  }
  // Bend the whole row of stitches through the curve of the neck.
  m.vessel(green, [0, 0, 0], [[2, 1.26], [3.7, 1.12], [5.21, .92], [6.73, .75], [8.32, .83]], 12,
    (a, r, h) => [r * Math.cos(a) - 1.16 - Math.sin((h - 2) * .33) * 1.25, h, r * Math.sin(a)]);
  m.rod(green, [1.37, 2.88, 0], [4.4, 1.23, -.68], 1.11, .33, 10);
  m.rod(green, [4.32, 1.24, -.68], [5.11, 1.74, -.98], .33, .06);
  for (let i = 0; i < 3; i++) m.pillow(0xe59d45, [i * .95, 4.37 - .15 * i * i, 0], [.5, .76, .52], -.35);
  m.local([-2.44, 8.43, 0], [0, -.31, .1], () => {
    m.pillow(green, [0, 0, 0], [1.31, 1.15, 1.24]);
    m.pillow(0xc2d974, [0, -.43, .99], [1.27, .72, 1.06]);
    for (const s of sides) {
      m.pillow(0x332242, [s * .69, .25, 1.05], [.224, .32, .18]);
      m.pillow(chalk, [s * .69, .36, 1.19], [.09, .09, .06]);
      m.pillow(0x699854, [s * .51, -.22, 1.96], [.097, .14, .06]);
    }
  });
}

export const valley: Build = (m, s, f) => {
  const green = [0x58aa86, 0x398c9e, 0x9ab553, 0x4db5af, 0x789952][m.stage - 1];
  m.pillow(0x367963, [s * 2, -1.38, 0], [7.2, 2.4, 9.3]);
  m.pillow(0x98bc58, [-s * 2, -.3, 2], [3.4, 1.34, 5.8]);
  m.pillow(0x3e816c, [s * 11, 1, -3], [8.9, 5 + m.random() * 10, 11], -.27);
  if (f === 0) {
    m.local([0, .91, 0], [0, s === 1 ? -.23 : 1.09, 0], () => sauropod(m, green));
  } else if (f === 1) {
    // A nest woven around a clutch of speckled eggs.
    m.vessel(wood, [0, .55, 0], [[0, 2], [1.5, 4.06], [1.9, 4.13], [2.09, 3.65], [1, 1.4]], 16);
    for (let i = -1; i <= 1; i++) {
      m.local([i * 2.04, i ? 3.51 : 4.52, i ? .7 : -1.32], [0, 0, i * -.28], () => {
        m.pillow(chalk, [0, 0, 0], [1.47, 2.24, 1.47], -.19);
        for (const d of sides) m.pillow(i ? green : 0xe07559, [d * .52, d * .67, 1.22], [.43, .48, .18]);
      });
    }
    m.local([s * 2, 0, -4], [0, 0, 0], () => palm(m, 9.2, -s, green));
  } else if (f === 2) {
    // The arches of giant fossil ribs emerge from a mossy bank.
    for (let i = -1; i <= 1; i++) {
      const h = 8 - i * i * 2;
      m.vessel(chalk, [s, 0, i * 3.34], [[0, .78], [h * .5, .64], [h * .81, .48], [h, .07]], 9,
        (a, r, y) => [r * Math.cos(a) - s * 4.8 * (y / h) ** 3, y, r * Math.sin(a)]);
      m.pillow(0x649c4f, [s, .35, i * 3.31], [2.8, 1.55, 2.78]);
    }
  } else {
    for (const d of sides) m.local([0, 0, d * 3.5], [0, 0, 0], () => palm(m, 7 + d * 2, -s * 1.26, green));
  }
  for (let i = -1; i <= 1; ++i) m.local([-s * 3.63, .52, 4.5], [0, 0, i * .68], () =>
    m.pillow(i ? jade : 0x6fa72f, [0, 1.18, 0], [.65, 1.91, .53], -.28, .73));
};

function sail(m: Loom, dye: number, y: number, width: number, length: number) {
  m.rod(wood, [-width, y, 0], [width, y, 0], .136);
  for (let i = -2; i <= 2; i++)
    m.pillow(i % 2 ? chalk : dye, [i * width * .36, y - length, .4], [width * .26, length + .21, .42], 0, -1.1);
}

function brig(m: Loom, dye: number) {
  m.vessel(wood, [0, 0, 0], [[-.6, .53], [.93, .84], [1.53, .96, 0x64324b], [1.85, 1, gold], [2.17, .97], [2.18, 0]], 18,
    (a, r, h) => [4.58 * r * Math.cos(a), h + 1.35 * Math.cos(a) ** 4 * r, 2.43 * r * Math.sin(a)]);
  for (let j = -1; j <= 1; j++) m.pillow(0x3e3552, [j * 1.89, 1.07, j ? 1.86 : 2.12], [.44, .44, .26]);
  m.rod(wood, [0, 2, 0], [0, 10.9, 0], .25, .15);
  sail(m, dye, 6.41, 3.13, 1.76);
  sail(m, dye, 9.43, 2.02, 1.18);
  m.block(0x443253, [1.18, 10.28, 0], [2.4, 1.21, .19]);
  for (const s of sides) m.rod(chalk, [.56, 10.28 - s * .36, .11], [1.83, 10.28 + s * .36, .11], .096);
}

export const island: Build = (m, s, f) => {
  const dye = [0xd7444a, 0x5964bb, 0x2eb9ae, 0xde7342, 0x864590][m.stage - 1];
  m.pillow(0x268daf, [s * 4, -2, 0], [10.52, 1.9, 13]);
  for (let i = -1; i <= 1; i++) m.pillow(0x66ced1, [-s * 3, -.72, i * 5], [2.47, 1, 3.8]);
  if (f === 0 || f === 3) {
    m.local([0, .25, 0], [0, -s * (f ? .89 : .29), s * .08], () => m.move(3.22, () => brig(m, f ? 0x593867 : dye)));
    if (f === 3) m.local([s * 6, 0, -5], [0, -.6, 0], () => brig(m, dye), [.73, .73, .73]);
    return;
  }
  m.pillow(0xf2bf78, [0, -.2, 0], [5, 1.97, 6.75]);
  m.local([s * 1.91, 1, -1.6], [0, 0, 0], () => palm(m, 8.76, -s * 1.69, 0x269a72));
  if (f === 1) {
    m.local([-s * .98, 1.25, 1.83], [0, -s * .57, 0], () => {
      m.block(wood, [0, 1.14, 0], [5, 2.88, 3], .36);
      m.local([0, 2.48, -1.38], [-1.21, 0, 0], () => {
        m.block(0x763744, [0, 0, 1.41], [5, 1.25, 2.96], .47);
        for (const d of sides) m.block(gold, [d * 1.75, .36, 1.4], [.4, .69, 3.22]);
      });
      for (const d of sides) m.block(gold, [d * 1.75, 1.13, 0], [.42, 2.95, 3.22]);
      for (let j = -2; j <= 2; j++) m.pillow(lamplit(gold), [j * .84, 2.46, .42 * Math.sin(j)], [.74, 1.3 - Math.abs(j) * .34, .86]);
      m.block(0xffd689, [0, 2, 1.51], [.97, 1.25, .26]);
      m.pillow(wood, [0, 2, 1.64], [.17, .32, .08]);
    });
  } else {
    m.local([-s * 1.63, 1, 3], [0, .17, 0], () => palm(m, 4.55, -s * .5, 0x469654));
  }
};

export const temples: Build = (m, s, f) => {
  const dye = [0x279595, 0x4362ad, 0xb14c43, 0x3b9492, 0x4b519e][m.stage - 1];
  m.pillow(0xe3944e, [3 * s, -2, 0], [9, 3, 11]);
  m.pillow(0xeab568, [8 * s, .8, -3], [9, 5.3, 9]);
  if (f === 0 || f === 3) {
    for (const z of [-3.27, 3.27]) {
      m.local([0, 0, z], [0, 0, f && z < 0 ? s * .39 : 0], () => {
        m.vessel(0xeeb26b, [0, 0, 0], [[0, 2.29], [1.74, 2.23], [2, 1.68, gold], [7, 1.4], [8.23, 2.47, dye], [8.65, 2.51, gold], [9, 2.27]], 13);
        m.pad(dye, [0, 2.26, 0], 1.82, .47);
        m.block(0xf4c783, [0, 9.28, 0], [5.2, 1, 5.2]);
        for (let i = 0; i < 9; ++i) m.local([0, 6.5, 0], [0, i * 6.283 / 9, 0], () =>
          m.pillow(i % 2 ? gold : dye, [0, .64, 1.49], [.43, 1.11, .29], .37));
      });
    }
    if (!f) m.block(0xc57841, [0, 10.57, 0], [5.68, 1.65, 14]);
  } else if (f === 1) {
    m.local([0, 0, 0], [0, -s * .69, 0], () => {
      m.block(0xc37946, [0, 2, 0], [7, 4.52, 7], .48);
      // A cat statue with a striped collar and tall pointed ears.
      m.pillow(0x364273, [0, 4.77, 0], [2.5, 2.98, 2.18]);
      m.pad(dye, [0, 6.65, 0], 2.32, .84);
      m.pad(gold, [0, 6.35, 0], 2.38, .3);
      m.pillow(0x34396a, [0, 8.09, 0], [2.57, 1.86, 2.1]);
      for (const d of sides) {
        m.rod(0x344272, [d * 1.42, 8.7, 0], [d * 2, 11.52, 0], 1.12, .08, 10);
        m.pillow(gold, [d * 1.04, 8.24, 1.85], [.58, .39, .26]);
        m.pillow(0x333355, [d * 1.04, 8.24, 2.04], [.18, .33, .14]);
        m.pillow(0x464a83, [d * 1.26, 4.21, 1.8], [.84, .71, 1.11]);
      }
      m.pillow(gold, [0, 7.68, 2.09], [.35, .23, .19]);
    });
  } else {
    m.block(0xc47643, [0, 1.4, 0], [6.2, 2.96, 6.2]);
    m.vessel(0xf2c373, [0, 0, 0], [[2.8, 3.78], [3.3, 3.54, dye], [10.9, 2.26], [11.5, 2.31, gold], [14.51, .01, chalk]], 4,
      (a, r, y) => [r * Math.cos(a + .41), y, r * Math.sin(a + .41)]);
    for (let i = 0; i < 3; i++) m.local([0, 4.41 + i * 2.11, 0], [0, -s * .57, 0], () =>
      m.pillow(dye, [0, 0, 2.23 - i * .2], [.51, .7, .46]));
  }
  m.pillow(0xf3bf69, [-s * 2.27, .14, 4.4], [3.1, 1.75, 4.26]);
};
