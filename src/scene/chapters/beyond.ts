import { type Build, type Loom, lamplit } from "./loom.ts";
import { cloud } from "./works.ts";

const sides = [-1, 1], pearl = 0xfff1de, dusk = 0x44315e;
const gold = 0xeaa33e, candle = lamplit(0xffb557), sea = lamplit(0x4de8d7);

function sheet(m: Loom) {
  m.vessel(0xc4e8fa, [0, 0, 0], [[-2.35, 0], [-2.14, 2.18], [-1.32, 1.97], [.39, 1.9], [1.52, 1.51], [2.1, .94], [2.33, 0]], 20,
    (a, r, y) => [Math.cos(a) * r + .18 * y * y, y + (y < -2 ? .38 * Math.sin(5 * a) : 0), Math.sin(a) * r]);
  for (const s of sides) {
    m.pillow(dusk, [s * .71, .31, 1.72], [.23, .44, .17]);
    m.pillow(0xf5859c, [s * 1.16, -.26, 1.48], [.34, .19, .15]);
    m.pillow(0xc4e8fa, [s * 1.86, -.36, .68], [.78, .54, .66]);
  }
  m.pillow(dusk, [0, -.48, 1.87], [.29, .37, .13]);
}

export const manor: Build = (m, s, f) => {
  const velvet = [0x8d3870, 0x475994, 0x277984, 0xa84956, 0x864aa3][m.stage - 1];
  m.block(0x4b366f, [s * 5, 3, 0], [2.5, 23, 19]);
  m.block(0x522955, [s * 1, -1.2, 0], [11, 3, 19]);
  m.local([0, 0, 0], [0, -s * .93, 0], () => {
    if (f === 1) {
      // A velvet sofa with a dozing pair of ghosts.
      m.block(velvet, [0, 1.81, -.9], [7.63, 3.88, 2.65], .85);
      m.pillow(0xae4675, [0, 1.42, .54], [4.62, 1.28, 2.11]);
      for (const d of sides) m.local([d * 1.76, 4.6, 1.27], [0, 0, d * .25], () =>
        m.move(2.85 + .24 * d, () => sheet(m)), [.75, .75, .75]);
    } else if (f === 2) {
      m.block(velvet, [0, 3.65, 0], [6.92, 7.3, 2.93]);
      m.block(0x312646, [0, 3.23, 1.31], [5.27, 6.37, .51]);
      m.block(gold, [0, 7.27, 0], [7.6, .54, 3.62]);
      m.local([0, 3.65, 2.04], [0, 0, -.13], () => m.move(3.24, () => sheet(m)));
    } else {
      // An arched window inset between two gathered curtains.
      m.block(0x6665b6, [0, 4.87, 0], [5.47, 8.43, 1]);
      m.pillow(0x8885d5, [0, 8.28, 0], [2.75, 2.63, .48]);
      m.rod(dusk, [0, 1, .53], [0, 11, .53], .17);
      for (let i = 1; i < 4; i++) m.rod(dusk, [-3, i * 2.59, .54], [3, i * 2.59, .54], .16);
      for (const d of sides) {
        m.vessel(velvet, [d * 2.72, 0, 1.09], [[0, 1.6], [3, .68], [6.33, 1.42], [11.69, 1.94]], 15,
          (a, r, h) => [Math.cos(a) * r, h, Math.sin(a) * r * .71 + Math.cos(a * 5) * .14]);
        m.pad(gold, [d * 2.72, 3, 1.09], .94, .6);
      }
      if (f === 3) m.local([0, 6, 2], [0, 0, .16], () => m.move(2.95, () => sheet(m)));
    }
  });
  for (let j = -1; j <= 1; j++) {
    const x = -s * 2.46 + j * .88, h = 2.8 - j * j;
    m.rod(pearl, [x, .16, 4.83], [x, h, 4.83], .36);
    m.pillow(candle, [x, h + .33, 4.83], [.29, .67, .29], -.4);
  }
};

function reef(m: Loom, dye: number) {
  m.rod(dye, [0, 0, 0], [0, 3.2, 0], .45, .24);
  m.pillow(dye, [0, 3.2, 0], [.24, .37, .24]);
  for (const d of sides) {
    const h = 1 + d * .3;
    m.rod(dye, [0, h, 0], [d, h + .4, 0], .24);
    m.rod(dye, [d, h + .4, 0], [d * 1.09, h + 1.68, 0], .24, .19);
    m.pillow(dye, [d * 1.09, h + 1.68, 0], [.19, .25, .19]);
  }
}

