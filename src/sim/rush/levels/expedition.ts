import { clamp } from '../../math.ts'
import type { Move } from '../../types.ts'
import { change, fail, puzzleRules, score, toward, type Puzzle } from './puzzle.ts'

export const inland = (p: Puzzle, steps = 1) => p.origin - p.side * steps

/** Rock the egg across its nest, then back. The middle nest is wider. */
export const nestEdge = (p: Puzzle, stage: number) => inland(p,stage===2 ? 2 : 1)
export const rex = puzzleRules({
  pose: 'nest', start: 'wobbleEgg', early: .8,
  ask(s,p) {
    return p.beat >= 2 ? null : toward(s.rush.path,p.beat ? p.origin : nestEdge(p,s.boss!.stage))
  },
  play(s,p,dt,events) {
    const reach = Math.abs(nestEdge(p,s.boss!.stage)-p.origin)
    if (p.beat===2) {
      if (p.elapsed>.64) score(s,events,'hatch')
      return
    }
    const tilt = (p.origin - s.rush.path) * p.side
    if (tilt<0 || tilt>reach || p.gesture==='down') return fail(s,events)
    p.fill += (tilt/reach-p.fill)*Math.min(1,dt*14)
    if (!p.beat && tilt===reach) change(s,events,'tipEgg')
    else if (p.beat && !tilt) change(s,events,'crackShell')
  },
})

/** The ship runs aground if its anchor catches. Haul it up, carry it
 * out to sea, then lower it into the foam. */
export const anchorage = (p: Puzzle, stage: number) => p.origin + p.side*(stage===2 ? -1 : 1)
export const crab = puzzleRules({
  pose:'weigh', start:'seabed', early:.88,
  ask(s,p) {
    if (p.beat===2) return null
    return p.beat ? toward(s.rush.path,anchorage(p,s.boss!.stage)) ?? 'down' : 'up'
  },
  play(s,p,dt,events) {
    if (!p.beat) {
      if (s.rush.path!==p.origin || p.gesture==='down') return fail(s,events)
      if (s.rush.up>.72) change(s,events,'hoist')
    } else if (p.beat===1 && p.gesture==='down') {
      if (s.rush.path!==anchorage(p,s.boss!.stage)) return fail(s,events)
      change(s,events,'lowerAnchor')
    } else if (p.beat===2 && p.elapsed>.6) score(s,events,'moor')
  },
})

/** Wind a bandage onto the spool by crossing strips of linen.
 * Duck to fasten the end under the spool. */
export const linenEnd = (p: Puzzle, stage: number) => inland(p,stage===2 ? 2 : 1)
export const mummy = puzzleRules({
  pose:'linen', start:'turnSpool', early:.8,
  ask(s,p) {
    if (p.beat===2) return null
    return toward(s.rush.path,p.beat ? p.origin : linenEnd(p,s.boss!.stage)) ?? (p.beat ? 'down' : null)
  },
  play(s,p,dt,events) {
    if (p.beat===2) {
      if (p.elapsed>.56) score(s,events,'unwrap')
      return
    }
    const end = linenEnd(p,s.boss!.stage)
    const roll = (s.rush.path-p.origin)/(end-p.origin)
    if (roll<0 || roll>1 || p.gesture==='up') return fail(s,events)
    if (!p.beat && roll===1) change(s,events,'loopLinen')
    p.fill += ((p.beat ? 1-roll*.5 : roll*.5)-p.fill)*Math.min(1,dt*9)
    if (p.gesture==='down') {
      if (!p.beat || roll!==0) return fail(s,events)
      change(s,events,'tuck')
    }
  },
})

/** A slide squashes the gumdrop. Its spring stays latched until a leap
 * sends the monkey up the stack. */
