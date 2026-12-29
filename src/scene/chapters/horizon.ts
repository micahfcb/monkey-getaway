import type { Chapter } from "../../sim/rush/chapters.ts";
import { random } from "../random.ts";
import { lamplit, Loom } from "./loom.ts";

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
