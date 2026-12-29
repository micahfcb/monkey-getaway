import { Group, Mesh, type PerspectiveCamera } from "three";
import { bendOf } from "../../sim/rush/shape.ts";
import { PATHS } from "../../sim/rush/tuning.ts";
import type { Chapter } from "../../sim/rush/chapters.ts";
import type { Level } from "../../sim/types.ts";
import { throwsShade, type Kit } from "../kit.ts";
import { random } from "../random.ts";
import { type Build, Loom } from "./loom.ts";
import { clockwork, fair, garden } from "./day.ts";
import { bakery, bandstand, grotto, railway } from "./evening.ts";
import { skyline } from "./horizon.ts";
import { dome, track, upholstery } from "./cloth.ts";

const scenes: Record<Chapter, [Build, cord: number, binding: number]> = {
  bloom: [garden, 0x507b42, 0xc9de7f],
  silk: [clockwork, 0x88584b, 0xedb44f],
  lantern: [fair, 0x973d60, 0xffcc85],
  ember: [bakery, 0xba7150, 0xffe9c3],
  honey: [bandstand, 0x623648, 0xefbd64],
  frost: [grotto, 0x7595ce, 0xc9fafa],
  comet: [railway, 0x635486, 0x8ed8ff],
};

export async function createChapter(chapter: Chapter, level: Level, kit: Pick<Kit, "quality" | "reducedMotion">, breathe: () => Promise<void>) {
  const [build, cord, binding] = scenes[chapter], stage = level.boss ? 5 : Number(level.id.slice(-1));
  const root = new Group(), animate = { value: 0 }, end = level.goal.z;
  root.name = chapter;
  const m = new Loom(chapter, stage, kit.quality === "high", random(level.seed + stage * 723));
  // Change the spacing, the order of the landmarks and the side that gets the
  // grand view first. The approach to the boss has pairs facing one another.
  const gap = [16, 18, 15, 17, 16][stage - 1];
  const first = stage % 2 ? 1 : -1;
  // The first course introduces each pair of landmarks. The next two linger
  // at one workshop and then the other. The last mixes both on the same bend.
  const sequence = [
    [1, 0, 1, 0], [2, 1, 0, 2, 1], [3, 0, 3, 1, 3], [2, 3, 1, 0, 3, 2],
    [0, 3, 1, 2],
  ][stage - 1];
  for (let i = 0; ; i++) {
    const z = (i - 4) * gap;
    if (z > end + 72) break;
    for (const side of [first, -first]) {
      const at = z + (level.boss || side === first ? 0 : gap * .48);
      m.row(at);
      const feature = sequence[(i + (level.boss || side === first ? 0 : 1)) % sequence.length];
      const x = bendOf(at) + side * (13.63 + .65 * Math.sin(i * 1.6));
      m.local([x, 0, -at], [0, 0, 0], () => build(m, side, feature));
    }
    if (i % 8 === 7) await breathe();
  }
  const scenery = m.finish(), props = new Mesh(scenery.geometry, upholstery(animate));
  props.name = "scenery";
  throwsShade(props);
  // The vines are tied to the same support on each row, including at a bend.
  const ties = new Loom(chapter, stage, false, random(level.seed));
  for (let z = -PATHS.row * 2; z <= end; z += PATHS.row) {
    ties.row(z);
    ties.local([bendOf(z), PATHS.top + .2, -z], [0, 0, 0], () => {
      // Two lengths of yarn gently bow under the load of each row.
      for (let j = -4; j < 4; j++) {
        const a = j * PATHS.wide, b = (j + 1) * PATHS.wide;
        ties.rod(cord, [a, 1.3 + .22 * j * j, 0], [b, 1.3 + .22 * (j + 1) ** 2, 0], .084);
      }
      for (let i = -2; i <= 2; i++) {
        const x = i * PATHS.wide;
        ties.rod(cord, [x, 0, 0], [x, 1.34 + .22 * i * i, 0], .065);
        ties.rod(binding, [x, -.19, 0], [x, .11, 0], .176, .11, 7);
      }
    });
  }
  const support = ties.finish(), beams = new Mesh(support.geometry, props.material);
  beams.name = "supports";
  const sky = dome(chapter), way = track(chapter, end, kit.quality !== "low", animate);
  const far = skyline(chapter, stage);
  const landmark = far ? new Mesh(far, upholstery(animate, true)) : null;
  if (landmark) root.add(landmark);
  root.add(sky, way, props, beams);
  return {
    root,
    frame(time: number, camera: PerspectiveCamera) {
      if (!kit.reducedMotion) animate.value = time;
      sky.position.copy(camera.position);
      if (landmark) landmark.position.copy(camera.position);
      scenery.frame(camera);
      support.frame(camera);
    },
    dispose() {
      landmark?.geometry.dispose();
      landmark?.material.dispose();
      for (const o of [sky, way, props, beams]) o.geometry.dispose();
      for (const o of [sky, way, props]) o.material.dispose();
    },
  };
}
