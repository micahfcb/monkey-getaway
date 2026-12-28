// Every vine hangs from a tree, and no trunk stands in the way of a jump or a truck.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ALL_LEVELS as LEVELS } from "../src/sim/index.ts";
import { createLand } from "../src/scene/terrain.ts";
import { deckOf } from "../src/scene/things/deck.ts";
import { findHosts, footOf, inRing, isHouse, isMill, onRope, outside } from "../src/scene/things/hosts.ts";

const apart = (p: { x: number; z: number }, a: { x: number; z: number }, b: { x: number; z: number }) => { const ex = b.x - a.x, ez = b.z - a.z, t = Math.min(1, Math.max(0, ((p.x - a.x) * ex + (p.z - a.z) * ez) / (ex * ex + ez * ez))); return Math.hypot(p.x - a.x - ex * t, p.z - a.z - ez * t); };

for (const level of LEVELS) test(`trees of ${level.id}`, () => {
  const land = createLand(level), hosts = findHosts(level, land.height);
  assert.deepEqual(hosts.flatMap((h) => h.branches).length, level.vines.filter((v) => !inRing(level, v.id) && !onRope(v)).length);
  assert.ok(hosts.every((h) => outside(level, h)), "a tree stands in the ring of the beaver, who has trees of his own");
  const byId = new Map(level.vines.map((v) => [v.id, v.anchor])); let wet = 0;
  for (const h of hosts) {
    for (const v of level.vines) for (const n of v.next) assert.ok(apart(h, v.anchor, byId.get(n)!) > 1.6, `a trunk stands between vines ${v.id} and ${n}`);
    for (const d of level.hazards) assert.ok(apart(h, d.from, d.to) > d.radius + 0.6, `a trunk stands in the jump of hazard ${d.id}`);
    for (const b of h.branches) assert.ok(Math.hypot(b.x - h.x, b.z - h.z) < 13.5, "a branch is too long");
    if (land.height(h.x, h.z) < 0) wet++;
  }
  assert.ok(wet <= hosts.length * 0.34, `${wet} of ${hosts.length} trunks stand in the water`);
});

for (const level of LEVELS) test(`blockers and bridges of ${level.id}`, () => {
  const { height } = createLand(level);
  for (const b of level.blockers) { const foot = footOf(b, height); assert.ok(Math.abs(foot.y + foot.tall - height(b.pos.x, b.pos.z) - b.size.y + 0.08) < 1e-9, "its top is not where the rules have it"); assert.ok(foot.tall - b.size.y < 1.5, "it reaches down too far"); }
  // Two houses in a row at a river are one mill with its barn. There is no mill at a pond.
  const houses = level.blockers.filter(isHouse).length; assert.equal(level.blockers.filter((b) => isMill(level, b)).length, level.place === "river" ? houses / 2 : 0);
  for (const bridge of level.bridges ?? []) {
    const deck = deckOf(bridge, height); assert.ok(Math.abs(deck.top(0.5) - bridge.height) < 0.35, `the middle is at ${deck.top(0.5)}`);
    for (const u of [0, 1]) assert.ok(deck.top(u) >= 0.04, "an end lies below the water"); assert.equal(deck.at(bridge.from.x - (bridge.to.x - bridge.from.x), bridge.from.z - (bridge.to.z - bridge.from.z)), null);
  }
  for (const h of level.hazards) if (h.deck) assert.ok(level.bridges?.[h.bridge!], "a jeep crosses a bridge that is not there");
});
