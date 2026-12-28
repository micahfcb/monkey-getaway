/** The camera on every vine: the next vine is in the picture, and no house or cliff fills it. A new level fails here before a child sees it. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { covers, at, see } from '../src/scene/view/lens.ts'
import { createShots } from '../src/scene/view/plan.ts'
import { stand } from '../src/scene/view/shot.ts'
import { ALL_LEVELS } from '../src/sim/index.ts'

for (const level of ALL_LEVELS) test(`the view on ${level.id}`, () => {
  const shots = createShots(level)
  for (const from of level.vines) for (const id of from.next) {
    const to = level.vines[id]
    if (from.base !== undefined || from.small || to.small) continue
    const { x, y, z } = from.anchor, { yaw, side, room } = shots.plan(from, to).base
    for (const pull of [0, 0.95]) {
      stand({ x, y: y - from.length - 0.75, z }, yaw, side, room, pull, 50, 1.6)
      see(to.anchor.x, to.anchor.y - to.length, to.anchor.z)
      assert.ok(at.deep > 2 && Math.abs(at.x) < 0.9, `vine ${id} from ${from.id}: ${at.x.toFixed(2)}`)
      for (const b of level.blockers) if (Math.hypot(b.pos.x - x, b.pos.z - z) < 26) assert.ok(covers(b) < 0.32, `${b.kind} fills ${covers(b).toFixed(2)} on ${from.id}>${id}`)
    }
  }
})