export const gummy = puzzleRules({
  pose:'gumdrop', start:'jelly', early:.9,
  ask(s,p) {
    if (p.beat>=2) return null
    return p.beat ? 'up' : s.rush.move==='slide' ? null : 'down'
  },
  play(s,p,dt,events) {
    if (p.beat===2) {
      if (p.elapsed>.79) score(s,events,'popCandy')
      return
    }
    if (s.rush.path!==p.origin || !p.beat && p.gesture==='up') return fail(s,events)
    if (!p.beat) {
      p.fill = clamp(p.fill+(s.rush.move==='slide'? 1 : -1)*dt/.32,0,1)
      if (p.fill===1) change(s,events,'squash')
    } else if (p.gesture==='up') change(s,events,'spring')
  },
})
gummy.lift = s => {
  const f = s.rush.foe!, p = f.puzzle!
  return f.ride>=0 && p.beat===2 ? (1+s.boss!.stage*.42)*Math.sin(Math.PI*Math.min(1,p.elapsed/.79)) : 0
}

/** A cloud follows until a grounded rod draws it. Step clear of the
 * charged patch to let it strike. */
export const rod = (p: Puzzle, stage: number) => stage===2 ? p.origin+p.side : inland(p)
export const gorilla = puzzleRules({
  pose:'raincloud', start:'static', early:.8,
  ask(s,p) {
    if (p.beat===2) return null
    if (p.beat) return toward(s.rush.path,p.origin)
    return toward(s.rush.path,rod(p,s.boss!.stage)) ?? 'down'
  },
  play(s,p,dt,events) {
    const path = s.rush.path
    if (!p.beat && p.gesture==='down') {
      if (path!==rod(p,s.boss!.stage)) return fail(s,events)
      change(s,events,'ground')
    } else if (p.beat===1 && path===p.origin) change(s,events,'thunder')
    else if (p.beat===2 && p.elapsed>.66) score(s,events,'rainbow')
  },
})

/** The electromagnet has two poles. Change its sign before drawing
 * a loose gear onto the matching axle. */
const polarity = (stage: number) => stage===2 ? 'down' : 'up'
export const axle = (p: Puzzle, stage: number) => inland(p,stage===3 ? 2 : 1)
export const bot = puzzleRules({
  pose:'axle', start:'idleGear', early:.9,
  ask(s,p) {
    if (p.beat===2) return null
    return p.beat ? toward(s.rush.path,axle(p,s.boss!.stage)) : polarity(s.boss!.stage)
  },
  play(s,p,dt,events) {
    const stage = s.boss!.stage
    if (!p.beat && p.gesture) {
      if (p.gesture!==polarity(stage)) return fail(s,events)
      change(s,events,'magnetise')
    } else if (p.beat===1) {
      if (p.gesture==='up' || p.gesture==='down') return fail(s,events)
      p.fill = clamp(p.fill+(s.rush.path===axle(p,stage) ? 1 : -2)*dt/.36,0,1)
      if (p.fill===1) change(s,events,'meshGear')
    } else if (p.beat===2 && p.elapsed>.46) score(s,events,'windUp')
  },
})

/** Swing the lantern to follow the little ghost. Each sweep shrinks it. */
export const ghost = puzzleRules({
  pose:'haunt', start:'shutter', early:.86,
  ask(s,p) {
    return p.beat>=s.boss!.stage+1 ? null : p.beat%2 ? 'up' : 'down'
  },
  play(s,p,dt,events) {
    if (p.beat>=s.boss!.stage+1) {
      if (p.elapsed>.54) score(s,events,'unmask')
      return
    }
    if (s.rush.path!==p.origin) return fail(s,events)
    if (!p.gesture) return
    const high = p.beat%2
    if (p.gesture!==(high ? 'up' : 'down')) return fail(s,events)
    change(s,events,high ? 'raiseLight' : 'lightWick')
  },
})

/** A pearl in a clam. Dive to free it, then guide the bubble across
 * to the mouth of the trumpet. Its buoyancy does the rest. */
