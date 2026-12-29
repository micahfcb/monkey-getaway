/** Oversized sewn landmarks on the banks. They share the slab and material of the scenery around them. */
import type { Chapter } from "../../sim/rush/chapters.ts";
import { CLOTH, mix, sheet, type Plot, type V3 } from "./plot.ts";

type Site = { x: number; y: number; z: number; side: number };
const STEM: V3 = [0.10, 0.29, 0.17], CORD: V3 = [0.49, 0.32, 0.22], GOLD: V3 = [0.96, 0.46, 0.10];

/** Build a bright shape above the bank line and keep it outside the vines and the waiting toys. */
export function dressEncore(plot: Plot, chapter: Chapter): void {
  const { way, input } = plot;
  const start = Math.max(0, input.vines[0]?.z ?? 0);
  const finish = input.vines.at(-1)?.z ?? start;
  const river = chapter === "silk" || chapter === "frost", gap = river ? 37 : 31;
  for (let z = start + 23, i = 0; z < finish - 8; z += gap, i++) {
    // The cliff is low beside the road. On the other bank it hides the scenery behind it.
    const side = river || i % 2 === 0 ? 1 : -1;
    let x = plot.beside(z, side, 4.4);
    if (!plot.free(x, z, 2.8)) x = plot.beside(z, side, 7.4);
    if (!plot.free(x, z, 2.8) || Math.abs(x - way.middle(z)) > 25) continue;
    const y = Math.max(0.1, plot.ground(x, z));
    LANDMARK[chapter](plot, { x, y, z, side });
  }
}

const LANDMARK: Record<Chapter, (plot: Plot, site: Site) => void> = {
  bloom(plot, { x, y, z, side }) {
    bloom(plot, x, y, z, 6.7, 1.5, [0.85, 0.23, 0.43]);
    bloom(plot, x + side * 1.7, y, z + 2.4, 4.4, 1.1, [0.72, 0.29, 0.62]);
  },
  silk(plot, { x, y, z, side }) {
    const top = Math.max(y + 6.2, 8.8);
    pole(plot, x + side * 1.5, y, z, top + 0.35, [0.23, 0.16, 0.36]);
    const arms: V3[] = [[x - 1.55, top, z], [x, top + 0.15, z], [x + 1.85, top, z]];
    plot.rope(z, 0, arms, [0.79, 0.74, 0.69], 0.09);
    for (let i = 0; i < 3; i++) {
      const dye: V3 = i === 1 ? [0.57, 0.34, 0.91] : [0.21, 0.62, 0.82];
      const length = i === 1 ? 3.65 : 2.6;
      plot.plant(z, 0, (cloth, fine) => sheet(cloth, {
        at: (u, v) => [x + i - 1 + (u - 0.5) * 0.86 + side * v * v, top - v * length,
          z + 0.64 * Math.sin(v * 4.8 + i * 0.6) * v + (u - 0.5) * v * 0.25],
        wide: 0.86, long: length, dye: (u, v) => u < 0.17 || u > 0.83 || v > 0.84 ? [0.76, 0.83, 0.96] : dye,
        cloth: CLOTH.sail, sun: 0.95, sway: (_, v) => v * 0.7, across: [3, 4, 5], along: [5, 7, 9],
      }, fine));
    }
  },
  lantern(plot, { x, y, z, side }) {
    const top = y + 7.1, left = x - 1.9, right = x + 1.9;
    pole(plot, x + side * 1.65, y, z, top + 0.1, [0.28, 0.14, 0.18]);
    plot.rope(z, 0, [[left, top, z], [x, top - 0.26, z], [right, top - 0.4, z]], CORD, 0.11);
    for (let i = 0; i < 3; i++) {
      const cx = x + (i - 1) * 1.45, cy = top - (i === 1 ? 1.55 : 1.08);
      const dye: V3 = i === 1 ? [1, 0.58, 0.21] : [0.91, 0.34, 0.25];
      plot.rope(z, 0, [[cx, top - 0.15, z], [cx, cy - 0.85, z]], CORD, 0.044);
      plot.stone(z, 0, { at: [cx, cy, z], size: [0.53, 0.69, 0.53], dye, lamp: true, square: 3.5 });
      plot.puff(z, 0, { at: [cx, cy - 0.76, z], size: [0.19, 0.17, 0.18], dye: GOLD, balls: 1, sway: 0.3 });
    }
    plot.stone(z, 0, { at: [x + side * 1.63, y + 0.4, z], size: [1.25, 0.72, 0.95], dye: [0.23, 0.20, 0.34] });
  },
  ember(plot, { x, y, z, side }) {
    const soot: V3 = [0.19, 0.075, 0.105];
    for (let i = 0; i < 3; i++) {
      const cx = x + (i - 1) * 1.45, cz = z + i * 0.6;
      const h = i === 1 ? 8.7 : 5.3;
      plot.stone(z, 0, { at: [cx, y + h * 0.44, cz], size: [0.85, h * 0.53, 0.79], dye: soot, ember: true, square: 3.9 });
      const fire: V3 = [1, 0.30 + i * 0.07, 0.055];
      plot.stone(z, 0, { at: [cx + side * 0.2, y + h, cz], size: [0.46, 0.83, 0.44], dye: fire, lamp: true });
    }
  },
  honey(plot, { x, y, z }) {
    const top = y + 6.45;
    pole(plot, x, y, z + 0.25, top + 0.9, CORD);
    cell(plot, x, top, z, 1.35);
    cell(plot, x - 1.68, top - 1.3, z + 0.15, 1.13);
    cell(plot, x + 1.68, top - 1.3, z + 0.15, 1.13);
    cell(plot, x, top - 2.6, z + 0.3, 1.17);
  },
  frost(plot, { x, y, z, side }) {
    const top = Math.max(y + 6.1, 8.2);
    const ice: V3 = [0.27, 0.61, 0.78], wool: V3 = [0.65, 0.84, 0.93];
    for (let i = 0; i < 3; i++) {
      const h = top - (i === 1 ? 0 : 2.1), cx = x + (i - 1) * 1.3, cz = z + i * side * 0.55;
      plot.stone(z, 0, { at: [cx, mix(y, h, 0.5), cz], size: [0.73, (h - y) * 0.53, 0.66], dye: ice, square: 5.5 });
      plot.puff(z, 0, { at: [cx, h - 0.12, cz], size: [0.89, 0.43, 0.9], dye: wool, low: [0.32, 0.53, 0.71], balls: 2, wool: true, sway: 0 });
    }
    plot.puff(z, 0, { at: [x, y + 0.6, z], size: [2.2, 0.76, 1.1], dye: wool, balls: 3, wool: true, sway: 0 });
  },
  comet(plot, { x, y, z, side }) {
    const top = y + 7.45;
    pole(plot, x + side * 1.65, y, z, top - 0.4, [0.22, 0.21, 0.40]);
    plot.rope(z, 0, [[x + side * 1.65, top - 0.4, z], [x + side * 0.8, top + 0.6, z], [x, top + 0.5, z]], [0.42, 0.46, 0.71], 0.11);
    star(plot, x, top, z, 1.48, [0.68, 0.77, 0.99]);
    star(plot, x - side * 1.65, top - 1.7, z + 0.4, 0.76, [0.45, 0.80, 0.94]);
    star(plot, x - side * 2.32, top - 2.8, z + 0.75, 0.48, [0.71, 0.53, 0.94]);
  },
};

