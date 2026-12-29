import { type Build, type Loom, lamplit } from "./loom.ts";

const sides = [-1, 1], chalk = 0xffefd0, berry = 0xef5083, mint = 0x55caa8;
const slate = 0x41547a, iron = 0x577ca0, brass = 0xec9941, cyan = lamplit(0x66ece1);

function swirl(m: Loom, dye: number) {
  m.local([0, 0, 0], [Math.PI / 2, 0, 0], () => {
    m.pad(chalk, [0, 0, 0], 3.53, .87, 24);
    // Strips of folded candy, spiralling from the centre to the rim.
    for (let j = 0; j < 6; j++) {
      m.vessel(dye, [0, .41, 0], [[0, .03], [.1, .23], [.15, .54], [.11, .79], [0, .97]], 7,
        (a, r, h) => {
          const turn = j * Math.PI / 3 + 1.36 * r + Math.cos(a) * .27;
          return [3.41 * r * Math.cos(turn), h + .25 * Math.sin(a), 3.41 * r * Math.sin(turn)];
        });
    }
  });
  m.ring(dye, [0, 0, 0], 3.37, .36, 27);
}

export const sweets: Build = (m, s, f) => {
  const dye = [berry, mint, 0xaf68ca, 0xef744e, 0x458cc5][m.stage - 1];
  m.pillow(0xdb82b5, [s * 2, -2.78, 0], [8.22, 3.74, 10]);
  m.pillow(0xffdcca, [s * 2, -.58, 0], [7.16, 1.87, 8.83]);
  m.pillow(0xef98a8, [s * 10, -3, -5], [8, 9 + 4 * m.random(), 11]);
  if (f === 0 || f === 3) {
    const h = 7.1 + m.random();
    m.rod(chalk, [s, 0, 0], [0, h, 0], .31);
    m.local([0, h, 0], [0, 0, 0], () => m.move(s * .23, () => swirl(m, dye)));
    if (f === 3) {
      m.rod(berry, [-s * 2, 0, 4], [-s * 3, 4.45, 4], .18);
      m.local([-s * 3, 4.45, 4], [0, 0, 0], () => m.move(-s * .47, () => swirl(m, mint)), [.49, .49, .49]);
    }
  } else if (f === 1) {
    m.vessel(0xe59db6, [0, 0, 0], [[0, 3.15], [5, 3.15], [5.35, 3.53, dye], [6, 3.53], [6.34, 3.94, chalk], [10.3, .15, dye]], 16);
    for (let j = 0; j < 9; j++) m.local([0, 0, 0], [0, j * 6.283 / 9, 0], () => {
      m.pillow(chalk, [0, 6.1, 3.45], [1.34, .91, .81]);
      m.pillow(0x8c4e9c, [0, 3.85, 3.04], [.68, 1.12, .38]);
    });
    m.pillow(berry, [0, 10.24, 0], [.89, .93, .89]);
  } else {
    for (let j = 0; j < 4; j++) {
      const dye = [mint, 0xfd8969, 0xffdb7e, berry][j];
      m.local([Math.sin(j) * .6, 1.86 + j * 1.97, 0], [.06, 0, .17 * Math.cos(j)], () => {
        m.pad(chalk, [0, 0, 0], 2.77, .61);
        for (const d of sides) m.pillow(dye, [0, d * .54, 0], [3.14, .64, 3.14]);
      });
    }
  }
  for (let j = 0; j < 3; j++) m.vessel([berry, mint, 0xffb15c][j], [s * (j * 1.85 - 3), .13, 4 + j * .82],
    [[0, 1], [1.3, 1.1], [2.23, .81], [2.48, .54], [2.57, 0]], 10);
};

export function cloud(m: Loom, color: number) {
  m.pillow(color, [0, 0, 0], [3.4, 2.72, 3.64]);
  for (const d of sides) m.pillow(color, [d * 2.72, -.58, 0], [2.45, 1.91 - d * .38, 2.45]);
}

