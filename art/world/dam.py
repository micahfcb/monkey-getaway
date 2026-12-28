"""The place of the beaver: trees that he can chew through, the logs they become, his dam, and the cage beside it. Only pond 3 loads it.
Usage: see bench.py. Writes public/models/world/dam.*  The cloth is that of scenery.py and toys.py, so logs, trees and vines are one family.
src/scene/things/den.ts moves the parts. It finds the points that a bite can reach by their height, so BITE and CUT have to agree with it.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import sew, scenery
from sew import cloth, plane_seam, sink, lump, stitches, patch, limb, leaf, piping
from bench import run
import geo
from geo import Geo, TAU, ball, bevel, box, join, lathe, noise, normals, push, smoothstep, sweep
from scenery import bark_form

# The trunk is THICK at its foot. LONG is the way from the bank to the dam. BITE is the length of the bare wood at each side of the CUT.
THICK, THIN, LONG, BITE, CUT = .42, .34, 5.0, .60, 1.30


def dyes():
    scenery.dyes()
    cloth("wood", "felt", "#efc688", deep="#c08a4c", light="#ffe9bd", scale=1.2, vary=.8); cloth("ring", "satin", "#b9713e", deep="#7c4526", vary=.2)
    cloth("moss", "felt", "#22663a", deep="#124331", light="#357a40"); cloth("vine", "plush", "#4fae3f", deep="#1f6e35", light="#9bdc5c")
    cloth("bar", "canvas", "#ffb52e", deep="#d97a14", light="#ffdf86", weave=22); cloth("weave", "fabric", "#c98d56", deep="#7f4f30", light="#e9bd84"); cloth("heart", "felt", "#e8473c", deep="#a1262f", light="#ff8a72")
    cloth("inside", "fabric", "#8a5a3c", deep="#4c2f2a", light="#a97950")


def spiral(r, turns=2.6):
    """The rings of a tree as a thread, on a disc with its face up."""
    return sweep([(math.cos(k * turns * TAU) * k * r * .78, .012, math.sin(k * turns * TAU) * k * r * .78) for k in np.linspace(.12, 1, 70)], .012 + r * .02, 8)


def cut_end(r):
    """A sewn disc that closes a log, face up at 0."""
    return lathe([(0, .035), (r * .55, .032), (r * .86, .018), (r * .985, -.03), (r, -.10)], 44)


def toothed(g, foot, way):
    """Rows of bites: each one a round hollow with an edge between it and the next."""
    v = g.v; a = np.arctan2(v[:, 2], v[:, 0]) / TAU; h = (v[:, 1] - foot) * way / BITE; row = h * 4.4; shift = np.floor(row) * .5
    u = np.abs((a * 9 + shift) % 1 - .5) * 2; w = np.abs(row % 1 - .5) * 2; on = smoothstep(-.02, .05, h) * (1 - smoothstep(.96, 1.04, h)); return push(g, (-.030 * (1 - np.maximum(u, w) ** 3) + .012) * on)


def tube(path, radii, n):
    """An open pipe through exactly these points."""
    v = [(x + math.cos(k / n * TAU) * r, y, z + math.sin(k / n * TAU) * r) for (x, y, z), r in zip(path, radii) for k in range(n)]
    f = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(len(path) - 1) for k in range(n)]; g = Geo(v, f)
    return g if normals(g)[0][0] > 0 else g.flip()


def foot_disc(way, y=0.0):
    """Closes the end of the bare wood. way: 1 looks down, -1 looks up."""
    n = 12; g = Geo([(0, y, 0)] + [(math.cos(k / n * TAU) * THICK, y, math.sin(k / n * TAU) * THICK) for k in range(n)], [(0, 1 + k, 1 + (k + 1) % n) for k in range(n)]); return g if normals(g)[0][1] * way < 0 else g.flip()


def collar(y): return piping([(math.cos(a) * (THICK + .008), y, math.sin(a) * (THICK + .008)) for a in np.linspace(0, TAU, 60)[:-1]], .034, 12, True)


def log(b):
    """A trunk that stands on its foot at 0 and is LONG high. Lying down it is the log. The bitten foot is straight here: den.ts pulls it thin."""
    path = [(0, 0, 0), (.03, 1.4, .02), (-.04, 3.2, -.02), (0, LONG - .05, 0)]; radii = [THICK, THICK * .98, .385, THIN]
    g = bark_form(path, radii, 120, 190); wraps = [plane_seam((0, y, 0), (.08 * s, 1, .05)) for y, s in ((1.35, 1), (3.35, -1))]
    g = push(g, noise(g.v * [1, .5, 1], 1.8, 2) * .022); g = sink(g, wraps, .045, .045, pucker=.7, tight=7)
    b.hi(Geo(g.v, [q for q in g.f if np.mean([g.v[i][1] for i in q]) > BITE]), "bark")
    for w in wraps: b.hi(stitches(sew.cut_lines(g, w), .14, .6, .019, "ladder", .06), "thread")
    p, (e, n) = patch(g, [(x, 2.35 + y, 1.) for x, y in ((-.22, -.24), (.21, -.22), (.23, .26), (-.20, .23))], .03); b.hi(p, "barkpatch"); b.hi(stitches([(e, n)], .10, .6, .014, "whip", .04), "thread")
    b.hi(toothed(sweep([(0, y, 0) for y in np.linspace(0, BITE + .06, 60)], np.full(60, THICK - .02), 110), 0, 1), "wood"); b.hi(collar(BITE), "bark")
    b.hi(cut_end(THIN).move(y=LONG - .02), "wood"); b.hi(spiral(THIN).move(y=LONG + .015), "ring")
    # Rings at the bare wood, because it bends there.
    b.lo(tube([(0, BITE * k, 0) for k in (0, .33, .66, 1)], [THICK] * 4, 12), "wood", cage=.06, dens=.75)
    b.lo(tube([(0, BITE, 0), (.03, 1.4, .02), (0, 2.3, 0), (-.04, 3.2, -.02), (0, LONG - .05, 0)], [THICK, THICK * .98, .40, .385, THIN], 12), "bark", cage=.09, like=g, dens=.85)
    b.lo(lathe([(THIN, -.03), (0, .02)], 12).move(y=LONG), "wood", cage=.06, dens=.9); b.lo(foot_disc(1), "wood", cage=.05, dens=.2)


def stump(b):
    """Stays when the tree falls: roots on a cushion of grass, bare wood at the top."""
    path = [(0, -.5, 0), (0, -.1, 0), (0, CUT - BITE, 0), (0, CUT, 0)]; roots = bark_form(path, [.86, .66, .46, THICK], 130, 90, 5); roots = push(roots, noise(roots.v, 2.2, 4) * .02)
    b.hi(Geo(roots.v, [q for q in roots.f if np.mean([roots.v[i][1] for i in q]) < CUT - BITE + .02]), "bark"); b.hi(ball(.36, 30, 18).move(y=-.25), "bark")
    b.hi(toothed(sweep([(0, y, 0) for y in np.linspace(CUT - BITE - .06, CUT, 60)], np.full(60, THICK - .02), 110), CUT, -1), "wood"); b.hi(collar(CUT - BITE), "bark")
    b.lo(tube([(0, CUT - BITE * k, 0) for k in (1, .66, .33, 0)], [THICK] * 4, 12), "wood", cage=.06, dens=.75); b.lo(foot_disc(-1, CUT), "wood", cage=.05, dens=.2)
    b.lo(tube([(0, -.30, 0), (0, -.02, 0), (0, CUT - BITE, 0)], [1.02, .72, THICK + .02], 12), "bark", cage=.34, like=roots, dens=.6)
    seams = sew.round_seams(6, 10); g = ball(1, 90, 60).warp(lambda v: v * [1.45, .34, 1.45]).move(y=-.16); g = lump(sink(g, seams, .04, .05, puff=.03, reach=.4, pucker=.5, tight=6), .05, 2, 3); b.sewn(g, "moss", seams, thread="lime", style="ladder", step=.13, r=.016, wide=.045, keep=lambda p, i: (p[:, 1] > -.2) & (np.hypot(p[:, 0], p[:, 2]) > .75))
    b.lo(lathe([(1.50, -.30), (1.42, -.02), (1.02, .12), (.62, .17)], 14), "moss", cage=.14, like=g, dens=.5)


def piece(b, a, c, r, seed=0, sides=9, wrap=False, dens=.6):
    """A stuffed log from a to c with two sewn ends. wrap: a vine is tied around it."""
    a, c = np.array(a, float), np.array(c, float); long = np.linalg.norm(c - a); y = (c - a) / long; x = np.cross(y, [0, 0, 1.] if abs(y[2]) < .9 else [1., 0, 0]); x /= np.linalg.norm(x); m = np.stack([x, y, np.cross(x, y)])
    put = lambda g: Geo(g.v @ m + a, g.f)
    g = bark_form([(0, k * long, 0) for k in np.linspace(0, 1, 5)], r * np.array([.96, 1.04, 1.0, 1.05, .95]), 90, max(24, int(long * 40)), 0, 7); g = push(g, noise(g.v + seed, 2.4 / max(.3, r * 4), 2) * r * .07); b.hi(put(g), "bark")
    for y0, up in ((long - r * .10, 1), (r * .10, -1)):
        e, s = cut_end(r * .98).scale(1, 1.6, 1), spiral(r); e, s = (e, s) if up > 0 else (e.rot("x", 180), s.rot("x", 180)); b.hi(put(e.move(y=y0)), "wood"); b.hi(put(s.move(y=y0 + up * .04)), "ring")
    if wrap: b.hi(put(sweep([(math.cos(q) * (r + .02), long * .42 + q / TAU * .075, math.sin(q) * (r + .02)) for q in np.linspace(0, TAU * 3.4, 130)], .040, 10)), "vine")
    b.lo(put(tube([(0, k * long, 0) for k in (0, .5, 1)], [r, r * 1.05, r], sides)), "bark", cage=.07, like=put(g), dens=dens)
    for y0, up in ((long, 1), (0, -1)):
        d = lathe([(r, -.02), (0, .02)], sides); b.lo(put((d if up > 0 else d.rot("x", 180)).move(y=y0)), "wood", cage=.07, dens=dens * 1.15)


def ring_at(turn, r, y): a = math.radians(turn); return (math.sin(a) * r, y, math.cos(a) * r)


def pile(b):
    """One third of the dam, around +z. Three of them stand around the tub."""
    logs = [((-60, 1.66, .10), (6, 1.62, .14), .24, 0), ((-4, 1.72, .12), (60, 1.58, .10), .22, 0), ((-58, 1.30, .44), (4, 1.28, .48), .20, 1), ((2, 1.24, .50), (58, 1.32, .42), .19, 0), ((-48, 1.02, .76), (44, 1.02, .78), .155, 0), ((30, 2.05, .02), (26, .98, .92), .145, 1), ((-28, 2.10, .06), (-34, 1.00, .86), .13, 0)]
    for i, (a, c, r, wrap) in enumerate(logs): piece(b, ring_at(*a), ring_at(*c), r, i * 3.1, wrap=bool(wrap))
    for a, c, r in (((-8, 1.55, .30), (-16, 2.05, .86), .045), ((44, 1.45, .45), (52, 1.9, .95), .04), ((-46, 1.5, .4), (-56, 1.98, .72), .04)):
        p, q = np.array(ring_at(*a)), np.array(ring_at(*c)); t = limb([p, (p + q) / 2 + [0, .04, 0], q], [r, r * .8, r * .6], 12, 14); b.hi(t, "bark"); b.lo(sweep([p, q], [r, r * .8], 5), "bark", cage=.05, like=t, dens=.5)
        for k, turn in ((.75, 30), (1.0, 160)): make = lambda n, m: leaf(.30, .15, .016, .2, .2, n, m).rot("z", 20).rot("y", turn + a[0]).move(*(p * (1 - k) + q * k)); b.hi(make(14, 6), "moss"); b.lo(make(3, 2), "moss", cage=.03, like=make(14, 6), dens=.6)


def tub(b):
    """The middle of the dam: a tub of upright logs with a deep floor. A lid closes it. When he slips, the lid is off and he sits inside."""
    n = 14
    for i in range(n):
        x, z = math.cos(i / n * TAU) * .74, math.sin(i / n * TAU) * .74; top = .90 + .05 * math.sin(i * 2.4); r = .168; g = limb([(x, -.3, z), (x * 1.02, .3, z * 1.02), (x, top, z)], [r, r * 1.05, r], 26, 24); b.hi(push(g, noise(g.v + i, 5, 2) * .012), "bark"); b.hi(cut_end(r * .9).move(x, top + r * .93, z), "wood"); b.hi(spiral(r * .9).move(x, top + r * .93 + .035, z), "ring")
    b.hi(lathe([(.72, .40), (.5, .46), (0, .47)], 50), "inside"); b.hi(sweep([(math.cos(a) * .925, .42 + a / TAU * .06, math.sin(a) * .925) for a in np.linspace(0, TAU * 2.6, 240)], .042, 10), "vine")
    b.lo(lathe([(.92, -.25), (.95, .35), (.93, .92), (.82, 1.05), (.66, 1.05), (.57, .90), (.57, .47), (0, .46)], 20), "bark", cage=.16, dens=.62)


def lid(b):
    """A coiled mat, radius 0.78, its top at 0. He stands on it."""
    g = sweep([(math.cos(k * 6 * TAU) * (.04 + k * .70), -.055 + .012 * math.sin(k * 30 * TAU), math.sin(k * 6 * TAU) * (.04 + k * .70)) for k in np.linspace(0, 1, 520)], .062, 12); b.hi(g, "weave"); b.hi(lathe([(.72, -.10), (.72, -.05), (0, -.05)], 40), "inside")
    b.hi(join(*[stitches([(np.array([(math.cos(t) * r, .006, math.sin(t) * r) for r in np.linspace(.08, .74, 12)]), np.tile([0, 1., 0], (12, 1)))], .115, .55, .014, "run") for t in np.arange(8) * TAU / 8]), "thread")
    b.lo(lathe([(0, -.13), (.76, -.13), (.82, -.05), (.74, .006), (0, .012)], 18), "weave", cage=.05, dens=.7)


def bar_line(turn, n):
    """One bar: up from the basket, then over to the knot on the top."""
    return [ring_at(turn, .46 * (1 if k < .6 else max(0, math.cos((k - .6) / .4 * math.pi / 2)) ** .7), .16 + (k if k < .6 else .60 + .32 * math.sin((k - .6) / .4 * math.pi / 2))) for k in np.linspace(0, 1, n)]


def cage(b):
    """A soft basket with padded bars, for the smallest monkey. The floor is at 0, the door at +z is a model of its own. It stands on its own legs."""
    for i in range(5): r = .47 + .012 * (i % 2); b.hi(lump(sweep([(math.cos(k / 60 * TAU) * r, .02 + i * .052, math.sin(k / 60 * TAU) * r) for k in range(61)], .040, 12, caps=False), .006, 14, i), "weave")
    b.hi(lathe([(0, -.06), (.47, -.05), (.44, .02), (0, .02)], 50), "weave"); b.lo(lathe([(0, -.07), (.47, -.06), (.535, .10), (.50, .27), (.44, .27), (.43, .03), (0, .03)], 16), "weave", cage=.07, dens=.75)
    line = sweep(bar_line(0, 40), .038, 14); copies = [(Geo(np.eye(3), []).rot("y", 36 + i * 41.15).v.T, np.zeros(3), None) for i in range(8)]
    for m, _, _ in copies: b.hi(Geo(line.v @ m.T, line.f), "bar")
    b.lo(sweep(bar_line(0, 7), .043, 5), "bar", cage=.03, copies=copies, like=line, dens=1.1)
    b.hi(ball(.10, 30, 20, .8).move(y=1.09), "heart"); b.lo(ball(.105, 9, 6, .8).move(y=1.09), "heart", cage=.03)
    for t in (0, 120, 240): piece(b, ring_at(t, .30, -.95), ring_at(t, .34, -.04), .12, t, sides=7, dens=.4)


def door(b):
    """Two bars and a heart as the lock. The hinge is at 0, the door reaches along +x, 0.50 wide and 0.56 high."""
    w = .50; f = [(.02, .03, 0), (.02, .56, 0), (w, .56, 0), (w, .03, 0)]
    for a, c in zip(f, f[1:] + f[:1]): g = limb([a, c], [.040, .040], 16, 14); b.hi(g, "bar"); b.lo(sweep([a, c], .044, 5), "bar", cage=.03, like=g, dens=.8)
    for x in (.18, .34): g = limb([(x, .03, 0), (x, .56, 0)], [.032, .032], 14, 14); b.hi(g, "bar"); b.lo(sweep([(x, .03, 0), (x, .56, 0)], .035, 4, caps=False), "bar", cage=.03, like=g, dens=.8)
    shape = [(16 * math.sin(t) ** 3 / 17 * .13, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 17 * .13) for t in np.linspace(0, -TAU, 41)[:-1]]
    b.hi(bevel(geo.prism(shape, .09), .025, 2).move(x=w - .02, y=.31, z=.03), "heart"); b.lo(geo.prism(shape[::4], .11).move(x=w - .02, y=.31, z=.03), "heart", cage=.04)


def chip(b):
    """A felt chip of wood, 0.22 long."""
    make = lambda n, m: leaf(.22, .15, .03, .35, .1, n, m, shape=lambda t: .55 + .45 * math.sin(t * math.pi)).move(x=-.11); b.hi(make(16, 8), "wood"); b.lo(make(2, 1), "wood", cage=.03, like=make(16, 8))


MODELS = {"log": log, "stump": stump, "pile": pile, "tub": tub, "lid": lid, "cage": cage, "door": door, "chip": chip}

if __name__ == "__main__":
    run("world/dam", MODELS, dyes, 1024, quality=(80, 80), half=False, ao=.16)
