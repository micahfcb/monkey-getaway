import { BufferAttribute, BufferGeometry } from "three";
import type { Chapter } from "../../sim/rush/chapters.ts";

/** Tiny stitched charms. The front and back meet along the silhouette. Like
 * the cord these use a packed toy vertex, so they move and draw with it. */
export function charm(chapter: Exclude<Chapter, "bloom">, y: number, side: number, fine: boolean) {
  const positions: number[] = [], faces: number[] = [], roles: number[] = [];
  const x = .104 * side;
  function bead(width: number, height: number, count: number, shape: number, role: number, dx = 0, dy = 0) {
    const base = positions.length / 3;
    for (let i = 0; i < count; i++) {
      const a = Math.PI / 2 + i * Math.PI * 2 / count, r = i % 2 === 0 ? 1 : shape;
      positions.push(x + dx + width * Math.cos(a) * r, -y + dy + height * Math.sin(a) * r, .073);
      const next = base + (i + 1) % count;
      faces.push(base + count, base + i, next, base + count + 1, next, base + i);
    }
    positions.push(x + dx, -y + dy, role > .42 ? .275 : .19, x + dx, -y + dy, -.05);
    for (let i = 0; i < count + 2; i++) roles.push(x, -y, .073, role);
  }
  switch (chapter) {
    case "silk":
      bead(.224, .224, 16, .73, .4);
      if (fine) bead(.087, .087, 8, 1, .45);
      break;
    case "lantern":
      bead(.163, .215, 10, 1, .4);
      bead(.093, .115, 4, 1, .45, 0, -.231);
      break;
    case "ember":
      bead(.203, .203, 12, .7, .4);
      if (fine) bead(.104, .104, 6, 1, .45);
      break;
    case "honey":
      bead(.168, .127, 8, 1, .4, .07 * side, -.09);
      bead(.074, .247, 6, 1, .4, .195 * side, .096);
      break;
    case "frost": bead(.171, .269, 4, 1, .4); break;
    case "dino":
      bead(.168, .21, 10, 1, .4);
      if (fine) bead(.058, .07, 6, 1, .45, .061, .062);
      break;
    case "pirate":
      bead(.179, .179, 10, 1, .4);
      if (fine) bead(.068, .089, 4, 1, .45);
      break;
    case "egypt":
      bead(.187, .229, 4, 1, .4);
      bead(.141, .07, 6, 1, .45);
      break;
    case "candy":
      bead(.15, .15, 8, 1, .4);
      for (const d of [-1, 1]) bead(.11, .092, 4, 1, .4, .188 * d);
      break;
    case "storm":
      bead(.13, .165, 4, 1, .4, .042, .098);
      bead(.13, .165, 4, 1, .4, -.042, -.098);
      break;
    case "robot":
      bead(.192, .192, 6, 1, .4);
      bead(.08, .08, 6, 1, .45);
      break;
    case "ghost":
      bead(.11, .194, 8, 1, .4);
      if (fine) bead(.086, .099, 4, 1, .45, 0, .182);
      break;
    case "whale":
      bead(.194, .116, 8, 1, .4);
      bead(.108, .135, 4, 1, .4, .187 * side);
      break;
    case "turbo":
      for (const d of [-1, 1]) bead(.148, .134, 4, 1, .4, d * .122, d * .09);
      break;
    case "dream": bead(.216, .271, 8, .46, .4); break;
    case "comet": bead(.237, .237, 10, .54, .4); break;
  }
  const mesh = new BufferGeometry(), n = positions.length / 3;
  mesh.setAttribute("position", new BufferAttribute(Float32Array.from(positions), 3));
  mesh.setIndex(faces);
  mesh.computeVertexNormals();
  const plain = mesh.attributes.normal, packed = new BufferAttribute(new Int8Array(n * 4), 4, true);
  const flag = new BufferAttribute(new Uint8Array(n * 4), 4, true);
  for (let i = 0; i < n; i++) {
    packed.setXYZ(i, plain.getX(i), plain.getY(i), plain.getZ(i));
    flag.setW(i, 3 / 8);
  }
  mesh.setAttribute("normal", packed);
  mesh.setAttribute("uv", new BufferAttribute(new Float32Array(n * 2), 2));
  mesh.setAttribute("aFlag", flag);
  mesh.setAttribute("aRole", new BufferAttribute(Float32Array.from(roles), 4));
  return mesh;
}