export const squall: Build = (m, s, f) => {
  const hue = [0x7e98d2, 0x9b7cb7, 0x529ec0, 0xac7cb9, 0x756fad][m.stage - 1];
  m.local([s * 2, -1.2, 0], [0, 1.57, 0], () => cloud(m, hue), [2, 1.18, 1.92]);
  m.local([s * 9, 9, 0], [0, 1.57, 0], () => cloud(m, 0x8184b9), [2, 2, 1.64]);
  if (f === 0 || f === 2) {
    m.local([0, 8.1, 0], [0, -s * .46, 0], () => m.move(2.74, () => {
      cloud(m, 0xafbce5);
      if (!f) {
        const light = lamplit(0xffdc74);
        m.rod(light, [1, -1, 0], [-1.4, -4.21, 0], 1.08, .42);
        m.rod(light, [-1.66, -4.27, 0], [1.46, -3.76, 0], .6, .44);
        m.rod(light, [1, -3.89, 0], [-1.46, -7.3, 0], .76, .03);
      } else for (let j = -2; j <= 2; ++j)
        m.pillow(cyan, [j * 1.47, -4.34 + Math.cos(j * 3), 0], [.49, 1.17, .49], -.48);
    }));
  } else {
    // A weather station with a wind turbine or a pair of turning anemometers.
    const h = f === 1 ? 6.35 : 5.27;
    m.rod(slate, [0, 0, 0], [0, h, 0], .87, .38);
    for (const d of f === 1 ? [0] : sides) {
      if (d) m.rod(iron, [0, h * .6, 0], [d * 2.68, h + d, 0], .31);
      m.local([d * 2.68, h + d, .48], [0, 0, 0], () => m.move((d || s) * .74, () => {
        for (let i = 0; i < 3; i++) m.local([0, 0, 0], [0, 0, i * 2.0944], () => {
          m.pillow(chalk, [0, 2.62, 0], [.82, 2.58, .33], -.37, .47);
          m.pillow(brass, [0, 4.17, .07], [.65, .44, .35]);
        });
        m.pillow(brass, [0, 0, 0], [1, 1, .86]);
      }), d ? [.54, .54, .54] : [1, 1, 1]);
    }
  }
};

export const factory: Build = (m, s, f) => {
  const dye = [brass, 0xe36051, 0x40a99a, 0x689ed6, 0xb779c4][m.stage - 1];
  m.block(slate, [s * 7, 4, 0], [3, 29, 19]);
  m.block(iron, [s * 1, -.52, 0], [11, 2, 18]);
  for (const d of sides) {
    m.rod(dye, [s * 4, 0, d * 4], [s * 4, 14, d * 4], .84, .84, 11);
    m.pad(slate, [s * 4, 4, d * 4], 1.07, 1);
    m.pad(cyan, [s * 4, 4, d * 4], 1.14, .37);
  }
  m.local([0, .32, 0], [0, -s * .59, 0], () => {
    if (f === 1) {
      // A travelling crane hoists a horseshoe magnet.
      m.block(iron, [0, 11.56, 0], [3.2, 2.5, 14]);
      m.rod(slate, [0, 12, 0], [0, 7, 0], .16);
      m.local([0, 7, 0], [0, 0, .16], () => m.move(3.38, () => {
        m.block(dye, [0, -.61, 0], [5.6, 1.74, 2], .47);
        for (const d of sides) {
          m.block(0xdc5050, [d * 1.94, -2, 0], [1.71, 3, 2]);
          m.block(chalk, [d * 1.94, -4, 0], [1.81, 1.21, 2.12]);
        }
        m.block(iron, [0, -5.25, 0], [5.33, 1.51, 2.1]);
      }));
    } else if (f === 2) {
      m.block(slate, [0, 4.64, 0], [7, 9.7, 3]);
      for (let j = 0; j < 2; ++j) m.local([0, 2.32 + j * 4.57, 1.57], [0, 0, 0], () => {
        m.ring(dye, [0, 0, 0], 1.98, .24);
        m.move(j ? 1.75 : -1.75, () => {
          for (let k = 0; k < 5; ++k) m.local([0, 0, 0], [0, 0, k * 1.257], () =>
            m.pillow(iron, [0, .95, 0], [.56, .85, .22], .49));
        });
        m.pillow(cyan, [0, 0, .27], [.51, .51, .22]);
      });
    } else {
      m.pad(slate, [0, .92, 0], 3.61, 2);
      m.pad(dye, [0, 1.96, 0], 3.31, .51);
      m.block(iron, [0, 3.69, 0], [3.89, 3, 2.91], .5);
      m.local([0, 6.49, 0], [0, 0, f ? -.17 : .12], () => {
        m.block(dye, [0, 0, 0], [5.62, 3.91, 3.89], .71);
        m.block(0x253152, [0, 0, 1.85], [4.79, 2.46, .61], .29);
        for (const d of sides) {
          m.pillow(cyan, [d * 1.06, 0, 2.2], [.39, f ? .18 : .71, .13]);
          m.block(iron, [d * 2.86, 0, 0], [1, 1.85, 1.93]);
        }
        m.rod(slate, [0, 1.92, 0], [0, 3, 0], .15);
        m.pillow(cyan, [0, 3, 0], [.52, .52, .52]);
      });
    }
  });
  for (let j = 0; j < 4; j++) m.local([-s * 4.25, 1.15, j * 3.78 - 5.8], [.3, 0, 0], () =>
    m.block(dye, [0, 0, 0], [.67, 1.65, 1.96]));
};
