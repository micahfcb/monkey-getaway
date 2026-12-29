"""The place of the giant poop: little ones that he throws, puddles of satin, goo on a vine, the cord of the banana strings, and the raft with the cage. Only his fight loads it.
Usage: see bench.py. Writes public/models/world/poop.*  The cage is that of dam.py. src/scene/things/poopden.ts moves the parts.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import sew, dam
from sew import cloth, lump, stitches, leaf
from bench import run
from geo import Geo, TAU, ball, lathe, noise, normals, push, spline, sweep, smoothstep

# Metres of the way that a puddle covers, and its width. The goo hangs around a vine from 0 down to -LONG.
PUDDLE, GOO, CORD = (2.5, 5.7), 2.3, 6.0


def dyes():
    dam.dyes()
    cloth("cocoa", "plush", "#8a5433", deep="#4b2a1a", light="#c98d5c", scale=2); cloth("goo", "wax", "#5d3118", deep="#2c1408", light="#99603a", glass=.10, scale=1.4, vary=.7); cloth("gleam", "wax", "#d8a070", deep="#9a6238", light="#ffe2bc", glass=.4, vary=.4)
    cloth("mud", "canvas", "#5d3118", deep="#2c1408", light="#8a5432", scale=1.4, vary=.7)
    cloth("eye", "wax", "#1c0f0a", vary=.1, glass=.3); cloth("shine", "wax", "#ffffff", vary=.1); cloth("rose", "felt", "#ff8f8c", vary=.3); cloth("ribbon", "satin", "#e2563c", deep="#a03028", light="#ff9a7a")


def coil(n, sides):
    """Two and a half turns and a curled tip, 1 high."""
    t = np.linspace(0, 1, n); a = math.pi + t * 2.5 * TAU; r = np.interp(t, [0, .35, .7, .92, 1], [.24, .20, .11, .03, -.03]); y = np.interp(t, [0, .2, .4, .6, .8, .92, 1], [.17, .21, .38, .52, .69, .86, .93]); w = np.interp(t, [0, .05, .35, .7, .9, 1], [.10, .18, .165, .13, .07, .02])
    return sweep(np.stack([np.sin(a) * r, y, np.cos(a) * r], 1), w, sides)


def mini(b):
    """A little one, quite proud to fly. It looks to +z, 0.75 high."""
    k = .75; g = coil(150, 34).scale(k); b.hi(push(g, noise(g.v, 9, 3) * .008), "cocoa"); b.hi(ball(.24 * k, 30, 20).move(y=.24 * k), "cocoa"); b.hi(ball(.18 * k, 30, 20).move(y=.45 * k), "cocoa")
    for s in (1, -1): b.hi(ball(.074, 26, 18, 1.15).move(.105 * s, .345, .225), "eye"); b.hi(ball(.024, 14, 10).move(.105 * s + .022, .385, .288), "shine"); b.hi(ball(.040, 16, 10, .8).move(.185 * s, .270, .235), "rose")
    b.hi(sweep(spline([(-.055, .262, .285), (0, .235, .300), (.055, .262, .285)], 14), .013, 8), "eye")
    b.lo(lathe([(.17, .0), (.40, .10), (.42, .19), (.32, .33), (.345, .42), (.25, .53), (.255, .63), (.15, .73), (.10, .85), (0, .97)], 11).scale(k), "cocoa", cage=.12, like=g, dens=1.3)


def edge(n, wide, deep, bumps=.10, seed=0):
    """The outline of a spill: round lobes, no two alike."""
    k = lambda a: 1 + bumps * math.sin(a * 5 + seed + .6) + bumps * .45 * math.sin(a * 3 + 2 + seed * 2)
    return [(k(a) * np.sign(math.cos(a)) * abs(math.cos(a)) ** .8 * wide / 2, k(a) * np.sign(math.sin(a)) * abs(math.sin(a)) ** .8 * deep / 2) for a in np.arange(n) / n * TAU]


def puddle(b):
    """A spill of brown satin on the water, sewn all around, with a gleam and three bubbles. Its top is at 0.12."""
    rings = [(1.0, 0), (1.0, .055), (.965, .10), (.90, .115), (.70, .105), (.45, .110), (.20, .112)]
    def disc(n, steps, top=0.0):
        o = edge(n, *PUDDLE); v = [(x * k, y + top, z * k) for k, y in steps for x, z in o] + [(0, .115 + top, 0)]; m = len(steps); f = [(i * n + j, i * n + n + j, i * n + n + (j + 1) % n, i * n + (j + 1) % n) for i in range(m - 1) for j in range(n)] + [((m - 1) * n + j, m * n, (m - 1) * n + (j + 1) % n) for j in range(n)]
        return Geo(v, f)
    g = disc(160, rings); g = push(g, noise(g.v * [1, 0, 1], 1.7, 4) * .030 * (np.abs(g.v[:, 1] - .11) < .01)); b.hi(g, "mud")
    line = [(np.array([(x * .885, .118, z * .885) for x, z in edge(160, *PUDDLE)]), np.tile([0, 1., 0], (160, 1)))]; b.hi(stitches(line, .24, .58, .030, "run"), "thread")
    for x, z, w, d, t in ((-.45, -1.3, .30, .95, 14), (.30, .55, .20, .70, -20), (-.20, 1.75, .16, .50, 8)): p = Geo([(q[0], .118 + .012, q[1]) for q in edge(40, w, d, .05)] + [(0, .135, 0)], [(j, 40, (j + 1) % 40) for j in range(40)]).rot("y", t).move(x, 0, z); b.hi(p, "gleam")
    bumps = [(.45, -.65, .26), (-.38, .45, .19), (.12, 1.35, .15)]
    for x, z, r in bumps: b.hi(ball(r, 34, 22, .75).move(x, .08, z), "goo"); b.hi(ball(r * .26, 14, 10, .6).move(x - r * .35, .08 + r * .62, z + r * .25), "gleam")
    b.lo(disc(18, [(1.0, 0), (.95, .105), (.55, .11)], .003), "mud", cage=.08, like=g, dens=.55)
    for x, z, r in bumps: b.lo(lathe([(r * 1.02, .02), (r * .80, r * .52), (0, r * .78)], 7).move(x, .08, z), "goo", cage=.06, dens=.9)


def goo(b):
    """Goo that runs down a vine, with three fat drops at its end. It hangs from 0."""
    y = lambda k: -GOO * k; path = [(0, y(k), 0) for k in np.linspace(0, 1, 60)]; wide = np.array([.085 + .055 * math.sin(k * 15) * (1 - k) + .115 * smoothstep(.30, .82, k) - .17 * smoothstep(.88, 1.0, k) ** 2 for k in np.linspace(0, 1, 60)])
    g = sweep(path, wide, 60); a = np.arctan2(g.v[:, 0], g.v[:, 2]); low = smoothstep(.45, .95, -g.v[:, 1] / GOO); g = Geo(g.v + np.stack([0 * a, -.09 * low * np.cos(a * 3), 0 * a], 1), g.f); g = lump(g, .020, 5, 2); b.hi(g, "goo")
    for t, yy, r in ((.2, -1.05, .085), (2.4, -1.55, .10), (4.4, -.62, .075)): b.hi(ball(r, 24, 16, 1.35).move(math.sin(t) * .11, yy, math.cos(t) * .11), "goo"); b.hi(ball(r * .30, 12, 8, 1.4).move(math.sin(t) * .19, yy + r * .5, math.cos(t) * .19), "gleam")
    b.hi(ball(.05, 14, 10, 4).move(.03, -1.80, .22), "gleam")
    k = np.array([0, .13, .30, .48, .66, .84, .95, 1.03]); b.lo(sweep([(0, y(q), 0) for q in k], np.interp(k, np.linspace(0, 1, 60), wide) * 1.16 + [0, 0, 0, 0, 0, .02, .05, .0], 9), "goo", cage=.12, like=g, dens=1.0)


def drip(b):
    """One drop, 0.3 high."""
    g = lathe([(0, 0), (.065, .015), (.088, .07), (.075, .13), (.035, .20), (.012, .27), (0, .30)], 30); b.hi(g, "goo"); b.hi(ball(.020, 10, 8, 1.6).move(-.035, .10, .072), "gleam"); b.lo(lathe([(0, 0), (.092, .07), (.045, .19), (0, .31)], 6), "goo", cage=.04, like=g)


def bubble(b):
    """A fat bubble that rises from a puddle, radius 0.5 around 0."""
    g = ball(.5, 40, 26); b.hi(lump(g, .02, 3, 5), "goo")
    for x, y, z, r in ((-.20, .22, .42, .11), (-.07, .34, .385, .05), (.24, -.20, .40, .05)): b.hi(ball(r, 18, 12).scale(1, 1, .5).move(x, y, z), "gleam")
    b.lo(ball(.51, 9, 6), "goo", cage=.10, like=g, dens=.8)


def cord(b):
    """The string of the bananas from one vine to the next: along +z, 0 at both ends, sagging. A bow sits at its start."""
    line = lambda n: [(0, -.32 * math.sin(k * math.pi) ** 1, k * CORD) for k in np.linspace(0, 1, n)]; out = lambda s: s if normals(s)[len(s.v) // 2] @ (s.v[len(s.v) // 2] - [0, -.32, CORD / 2]) > 0 else s.flip(); g = out(sweep(line(120), .052 + .012 * np.sin(np.linspace(0, 1, 120) * 260), 14, up=(0, 1, 0))); b.hi(g, "ribbon"); b.lo(out(sweep(line(6), .070, 4, caps=False, up=(0, 1, 0))), "ribbon", cage=.03, like=g, dens=.35)
    for s in (1, -1): make = lambda n, m: leaf(.34, .24, .05, .3, .1, n, m).rot("z", 14).rot("y", 90 - 90 * s).rot("y", 14 * s); b.hi(make(16, 8), "ribbon"); b.lo(make(3, 2), "ribbon", cage=.04, like=make(16, 8), dens=.8)
    b.hi(ball(.075, 20, 14), "ribbon"); b.lo(ball(.085, 6, 4), "ribbon", cage=.03, dens=.8)


def deck(b):
    """Three logs under the cage, side by side, their tops at 0."""
    for i, x in enumerate((-.46, 0, .46)): dam.piece(b, (x, -.25, 1.05), (x, -.25, -1.05), .25, i * 2.3, sides=8, wrap=i == 1, dens=.5)


MODELS = {"mini": mini, "puddle": puddle, "goo": goo, "drip": drip, "bubble": bubble, "cord": cord, "deck": deck, "cage": dam.cage, "door": dam.door}

if __name__ == "__main__":
    run("world/poop", MODELS, dyes, 1024, quality=(78, 80), half=False, ao=.14)