export function fish(m: Loom, dye: number, s: number) {
  m.pillow(dye, [0, 0, 0], [1.64, .93, .76]);
  m.pillow(0xffb465, [s * 1.62, 0, 0], [.54, .98, .26]);
  m.pillow(dusk, [-s * .85, .12, .64], [.18, .23, .15]);
  m.pillow(pearl, [.32 * s, 0, 0], [.34, .94, .79]);
}

export const lagoon: Build = (m, s, f) => {
  const dye = [0x48c4c1, 0xc172c3, 0x47adcf, 0x73c798, 0x8681cc][m.stage - 1];
  m.pillow(0x397ca0, [s * 2, -1.68, 0], [8, 3.21, 10.4]);
  m.pillow(0x70c9af, [-s * 1.66, -.4, 3.52], [3.88, 1.34, 5]);
  if (f === 1 || f === 3) {
    // A school of fish above an oyster and its pearl.
    m.local([0, 2, 0], [0, -s * .57, 0], () => {
      m.pillow(0xdd83b2, [0, 0, 0], [4.24, 1.12, 3.55]);
      for (let i = -3; i <= 3; i++) m.local([0, 0, -2.1], [.26, 0, .33 * i], () =>
        m.pillow(i % 2 ? 0xf0a5ba : 0xce7cb4, [0, 2.47, 0], [.99, 2.78, .62], .26));
      m.pillow(lamplit(0xa7f6f8), [0, 1.94, .83], [1.48, 1.48, 1.48]);
    });
    for (let j = -1; j <= 1; j++) m.local([j * 2.91, 8.1 + 1.2 * Math.sin(j * 2), j], [0, -.24, .17], () =>
      m.move(3 + .17 * j, () => fish(m, f === 1 ? 0xe98a51 : dye, s)));
  } else {
    const h = f ? 8.2 : 5.7;
    m.vessel(0x4d83b1, [0, 0, 0], [[0, 4], [h - .3, 3.27], [h, 3.92, dye], [h + .71, 3.78], [h + .84, 0]], 14);
    m.pillow(dye, [0, h + .56, 0], [3.44, 2.99, 3.44]);
    m.rod(0xddab59, [0, h + 3, 0], [0, h + 4.44, 0], .34, .12);
    m.pillow(sea, [0, h + 4.36, 0], [.49, .49, .49]);
    for (let j = 0; j < 8; j++) m.local([0, h - 1.84, 0], [0, j * Math.PI / 4, 0], () => {
      m.pillow(gold, [0, 0, 3.46], [.89, 1.15, .25]);
      m.pillow(sea, [0, 0, 3.63], [.67, .92, .23]);
    });
  }
  m.local([-s * 3.25, .58, 4.7], [0, -s * .38, .17], () => reef(m, 0xff6e77));
  for (let j = 0; j < 4; j++) m.local([-s * 3.5 + Math.cos(j), 4.11 + 1.43 * j, 4 + Math.sin(j)], [0, 0, 0], () =>
    m.move(3 + j * .27, () => m.ring(sea, [0, 0, 0], .28 + .082 * j, .049, 9)));
};

