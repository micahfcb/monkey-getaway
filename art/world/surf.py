"""What the runs over the oceans add: the gull with her wings, the board on which he surfs, and the cloud that holds a vine.
Usage: see bench.py. Writes public/models/world/surf.*  Everything is felt and canvas, sewn as the rest. Then run lighten.mjs.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import sew, river, toys
from sew import cloth, plane_seam, sink, lump, stitches, blob
from bench import run
from geo import Geo, TAU, ball, lathe, smoothstep, spline, sweep


def dyes():
    river.dyes()
    cloth("gull", "felt", "#fff8ec", deep="#c9c2d8", light="#ffffff", scale=2); cloth("gullgrey", "felt", "#8d9cc4", deep="#5b6796", light="#c4cfe8", scale=2); cloth("beak", "felt", "#ffab2e", deep="#d96f14", light="#ffd77a"); cloth("ink", "felt", "#2f2f55", deep="#1a1838", light="#5a5c8c")
    cloth("cloud", "felt", "#fff4f0", deep="#d6b9dc", light="#ffffff", scale=1.4, vary=.7); cloth("cloudlow", "felt", "#f6d3e2", deep="#c79bcf", light="#ffeaf2", scale=1.4)
    cloth("deck", "canvas", "#ffd24a", deep="#e08a1c", light="#fff0a4", scale=1.5); cloth("stripe", "canvas", "#f2603f", deep="#a8303a", light="#ff9d7c", scale=1.5); cloth("rail", "canvas", "#fff6e2", deep="#d6b48c", light="#ffffff"); cloth("blush", "felt", "#ff9db4", deep="#e06d8d"); cloth("black", "plush", "#2a2733", deep="#121019", light="#4a4658", vary=.5)


def gull(b):
    """A round gull in flight, 1.5 long. She looks along +z, and her middle is at 0. The wings are models of their own."""
    form = blob([(0, 0, .05, .36, .33, .48), (0, .02, -.42, .24, .20, .34), (0, .20, .44, .27, .26, .27), (0, .06, -.78, .16, .06, .20)], .016, 8); mid = plane_seam((0, 0, 0), (1, 0, 0))
    g = lump(sink(form, [mid], .025, .03, puff=.02, reach=.25, pucker=.6, tight=7), .012, 3, 4); c = np.array([g.v[list(q)].mean(0) for q in g.f]); tail = c[:, 2] < -.70
    b.hi(Geo(g.v, [q for q, on in zip(g.f, tail) if not on]), "gull"); b.hi(Geo(g.v, [q for q, on in zip(g.f, tail) if on]), "ink"); b.hi(stitches(sew.cut_lines(g, mid, lambda p: p[:, 1] > .05), .09, .6, .012, "ladder", .04), "thread"); b.compact(g, "gull", 300, mirror=True, cage=.06, dens=1.1)
    beak = sweep(spline([(0, .20, .64), (0, .19, .80), (0, .13, .92), (0, .06, .94)], 14), np.array([.105] * 4 + [.095, .09, .08, .075, .066, .058, .05, .04, .03, .016]), 16); b.hi(beak, "beak"); b.lo(sweep([(0, .20, .64), (0, .18, .82), (0, .06, .95)], [.12, .10, .03], 6, caps=False), "beak", cage=.04, like=beak, dens=1.0)
    for x in (1, -1): f = ball(.07, 16, 10, .7).move(.11 * x, -.275, -.26); b.hi(f, "beak"); b.lo(ball(.085, 6, 4, .7).move(.11 * x, -.275, -.26), "beak", cage=.03, like=f, dens=.6)
    b.joint("eye@0*0.62", (.19, .29, .56), 28); b.joint("eye@1*0.62", (-.19, .29, .56), -28); b.joint("gull.wing@0", (.26, .12, .06)); b.joint("gull.wing@1", (-.26, .12, .06), 180)


def wing(b):
    """A wing along +x, 1.25 long. It turns at 0. White, a grey back edge, a dark tip."""
    f = blob([(.10, 0, 0, .20, .075, .24), (.42, .05, .01, .30, .065, .23), (.80, .05, -.02, .28, .05, .17), (1.10, .0, -.07, .20, .036, .10)], .012, 6); c = np.array([f.v[list(q)].mean(0) for q in f.f]); tip = c[:, 0] > .93 - .1 * c[:, 2]; grey = ~tip & (c[:, 2] < .10 - .06 * c[:, 0]) & (c[:, 0] > .16)
    for on, mat in ((tip, "ink"), (grey, "gullgrey"), (~tip & ~grey, "gull")): b.hi(Geo(f.v, [q for q, k in zip(f.f, on) if k]), mat)
    b.hi(stitches([sew.lay(f, [(x, .5, .02 - .02 * x) for x in np.linspace(.16, .92, 24)], .004)], .09, .6, .011, "run"), "thread"); b.compact(f, "gull", 90, cage=.05, dens=1.0)


def board(b):
    """A surf board of canvas along +z, 2.3 long. He stands on it, so its top is at 0."""
    t = np.linspace(-1, 1, 60); wide = .37 * (1 - np.abs(t) ** 2.6) ** .62 * (1 - .12 * t); up = .16 * np.clip(t, 0, 1) ** 2.4 + .05 * np.clip(-t, 0, 1) ** 3
    ring = np.linspace(0, TAU, 28, endpoint=False); prof = np.stack([np.sign(np.cos(ring)) * np.abs(np.cos(ring)) ** .55, np.sign(np.sin(ring)) * np.abs(np.sin(ring)) ** .8 * .07], 1); v = np.array([(x * max(w, .012), y * min(1, w / .12) - .07 + u, k * 1.15) for k, w, u in zip(t, wide, up) for x, y in prof]); m = len(ring)
    f = [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(59) for j in range(m)] + [tuple(range(m))[::-1], tuple((59 * m + j) for j in range(m))]; g = Geo(v, f); import geo
    g = g if geo.normals(g)[m * 30 + 7][1] > 0 else g.flip(); c = np.array([g.v[list(q)].mean(0) for q in g.f]); side = np.abs(c[:, 0]) > .315 * (1 - np.abs(c[:, 2] / 1.15) ** 2.6) ** .62; line = (np.abs(c[:, 2] - .42) < .075) | (np.abs(c[:, 2] - .66) < .035) | (np.abs(c[:, 2] + .62) < .075)
    for on, mat in ((side, "rail"), (~side & line, "stripe"), (~side & ~line, "deck")): b.hi(Geo(g.v, [q for q, k in zip(g.f, on) if k]), mat)
    low = [i * m + j for i in (0, 8, 20, 32, 44, 53, 59) for j in range(0, m, 4)]; k = 7; q = Geo(v[low] * [1.03, 1.0, 1.01], [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(6) for j in range(k)]); q = q if geo.normals(q)[3 * k + 1][1] > 0 or True else q; b.lo(q if np.dot(geo.normals(q)[3 * k + 2], [0, 1, 0]) > 0 else q.flip(), "deck", cage=.06, like=g, dens=1.1)


def cloud(b):
    """A cloud of stuffed felt, 3 wide, that holds a vine below its middle: there it is flat, at 0."""
    form = blob([(0, .42, 0, .95, .62, .72), (.88, .30, .10, .62, .42, .52), (-.92, .34, -.05, .66, .46, .54), (.34, .82, -.12, .60, .46, .50), (-.42, .72, .16, .52, .42, .46), (1.36, .18, 0, .34, .26, .32), (-1.42, .20, .05, .36, .27, .32)], .035, 8); form = Geo(np.stack([form.v[:, 0], np.maximum(form.v[:, 1], -.02 + .05 * np.sin(form.v[:, 0] * 5) * np.sin(form.v[:, 2] * 6)), form.v[:, 2]], 1), form.f)
    seams = [plane_seam((0, 0, .02), (0, .25, 1)), plane_seam((.45, 0, 0), (1, .2, 0)), plane_seam((-.55, 0, 0), (1, -.2, 0))]; g = lump(sink(form, seams, .05, .05, puff=.04, reach=.35, pucker=.7, tight=6), .02, 2.2, 5); c = np.array([g.v[list(q)].mean(0) for q in g.f]); low = c[:, 1] < .13
    b.hi(Geo(g.v, [q for q, on in zip(g.f, low) if not on]), "cloud"); b.hi(Geo(g.v, [q for q, on in zip(g.f, low) if on]), "cloudlow"); b.hi(stitches([l for s in seams for l in sew.cut_lines(g, s, lambda p: p[:, 1] > .16)], .13, .6, .016, "whip", .05), "thread"); b.compact(g, "cloud", 360, cage=.09, dens=.8)


MODELS = {"gull": gull, "gull.wing": wing, "board": board, "cloud": cloud, "eye": toys.eye}

if __name__ == "__main__":
    run("world/surf", MODELS, dyes, 512, views={"gull": [(20, 12), (180, 14), (90, 4), (0, 60)], "board": [(35, 24), (0, 80), (180, 14), (90, 3)]}, quality=(80, 80), half=False, ao=.14)