export const trumpet = (p: Puzzle, stage: number) => inland(p,stage===2 ? 2 : 1)
export const squid = puzzleRules({
  pose:'clam', start:'pearl', early:.94,
  ask(s,p) {
    if (p.beat===2) return null
    return p.beat ? toward(s.rush.path,trumpet(p,s.boss!.stage)) : 'down'
  },
  play(s,p,dt,events) {
    // A swipe already moves the monkey from his current height. Begin
    // the gentle rise after the dive, then settle before leaving the toy.
    if (p.beat && s.rush.move==='swing') {
      p.fill = clamp(p.fill + (p.beat===2 && p.elapsed>.54 ? -dt/.3 : dt/.42),0,1)
    } else p.fill = 0
    if (!p.beat) {
      if (s.rush.path!==p.origin || p.gesture==='up') return fail(s,events)
      if (s.rush.up<-.5) change(s,events,'buoyant')
    } else if (p.beat===1) {
      if (p.gesture==='down') return fail(s,events)
      if (s.rush.path===trumpet(p,s.boss!.stage)) change(s,events,'playHorn')
    } else if (p.elapsed>.86) score(s,events,'bubbles')
  },
})
squid.lift = s => {
  const f = s.rush.foe!, p = f.puzzle!
  return f.ride>=0 && s.rush.move==='swing' ? p.fill * 1.18 : 0
}

/** A pull-back racer. Build charge behind the pace car, pull out to
 * pass on the clear side, and cross the finish in front of it. */
export const passLane = (p: Puzzle, stage: number) => stage===2 ? p.origin+p.side : inland(p)
export const racer = puzzleRules({
  pose:'grid', start:'slipstream', early:.92,
  ask(s,p) {
    if (!p.beat) return s.rush.move==='slide' ? null : 'down'
    if (p.beat===3) return null
    return toward(s.rush.path,p.beat===1 ? passLane(p,s.boss!.stage) : p.origin)
  },
  play(s,p,dt,events) {
    switch(p.beat) {
      case 0:
        if (s.rush.path!==p.origin || p.gesture==='up') return fail(s,events)
        if (s.rush.move==='slide') p.fill = Math.min(1,p.fill+dt/.31)
        if (p.fill===1) change(s,events,'rev')
        break
      case 1:
        if (s.rush.path===passLane(p,s.boss!.stage)) change(s,events,'overtake')
        break
      case 2:
        if (s.rush.path===p.origin) change(s,events,'finishLine')
        break
      case 3:
        if (p.elapsed>.5) score(s,events,'photoFinish')
    }
  },
})

/** In the night sky gravity points at the moon. Change gravity to catch
 * the fallen star, thread the arch and restore gravity to let it fly. */
export const moonSide = (p: Puzzle, stage: number) => stage===3 ? p.origin+p.side : inland(p)
const moonPull = (stage: number, flip: boolean): Move => (stage===2)!==flip ? 'down' : 'up'
export const dream = puzzleRules({
  pose:'nightfall', start:'orbit', early:.93,
  ask(s,p) {
    if (p.beat===2) return null
    if (!p.beat) return moonPull(s.boss!.stage,false)
    return toward(s.rush.path,moonSide(p,s.boss!.stage)) ?? moonPull(s.boss!.stage,true)
  },
  play(s,p,dt,events) {
    const stage = s.boss!.stage
    if (p.beat===1 && s.rush.move==='swing') p.fill = Math.min(1,p.fill + dt/.48)
    if (p.beat===2) {
      if (p.elapsed>.83) score(s,events,'sunrise')
    } else if (!p.beat && p.gesture) {
      if (p.gesture!==moonPull(stage,false)) return fail(s,events)
      change(s,events,'reverse')
    } else if (p.beat===1 && (p.gesture==='up' || p.gesture==='down')) {
      if (s.rush.path!==moonSide(p,stage) || p.gesture!==moonPull(stage,true)) return fail(s,events)
      change(s,events,'shootingStar')
    }
  },
})
dream.lift = s => {
  const f = s.rush.foe!, p = f.puzzle!
  return f.ride>=0 && p.beat===1 && s.rush.move==='swing' ? (s.boss!.stage===2 ? -.62 : 1.32)*p.fill : 0
}