export const circuit: Build = (m, s, f) => {
  const dye = [0xdb443b, 0x247fa8, 0xe78e27, 0x4e5eb7, 0xd04567][m.stage - 1];
  const navy = 0x354667;
  m.block(navy, [s, -.66, 0], [10, 1.68, 18]);
  for (let j = 0; j < 6; j++) m.block(j % 2 ? pearl : 0xdf4449, [-s * 3.44, .61, (j - 2.5) * 2.56], [1.25, 1.61, 2.55], .26);
  if (f === 0 || f === 2) {
    // Packed grandstands, with a wave travelling along the seats.
    if (f === 0) m.block(dye, [s * 3, 9, 0], [9.91, .86, 15]);
    else {
      m.block(navy, [s * 5, 8.86, 0], [1.9, 2, 14.96]);
      for (let i = -3; i <= 3; i++)
        m.pillow(lamplit(i % 2 ? 0x83c2ee : 0xffd989), [s * 4.23, 8.86, i * 2.12], [.69, .77, .85]);
    }
    for (const d of sides) m.rod(navy, [s * 5, 0, d * 6], [s * 5, 9, d * 6], .41);
    for (let j = 0; j < 3; j++) {
      const y = 1.3 + 1.88 * j, x = s * (1.94 * j - .81);
      m.block(navy, [x, y * .5, 0], [2, y, 14.92]);
      for (let i = -3; i <= 3; i++) m.local([x, y + .81, i * 2.07], [0, 0, 0], () => m.move(4.55, () => {
        const swatch = [dye, 0xe99942, 0x39b897, pearl][Math.floor(m.random() * 4)];
        m.vessel(swatch, [0, 0, 0], [[-1, .72], [.23, .94], [.91, .67], [1.13, 0]], 7);
        if (m.fine) for (const d of sides) {
          // These eyes are just a few pixels across even at the near bend.
          m.vessel(navy, [-s * .72, .35, d * .31], [[-.22, 0], [0, .17], [.22, 0]], 6);
        }
      }));
    }
  } else {
    m.rod(navy, [0, 0, 0], [0, 9, 0], .57);
    m.local([0, 6.4, 0], [0, -s * .47, 0], () => {
      m.block(dye, [0, 0, 0], [8.72, 5.14, 1.38], .54);
      if (f === 1) for (let j = -2; j <= 2; j++) for (let i = -1; i <= 1; i++)
        m.block((j + i) % 2 ? navy : pearl, [j * 1.54, i * 1.42, .66], [1.56, 1.45, .34], .05);
      else for (let j = -1; j <= 1; j++) {
        m.pillow(navy, [2.59 * j, 0, .62], [1.24, 1.53, .62]);
        m.pillow(lamplit([0xec5545, 0xffb52b, 0x28d986][j + 1]), [2.59 * j, 0, 1.09], [.97, 1.07, .41]);
      }
    });
    for (let j = 0; j < 3; j++) m.pad(navy, [0, .48 + j * 1.06, 4], 1.88, 1);
  }
};

export function star(m: Loom, dye: number) {
  m.local([0, 0, 0], [Math.PI / 2, 0, 0], () =>
    m.vessel(dye, [0, 0, 0], [[-.83, 0], [-.39, .83], [0, 1], [.39, .83], [.83, 0]], 10,
      (a, r, h, i) => [Math.sin(a) * r * (i % 2 ? 1.57 : 3.11), h, -Math.cos(a) * r * (i % 2 ? 1.57 : 3.11)]));
}

export const dream: Build = (m, s, f) => {
  const dye = [0xab83d9, 0xc975a4, 0x587ac4, 0x48a6ca, 0x9663d0][m.stage - 1];
  m.local([s * 1.44, -1.59, 0], [0, 1.57, 0], () => cloud(m, dye), [1.94, 1.04, 1.75]);
  m.local([0, 12.46, -4], [0, 1.57, 0], () => cloud(m, 0xa2a6e3), [1.44, 1, 1]);
  m.local([0, 5.46, 0], [0, -s * .42, f === 2 ? Math.PI : 0], () => {
    if (f === 0 || f === 2) {
      // Little cottages grow both upwards and downwards from the clouds.
      m.block(0x6769a9, [0, -1.63, 0], [5.79, 5.87, 4.91], .55);
      m.vessel(dye, [0, 1, 0], [[0, 4.75], [.57, 4.93], [3.84, 1.72], [5.28, 0]], 4,
        (a, r, h) => [r * Math.cos(a + .785) + h * h * .06, h, r * Math.sin(a + .785)]);
      for (const d of sides) {
        m.block(candle, [d * 1.42, -.93, 2.42], [1.5, 2.27, .44]);
        m.rod(dusk, [d * 1.42, -2.05, 2.7], [d * 1.42, .27, 2.7], .105);
      }
      m.local([0, -5.1, 0], [0, 0, 0], () => cloud(m, 0xe2b4df));
    } else {
      m.local([0, 0, 0], [0, 0, .17], () => m.move(2.85, () => {
        star(m, lamplit(0xffd36f));
        for (const d of sides) m.pillow(dusk, [.63 * d, .23, .74], [.17, .32, .15]);
        m.ring(0x82ecdb, [0, 0, 0], 3.65, .12, 28);
      }));
      if (f === 3) for (let j = 0; j < 6; ++j)
        m.block(dye, [j - 2.5, j * .86 - 5.61, 3.84], [1.11, .75, 2]);
    }
  });
};
