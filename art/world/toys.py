"""Everything that a hand could pick up: the vine, the vehicles, the animals, the balls, the fruit. One picture for all of them.
Usage: see bench.py. Writes public/models/world/toys.*  Front is +z, the ground is at 0, 1 is the height of the monkey.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import sew
from sew import cloth, plane_seam, sink, lump, stitches, cut_lines, patch, blob, limb, leaf, piping, lay, drop
from bench import run, around, both_sides, half, snap_middle
import geo
from geo import Geo, TAU, ball, bevel, boolean, box, fillet, join, lathe, melt, noise, normals, prism, push, smoothstep, spline, subdivide, sweep

RED, YELLOW, CREAM = "#e0261f", "#ffc21a", "#fff1d6"


def dyes():
    cloth("red", "canvas", RED, deep="#8f0f1c", light="#ff5a3c", weave=26)
    cloth("yellow", "canvas", YELLOW, deep="#d98408", light="#ffe27a", weave=26)
    cloth("yellowfelt", "felt", "#ffc928", deep="#dd8a10", light="#ffe88c")
    cloth("thread", "satin", CREAM, deep="#d9b98a", light="#ffffff", vary=.2)
    cloth("goldthread", "satin", "#ffd040", deep="#c98412", vary=.2)
    cloth("darkthread", "satin", "#3b3350", vary=.2)
    cloth("rubber", "rubber", "#34323e", deep="#191824", light="#5a5868")
    cloth("rock", "fabric", "#a59aa2", deep="#645a70", light="#d8ccc4", scale=2, vary=1.3)
    cloth("tyre", "rubber", "#3a3844", deep="#16151f", light="#666374", vary=1.2)
    cloth("window", "satin", "#a9dcf5", deep="#5a9fd0", light="#eefaff")
    cloth("white", "plush", "#fff6e6", deep="#cbb9a8", light="#ffffff", vary=.4)
    cloth("black", "plush", "#2a2733", deep="#121019", light="#4a4658", vary=.5)
    cloth("chrome", "satin", "#c9ccd6", deep="#737a92", light="#ffffff")
    cloth("vine", "plush", "#4fae3f", deep="#1f6e35", light="#9bdc5c"); cloth("leaf", "felt", "#5cc04a", deep="#23803c", light="#a9e566", thin=.35); cloth("limethread", "satin", "#d9f59a", deep="#8cc060", vary=.2)
    cloth("pink", "felt", "#ff6fae", deep="#d63a86", light="#ffb4d6", thin=.3); cloth("bud", "felt", "#7f9a78", deep="#4a6656", light="#a9bd97"); cloth("gold", "felt", "#ffe25e", deep="#f0a51c")
    cloth("banana", "wax", "#ffd21f", deep="#e39a0c", light="#ffee7d", vary=.8); cloth("stem", "wax", "#a8b53a", deep="#6b6a24", light="#d8cf5c"); cloth("tip", "wax", "#5a4028", vary=.5); cloth("pith", "felt", "#fff3c4", deep="#e8cd86"); cloth("flesh", "wax", "#fff0bd", deep="#ecc983", vary=.6)
    cloth("eyeblack", "wax", "#17141f", vary=.2, glass=.35); cloth("blush", "felt", "#ff9db4", deep="#e06d8d"); cloth("snout", "plush", "#ff9fb2", deep="#d9668a", light="#ffc9d2"); cloth("tongue", "felt", "#ff6f86", deep="#c43d62")
    cloth("pig", "plush", "#ffb3bd", deep="#e07a94", light="#ffd9d8"); cloth("cow", "plush", "#fff4e4", deep="#cdb8a6", light="#ffffff"); cloth("cowpatch", "plush", "#7a4a35", deep="#472a26", light="#a56c4a"); cloth("horn", "felt", "#f1dcae", deep="#c39e67"); cloth("hoof", "canvas", "#5a4350", deep="#33263a")
    cloth("horse", "plush", "#c9743a", deep="#8a4326", light="#e79c5b"); cloth("mane", "plush", "#fff0cf", deep="#d3b382", light="#ffffff"); cloth("blue", "felt", "#3a7bd5", deep="#22489a", light="#7fb2f2")
    cloth("rex", "plush", "#1fa3ad", deep="#0f6480", light="#5ed2c8"); cloth("belly", "fabric", "#ffe9a8", deep="#e0b56a"); cloth("spike", "felt", "#ff8a2b", deep="#d3541a", light="#ffb75c")
    cloth("tan", "fabric", "#d9b27c", deep="#9c7448", light="#f3d9a8"); cloth("paint", "canvas", "#f4f1ec", deep="#a8a6b4", light="#ffffff", weave=26, vary=.7)
    cloth("amber", "satin", "#ffb52e", deep="#e07a10", light="#fff0a0", glow=.35)


# ------------------------------------------------------------------ monster truck

WHEEL = dict(r=.60, wide=.56)


def stuffed_side(outline, wide, round_, voxel=.022, smooth=10):
    """A cushion from a side view: points (z, y) are turned into a solid of the given width with full, round edges."""
    line = fillet([(z, y) for z, y in outline], round_, 5, closed=True)
    g = prism(line, wide).rot("y", -90)         # x of the outline becomes z
    return melt([g], voxel, smooth)


def truck_body(b):
    side = [(-1.40, 1.02), (1.36, 1.02), (1.46, 1.14), (1.46, 1.46), (1.30, 1.62), (.56, 1.74), (.24, 2.20), (-.40, 2.24), (-.56, 1.70), (-1.42, 1.66)]
    g = stuffed_side(side, 1.26, .13)
    # The cab is narrower on top, and the hood bulges.
    def shape(v):
        t = smoothstep(1.62, 2.24, v[:, 1]); v[:, 0] *= 1 - .17 * t
        hood = smoothstep(.45, .8, v[:, 2]) * smoothstep(1.35, 1.6, v[:, 1]); v[:, 1] += hood * .06 * (1 - (v[:, 0] / .63) ** 2); v[:, 2] += .07 * (1 - (v[:, 0] / .63) ** 2) * smoothstep(1.2, 1.46, v[:, 2])
        return v
    g = g.warp(shape)
    g = boolean(g, bevel(box(.92, .8, .70).move(y=1.78, z=-.99), .06, 3)); g = melt([g], .018, 4)
    belt = plane_seam((0, 1.40, 0), (0, 1, 0)); door1 = plane_seam((0, 0, .50), (0, 0, 1)); door2 = plane_seam((0, 0, -.52), (0, 0, 1)); hoodline = plane_seam((.37, 0, 0), (1, 0, 0)); hoodline2 = plane_seam((-.37, 0, 0), (1, 0, 0))
    seams = [belt, door1, door2, hoodline, hoodline2]
    outside = lambda v: (np.abs(v[:, 0]) > .50) | (v[:, 2] > 1.2) | (v[:, 2] < -1.34)
    def where(v, i):
        if i == 0: return outside(v) * 1.0
        if i in (1, 2): return smoothstep(.40, .5, np.abs(v[:, 0])) * (1 - smoothstep(1.72, 1.80, v[:, 1]))
        return smoothstep(.52, .62, v[:, 2]) * smoothstep(1.42, 1.5, v[:, 1])
    g = sink(g, seams, depth=.040, width=.030, puff=.035, reach=.22, pucker=.55, tight=11, where=where); g = lump(g, .012, 3.0, 3)
    b.sewn(g, "red", seams, keep=lambda p, i: where(p, i) > .6, style="pair", step=.105, r=.0115, wide=.035)
    b.compact(g, "red", 1050, mirror=True, cage=.06, dens=1.0)
    # Windows: satin patches with a rolled edge.
    def window(line, cage=.05):
        p, (e, n) = patch(g, line, .028, puff=.02); b.hi(p, "window"); b.hi(piping(e, .017, 8), "yellow"); return p
    wind = [(-.40, 1.82, .54), (.40, 1.82, .54), (.32, 2.06, .37), (-.32, 2.06, .37)]; window(geo.fillet(wind, .06, 4, closed=True))
    window(geo.fillet([(.33, 2.10, -.50), (-.33, 2.10, -.50), (-.40, 1.80, -.56), (.40, 1.80, -.56)], .05, 4, closed=True))
    for s in (1, -1):
        w = geo.fillet([(s * .62, 1.78, .38), (s * .56, 2.10, .16), (s * .56, 2.12, -.34), (s * .62, 1.80, -.42)], .05, 4, closed=True); window(w)
        # A flame of yellow felt runs back from the front wheel.
        fl = [(1.30, 1.10), (1.32, 1.33), (.95, 1.36), (.52, 1.345), (.05, 1.36), (.32, 1.28), (.02, 1.22), (-.62, 1.26), (-.24, 1.16), (-.42, 1.075), (.30, 1.07)]
        p, (e, n) = patch(g, spline([(s * .70, y, z) for z, y in fl] + [(s * .70, fl[0][1], fl[0][0])], 90)[:-1], .02); b.hi(p, "yellowfelt"); b.hi(stitches([(e, n)], .07, .6, .009, "run"), "darkthread")
    # A star on the roof: the mark that the player sees from above and from behind.
    star = [(math.sin(i * math.pi / 5) * (.25 if i % 2 == 0 else .115), 2.4, -.09 + math.cos(i * math.pi / 5) * (.25 if i % 2 == 0 else .115)) for i in range(10)]
    p, (e, n) = patch(g, geo.fillet(star, .03, 3, closed=True), .024, puff=.012); b.hi(p, "yellowfelt"); b.hi(stitches([(e, n)], .06, .6, .009, "run"), "darkthread")
    # Mouth: a dark felt grille with big thread teeth.
    grin = [(-.40, 1.37, 1.6), (0, 1.31, 1.6), (.40, 1.37, 1.6), (.36, 1.22, 1.6), (0, 1.14, 1.6), (-.36, 1.22, 1.6)]
    p, (e, n) = patch(g, spline(grin + grin[:1], 60)[:-1], .018); b.hi(p, "black")
    for x in np.linspace(-.28, .28, 6): q, m = lay(p, [(x, 1.345 - .05 * (1 - (x / .4) ** 2), 1.65), (x * .95, 1.18 - .035 * (1 - (x / .4) ** 2), 1.65)]); b.hi(sew._pill(q[0], q[1], m[0], .020, 8), "thread")
    # Fenders: fat yellow cushions around the wheels.
    for z in (.95, -.95):
        t = np.linspace(math.radians(24), math.radians(156), 30); arc = np.stack([np.full(30, .73), .62 + np.sin(t) * .755, z + np.cos(t) * .755], 1)
        def flat(v, z=z):                  # wide across, thin upward
            d = v - np.stack([np.full(len(v), .73), np.full(len(v), .62), np.full(len(v), z)], 1); rad = np.hypot(d[:, 1], d[:, 2]); k = (rad - .755) * -.42
            v[:, 1] += d[:, 1] / rad * k; v[:, 2] += d[:, 2] / rad * k; v[:, 0] = .73 + d[:, 0] * 1.75; return v
        prof = lambda n: .105 * np.sqrt(np.clip(np.sin(np.linspace(.12, math.pi - .12, n)) * 2.2, 0, 1))
        f = sweep(arc, prof(30), 20).warp(flat); f = subdivide(f, 1); f = sink(f, [plane_seam((.80, 0, 0), (1, 0, 0))], .02, .022, pucker=.8, tight=14)
        b.sewn(f, "yellow", [plane_seam((.80, 0, 0), (1, 0, 0))], style="run", thread="darkthread", step=.08, r=.010); b.hi(f.warp(lambda v: v * [-1, 1, 1]).flip(), "yellow")
        l = np.stack([np.full(9, .73), .62 + np.sin(np.linspace(math.radians(24), math.radians(156), 9)) * .755, z + np.cos(np.linspace(math.radians(24), math.radians(156), 9)) * .755], 1)
        b.half_too(sweep(l, prof(9), 8).warp(flat), "yellow", cage=.03, like=f)
    # Bumpers and side steps.
    for z, w, y, r in ((1.55, .62, 1.10, .115), (-1.50, .60, 1.10, .10)):
        line = [(-w, y, z - math.copysign(.12, z)), (-w * .6, y, z), (0, y - .01, z + math.copysign(.03, z)), (w * .6, y, z), (w, y, z - math.copysign(.12, z))]
        f = limb(line, [r * .9, r, r, r, r * .9], 20, 40); sm = [plane_seam((k, 0, 0), (1, 0, 0)) for k in (-.34, 0, .34)]; f = sink(f, sm, .022, .03, puff=.012, reach=.16, pucker=.4)
        b.sewn(f, "yellow", sm, style="whip", thread="darkthread", step=.06, r=.009, wide=.022)
        p = spline(line, 9)[4:]; b.half_too(join(sweep(p, r, 8, caps=False), ball(r * .97, 8, 5).move(*p[-1])), "yellow", cage=.035, like=f)
    # Eyebrows of red cloth above the headlamp eyes: they make him cheeky.
    f = limb([(.14, 1.66, 1.40), (.32, 1.735, 1.40), (.52, 1.78, 1.30)], [.05, .075, .055], 16, 20); b.hi(f, "red"); b.hi(f.warp(lambda v: v * [-1, 1, 1]).flip(), "red")
    b.half_too(limb([(.14, 1.66, 1.40), (.32, 1.735, 1.40), (.52, 1.78, 1.30)], [.05, .075, .055], 6, 5), "red", cage=.02, like=f)
    # Lamps on the roof, and two pipes behind the cab.
    bar = sweep([(-.42, 2.33, .16), (.42, 2.33, .16)], .045, 14); b.hi(bar, "yellow"); b.lo(sweep([(-.42, 2.33, .16), (.42, 2.33, .16)], .045, 6), "yellow", cage=.015, like=bar)
    lamp = lathe([(0, .0), (.085, .02), (.105, .08), (.09, .12), (0, .15)], 20).rot("x", 90); low = lathe([(0, .0), (.10, .03), (.095, .11), (0, .15)], 8).rot("x", 90)
    for i, x in enumerate((-.28, 0, .28)): b.hi(lamp.move(x=x, y=2.36, z=.14), "amber")
    b.lo(low.move(y=2.36, z=.14), "amber", cage=.02, copies=[(np.eye(3), np.array([x, 0, 0]), None) for x in (-.28, 0, .28)], like=lamp.move(y=2.36, z=.14))
    pipe = [(.52, 1.55, -.62), (.52, 2.15, -.64), (.54, 2.42, -.74)]; f = sweep(spline(pipe, 30), .062, 16); b.hi(f, "chrome"); b.hi(f.warp(lambda v: v * [-1, 1, 1]).flip(), "chrome"); b.half_too(sweep(spline(pipe, 6), .062, 7), "chrome", cage=.015, like=f)
    for y in (1.8, 2.05): b.hi(sweep([(.52 + math.cos(a) * .066, y, -.63 + math.sin(a) * .066) for a in np.linspace(0, TAU, 20)], .014, 6), "yellow")
    # Frame under the body.
    for i, (x, z) in enumerate(((.86, .95), (-.86, .95), (.86, -.95), (-.86, -.95))): b.joint(f"wheel@{i}", (x, .60, z), 0 if x > 0 else 180)
    b.joint("axle@0", (0, .60, .95)); b.joint("axle@1", (0, .60, -.95)); b.joint("eye@0", (.35, 1.60, 1.36)); b.joint("eye@1", (-.35, 1.60, 1.36))
    f = bevel(box(.12, .13, 2.4).move(x=.36, y=.98), .04, 3); b.hi(f, "yellow"); b.half_too(box(.12, .13, 2.4).move(x=.36, y=.98), "yellow", cage=.02, hard=30, dens=.4)


def eye(b):
    """A headlamp that is an eye. It looks along +z and turns."""
    r = .175; g = ball(r, 40, 26); b.hi(g, "white")
    iris = lathe([(0, .004), (.098, .0), (.112, -.012), (.10, -.03)], 40).rot("x", 90)
    bow = lambda v: np.stack([v[:, 0], v[:, 1], v[:, 2] + np.sqrt(np.maximum(r * r - v[:, 0] ** 2 - v[:, 1] ** 2, 0)) + .006], 1)
    b.hi(iris.warp(bow), "black"); b.hi(lathe([(0, .004), (.030, .002), (.034, -.012)], 20).rot("x", 90).move(x=.036, y=.045).warp(bow).move(z=.01), "white")
    b.lo(ball(r, 14, 9).rot("x", 90), "white", cage=.03, like=g, dens=1.6)


def truck_wheel(b):
    """Lies along x, outside is +x."""
    r, w = WHEEL["r"], WHEEL["wide"] / 2; n = 14
    prof = [(.30, w * .62), (.33, w * .86), (.42, w * 1.0), (.50, w * .96), (r - .055, w * .74), (r - .03, w * .4), (r - .025, 0)]
    prof = prof + [(a, -y) for a, y in prof[-2::-1]]; line = geo.resample(np.array(spline([(a, y, 0) for a, y in prof], 60))[:, :2], 60)
    tyre = lathe(line[::-1], 112).rot("z", -90); b.hi(tyre, "tyre")
    lug = []
    for i in range(n):
        for s in (1, -1):
            g = bevel(box(.07, .235, .105), .026, 3).rot("y", 0)          # long across the tread, then slanted
            g = bevel(box(.225, .075, .115), .028, 3).rot("y", s * 24).move(x=s * .135, y=r - .008).warp(lambda v: np.stack([v[:, 0], v[:, 1] - .30 * np.maximum(np.abs(v[:, 0]) - .1, 0) ** 1.5 * 2.2, v[:, 2]], 1)); lug.append(g.rot("x", (i + (.25 if s > 0 else -.25)) * 360 / n))
    b.hi(join(*lug), "tyre", 50)
    ring = [plane_seam((0, 0, 0), (1, 0, 0))]
    for s in (1, -1):
        p = [(s * w * .985, math.cos(a) * .435, math.sin(a) * .435) for a in np.linspace(0, TAU, 60)]; q = lay(tyre, p, .003); b.hi(stitches([q], .075, .55, .011, "run"), "thread")
    hub = lathe([(0, w * .98), (.07, w * .97), (.14, w * .86), (.24, w * .92), (.305, w * .80), (.33, w * .52)], 90).rot("z", -90); hub = push(hub, lambda v: .022 * np.abs(np.cos(np.arctan2(v[:, 1], v[:, 2]) * 2.5)) ** .5 * smoothstep(.09, .16, np.hypot(v[:, 1], v[:, 2])) * (1 - smoothstep(.27, .31, np.hypot(v[:, 1], v[:, 2]))))
    b.hi(hub, "yellow"); b.hi(ball(.085, 24, 14, .6).rot("z", -90).move(x=w * 1.0), "red")
    for i in range(5):
        a = (i + .5) * TAU / 5 + math.pi / 2 * 0; q = lay(hub, [(w * 1.2, math.cos(a) * k, math.sin(a) * k) for k in np.linspace(.12, .27, 8)], .003); b.hi(stitches([q], .06, .6, .010, "run"), "darkthread")
    back = lathe([(.33, -w * .50), (.10, -w * .30), (0, -w * .30)], 40).rot("z", -90).flip(); b.hi(back, "rubber")
    # Light: one of 14 sectors of the tread, used all around. Every second edge stands on a lug.
    low = [(.32, .80), (.44, 1.03), (.565, .72), (.60, 0.), (.565, -.72), (.44, -1.03), (.32, -.80)]; v, f = [], []; m = len(low); step = TAU / n
    for j, a in enumerate((-.5 * step, 0, .5 * step)):
        for i, (rr, y) in enumerate(low):
            k = rr + (.022 if j == 1 and i in (2, 3, 4) else -.012 if i in (2, 3, 4) else 0); v.append((y * w, k * math.cos(a), k * math.sin(a)))
    for j in range(2):
        for i in range(m - 1): f.append((j * m + i, j * m + i + 1, (j + 1) * m + i + 1, (j + 1) * m + i))
    g = Geo(v, f); g = g if normals(g)[3] @ np.array([0, 1, 0]) > 0 else g.flip()
    b.lo(g, "tyre", cage=.06, copies=around(n, "x"), like=tyre, dens=1.0)
    b.lo(lathe([(0, w * 1.12), (.09, w * 1.02), (.25, w * .96), (.33, w * .80)], 15).rot("z", -90), "yellow", cage=.03, like=hub)
    b.lo(lathe([(.34, -w * .80), (0, -w * .30)], 10).rot("z", -90).flip(), "rubber", cage=.04, dens=.3)


def truck_axle(b):
    """The axle between two wheels, with coil springs that reach up into the body."""
    g = sweep([(-.62, 0, 0), (.62, 0, 0)], .07, 18); b.hi(g, "chrome"); b.lo(sweep([(-.62, 0, 0), (.62, 0, 0)], .07, 6), "chrome", cage=.02, like=g, dens=.5)
    g = ball(.17, 30, 18, .9); b.hi(g, "rubber"); b.lo(ball(.17, 9, 6, .9), "rubber", cage=.02, like=g, dens=.5)
    coil = lambda n, k: sweep([(.42 + math.cos(a) * .085, .02 + a / TAU * .105, math.sin(a) * .085) for a in np.linspace(0, TAU * 4.4, n)], .024, k)
    h = coil(150, 10); b.hi(h, "yellow"); b.hi(h.warp(lambda v: v * [-1, 1, 1]).flip(), "yellow"); b.half_too(coil(31, 4), "yellow", cage=.015, like=h, dens=.6)


# ------------------------------------------------------------------ vine

def ply(n, k, strands, turns=1/3, r=.047, off=.043, long=.5):
    """Three plump strands that twist around each other. After one piece the pattern meets itself again."""
    out = []
    for s in strands:
        t = np.linspace(-.12, 1.12, n); a = (t * turns + s / 3) * TAU
        g = sweep(np.stack([np.cos(a) * off, -t * long, np.sin(a) * off], 1), r, k, caps=False); out.append(g)
    return join(*out)


def vine_cord(b):
    """Half a metre of vine from y = 0 down. Pieces stand below each other."""
    
    for s, mat in ((range(2), "vine"), ((2,), "leaf")): g = ply(110, 40, s); b.hi(push(g, noise(g.v * [1, .35, 1], 38, 2) * .005), mat)
    a = np.linspace(-.12, 1.12, 60) * TAU / 3 + .62; t = np.linspace(-.12, 1.12, 60); b.hi(sweep(np.stack([np.cos(a) * .073, -t * .5, np.sin(a) * .073], 1), .010, 8, caps=False), "limethread")
    smooth = lathe([(.080, .1), (.080, -.6)][::-1], 24); b.lo(lathe([(.083, y) for y in (-.5, -.25, 0)], 7), "vine", cage=.03, like=smooth, dens=1.6)


def vine_leaf(b):
    """A felt leaf along +x with a light thread as its middle rib."""
    form = lambda n, m: leaf(.44, .27, .024, .20, .16, n, m, shape=lambda t: math.sin(math.pi * t ** .72) ** .75 * (1 - .10 * t))
    g = form(30, 14); g = push(g, noise(g.v, 13, 4) * .005); b.hi(g, "leaf")
    mid = [(x, .4, 0) for x in np.linspace(.03, .37, 12)]; b.hi(stitches([drop(g, mid)], .050, .66, .0070, "run", lift=.0), "limethread")
    for k in (.10, .19, .27): b.hi(join(*[stitches([drop(g, [(k + j * .06, .4, s * (.018 + j * .055)) for j in np.linspace(0, 1, 5)])], .04, .6, .0055, "run", lift=.0) for s in (1, -1)]), "limethread")
    b.lo(form(4, 2), "leaf", cage=.03, like=g, dens=1.3)


def petals(b, n, long, wide, mat, tilt, low, thick=.024, start=0):
    one = lambda i, j: leaf(long, wide, thick, -.16, .10, i, j, shape=lambda t: (.42 + .58 * math.sin(min(1, t * 1.15) * math.pi * .62)) * math.sqrt(max(0, 1 - max(0, (t - .72) / .285) ** 2.4))).rot("z", tilt).move(x=.035)
    g = one(20, 10); g = push(g, noise(g.v, 14, 8) * .004); copies = around(n, "y", start)
    for m, o, _ in copies: b.hi(Geo(g.v @ m.T + o, g.f), mat)
    b.lo(one(*low), mat, cage=.03, copies=copies, like=g, dens=1.2)


def flower(b):
    """Open: she sees you. It looks up along +y."""
    petals(b, 5, .22, .20, "pink", 14, (3, 2))
    c = ball(.078, 40, 24, .72).move(y=.035); h = 0
    k = np.arange(46) + .5; up = 1 - k / 46 * 1.15; a = k * 2.39996; pts = np.stack([np.cos(a) * np.sqrt(1 - up ** 2), up, np.sin(a) * np.sqrt(1 - up ** 2)], 1); knots = [ball(.0125, 8, 6).move(*(q * [.078, .056, .078] + [0, .035, 0])) for q in pts]
    b.hi(c, "yellowfelt"); b.hi(join(*knots), "gold"); b.lo(lathe([(.086, .015), (.066, .078), (0, .102)], 7), "yellowfelt", cage=.02, like=c, dens=1.3)


def bud(b):
    """Closed: she does not see you."""
    pr = [(0, .0), (.045, .012), (.076, .07), (.066, .14), (.030, .21), (0, .25)]; g = lathe(np.array(spline([(a, y, 0) for a, y in pr], 46))[:, :2], 90)
    def wrap(v):                       # petals that lie around each other in a spiral
        a = np.arctan2(v[:, 0], v[:, 2]); w = ((a / TAU * 3 + v[:, 1] * 3.4) % 1); k = 1 + (.20 * w - .06) * smoothstep(.02, .08, v[:, 1]); v[:, 0] *= k; v[:, 2] *= k; return v
    g = g.warp(wrap); b.hi(g, "bud", 30)
    cup = lambda n, m: leaf(.15, .085, .014, -.62, .1, n, m).rot("z", 56).move(x=.052, y=.004); copies = around(4)
    for m, o, _ in copies: b.hi(Geo(cup(16, 8).v @ m.T + o, cup(16, 8).f), "leaf")
    b.lo(lathe([(.034, 0), (.088, .075), (.066, .155), (0, .25)], 7), "bud", cage=.04, like=g, dens=1.3)


# ------------------------------------------------------------------ fruit

BOW = [(.0, .0, 0), (.055, -.09, 0), (.085, -.20, 0), (.075, -.32, 0), (.025, -.42, 0)]        # from the stem down, the belly toward +x
soft5 = lambda a: 1 + .055 * math.cos(5 * a) - .012 * math.cos(10 * a)


def banana_form(n, k, stem=True, till=1.0):
    p = spline(BOW, n); t = np.linspace(0, 1, n); r = .056 * np.clip(np.sin(np.clip(t * .92 + .10, 0, 1) * math.pi), 0, 1) ** .42; r = np.minimum(r, .016 + np.maximum(t - .02, 0) * .9); r[-1] = .014
    m = max(2, int(n * till)); return sweep(p[:m], r[:m], k, shape=soft5 if k > 8 else None)


def stem(n=14, k=16): return sweep(spline([(.006, -.022, 0), (-.012, .045, 0), (-.03, .10, 0)], n), np.linspace(.0185, .022, n), k)


def banana(b):
    g = banana_form(70, 60); b.hi(g, "banana", 60); s = stem(); b.hi(s, "stem"); b.hi(ball(.017, 14, 8).move(*BOW[-1]), "tip")
    b.lo(banana_form(7, 7), "banana", cage=.03, like=g, dens=1.7); b.lo(stem(3, 5), "stem", cage=.02, like=s)


def flap(n, m, wide=.105, long=.30, thick=.009, outside=True):
    """One strip of peel that hangs over. It starts at the middle and falls to the side of +x."""
    path = spline([(.030, .045, 0), (.085, .075, 0), (.16, .045, 0), (.235, .008, 0), (long, .012, 0)], n + 1); v, f = [], []
    for i, (x, y, _) in enumerate(path):
        t = i / n; w = wide * .5 * (.45 + 1.1 * math.sin(math.pi * min(1, t * .86 + .10))) * (1 if t < 1 else .3)
        for j in range(m + 1): s = j / m * 2 - 1; v.append((x, y + .016 * (1 - s * s) + (thick * (1 - s ** 6) * (1 - t ** 8) if outside else 0), s * w))
    for i in range(n):
        for j in range(m): a = i * (m + 1) + j; q = (a, a + 1, a + m + 2, a + m + 1); f.append(q if outside else q[::-1])
    return Geo(v, f)


def peel(b):
    """Flat on the ground, with the stem up: what he throws."""
    n = 4; copies = around(n)
    for outside, mat in ((True, "banana"), (False, "pith")):
        g = flap(24, 12, outside=outside)
        for m, o, _ in copies: b.hi(Geo(g.v @ m.T + o, g.f), mat)
        b.lo(flap(4, 2, outside=outside), mat, cage=.012, copies=copies, like=g, dens=1.4)
    cap = lathe([(.044, .035), (.040, .066), (.022, .085), (.018, .12), (.024, .155), (0, .160)], 40); b.hi(cap, "banana"); b.hi(ball(.024, 20, 10, .5).move(y=.155), "tip")
    b.lo(lathe([(.05, .03), (.040, .068), (.020, .09), (.026, .16), (0, .166)], 6), "banana", cage=.02, like=cap)


def banana_open(b):
    """Half eaten, in the hand: flesh with a bite above, peel hanging down. The hand holds it at 0."""
    turn = lambda g: g.move(x=-.075, y=.30)
    whole = banana_form(70, 60); low = geo.cut(whole, [((0, -.20, 0), (0, 1, 0))]); b.hi(turn(low), "banana", 60)
    p = spline(BOW, 40)[4:26]; flesh = sweep(p, .043, 40); bite = [ball(.040, 24, 16).move(*(p[0] + np.array(o))) for o in ((.02, .02, .03), (-.025, .012, -.005), (.03, .0, -.03))]
    for q in bite: flesh = boolean(flesh, q)
    b.hi(turn(push(flesh, lambda v: .0025 * np.sin(np.arctan2(v[:, 0], v[:, 2]) * 9))), "flesh", 40)
    b.lo(turn(banana_form(7, 7)), "banana", cage=.03, like=turn(whole), dens=1.6)
    strips = []
    for i in range(3):
        g = flap(20, 10, wide=.10); b.hi(g.rot("z", -38).move(x=.02, y=.09).rot("y", i * 120 + 30), "banana"); g2 = flap(20, 10, wide=.10, outside=False); b.hi(g2.rot("z", -38).move(x=.02, y=.09).rot("y", i * 120 + 30), "pith")
    copies = around(3, "y", 30, (0, 0, 0))
    for out, mat in ((True, "banana"), (False, "pith")): q = lambda a, c: flap(a, c, wide=.10, outside=out).rot("z", -38).move(x=.02, y=.09); b.lo(q(4, 2), mat, cage=.012, copies=copies, like=q(20, 10), dens=1.3)


def bunch(b):
    """Five bananas on one stalk, hanging from 0."""
    g = banana_form(70, 60).move(x=.040, y=-.06).scale(1.18); copies = [(m @ Geo(np.eye(3), []).rot("z", -6 if i % 2 else 5).v.T, o, None) for i, (m, o, _) in enumerate(around(5))]
    for m, o, _ in copies: b.hi(Geo(g.v @ m.T + o, g.f), "banana", 60); e = np.array(BOW[-1]) + [.040, -.06, 0]; b.hi(ball(.02, 12, 8).move(*(m @ (e * 1.18))), "tip")
    b.lo(banana_form(5, 6).move(x=.040, y=-.06).scale(1.18), "banana", cage=.035, copies=copies, like=g, dens=1.5)
    s = lathe([(0, .10), (.024, .10), (.028, .02), (.07, -.05), (.08, -.10), (0, -.13)], 30); b.hi(s, "stem"); b.lo(lathe([(.03, .10), (.03, .02), (.085, -.09), (0, -.13)], 6), "stem", cage=.02, like=s)


def rock(b):
    """A stuffed boulder that rolls. Radius 0.5."""
    g = lump(geo.ico(.47, 5), .055, 3.2, 4); s = [plane_seam((.05, 0, 0), (1, .25, .1)), plane_seam((0, .06, 0), (.1, 1, -.3))]; g = sink(g, s, .045, .028, puff=.035, reach=.2, pucker=.6, tight=11)
    b.sewn(g, "rock", s, style="cross", step=.085, r=.009, wide=.028); b.compact(g, "rock", 200, cage=.05)


def soccer_ball(b):
    """Twelve black and twenty white panels, as on the real one. Radius 0.5."""
    gold = (1 + math.sqrt(5)) / 2; five = np.array([(0, s, t * gold) for s in (1, -1) for t in (1, -1)]); five = np.vstack([five, five[:, [2, 0, 1]], five[:, [1, 2, 0]]]) / math.hypot(1, gold)
    six = np.array([(a, c, d) for a in (1, -1) for c in (1, -1) for d in (1, -1)], float); more = np.array([(0, s * gold, t / gold) for s in (1, -1) for t in (1, -1)]); six = np.vstack([six, more, more[:, [2, 0, 1]], more[:, [1, 2, 0]]]) / math.sqrt(3)
    g = geo.ico(.5, 7); u = g.v / np.linalg.norm(g.v, axis=1)[:, None]; far = np.hstack([u @ five.T / 2.3274, u @ six.T / 2.2672]); order = np.sort(far, axis=1); gap = (order[:, -1] - order[:, -2]) * 2.4
    deep = np.exp(-(gap / .020) ** 2); puff = 1 - np.exp(-(gap / .11) ** 2); wr = noise(u, 16, 3) * np.exp(-(gap / .06) ** 2)
    v = u * (.482 + .020 * puff - .030 * deep + .006 * wr)[:, None]; own = far.argmax(1); face = np.array(g.f); which = own[face[:, 0]] < 12
    for on, mat in ((which, "black"), (~which, "white")): b.hi(Geo(v, face[on]), mat, 180)
    # Thread along each edge between two white panels, where a player can see it.
    out = []
    for i in range(20):
        for j in range(i):
            if six[i] @ six[j] < .7: continue
            m = six[i] + six[j]; m /= np.linalg.norm(m); t = np.cross(six[i], six[j]); t /= np.linalg.norm(t); p = np.array([m + t * k for k in np.linspace(-.17, .17, 9)]); p /= np.linalg.norm(p, axis=1)[:, None]; out.append((p * .474, p))
    b.hi(stitches(out, .055, .5, .0065, "ladder", .022), "darkthread"); b.lo(geo.ico(.497, 3), "white", cage=.04, like=geo.ico(.5, 5))


# ------------------------------------------------------------------ animals

def body(b, form, mat, seams, tris, style="whip", thread="thread", depth=.03, dens=1.0, step=.085, r=.009, wide=.026, only=None, **kw):
    """A stuffed, mirrored form with seams and thread."""
    g = lump(sink(form, seams, depth, depth * .8, puff=.012, reach=.18, pucker=.5, tight=12, **kw), .010, 3.2, 5); w = kw.get("where")
    b.sewn(g, mat, seams, keep=(lambda p, i: w(p, i) > .6) if w else None, thread=thread, style=style, step=step, r=r, wide=wide, only=only); b.compact(g, mat, tris, mirror=True, cage=.05, dens=dens); return g


MIDDLE = plane_seam((0, 0, 0), (1, 0, 0))


def oval(c, a, b_, n=26, tilt=0):
    """An oval outline in the plane x = c[0], for cloth on a flank."""
    return [(c[0], c[1] + math.sin(t) * b_ * (1 + .12 * math.sin(3 * t + tilt)), c[2] + math.cos(t) * a * (1 + .10 * math.cos(2 * t + tilt))) for t in np.linspace(0, TAU, n, endpoint=False)]


def round_patch(c, rx, ry, n=26):
    """An oval outline that looks toward +z."""
    return [(c[0] + math.cos(t) * rx, c[1] + math.sin(t) * ry, c[2]) for t in np.linspace(0, TAU, n, endpoint=False)]


def button_eye(b, ground, at, r=.05, twin=True):
    q, n = lay(ground, [at], r * .25); turn = np.array(n[0]); z = turn; x = np.cross((0, 1, 0), z); x /= np.linalg.norm(x); y = np.cross(z, x); m = np.stack([x, y, z], 1)
    put = lambda g: Geo(g.v @ m.T + q[0], g.f)
    for g, mat in ((ball(r, 30, 18, .55).rot("x", 90), "eyeblack"), (ball(r * .32, 14, 8, .5).rot("x", 90).move(x=r * .3, y=r * .35, z=r * .48), "white"), (ball(r * .16, 10, 6, .5).rot("x", 90).move(x=-r * .35, y=-r * .3, z=r * .46), "white")): b.twin(put(g), mat)


def leg(b, name, mat, foot, tall, r, dens=1.0, toe=1.25, footmat=None):
    """A stubby leg that hangs from 0. The foot is another cloth."""
    g = blob([(0, -k * tall, .0, r * (1.12 - .22 * k)) for k in np.linspace(0, .75, 16)] + [(0, -tall + r * .72, r * .10, r * toe * .92, r * .74, r * toe)], .012, 5); g = Geo(np.maximum(g.v, [-9, -tall, -9]), g.f)
    ring = plane_seam((0, -tall + foot, 0), (0, 1, 0)); g = sink(g, [ring], .02, .018, puff=.0, pucker=.7, tight=16); mid = g.v[:, 1]
    keep = np.array([mid[list(q)].mean() > -tall + foot for q in g.f]); F = np.array(g.f, dtype=object)
    b.hi(Geo(g.v, [q for q, k in zip(g.f, keep) if k]), mat, 180); b.hi(Geo(g.v, [q for q, k in zip(g.f, keep) if not k]), footmat or "hoof", 180); b.hi(stitches(cut_lines(g, ring), .06, .6, .008, "ladder", .02), "thread")
    b.compact(g, mat, 130, mirror=True, cage=.04, dens=dens)


def pig(b):
    g = blob([(0, .66, -.22, .47, .44, .46), (0, .65, .20, .45, .43, .44), (0, .58, 0, .46, .40, .5)], .02, 8); body(b, g, "pig", [MIDDLE, plane_seam((0, 0, .30), (0, .25, 1)), plane_seam((0, 0, -.40), (0, -.2, 1))], 620, only=(0, 1, 2))
    t = np.linspace(0, 1, 60); curl = np.stack([np.sin(t * TAU * 1.4) * .075, .80 + t * .12 + np.cos(t * TAU * 1.4) * .05, -.62 - t * .20], 1); g = sweep(curl, np.linspace(.040, .024, 60), 14); b.hi(g, "pig"); b.lo(sweep(curl[::6], np.linspace(.040, .024, 10), 5), "pig", cage=.02, like=g)
    for i, (x, z) in enumerate(((.25, .34), (-.25, .34), (.25, -.38), (-.25, -.38))): b.joint(f"pig.leg@{i}", (x, .40, z))
    b.joint("pig.head@0", (0, .84, .46))


def pig_head(b):
    g = blob([(0, .03, .14, .37, .34, .33), (0, -.10, .26, .30, .22, .24)], .017, 8); g = body(b, g, "pig", [MIDDLE], 460, only=(0,), where=lambda v, i: smoothstep(.10, .2, v[:, 1]) * 1.0)
    s = lathe([(0, .15), (.10, .15), (.155, .125), (.165, .07), (.15, 0)], 60).rot("x", 90).scale(1.1, .9, 1).move(y=-.05, z=.44); s = lump(s, .006, 8, 2); b.hi(s, "snout"); b.lo(lathe([(0, .158), (.135, .145), (.168, .08), (.15, 0)], 12).rot("x", 90).scale(1.1, .9, 1).move(y=-.05, z=.44), "snout", cage=.02, like=s, dens=1.2)
    b.twin(ball(.034, 20, 12, .6).rot("x", 90).scale(.8, 1.3, 1).move(x=.062, y=-.05, z=.592), "eyeblack"); b.hi(stitches([lay(s, round_patch((0, -.05, .7), .142, .115) + [(.142, -.05, .7)])], .05, .6, .0075, "run"), "thread")
    button_eye(b, g, (.155, .10, .6), .058)
    b.felt(g, round_patch((.25, -.06, .6), .065, .045), "blush", .010, twin=True)
    ear = lambda n, m: leaf(.30, .26, .035, .75, .12, n, m, shape=lambda t: math.sqrt(max(0, 1 - t ** 2.2))).rot("z", 40).rot("y", -58).move(x=.16, y=.28, z=.12); b.twin(ear(18, 10), "pig"); b.half_too(ear(4, 2), "pig", cage=.03, like=ear(18, 10))


def cow(b):
    g = blob([(0, 1.02, -.52, .47, .47, .46), (0, 1.02, .0, .47, .47, .5), (0, 1.05, .48, .45, .47, .44), (0, 1.38, .72, .26, .28, .30)], .024, 8)
    g = body(b, g, "cow", [MIDDLE, plane_seam((0, 0, .32), (0, .12, 1)), plane_seam((0, 0, -.50), (0, -.1, 1))], 760)
    b.felt(g, oval((.6, 1.16, -.30), .33, .22, tilt=1), "cowpatch", .016, thread="thread", twin=True); b.felt(g, oval((.6, 1.05, .46), .19, .25, tilt=3), "cowpatch", .016, thread="thread", twin=True); b.felt(g, oval((.5, 1.16, -.84), .16, .13, tilt=5), "cowpatch", .016, thread="thread", twin=True)
    u = blob([(0, .60, -.34, .23, .16, .24)] + [(x, .47, z, .035, .06, .035) for x in (.08, -.08) for z in (-.26, -.42)], .014, 4); b.hi(u, "blush"); b.lo(ball(1, 9, 6).scale(.24, .17, .25).move(y=.60, z=-.34), "blush", cage=.05, like=u)
    t = spline([(0, 1.28, -.93), (0, 1.20, -1.08), (.02, .92, -1.13), (0, .66, -1.10)], 40); f = sweep(t, .032, 14); b.hi(f, "cow"); q = blob([(0, .62, -1.10, .07, .13, .07), (0, .52, -1.10, .04, .08, .04)], .012, 3); b.hi(q, "cowpatch"); b.lo(sweep(t[::8], .032, 5), "cow", cage=.02, like=f); b.lo(ball(1, 7, 5).scale(.075, .16, .075).move(y=.59, z=-1.10), "cowpatch", cage=.03, like=q)
    for i, (x, z) in enumerate(((.27, .50), (-.27, .50), (.27, -.58), (-.27, -.58))): b.joint(f"cow.leg@{i}", (x, .74, z))
    b.joint("cow.head@0", (0, 1.52, .84))


def cow_head(b):
    g = blob([(0, .08, .08, .28, .27, .27), (0, -.06, .26, .22, .22, .24), (0, -.16, .40, .235, .175, .17)], .016, 8); ring = plane_seam((0, -.06, .335), (0, -.42, 1)); g = body(b, g, "cow", [ring], 460, style="ladder", step=.06)
    # A pink muzzle in front of the seam.
    m = Geo(push(g, .004).v, [q for q in g.f if ((g.v[list(q)].mean(0) - ring[0]) @ ring[1]) > .012]); b.hi(m, "snout", 180)
    for x in (.09,): b.twin(ball(.030, 18, 10, .6).rot("x", 90).scale(1.2, .8, 1).move(x=x, y=-.10, z=.562), "eyeblack")
    b.felt(g, round_patch((.185, .13, .33), .105, .13), "cowpatch", .012, thread="thread", twin=True, step=.055, r=.007)
    button_eye(b, g, (.155, .115, .6), .055)
    ear = lambda n, k: leaf(.28, .17, .03, .45, .16, n, k).rot("z", 8).rot("y", 12).move(x=.22, y=.17, z=.04); b.twin(ear(16, 8), "cowpatch"); b.half_too(ear(4, 2), "cowpatch", cage=.03, like=ear(16, 8))
    horn = lambda n, k: sweep(spline([(.12, .28, .06), (.21, .39, .06), (.19, .52, .08)], n), np.linspace(.055, .018, n), k); b.twin(horn(20, 16), "horn"); b.half_too(horn(4, 6), "horn", cage=.02, like=horn(20, 16))
    tuft = blob([(0, .33, .12, .10, .07, .09), (.05, .29, .20, .06, .07, .06), (-.04, .28, .21, .06, .08, .06)], .012, 3); b.hi(tuft, "cowpatch"); b.lo(ball(1, 8, 5).scale(.13, .10, .13).move(y=.31, z=.15), "cowpatch", cage=.03, like=tuft)


def horse(b):
    g = blob([(0, 1.16, -.50, .42, .43, .44), (0, 1.14, .0, .40, .41, .5), (0, 1.18, .46, .40, .44, .38), (0, 1.52, .66, .25, .30, .27), (0, 1.80, .80, .20, .28, .22)], .024, 8)
    g = body(b, g, "horse", [MIDDLE, plane_seam((0, 0, .34), (0, .15, 1)), plane_seam((0, 0, -.46), (0, -.1, 1))], 760)
    # Saddle cloth of felt.
    for mat, thick, w, z in (("blue", .024, .60, .30),):
        v = [];
        for t in np.linspace(-1, 1, 30): v.append((math.sin(t * w * 1.9) * .6, 1.14 + math.cos(t * w * 1.9) * .6, z))
        for t in np.linspace(1, -1, 30): v.append((math.sin(t * w * 1.9) * .6, 1.14 + math.cos(t * w * 1.9) * .6, -z))
        ring = np.array(v); q, n = lay(g, ring); rows = []; m = 14
        for k in range(m + 1): line = q[:30] + (q[30:][::-1] - q[:30]) * (k / m); rows.append(np.array([a + c * thick * (1 if 0 < k < m else .2) for a, c in zip(*lay(g, line))]))
        s = Geo(np.concatenate(rows), [(k * 30 + i, k * 30 + i + 1, (k + 1) * 30 + i + 1, (k + 1) * 30 + i) for k in range(m) for i in range(29)]); s = s if normals(s)[15 + 7 * 30][1] > 0 else s.flip(); b.hi(s, mat); c = rows[1]; b.hi(stitches([(rows[1][1:-1], np.tile([0, 1., 0], (28, 1))), (rows[-2][1:-1], np.tile([0, 1., 0], (28, 1)))], .09, .6, .012, "run"), "goldthread")
    for i in range(7):
        t = i / 6; p = np.array([0, 2.06 - .72 * t, .74 - .42 * t ** .8]); f = limb([p + (0, .02, .03), p + (.10, .03, -.10), p + (.17, -.14, -.12)], [.062, .066, .038], 14, 14); b.twin(f, "mane")
    mane = lambda n, k: sweep(spline([(0, 2.10, .72), (0, 1.82, .50), (0, 1.50, .32), (0, 1.36, .22)], n), np.interp(np.linspace(0, 1, n), [0, .15, .8, 1], [.07, .15, .15, .05]), k); b.lo(mane(7, 7), "mane", cage=.07, like=mane(20, 20))
    strands = [limb([(x * .2, 1.42, -.82), (x * .7, 1.40, -1.05), (x, 1.05, -1.16 + abs(x) * .3), (x * .8, .72 + abs(x), -1.10)], [.05, .075, .065, .03], 12, 18) for x in (-.09, -.03, .035, .09)]; b.hi(join(*strands), "mane")
    tl = lambda n, k: sweep(spline([(0, 1.42, -.80), (0, 1.38, -1.05), (0, 1.05, -1.14), (0, .74, -1.08)], n), np.interp(np.linspace(0, 1, n), [0, .3, .7, 1], [.06, .12, .15, .05]), k); b.lo(tl(6, 6), "mane", cage=.06, like=tl(20, 20))
    for i, (x, z) in enumerate(((.23, .46), (-.23, .46), (.23, -.54), (-.23, -.54))): b.joint(f"horse.leg@{i}", (x, .90, z))
    b.joint("horse.head@0", (0, 1.98, .86))


def horse_head(b):
    g = blob([(0, .06, .04, .21, .23, .22), (0, -.05, .24, .165, .175, .22), (0, -.12, .43, .150, .135, .14)], .015, 8); ring = plane_seam((0, 0, .39), (0, -.25, 1)); g = body(b, g, "horse", [ring], 440, style="ladder", step=.055)
    b.hi(Geo(push(g, .004).v, [q for q in g.f if ((g.v[list(q)].mean(0) - ring[0]) @ ring[1]) > .012]), "mane", 180)
    b.felt(g, [(math.sin(t) * .045 * (1.4 if math.cos(t) > 0 else .8), .09 + math.cos(t) * .11, .7) for t in np.linspace(0, TAU, 18, endpoint=False)], "mane", .012)
    b.twin(ball(.026, 16, 10, .6).rot("x", 90).move(x=.065, y=-.09, z=.558), "eyeblack"); button_eye(b, g, (.4, .08, .12), .055)
    ear = lambda n, k: leaf(.20, .13, .03, .1, .3, n, k).rot("z", 74).move(x=.11, y=.22, z=-.02); b.twin(ear(14, 8), "horse"); b.half_too(ear(3, 2), "horse", cage=.03, like=ear(14, 8))
    f = join(*[limb([(x, .27, -.06), (x * 1.5, .30, .08), (x * 1.3, .16, .20)], [.05, .055, .03], 12, 12) for x in (-.05, .01, .06)]); b.hi(f, "mane"); q = lambda n, m: sweep(spline([(0, .27, -.10), (0, .31, .08), (0, .17, .22)], n), np.linspace(.09, .05, n), m); b.lo(q(5, 6), "mane", cage=.05, like=q(20, 16))


def trex(b):
    g = blob([(0, 1.05, -.10, .52, .52, .54), (0, 1.35, .08, .47, .50, .44), (0, 1.75, .20, .33, .40, .32), (0, .92, -.60, .34, .34, .42), (0, .82, -1.02, .22, .22, .36), (0, .84, -1.42, .12, .12, .30)], .026, 9)
    g = body(b, g, "rex", [MIDDLE, plane_seam((0, 0, -.42), (0, .15, 1))], 820, where=lambda v, i: 1 - smoothstep(-.05, .1, v[:, 2]) if i == 0 else np.ones(len(v)))
    belly = [(0, 1.98, 1), (.17, 1.80, 1), (.26, 1.45, 1), (.31, 1.10, 1), (.22, .78, 1), (0, .66, 1), (-.22, .78, 1), (-.31, 1.10, 1), (-.26, 1.45, 1), (-.17, 1.80, 1)]; b.felt(g, spline(belly + belly[:1], 60)[:-1], "belly", .02, thread="thread", step=.08)
    for y in (.98, 1.20, 1.42, 1.62): b.hi(stitches([lay(g, [(x, y - .03 + x * x * .4, 1) for x in np.linspace(-.20, .20, 12)], .022)], .06, .6, .009, "run"), "limethread")
    spine = spline([(0, 2.10, -.02), (0, 1.75, -.16), (0, 1.38, -.42), (0, 1.22, -.72), (0, 1.03, -1.08), (0, .93, -1.45)], 60)
    for i, k in enumerate((3, 13, 23, 33, 43, 52)): p = spine[k]; d = spine[min(59, k + 2)] - spine[k - 2]; a = math.degrees(math.atan2(d[1], -d[2])); s = .26 * (1 - .10 * i); q, n = lay(g, [p]); spike(b, q[0], n[0], s)
    for i, (x, z) in enumerate(((.33, -.10), (-.33, -.10))): b.joint(f"trex.leg@{i}", (x, .92, z))
    for i, x in enumerate((.36, -.36)): b.joint(f"trex.arm@{i}", (x, 1.58, .30), 14 if x > 0 else -14)
    b.joint("trex.head@0", (0, 2.02, .22)); b.joint("trex.jaw@0", (0, 1.98, .34))


def spike(b, at, up, s):
    """A soft felt fin that stands on a back, thin from side to side."""
    a = math.degrees(math.atan2(up[2], up[1])); f = lambda n, k: lathe([(s * .42, -.03), (s * .40, s * .25), (s * .24, s * .62), (s * .06, s * .92), (0, s * .97)][::1], n).scale(.34, 1, 1).rot("x", a).move(*at)
    b.hi(subdivide(f(24, 0), 1), "spike"); b.lo(lathe([(s * .44, -.03), (s * .28, s * .60), (0, s)], 6).scale(.36, 1, 1).rot("x", a).move(*at), "spike", cage=.02, like=f(24, 0), dens=.7)


def trex_head(b):
    g = blob([(0, .16, .02, .33, .30, .32), (0, .14, .34, .31, .20, .30), (0, .12, .60, .27, .17, .20)], .018, 7); g = g.warp(lambda v: np.stack([v[:, 0], np.where(v[:, 1] < .0, v[:, 1] * .30, v[:, 1]), v[:, 2]], 1))
    g = body(b, g, "rex", [MIDDLE], 560, where=lambda v, i: smoothstep(.12, .2, v[:, 1]))
    # A white ring of felt behind the button, and a thin brow well above it: a dark eye under a dark fold is lost from far away.
    p, n = lay(g, [(.6, .24, .22)]); b.twin(ball(.118, 34, 20, .35).rot("x", 90).rot("y", math.degrees(math.atan2(n[0][0], n[0][2]))).move(*p[0]), "white"); button_eye(b, g, (.66, .24, .23), .078)
    q, m = lay(g, [(.27, .44, .22)]); b.twin(ball(1, 26, 16).scale(.055, .038, .12).rot("z", -28).move(*(q[0] + m[0] * .012)), "rex"); b.twin(ball(.028, 16, 10, .6).rot("x", 60).move(x=.10, y=.235, z=.745), "eyeblack")
    tooth = lambda n: lathe([(.040, .02), (.034, -.03), (.014, -.085), (0, -.095)][::-1], n)
    spots = [(.235, .02, .62), (.265, .02, .48), (.285, .02, .34), (.13, .02, .755)]
    for p in spots: b.twin(tooth(18).move(*p), "white")
    b.lo(tooth(5).move(*spots[0]), "white", cage=.02, copies=both_sides([(np.eye(3), np.array(p) - spots[0], None) for p in spots]), like=tooth(18).move(*spots[0]))
    for p, s in (((0, .44, -.02), .22), ((0, .33, -.26), .24)): q, n = lay(g, [p]); spike(b, q[0], n[0], s)


def trex_jaw(b):
    g = blob([(0, -.08, .10, .24, .10, .22), (0, -.08, .36, .235, .085, .22), (0, -.07, .50, .20, .075, .14)], .014, 6); g = g.warp(lambda v: np.stack([v[:, 0], np.minimum(v[:, 1], -.02), v[:, 2]], 1)); b.hi(g, "rex"); b.compact(g, "rex", 220, mirror=True, cage=.05)
    b.felt(g, [(math.cos(t) * .16, .5, .30 + math.sin(t) * .27) for t in np.linspace(0, TAU, 24, endpoint=False)], "tongue", .022)
    tooth = lathe([(.034, -.03), (.028, .02), (.010, .062), (0, .07)], 16)
    for p in ((.19, .0, .46), (.20, .0, .28)): b.twin(tooth.move(*p), "white"); b.half_too(lathe([(.034, -.03), (.024, .03), (0, .07)], 5).move(*p), "white", cage=.02, like=tooth.move(*p), dens=.6)


def trex_arm(b):
    g = blob([(0, 0, 0, .105), (0, -.06, .06, .095), (0, -.13, .14, .08), (0, -.14, .24, .075), (.03, -.13, .32, .035), (-.03, -.13, .32, .035)], .011, 4); b.hi(g, "rex"); b.compact(g, "rex", 150, mirror=True, cage=.04)


def trex_leg(b):
    g = blob([(0, -.02, 0, .27, .32, .30), (0, -.34, .02, .20, .24, .21), (0, -.60, .02, .17, .20, .17), (0, -.80, .12, .20, .12, .28), (.11, -.82, .38, .08, .09, .10), (-.11, -.82, .38, .08, .09, .10), (0, -.82, .41, .08, .09, .10)], .017, 5); g = Geo(np.maximum(g.v, [-9, -.92, -9]), g.f)
    ring = plane_seam((0, -.52, 0), (0, 1, 0)); g = body(b, g, "rex", [ring], 340, style="ladder", step=.07)
    for x, z in ((.11, .47), (-.11, .47), (0, .50)): c = ball(.042, 14, 10).scale(1, .9, 1.5).move(x=x, y=-.86, z=z); b.hi(c, "white")


# ------------------------------------------------------------------ other vehicles

def cushion_car(b, side, wide, paint, seams, tris, top=0.0, from_y=1.0, to_y=2.0, voxel=.02, round_=.13):
    g = stuffed_side(side, wide, round_, voxel); g = g.warp(lambda v: np.stack([v[:, 0] * (1 - top * smoothstep(from_y, to_y, v[:, 1])), v[:, 1], v[:, 2]], 1))
    g = lump(sink(g, [s for s, _ in seams], .032, .026, puff=.03, reach=.22, pucker=.55, tight=11, where=lambda v, i: seams[i][1](v)), .010, 3, 4)
    b.sewn(g, paint, [s for s, _ in seams], keep=lambda p, i: seams[i][1](p) > .6, style="pair", step=.10, r=.011, wide=.032); b.compact(g, paint, tris, mirror=True, cage=.06); return g


def lamps(b, y, z, x=.36):
    b.joint("eye@0", (x, y, z)); b.joint("eye@1", (-x, y, z))


def window_on(b, g, line):
    for m in (1, -1) if line[0][0] == line[1][0] or min(p[0] for p in line) > 0 else (1,):
        p, (e, n) = patch(g, geo.fillet([(x * m, y, z) for x, y, z in line], .06, 4, closed=True), .026, puff=.018); b.hi(p, "window"); b.hi(piping(e, .016, 8), "thread")


def jeep(b):
    """Red, open, square: seats and a roll bar can be seen from behind."""
    everywhere = lambda v: np.ones(len(v)); flank = lambda v: smoothstep(.45, .52, np.abs(v[:, 0]))
    side = [(-1.22, .78), (1.20, .78), (1.28, .88), (1.28, 1.26), (1.20, 1.36), (.44, 1.44), (.40, 1.46), (-1.22, 1.46), (-1.28, 1.36)]
    g = stuffed_side(side, 1.20, .09); g = boolean(g, bevel(box(.96, .9, 1.38).move(y=1.47, z=-.42), .07, 3)); g = melt([g], .018, 4)
    seams = [plane_seam((0, 1.14, 0), (0, 1, 0)), plane_seam((0, 0, .46), (0, 0, 1)), plane_seam((0, 0, -.48), (0, 0, 1))]; out = lambda v: ((np.abs(v[:, 0]) > .52) | (np.abs(v[:, 2]) > 1.17)) * 1.0
    g = lump(sink(g, seams, .032, .026, puff=.022, reach=.2, pucker=.5, tight=11, where=lambda v, i: out(v)), .009, 3, 4); b.sewn(g, "red", seams, keep=lambda p, i: out(p) > .6, style="pair", step=.10, r=.011, wide=.032); b.compact(g, "red", 900, mirror=True, cage=.06)
    for z in (-.02, -.72):
        for x in (.24,): s = blob([(x, 1.14, z, .20, .10, .20), (x, 1.38, z - .20, .19, .26, .085)], .015, 6); s = sink(s, [plane_seam((x, 0, 0), (1, 0, 0))], .015, .018, pucker=.5); b.twin(s, "tan"); b.half_too(geo.reduce(s, 90), "tan", cage=.05, like=s)
    hoop = [(-.50, 1.40, -.34), (-.50, 1.95, -.38), (-.38, 2.08, -.38), (.38, 2.08, -.38), (.50, 1.95, -.38), (.50, 1.40, -.34)]; h = sweep(fillet(hoop, .1, 6), .052, 16); b.hi(h, "tan"); b.lo(sweep(fillet(hoop, .1, 1), .052, 6), "tan", cage=.02, like=h)
    w = [(-.52, 1.42, .44), (-.48, 1.90, .28), (.48, 1.90, .28), (.52, 1.42, .44)]; h = sweep(fillet(w, .09, 6), .045, 16); b.hi(h, "red"); b.lo(sweep(fillet(w, .09, 1), .045, 6), "red", cage=.02, like=h)
    pane = lambda n: Geo([(x * (.50 - .035 * t), 1.44 + .44 * t, .43 - .145 * t) for t in np.linspace(0, 1, n) for x in np.linspace(-1, 1, n)], [(i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j) for i in range(n - 1) for j in range(n - 1)]); q = pane(12); b.hi(q, "window"); b.hi(q.flip().move(z=-.02), "window"); b.lo(pane(2), "window", cage=.01, dens=.6); b.lo(pane(2).flip().move(z=-.02), "window", cage=.01, dens=.4)
    for z in (.82, -.82):
        arch = [(.74, .62 + .50 * math.sin(a), z + .60 * math.cos(a)) for a in np.linspace(math.radians(18), math.radians(162), 30)]; f = sweep(arch, .085, 16).warp(lambda v: np.stack([.74 + (v[:, 0] - .74) * 1.9, v[:, 1], v[:, 2]], 1)); b.twin(f, "black"); b.half_too(sweep(arch[::6] + arch[-1:], .085, 6).warp(lambda v: np.stack([.74 + (v[:, 0] - .74) * 1.9, v[:, 1], v[:, 2]], 1)), "black", cage=.03, like=f)
    for z in (1.36, -1.34): f = limb([(-.58, .86, z), (0, .86, z), (.58, .86, z)], [.085] * 3, 16, 20); b.hi(f, "tan"); b.lo(sweep([(-.62, .86, z), (.62, .86, z)], .088, 7), "tan", cage=.03, like=f)
    grin = [(-.24, 1.13, 1.4), (0, 1.07, 1.4), (.24, 1.13, 1.4), (.14, 1.00, 1.4), (0, .97, 1.4), (-.14, 1.00, 1.4)]; p, (e, n) = patch(g, spline(grin + grin[:1], 50)[:-1], .016); b.hi(p, "black"); b.hi(stitches([(e, n)], .07, .6, .009, "run"), "thread")
    lamps(b, 1.24, 1.24, .40); b.joint("wheel@4", (0, 1.24, -1.44), 90, .62)
    for i, (x, z) in enumerate(((.74, .82), (-.74, .82), (.74, -.82), (-.74, -.82))): b.joint(f"wheel@{i}", (x, .47, z), 0 if x > 0 else 180, .78)


def van(b):
    """A round delivery van. The colour comes from the game, so its cloth is pale here."""
    side = [(-1.36, .52), (1.24, .52), (1.38, .66), (1.38, 1.06), (1.22, 1.22), (.94, 1.30), (.62, 1.86), (.44, 1.94), (-1.24, 1.94), (-1.38, 1.80)]; f = lambda v: smoothstep(.45, .52, np.abs(v[:, 0]))
    g = cushion_car(b, side, 1.30, "paint", [(plane_seam((0, 1.16, 0), (0, 1, 0)), lambda v: 1.0 * ((np.abs(v[:, 0]) > .5) | (np.abs(v[:, 2]) > 1.2))), (plane_seam((0, 0, .30), (0, 0, 1)), f), (plane_seam((0, 0, -.42), (0, 0, 1)), f)], 760, .16, 1.2, 1.94)
    window_on(b, g, [(-.46, 1.36, 1.05), (.46, 1.36, 1.05), (.42, 1.72, .84), (-.42, 1.72, .84)])
    for z0, z1 in ((.84, .38), (.22, -.34), (-.50, -1.18)): window_on(b, g, [(.7, 1.30, z0), (.7, 1.70, z0 - (.14 if z0 > .8 else 0)), (.7, 1.70, z1), (.7, 1.30, z1)])
    window_on(b, g, [(.44, 1.32, -1.6), (.40, 1.70, -1.6), (-.40, 1.70, -1.6), (-.44, 1.32, -1.6)])
    for z in (1.42, -1.42): s = limb([(-.58, .62, z), (0, .61, z), (.58, .62, z)], [.085] * 3, 16, 20); b.hi(s, "white"); b.lo(sweep([(-.62, .62, z), (.62, .62, z)], .088, 7), "white", cage=.03, like=s)
    lamps(b, .98, 1.32, .42)
    for i, (x, z) in enumerate(((.62, .80), (-.62, .80), (.62, -.82), (-.62, -.82))): b.joint(f"wheel@{i}", (x, .40, z), 0 if x > 0 else 180, .66)


def tractor(b):
    side = [(-.72, .74), (1.20, .74), (1.30, .84), (1.30, 1.22), (1.18, 1.34), (.10, 1.40), (-.02, 1.02), (-.66, 1.02)]; f = lambda v: smoothstep(.22, .27, np.abs(v[:, 0]))
    g = cushion_car(b, side, .66, "paint", [(plane_seam((0, 1.06, 0), (0, 1, 0)), f), (plane_seam((0, 0, .60), (0, 0, 1)), lambda v: np.ones(len(v)))], 460, 0, round_=.1)
    s = blob([(0, 1.16, -.42, .26, .10, .24), (0, 1.36, -.66, .25, .24, .08)], .016, 6); b.hi(s, "tan"); b.lo(half_low(s, 130), "tan", cage=.05, copies=both_sides(None), like=s)
    p = [(.16, 1.30, .92), (.16, 1.80, .92), (.18, 1.96, .86)]; h = sweep(spline(p, 24), .05, 14); b.hi(h, "chrome"); b.lo(sweep(spline(p, 4), .05, 6), "chrome", cage=.02, like=h)
    for z in (-.44,): arch = [(.56, .66 + .76 * math.sin(a), z + .76 * math.cos(a)) for a in np.linspace(math.radians(25), math.radians(155), 30)]; h = sweep(arch, .075, 14).warp(lambda v: np.stack([.52 + (v[:, 0] - .56) * 2.4, v[:, 1], v[:, 2]], 1)); b.twin(h, "paint"); b.half_too(sweep(arch[::6] + arch[-1:], .075, 6).warp(lambda v: np.stack([.52 + (v[:, 0] - .56) * 2.4, v[:, 1], v[:, 2]], 1)), "paint", cage=.03, like=h)
    ring = [(math.cos(a) * .19, 1.50 + math.sin(a) * .16, -.02 + math.sin(a) * .10) for a in np.linspace(0, TAU, 30)]; h = sweep(ring, .028, 10, caps=False); b.hi(h, "black"); b.lo(sweep(ring[::3][:-1] + ring[:1], .028, 4, caps=False), "black", cage=.01, like=h, dens=.6); h = sweep([(0, 1.30, .16), (0, 1.50, -.02)], .03, 10); b.hi(h, "black"); b.lo(sweep([(0, 1.30, .16), (0, 1.50, -.02)], .03, 4), "black", cage=.01, dens=.5)
    lamps(b, 1.18, 1.26, .20)
    for i, (x, z, _) in enumerate(((.58, -.44, 1), (-.58, -.44, 1), (.48, .86, 0), (-.48, .86, 0))): b.joint(f"wheel@{i}", (x, .64 if _ else .37, z), 0 if x > 0 else 180, 1.06 if _ else .61)


def half_low(g, tris): return snap_middle(geo.reduce(half(g), tris // 2))


MODELS = {
    "cord": vine_cord, "leaf": vine_leaf, "flower": flower, "bud": bud, "banana": banana, "bananaOpen": banana_open, "peel": peel, "bunch": bunch, "ball": soccer_ball, "rock": rock,
    "wheel": truck_wheel, "axle": truck_axle, "eye": eye, "truck": truck_body, "jeep": jeep, "van": van, "tractor": tractor,
    "pig.head": pig_head, "pig.leg": lambda b: leg(b, "pig.leg", "pig", .13, .40, .135), "pig": pig,
    "cow.head": cow_head, "cow.leg": lambda b: leg(b, "cow.leg", "cow", .17, .74, .15), "cow": cow,
    "horse.head": horse_head, "horse.leg": lambda b: leg(b, "horse.leg", "horse", .20, .90, .135), "horse": horse,
    "trex.head": trex_head, "trex.jaw": trex_jaw, "trex.arm": trex_arm, "trex.leg": trex_leg, "trex": trex,
}

if __name__ == "__main__":
    run("world/toys", MODELS, dyes, 1024, quality=(80, 82), half=False)
