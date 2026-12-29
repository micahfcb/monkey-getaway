import { lamplit, type Build, type Loom } from "./loom.ts";

const cream = 0xffebcb, brass = 0xf6b757, cocoa = 0x713845;
const tau = Math.PI * 2;

function cake(m: Loom, size: number, frosting: number, high: number) {
  m.pad(0xc67a42, [0, high, 0], size, 3.7, 16);
  m.pad(cream, [0, high, 0], size + .12, .51, 16);
  m.pad(frosting, [0, high + 1.6, 0], size + .16, .86, 16);
  // Piped scallops drip over the edge of each layer.
  for (let i = 0; i < 9; i++) {
    const a = tau * i / 9;
    m.pillow(frosting, [size * Math.cos(a), high + 1.52, size * Math.sin(a)], [.48, .74 + m.random() * .56, .48], .27);
  }
}

export const bakery: Build = (m, side, feature) => {
  const icing = [0xffc3a2, 0xf192ae, 0x85ccac, 0xf3d992, 0x9b5145][m.stage - 1];
  m.block(0xb06345, [side * 3, -2.6, 0], [16, 5, 18], .7);
  m.block(0x98444a, [6 * side, 6, 0], [1, 24, 19]);
  m.block(0xf59c63, [4 * side, 9.27, 0], [4, .56, 18]);
  if (feature === 3) {
    // A fluted cake case, piped with a tapering swirl of frosting.
    m.vessel(0xae4647, [0, 0, 0], [[0, 2.91], [3.82, 4.1], [4, 3.7]], 30,
      (a, r, y, j) => [Math.cos(a) * (r + j % 2 * .34), y, Math.sin(a) * (r + j % 2 * .34)]);
    for (let i = 0; i < 4; ++i)
      m.pillow(i % 2 ? cream : icing, [i * .24, 4.19 + i * 1.4, 0], [4.29 - .96 * i, 1.41, 4.29 - .96 * i]);
    m.pillow(0xdc4159, [1.29, 9.94, 0], [1.08, 1.16, 1.1]);
  } else if (feature % 2 === 0) {
    m.local([0, 0, 0], [0, -.8 * side, 0], () => {
      m.block(0xb95946, [0, 3.78, 0], [10.8, 8.1, 5.8], 1.05);
      m.block(cream, [0, 7.66, 0], [11.29, .92, 6.26], .51);
      m.block(cocoa, [0, 3.28, 2.88], [9.3, 5, .85], .48);
      m.block(lamplit(0xed6932), [0, 3.31, 3.28], [8.2, 3.7, .38], .39);
      for (let j = -1; j <= 1; j++) {
        m.pillow(0xd8863c, [j * 2.42, 2.71, 3.43], [1.22, .84, .64]);
        m.rod(cream, [j * 2.42 - .24, 3.34, 3.79], [j * 2.42 + .26, 2.75, 4], .11);
        m.pillow(brass, [j * 2.12, 6.48, 2.9], [.51, .51, .44]);
      }
      m.block(0x6d4142, [0, 2.18, 3.69], [7.9, .27, 1]);
      if (feature === 2) for (let i = 0; i < 3; ++i)
        m.local([-2.36 + i * 1.74, 9, 0], [Math.PI / 2, 0, 0], () => m.pad(icing, [0, 0, 0], 1.64, 1.1));
      m.block(0xbd7650, [2.84, 10, 0], [2.86, 5.8, 3.08], .33);
      m.block(cream, [2.84, 12, 0], [3.5, 1.7, 3.76], .44);
    });
  } else {
    cake(m, 4.34, icing, 1.69);
    cake(m, 3.01, cream, 5.21);
    m.pillow(0xcc3858, [0, 7.81, 0], [1.4, 1.38, 1.4], -.1);
    m.rod(cocoa, [0, 8.88, 0], [.72, 10, 0], .16);
  }
  m.local([-3.91 * side, 2.5, 5.9], [1.12, -side * .63, .36], () => {
    m.pad(0xd7954b, [0, 0, 0], 2.5, .86, 14);
    for (let i = 0; i < 6; i++) m.pillow(cocoa, [1.6 * Math.cos(i), .39, 1.54 * Math.sin(i)], [.3, .19, .36]);
  });
};

function note(m: Loom, dye: number) {
  m.pillow(dye, [-.49, -.89, 0], [.76, .54, .29]);
  m.rod(dye, [0, -.93, 0], [0, 1.33, 0], .18);
  m.rod(dye, [0, 1.08, 0], [1.04, .74, 0], .27, .43);
}