function pole(plot: Plot, x: number, y: number, z: number, top: number, dye: V3): void {
  plot.beam(z, 0, { line: [[x, y - 0.35, z], [x - 0.1, mix(y, top, 0.4), z], [x, top, z]], r: (t) => mix(0.19, 0.085, t), dye });
}

function bloom(plot: Plot, x: number, y: number, z: number, h: number, r: number, dye: V3): void {
  const top = y + h;
  pole(plot, x, y, z, top, STEM);
  plot.blade(z, 0, { at: [x, y + h * 0.43, z], yaw: 1.55, rise: 0.8, long: h * 0.34, wide: 0.57, droop: 0.17, dye: STEM });
  plot.puff(z, 0, { at: [x, top, z - 0.23], size: [r * 0.43, r * 0.43, r * 0.28], dye: [0.95, 0.58, 0.18], balls: 1, sun: 1 });
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    plot.puff(z, 0, { at: [x + Math.cos(a) * r * 0.63, top + Math.sin(a) * r * 0.64, z], size: [r * 0.47, r * 0.50, r * 0.22], dye, balls: 1, sway: 0.32, sun: 1 });
  }
}

function cell(plot: Plot, x: number, y: number, z: number, r: number): void {
  const rim: V3[] = Array.from({ length: 7 }, (_, i) => {
    const a = (i % 6) * Math.PI / 3 + Math.PI / 6;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r, z];
  });
  plot.rope(z, 0, rim, GOLD, r * 0.21);
  plot.puff(z, 0, { at: [x, y, z + 0.12], size: [r * 0.68, r * 0.68, r * 0.19], dye: [0.56, 0.24, 0.053], balls: 1, sway: 0 });
}

function star(plot: Plot, x: number, y: number, z: number, radius: number, dye: V3): void {
  plot.plant(z, 0, (cloth, fine) => sheet(cloth, {
    ring: true, wide: radius * 6, long: radius * 2, across: [20, 20, 20], along: [5, 7, 9], dye: () => dye, cloth: CLOTH.sail,
    at(u, v) {
      const a = (u * 2 - 0.5) * Math.PI, p = Math.sin(v * Math.PI);
      const r = radius * p * (0.57 + 0.43 * Math.abs(2 * (u * 5 - Math.floor(u * 5)) - 1));
      return [x + Math.cos(a) * r, y + Math.sin(a) * r, z + Math.cos(v * Math.PI) * radius * 0.22];
    },
  }, fine));
}
