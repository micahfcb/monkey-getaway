import type { Chapter } from "../../sim/rush/chapters.ts";
import { random } from "../random.ts";
import { lamplit, Loom } from "./loom.ts";
import { cloud } from "./works.ts";
import { fish, star } from "./beyond.ts";

const tau = Math.PI * 2, butter = lamplit(0xffc85f);

/** A distant layer, seen through the supports. It stays with the sky, so it
 * never rushes into the play area. Star Rail already has the planet. */
export function skyline(chapter: Chapter, stage: number) {
  if (chapter === "comet") return null;
  const m = new Loom(chapter, stage, false, random(331 + stage));
  const left = stage % 2 === 0 ? -1 : 1;
  switch (chapter) {
    case "bloom":
      m.local([left * 18, 10, -78], [0, 0, stage * .2], () => {
        m.pillow(butter, [0, 0, 0], [5.7, 5.7, 4]);
        for (let i = 0; i < 10; i++) {
          m.local([0, 0, 0], [0, 0, tau * i / 10], () =>
            m.pillow(0xffb339, [0, 7, 0], [.81, 1.64, .8], -.35));
        }
      });
      for (const s of [-1, 1]) {
        m.local([s * 29, s === left ? 4 : 9, -74], [0, 0, 0], () => {
          for (let i = -2; i <= 2; i++)
            m.pillow(0xfffff9, [i * 6, 0, m.random() * 3], [8, i ? 3 + 2 * m.random() : 6, 4]);
        });
      }
      break;
    case "silk":
      // Light through the spokes of a rose window.
      m.local([0, 16, -78], [0, 0, 0], () => {
        m.local([0, 0, 0], [Math.PI / 2, 0, 0], () => m.pad(lamplit(0xffc78b), [0, 0, 0], 15, 1, 32));
        m.ring(0x642f55, [0, 0, 1], 15, 2.5, 36);
        m.ring(0x974a53, [0, 0, 1], 7.54, .98);
        for (let i = 0; i < 12; i++) {
          const a = tau * i / 12;
          m.rod(0x713550, [0, 0, 1], [15 * Math.cos(a), 15 * Math.sin(a), 1], .61);
        }
      });
      break;
    case "lantern":
      for (let i = 0; i < 21; i++) {
        const x = (i - 10) * 4.62, h = 5.3 + m.random() * 14;
        m.local([x, h, -70 - 20 * m.random()], [0, 0, .26 * m.random() - .13], () => {
          const color = lamplit(i % 3 === 1 ? 0xe65a5c : i % 3 ? 0xef8353 : 0xffce62);
          m.vessel(color, [0, 0, 0], [[-2, 1.15], [-1.5, 1.4], [1.48, 1.7], [2, 1.2], [2, 0]], 8);
          m.rod(0xb45460, [0, -2.36, 0], [0, -1.91, 0], 1.19);
          m.pillow(butter, [0, -2.27, 0], [.61, .58, .58]);
        });
      }
      break;
    case "ember":
      // A row of gingerbread shop fronts, iced right down to their windows.
      for (let i = -2; i <= 2; i++) {
        m.local([i * 17, 0, -76 - m.random() * 10], [0, 0, 0], () => {
          const h = 13 + 4 * Math.sin(stage + i);
          m.block(0xa7503c, [0, 0, 0], [16.8, h * 2, 10]);
          for (const s of [-1, 1]) {
            m.rod(0xfdd7b1, [0, h + 7, 6], [s * 10, h - .6, 6], 1.31);
            m.block(lamplit(0xff9736), [s * 3.35, h - 4.8, 5], [4, 6.57, 1.86]);
            m.rod(0x8a4250, [s * 3.35, h - 8.2, 6], [s * 3.35, h - 1.4, 6], .32);
          }
        });
      }
      break;
    case "honey":
      // Layered scallops of velvet above the stage.
      for (let i = -2; i <= 2; i++) {
        m.pillow(0x84285c, [i * 14, 18, -84], [11, 10, 4]);
        m.pillow(0xe9944b, [i * 14, 19.5, -81], [11, 10, 4]);
        m.pillow(0xb52f57, [i * 14, 20.62, -80], [11, 10, 4]);
      }
      for (let i = -4; i <= 4; i++) m.pillow(butter, [i * 7, 7.24 - 1.5 * Math.cos(i * 3.14), -74], [.85, .85, .85]);
      break;
    case "dino":
      // The crater peeks through a gap in a line of green foothills.
      m.local([left * 18, -4, -81], [0, 0, 0], () => {
        m.vessel(0x805356, [0, 0, 0], [[-9, 26], [7, 12], [15.34, 7.32], [16.4, 7.53, butter], [16.49, 0]], 15);
        for (let j = 0; j < 4; ++j) m.pillow(0xffebcc, [j * 3.61, 19.43 + j * 2.54, 0], [3.4 + j, 3.47, 4]);
      });
      for (let j = -3; j <= 3; ++j)
        m.pillow(j % 2 ? 0x5ea476 : 0x2a887c, [j * 14, -3, -65 - m.random() * 8], [12, 6 + m.random() * 6, 9]);
      break;
    case "pirate":
      m.pillow(butter, [-left * 21, 9, -85], [7.39, 7.39, 6]);
      for (const d of [-1, 1]) {
        m.pillow(0xe3af6a, [d * 28, -6, -82], [20, 7.91, 10]);
        for (let j = 0; j < 3; j++) m.pillow(0x2e856f, [d * 28 + j * 6, 0, -84], [7, 4 + 5 * m.random(), 6]);
      }
      m.local([left * 16, 0, -79], [0, 0, 0], () => {
        m.vessel(0xe25942, [0, 0, 0], [[-3, 5], [4, 4], [4.05, 4, 0xffeac6], [8, 3.6, 0xffeac6], [8.04, 3.6], [12, 3.28]], 12);
        m.pad(butter, [0, 13, 0], 3.51, 3);
        m.rod(0x614368, [0, 14.52, 0], [0, 17.71, 0], 4.5, .13, 12);
      });
      break;
    case "egypt":
      m.pillow(butter, [-left * 12, 12, -92], [7, 7, 5]);
      for (let j = -1; j <= 1; ++j) {
        const h = j === 1 ? 25 : j ? 20 : 15;
        m.vessel(0xe7964f, [left * (j * 24 - 6), -8, -81 + j * j * 6], [[0, h * 1.25], [h * .78, h * .27], [h, 0, butter]], 4,
          (a, r, y) => [r * Math.cos(a + .41), y, r * Math.sin(a + .41)]);
      }
      break;
    case "candy":
      for (let j = -3; j <= 3; ++j) {
        const h = (3 - Math.abs(j)) * 2.95 + 2 + m.random() * 4;
        m.local([j * 11, 0, -77 + 1.4 * j * j], [0, 0, 0], () => {
          m.pad(j % 2 ? 0x5bc6b8 : 0xffbece, [0, 0, 0], 5.6, h * 2);
          m.rod(0xcb528b, [0, h, 0], [0, h + 7.89, 0], 6.8, .42, 12);
          m.pillow(0xf25a6d, [0, h + 7.52, 0], [1.79, 1.79, 1.79]);
          m.pillow(butter, [0, h - 3.4, 5.32], [1.9, 2.9, .88]);
        });
      }
      break;
    case "storm":
      for (let j = -3; j <= 3; j++)
        m.local([j * 15, 14 + Math.cos(j + stage) * 4, -82], [0, 0, 0], () => cloud(m, j % 2 ? 0x727fc3 : 0x8885c6), [2.65, 2.7, 2.84]);
      for (const d of [-1, 1]) {
        const x = d * 19;
        m.rod(butter, [x, 14, -78], [x - 4, 5, -78], 1.71, .77);
        m.rod(butter, [x - 4, 5, -78], [x + 1, 6, -78], .83);
        m.rod(butter, [x + 1, 6, -78], [x - 3, -2, -78], .96, .16);
      }
      break;
    case "robot":
      for (let j = -4; j <= 4; ++j) {
        const h = 4 + 10 * m.random();
        m.block(0x315074, [j * 8, 0, -79], [7.82, h * 2, 10]);
        m.pad(0xd48251, [j * 8, h + 1.13, -79], 2.8, 7);
        m.pad(lamplit(0x68e4cb), [j * 8, h + 3.14, -79], 2.97, .94);
        for (let k = 0; k < 3; ++k) m.block(0x70bcd7, [j * 8, h - 2 - k * 2.52, -74], [5.44, 1.16, .52]);
      }
      break;
    case "ghost":
      m.pillow(lamplit(0xffd99e), [left * 13, 9.57, -88], [8.78, 8.78, 6]);
      for (const s of [-1, 1]) for (let j = 0; j < 3; j++) {
        const h = 11 - j * 3.42;
        m.block(0x3b285f, [s * (29 - j * 9), 0, -73], [9.6, h * 2, 10]);
        m.rod(0x6e316e, [s * (29 - j * 9), h, -73], [s * (31 - j * 9), h + 11, -73], 7, .23, 8);
        m.pillow(butter, [s * (29 - j * 9), h - 3.72, -68], [1.52, 2.58, 1.39]);
      }
      break;
    case "whale":
      for (let j = -4; j <= 4; ++j) {
        const h = m.random() * 11;
        m.pad(0x2467a4, [j * 8, -5, -77], 3.92, 2 * h + 6);
        m.pillow(0x49c8c6, [j * 8, h - 2, -77], [4.37, 3.83, 4.37]);
      }
      for (let j = 0; j < 6; j++) m.local([left * (j * 7 - 22), 13 + 3 * Math.cos(j), -72], [0, 0, -.17], () =>
        m.move(2.78, () => fish(m, 0x56b9c5, left)), [2, 2, 2]);
      break;
    case "turbo":
      // A loop in the elevated track and a flight of banners.
      m.ring(0xd8584a, [left * 16, 4, -77], 12.48, 1.92, 30);
      m.ring(0xffbf69, [left * 16, 4, -75.3], 12.48, .51, 30);
      m.block(0x99557d, [0, -5, -78], [76, 7, 6]);
      for (let j = -3; j <= 3; j++) {
        const x = j * 11, y = 5.42 + 2.7 * Math.sin(stage + j);
        m.rod(0x3f5d79, [x, -3, -69], [x, y + 2, -69], .32);
        m.block(j % 2 ? 0xd95b44 : 0x68bcca, [x + 3.29, y, -69], [6.65, 3.73, .38]);
      }
      break;
    case "dream":
      m.local([left * 12, 9, -78], [0, 0, -.28], () => {
        m.ring(0xa477d7, [0, 0, 0], 10.49, .65, 31);
        m.move(-.09, () => star(m, butter));
      }, [1.43, 1.43, 1.43]);
      for (let j = -3; j <= 3; j++) m.local([j * 14, Math.sin(j + stage) * 4, -72], [0, 0, 0], () =>
        cloud(m, 0xbd8ddb), [2, 1.74, 2]);
      break;
    case "frost":
      for (let i = -5; i <= 5; i++) {
        const h = m.random() * 12, r = 6 + m.random() * 3;
        m.vessel(i % 2 ? 0x8886d9 : 0x77d8df, [i * 6, -11, -73 - m.random() * 14],
          [[0, r], [13 + h, r], [19 + h, .16, 0xeefaff]], 6);
      }
      break;
  }
  return m.finish().geometry;
}