export const bandstand: Build = (m, side, feature) => {
  const shell = [0xd05160, 0x507fc7, 0x9957a5, 0xbc743a, 0xe9536c][m.stage - 1];
  m.block(0x472d55, [side * 6, 4, 0], [1.5, 25, 19]);
  m.block(0x9a5548, [side * 2, -1.6, 0], [15, 3.3, 19]);
  if (feature === 3) {
    // The bars of the xylophone get shorter and higher.
    const bars = [0xcb6866, 0xef9a4e, brass, 0x81c784, 0x5abdc4, 0x6988bd, 0xa57fbd];
    m.local([0, 1, 0], [0, -.68 * side, .08], () => {
      for (const x of [-3, 3]) m.rod(0x773633, [x, 0, 0], [x, 8.24, 0], .23);
      bars.forEach((bar, i) => {
        m.block(bar, [0, i * 1.23, .43], [10.56 - .63 * i, 1.07, 1.13], .29);
        for (const x of [-2.84, 2.84]) m.pillow(cream, [x, i * 1.23, 1], [.19, .19, .17]);
      });
    });
  } else if (feature % 2) {
    // A fan of pipes with a lip turned back on itself.
    for (let i = -3; i <= 3; ++i) {
      const h = 10.6 - (i + 3) * .96;
      m.vessel(i % 2 ? brass : 0xc57648, [side * i * 1.18, 0, i * .8],
        [[0, .55], [h - 1.68, .55], [h - .44, .67], [h - .24, .95], [h, .97], [h, .72], [h - 1.19, .39, cocoa]], 10);
      m.block(cocoa, [side * i * 1.18, h - 2, i * .8 + .53], [.56, .92, .16]);
    }
    for (let i = 0; i < 8; ++i) {
      m.block(cream, [-side * 3.21, 1.18, i * 1.05 - 3], [4.35, 1.74, 1]);
      if (i % 4 !== 0) m.block(0x342c52, [-side * 2.67, 2, i * 1.05 - 3.48], [2.6, .7, .46]);
    }
  } else {
    m.pad(shell, [0, 2.7, 0], 4.2, 5.32, 20);
    for (const high of [.46, 4.9]) m.pad(brass, [0, high, 0], 4.44, .66, 20);
    m.pad(cream, [0, 5.23, 0], 4.06, .44, 18);
    for (let i = 0; i < 16; i++) {
      const a = i * tau / 16, b = (i + (i % 2 ? 1 : -1)) * tau / 16;
      m.rod(cream, [4.42 * Math.cos(a), .43, 4.42 * Math.sin(a)], [4.42 * Math.cos(b), 4.92, 4.42 * Math.sin(b)], .13);
    }
    for (const x of [-1, 1]) {
      m.rod(brass, [x * 3.4, 10, 0], [x, 6.22, 0], .2);
      m.pillow(cream, [x, 6.22, 0], [.8, .86, .8]);
    }
  }
  if (feature === 2) {
    m.rod(cream, [side * 4, 0, 5], [side * 4, 8, 5], .13);
    m.vessel(brass, [side * 4, 8, 5], [[0, 0], [0, 2.72], [.36, 1.44], [.78, .31], [.86, 0]], 16);
  }
  m.local([-3.2 * side, 4.36 + 2 * m.random(), 4.93], [0, -.24 * side, -.34], () => m.move(3.64, () => note(m, lamplit(0xf6ae55))));
};

function shard(m: Loom, dye: number, x: number, y: number, z: number, lean: number, height: number, width: number) {
  m.local([x, y, z], [0, .15, lean], () => {
    m.vessel(dye, [0, 0, 0], [[-.3, width * .68], [height * .29, width], [height * .76, width * .94], [height * .8, width * .91, 0xadf4ff], [height, .13, 0xfffcf4], [height, 0]], 6);
    m.rod(lamplit(0x8ccccd), [width * .4, height * .28, width * .87], [width * .44, height * .74, width * .8], .046, .094, 4);
  });
}

export const grotto: Build = (m, side, feature) => {
  const crystal = [0x55e6ef, 0xada0f7, 0x80dbac, 0x6e92ec, 0xe27bcd][m.stage - 1];
  m.pillow(0x425795, [7 * side, 4, 0], [7, 15, 16]);
  m.pillow(0x8196ca, [0, -2.37, 0], [5.6, 4.75, 10]);
  m.pillow(0xd8efff, [0, .43, 0], [5.8, 2, 9]);
  m.pillow(0x474886, [side * 2, 19, 2], [19, 6.3, 17]);
  for (let j = 0; j < 6; j++) {
    const r = m.random();
    shard(m, j % 3 === 0 ? 0x389cc5 : crystal, (r - .5) * 3, .5, 2.26 * j - 6, (r - .51) * .83, 6.85 + 4.4 * m.random(), 1 + 1.19 * r);
    shard(m, j % 3 ? 0x75c0dc : 0x8475ba, -side * 3.35, .15, 2.54 * j - 6, (m.random() - .5) * .88, 2.36 + m.random() * 2.3, .77);
  }
  for (let i = 0; i < 4; i++) {
    shard(m, 0x608cb9, -side * (i * 2.44 + 1), 14.2, 4 * i - 5, Math.PI + .21 * side, i < 2 ? 6.8 : 3.46, 1.21);
  }
  if (feature > 1) {
    // Blue ice rings around the brightest seams in the cave.
    m.local([-2.85 * side, 6.47, 1.83], [0, -side * .56, .15], () => {
      m.ring(crystal, [0, 0, 0], 2.71, .74, 12);
      for (let i = 0; i < 8; ++i) {
        const a = tau * i / 8;
        shard(m, 0xdfffff, -Math.sin(a) * 2.36, Math.cos(a) * 2.36, 0, a + Math.PI, 1.31, .54);
      }
    });
  }
  m.local([-4.9 * side, 3 + feature, 4], [0, 0, .14], () => m.move(3.23, () => {
    for (let i = 0; i < 6; i++) {
      const a = i * tau / 6;
      m.rod(lamplit(0xe2ffff), [0, 0, 0], [.93 * Math.cos(a), .93 * Math.sin(a), 0], .13, .04);
    }
  }));
};

/** A toy engine on a neighboring line. */
function engine(m: Loom, paint: number) {
  m.block(0x332752, [0, 1, 0], [4.7, .85, 9.8]);
  m.block(paint, [0, 3.26, -2.8], [4.3, 5.1, 3.43], .54);
  m.block(cream, [0, 5.48, -2.8], [5.14, .79, 4.33], .32);
  for (const s of [-1, 1]) {
    m.block(lamplit(0xf9b067), [s * 2.15, 3.96, -2.8], [.34, 1.86, 2.15]);
    for (let j = 0; j < 3; j++) m.local([2.11 * s, .51, j * 3 - 3], [0, Math.PI / 2, 0], () => {
      m.ring(0xcb5270, [0, 0, 0], .88, .33, 10);
      m.rod(brass, [0, 0, -.51], [0, 0, .46], .4);
    });
  }
  m.local([0, 2.79, 1.52], [Math.PI / 2, 0, 0], () => {
    m.pad(paint, [0, 0, 0], 1.88, 5.46, 16);
    m.pad(brass, [0, 2.64, 0], 1.7, .64);
    m.pad(lamplit(0xffe59c), [0, 2.93, 0], .87, .79);
  });
  m.rod(0x523868, [0, 4.1, 2], [0, 6.34, 2], .55, 1.04);
  m.pad(brass, [0, 6.3, 2], 1.19, .55);
  for (let j = 0; j < 3; j++) m.pillow(0xa8b0ef, [0, j * .96 + 7.43, 2 - j * 1.32], [.79 + j * .33, .79 + j * .3, .9 + j * .4]);
}

export const railway: Build = (m, side, feature) => {
  const paint = [0x55a8cb, 0xd26b8c, 0x8178cc, 0x50b19b, 0x8a5dae][m.stage - 1];
  if (feature === 3) {
    m.local([0, 4.1, 0], [0, -.81 * side, .22], () => m.move(2.84, () => {
      m.block(paint, [0, 0, 0], [11, 4.27, 4.18], .77);
      m.block(brass, [0, 2.21, 0], [11.34, .76, 4.86], .42);
      for (const x of [-3.4, 0, 3.4]) {
        m.ring(cream, [x, .37, 2.11], 1.19, .21);
        m.pillow(lamplit(0x8cd3dc), [x, .37, 2.09], [1.13, 1.13, .28]);
      }
      for (const x of [-3.56, 3.56]) m.ring(0x755585, [x, -2, 1.43], 1.23, .42);
    }));
  } else if (feature % 2) {
    m.local([0, 2 + 1.6 * m.random(), 0], [0, -.39 * side, .13 * side], () => m.move(2.74, () => engine(m, paint)));
  } else {
    m.local([1.5 * side, 5.42, 0], [.16, 0, m.random() * .7 - .46], () => {
      m.vessel(paint, [0, 0, 0], [[-4.3, 0], [-3.6, 2.37], [-2.73, 3.31], [-1.44, 4.06, 0xc492f1], [-1.16, 4.14, 0xffb687],
        [.3, 4.3, 0xf2947e], [.63, 4.26], [1.2, 4.14], [2.8, 3.25], [3.9, 1.81], [4.3, 0]], 20);
      m.local([0, 0, 0], [1.26, 0, 0], () => {
        m.ring(lamplit(0xefac65), [0, 0, 0], 6.11, .35, 32);
        m.ring(0x98b7fd, [0, 0, 0], 6.97, .15, 32);
      });
    });
  }
  if (feature === 2) m.local([-3.89 * side, 8.16, 3.18], [0, 0, 0], () => m.move(2.89, () => {
    m.pillow(0xe0d9d4, [0, 0, 0], [1.97, 1.97, 1.97]);
    for (const x of [-1, 1]) m.pillow(0xa293ab, [x * .84, x * .74, 1.55], [.46, .48, .14]);
  }));
  for (let i = 0; i < 3; i++) {
    const x = (m.random() - .64) * 12 * side;
    m.local([x, 1.38 + m.random() * 11, 4.16 + i * .69], [0, 0, 0], () => {
      m.move(.17 * side, () => m.vessel(lamplit(0xecc587), [0, 0, 0], [[-.22, 0], [0, .63], [.22, 0]], 10,
        (a, r, y, j) => [Math.cos(a) * r * (j % 2 ? .5 : 1), Math.sin(a) * r * (j % 2 ? .5 : 1), -y]));
    });
  }
};
