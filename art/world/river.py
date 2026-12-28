"""What only the rivers have: the mill and its wheel, the bridge, the swim ring and the banana basket of the jeeps, the rails on which drifting vines
slide, and the place of Lu the loop.
Usage: see bench.py. Writes public/models/world/river.*  The cloth is that of scenery.py, so mill, barn and trees are one family.
src/scene/things/river.ts bends the bridge into its hump, so it is flat here. Then run lighten.mjs.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import sew, scenery
from sew import cloth, plane_seam, sink, lump, stitches, patch, limb, leaf, piping
from bench import run, around, both_sides
import geo
from geo import Geo, TAU, ball, bevel, box, fillet, join, lathe, melt, noise, prism, push, smoothstep, spline, sweep
from scenery import bark_form, ridge, roof, wall, windows


def dyes():
    scenery.dyes()
    cloth("roofteal", "felt", "#2f8f92", deep="#17565f", light="#79c3b6", scale=2); cloth("roofteal2", "felt", "#277f86", deep="#144d58", light="#63b2aa", scale=2)
    cloth("log", "fabric", "#a86c40", deep="#673c2c", light="#d9a267", scale=2); cloth("board", "canvas", "#e9bd7c", deep="#a87344", light="#fbe0ac", scale=1.5); cloth("board2", "canvas", "#d8a263", deep="#96613a", light="#f1cb90", scale=1.5)
    cloth("rope", "satin", "#f6dfb0", deep="#b98d58", light="#fff6dc", vary=.4, scale=2); cloth("stream", "satin", "#39a7ea", deep="#1668bd", light="#b6ecff", scale=1.2); cloth("foam", "felt", "#ffffff", deep="#bcdcf2", vary=.4)
    cloth("red", "fabric", "#e4483a", deep="#96222c", light="#ff8f73", scale=2); cloth("teal", "felt", "#2aa6a0", deep="#146a70", light="#84d8c4"); cloth("weave", "fabric", "#c98d56", deep="#7f4f30", light="#e9bd84")
    cloth("bar", "canvas", "#ffb52e", deep="#d97a14", light="#ffdf86", weave=22); cloth("heart", "felt", "#e8473c", deep="#a1262f", light="#ff8a72"); cloth("leaves", "plush", "#3f9a4a", deep="#1c6040", light="#72b858")


def turned(g, m, o=(0, 0, 0)): return Geo(g.v @ np.asarray(m).T + np.asarray(o), g.f)
def stick(a, c, r, n=14, steps=16): return limb([a, tuple((np.array(a) + np.array(c)) / 2), c], [r, r * 1.04, r], n, steps)
def rod(a, c, r, n=5, caps=False): return sweep([a, c], r, n, caps=caps)


# ------------------------------------------------------------------ the mill

WHEEL = (-.42, 1.72, 2.68)         # its middle in the mill, 1.30 is its radius
RIM = 1.30


def mill(b):
    """1.7 wide, 5 high, 6 deep. Its narrow side with the wheel looks along +z, to the player. The wheel is a model of its own."""
    W, z0, z1, H = .70, -2.85, 2.25, 3.05; D, mid = z1 - z0, (z0 + z1) / 2; gable = [(-W, .9), (W, .9), (W, H), (0, 4.42), (-W, H)]
    g, s = wall(gable, D, [1.3, 1.7, 2.1, 2.5, 2.9, 3.3, 3.7]); b.sewn(g.move(z=mid), "cream", [(p + [0, 0, mid], n) for p, n in s], style="run", step=.14, r=.014, only=(1, 3, 5), long=.5)
    base = melt([box(W * 2 + .14, 1.85, D + .14).move(0, .22, mid)], .04, 6)
    cuts = [plane_seam((0, y, 0), (0, 1, 0)) for y in (-.38, .02, .42, .82)] + [plane_seam((0, 0, z), (0, 0, 1)) for z in np.linspace(z0 + .5, z1 - .4, 7)] + [plane_seam((x, 0, 0), (1, 0, 0)) for x in (-.28, .25)]
    base = lump(sink(base, cuts, .055, .045, puff=.05, reach=.2, pucker=.5, tight=6), .02, 1.6, 2); b.hi(base, "stone")
    # Timber on the cloth, half sunk into it.
    beams = [((x, 1.12, z), (x, H, z)) for x in (-W, W) for z in (z0, -1.2, .55, z1)] + [((x, y, z0), (x, y, z1)) for x in (-W, W) for y in (1.12, 2.1, H - .02)] + [((-W, y, z), (W, y, z)) for y in (1.12, H) for z in (z0, z1)] + [((x, 2.1, z), (x, 1.15, z + .8)) for x in (-W, W) for z in (z0, .55)]
    for a, c in beams: b.hi(stick(a, c, .068), "log")
    low = prism([(0, 1.1), (W, 1.1), (W, H), (0, 4.42)], D).move(z=mid); low = Geo(low.v, [q for q in low.f if not all(abs(low.v[i][0]) < 1e-6 for i in q) and not all(low.v[i][1] < 1.11 for i in q)]); b.half_too(low, "cream", cage=.12, hard=40, dens=.95)
    f = box(W + .09, 1.82, D + .18).move((W + .09) / 2, .23, mid); f = Geo(f.v, [q for q in f.f if not all(f.v[i][0] < 1e-6 for i in q) and not all(f.v[i][1] < -.6 for i in q)]); b.half_too(f, "stone", cage=.09, hard=40, dens=.8)
    line = [(0, 4.62), (.46, 3.78), (.90, 2.92)]; roof_at(b, line, D + .50, mid + .02)
    for z in (z1 + .27, z0 - .23): q = [(0, 4.56, z), (.46, 3.70, z), (.90, 2.84, z)]; t = sweep(spline(q, 30), .08, 14); b.twin(t, "white"); b.half_too(sweep(q[::2], .085, 5), "white", cage=.10, like=t, dens=.7)
    windows(b, .56, .66, [(W + .02, 2.55, z, 90) for z in (-1.95, -.35, 1.4)] + [(-W - .02, 2.55, z, -90) for z in (-1.95, -.35, 1.4)], .9)
    # A door to the water, and sacks of flour beside it, on both long sides.
    arch = [(-.30, 0), (.30, 0), (.30, .95)] + [(math.cos(t) * .30, .95 + math.sin(t) * .26) for t in np.linspace(0, math.pi, 10)][1:-1] + [(-.30, .95)]
    for side in (90, -90):
        put = lambda q: q.move(.35, .12, W + .06).rot("y", side)
        for q, mat in ((bevel(prism([(x * 1.28, y * 1.08) for x, y in arch], .12), .03, 2), "white"), (bevel(prism(arch, .2), .04, 2), "door"), (ball(.04, 14, 10).move(.18, .62, .12), "gold")): b.hi(put(q), mat)
        for x, y, r in ((-.52, .22, .22), (-.92, .20, .20), (-.70, .50, .18)): q = sack(r); b.hi(put(q.move(x=x, y=y - .12, z=.22)), "board"); b.hi(put(piping([(math.cos(a) * r * .42 + x, y - .12 + r * .92, math.sin(a) * r * .42 + .22) for a in np.linspace(0, TAU, 20)[:-1]], .02, 8, True)), "twine")
    L = [(x * 1.3, y * 1.08) for x, y in [(-.30, 0), (.30, 0), (.30, .95), (0, 1.24), (-.30, .95)]]; g2 = prism(L, .16).move(.35, .12, W + .09); b.half_too(Geo(g2.v, g2.f[1:]).rot("y", 90), "door", cage=.07, hard=30, dens=.9)
    for x, y, r in ((-.52, .22, .23), (-.92, .20, .21), (-.70, .50, .19)): b.half_too(lathe([(r * .9, -r), (r * 1.05, 0), (.02, r * 1.2)], 6).move(x, y, .22).move(0, 0, W + .06).rot("y", 90), "board", cage=.05, dens=.6)
    trough(b)


def roof_at(b, line, deep, z):
    """The roof of scenery.py, moved along the house."""
    his, los = len(b.his), len(b.los); roof(b, line, deep, .10, ("roofteal", "roofteal2", "roofteal")); ridge(b, line[0][1] + .12, deep + .02, .11, "white")
    b.his[his:] = [(g.move(z=z), *rest) for g, *rest in b.his[his:]]
    for p in b.los[los:]: p.geo = p.geo.move(z=z); p.like = p.like and p.like.move(z=z)


def sack(r): g = geo.ico(r, 4); g = Geo(np.stack([g.v[:, 0], g.v[:, 1] * (1 + .25 * (g.v[:, 1] > 0)), g.v[:, 2]], 1), g.f); return push(g, noise(g.v, 9, 3) * .012)


def trough(b):
    """The gutter over the wheel, the satin that runs over it, and the basin below."""
    x, y, z = WHEEL; top = y + RIM + .13
    bed = [((.78, top + .10, z), (x + .10, top, z))]
    for a, c in bed:
        for dz in (-.24, .24): b.hi(stick((a[0], a[1] + .10, z + dz), (c[0], c[1] + .10, z + dz), .055), "log")
        g = bevel(box(1.12, .07, .50), .02, 2).rot("z", 5).move((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, z); b.hi(g, "board"); b.lo(box(1.16, .20, .60).rot("z", 5).move((a[0] + c[0]) / 2, (a[1] + c[1]) / 2 + .05, z), "board", cage=.07, hard=30, dens=.7)
    for px in (.74, .02): b.hi(stick((px, top + .02, z), (px, top - .42, z - .45), .05), "log"); b.lo(rod((px, top + .02, z), (px, top - .42, z - .45), .055, 4), "log", cage=.03, dens=.5)
    # The water: along the gutter, then down over the right side of the wheel, as he sees it.
    r = RIM + .10; path = [(.80, top + .13, z), (x + .18, top + .07, z)] + [(x - math.sin(a) * r, y + math.cos(a) * r, z) for a in np.linspace(.20, 2.05, 9)]; path += [(path[-1][0] - .02, .52, z)]
    cloth_ = lambda n, m, puffs: ribbon(spline(path, n), .20, m, puffs); g = cloth_(110, 24, 1); b.hi(g, "stream"); b.hi(join(*[stitches([lay_on(g, spline(path, 60), dz)], .15, .55, .013, "run") for dz in (-.11, 0, .11)]), "foam"); b.lo(cloth_(11, 2, 0), "stream", cage=.07, like=g, dens=.9)
    # The same water from the front, where the player is: a broad arc before the paddles that ends in the tub.
    arc = lambda n, m, puffs: veil(x, y, z + .27, r, n, m, puffs); g = arc(70, 14, 1); b.hi(g, "stream"); b.lo(arc(8, 1, 0), "stream", cage=.09, like=g, dens=.95)
    b.hi(join(*[stitches([(np.array([(x - math.sin(a) * k, y + math.cos(a) * k, z + .33) for a in np.linspace(.25, 1.75, 50)]), np.tile([0, 0, 1.], (50, 1)))], .15, .55, .015, "run") for k in (r - .02, r + .12)]), "foam")
    # A tub of stones down to the ground, however the ground falls away.
    tub = lambda n, k: [(math.cos(a) * (1.18 + k) + x - .42, math.sin(a) * (.50 + k) + z + .06) for a in np.linspace(0, TAU, n + 1)[:-1]]; bowl = [(px, .36, pz) for px, pz in tub(39, 0)]
    b.hi(lump(piping(bowl, .14, 16, True), .02, 3, 1), "stone")
    for h in (.12, -.12, -.36, -.60): b.hi(lump(piping([(px, h, pz) for px, pz in tub(39, -.02)], .15, 14, True), .03, 3, 2 + h), "stone")
    out = tub(11, .15); b.lo(Geo([(px, h, pz) for h in (-.7, .46) for px, pz in out] + [(px, .44, pz) for px, pz in tub(11, -.10)], [(i, (i + 1) % 11, 11 + (i + 1) % 11, 11 + i) for i in range(11)][::-1] + [(11 + i, 11 + (i + 1) % 11, 22 + (i + 1) % 11, 22 + i) for i in range(11)]).flip(), "stone", cage=.10, hard=50, dens=.7)
    pool = lambda n, up: Geo([(x - .42, .38 + up, z + .06)] + [(math.cos(a) * 1.12 + x - .42, .36, math.sin(a) * .46 + z + .06) for a in np.linspace(0, TAU, n + 1)[:-1]], [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]); b.hi(geo.subdivide(pool(24, .04), 2), "stream"); b.lo(pool(9, .04), "stream", cage=.08, dens=.5)
    for k in range(7): a = k / 7 * TAU; b.hi(ball(.10 + .03 * (k % 2), 16, 10, .7).move(path[-1][0] + math.cos(a) * .19, .46, z + math.sin(a) * .2), "foam")


def ribbon(path, half, m, puffs):
    """A band of satin along a path in the plane of the wheel, with its outside up."""
    p = np.array(path); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]; n = np.stack([t[:, 1], -t[:, 0], 0 * t[:, 0]], 1); n *= np.sign(n[0, 1]); v, f = [], []; k = m + 1
    for i in range(len(p)):
        for j in range(k): s = j / m * 2 - 1; v.append(p[i] + [0, 0, s * half] + n[i] * (puffs * (.035 * abs(math.sin((s * 2 + .5) * math.pi)) + .02 * math.sin(i * .5 + s * 3)) + .02))
    for i in range(len(p) - 1):
        for j in range(m): a = i * k + j; f.append((a, a + 1, a + k + 1, a + k))
    g = Geo(v, f); return g if geo.normals(g)[0] @ n[0] > 0 else g.flip()


def veil(x, y, z, r, n, m, puffs):
    """The falling water as he sees it: an arc before the wheel, then straight down."""
    v, f = [], []; k = m + 1
    for i in range(n + 1):
        t = i / n; a = min(t / .62, 1) * math.pi * .5; low = max(0, t - .62) / .38
        for j in range(k): s_ = j / m; q = r - .14 + .36 * s_ * min(1, .35 + t * 2.2); v.append((x - math.sin(a) * q, y + math.cos(a) * q - low * (y - .40), z + puffs * (.05 * abs(math.sin(s_ * 3 * math.pi)) + .015 * math.sin(i * .5 + j))))
    for i in range(n):
        for j in range(m): a = i * k + j; f.append((a, a + 1, a + k + 1, a + k))
    g = Geo(v, f); return g if geo.normals(g)[0][2] > 0 else g.flip()


def lay_on(g, line, dz): return sew.lay(g, np.array(line) + [0, .02, dz], .004)


def wheel(b):
    """Turns around z. Radius 1.30, 0.46 wide, ten paddles."""
    n = 10; ring = lambda r, k, z: [(math.cos(a) * r, math.sin(a) * r, z) for a in np.linspace(0, TAU, k)]
    for z in (-.20, .20):
        b.hi(sweep(ring(1.02, 80, z), .075, 16, caps=False), "log")
        for i in range(3): a = i / 3 * math.pi; b.hi(stick((math.cos(a) * 1.02, math.sin(a) * 1.02, z), (-math.cos(a) * 1.02, -math.sin(a) * 1.02, z), .058), "board2")
        b.hi(stitches([(np.array(ring(1.02, 81, z + math.copysign(.076, z))), np.tile([0, 0, math.copysign(1., z)], (81, 1)))], .16, .6, .014, "ladder", .045), "thread")
    b.lo(sweep(ring(1.02, 15, .20), .085, 4, caps=False), "log", cage=.05, dens=.7, copies=[(np.eye(3), np.zeros(3), None), (np.diag([1., 1., -1.]), np.zeros(3), None)])
    b.lo(join(*[rod((math.cos(a) * 1.0, math.sin(a) * 1.0, .20), (-math.cos(a) * 1.0, -math.sin(a) * 1.0, .20), .062, 4) for a in (0, math.pi / 3, 2 * math.pi / 3)]), "board2", cage=.04, dens=.7, copies=[(np.eye(3), np.zeros(3), None), (np.diag([1., 1., -1.]), np.zeros(3), None)])
    blade = bevel(box(.40, .075, .48), .03, 2).move(x=1.10); low = box(.40, .085, .48).move(x=1.10); turns = around(n, "z", 18)
    for i, (m, o, _) in enumerate(turns): b.hi(turned(push(geo.subdivide(blade, 1, False), .008), m), "board" if i % 2 else "teal")
    for part in (0, 1): b.lo(low, "board", cage=.05, dens=.8, hard=30, copies=[q for i, q in enumerate(turns) if i % 2 == part])
    hub = lathe([(0, .32), (.12, .31), (.19, .22), (.19, -.22), (.12, -.31), (0, -.32)], 40).rot("x", 90); b.hi(hub, "gold"); b.lo(lathe([(0, .33), (.19, .24), (.19, -.24), (0, -.33)], 8).rot("x", 90), "gold", cage=.05, dens=.8)


# ------------------------------------------------------------------ the bridge

SPAN, WIDE = 7.0, 2.0


def bridge(b):
    """Flat, 7 along x and 2 wide. The top of the boards is at 0. The game bends it into a hump and fits its length."""
    n = 22; w = SPAN / n; rnd = np.random.RandomState(5); half = WIDE / 2
    for i in range(n):
        g = bevel(box(w * .93, .13, WIDE - .10), .035, 2); g = push(geo.subdivide(g, 1, False), lambda v: .010 * noise(v + i, 3, 2)); b.hi(g.move(-SPAN / 2 + (i + .5) * w, -.065 + rnd.uniform(-.012, .012), rnd.uniform(-.02, .02)), "board" if i % 3 else "board2")
    line = lambda z, y, k: np.stack([np.linspace(-SPAN / 2, SPAN / 2, k), np.full(k, y), np.full(k, z)], 1)
    for z in (-half + .26, half - .26): b.hi(stitches([(line(z, .004, 60), np.tile([0, 1., 0], (60, 1)))], w / 2, .7, .018, "ladder", .07), "thread")
    cuts = np.linspace(-SPAN / 2, SPAN / 2, 11)
    deck = Geo([(x, y, z) for x in cuts for y, z in ((.0, -half), (.0, half), (-.14, half), (-.14, -half))], [(i * 4 + a, i * 4 + c, i * 4 + 4 + c, i * 4 + 4 + a) for i in range(10) for a, c in ((0, 1), (2, 3))]); b.lo(deck, "board", cage=.06, dens=.95, hard=40)
    for side in (1, -1):
        z = side * half; g = bark_form(line(z, -.10, 5), [.16] * 5, 60, 160, 0, 5); b.hi(push(g, noise(g.v, 2, 4) * .012), "log");
        # Pennants under the beam, and a rope between soft posts.
        m = 14; u = SPAN / m
        for i in range(m): x = -SPAN / 2 + (i + .5) * u; t = prism([(-u * .46, 0), (0, -.34), (u * .46, 0)], .03); b.hi(bevel(t, .012, 1).move(x, -.20, z + side * .10), ("teal", "gold", "red")[i % 3])
        for i, x in enumerate(np.linspace(-SPAN / 2 + .12, SPAN / 2 - .12, 7)): b.hi(stick((x, -.12, z), (x, .56, z), .068, 16, 14), "log"); b.hi(ball(.095, 20, 14).move(x, .62, z), "gold")
        posts = np.linspace(-SPAN / 2 + .12, SPAN / 2 - .12, 7); rail = [(a + (c - a) * t, .50 - .13 * math.sin(math.pi * t), z) for a, c in zip(posts, posts[1:]) for t in np.linspace(0, 1, 8, endpoint=False)] + [(posts[-1], .50, z)]; b.hi(sweep(rail, .036, 12), "rope")
    # One side, and the same picture for the other one.
    z = half; copies = [(np.eye(3), np.zeros(3), None), (np.diag([1., 1., -1.]), np.zeros(3), None)]
    b.lo(sweep([(x, -.10, z) for x in cuts], .175, 5, caps=False), "log", cage=.06, dens=.7, copies=copies)
    trim = []
    for i in range(m): x = -SPAN / 2 + (i + .5) * u; trim.append(Geo([(x - u * .46, -.20, z + .115), (x, -.55, z + .115), (x + u * .46, -.20, z + .115)], [(0, 1, 2)]))
    b.lo(join(*trim), "teal", cage=.05, dens=1.0, copies=copies)
    b.lo(join(*[join(rod((x, -.12, z), (x, .56, z), .072, 4), lathe([(.10, .54), (.10, .66), (0, .73)], 5).move(x, 0, z)) for x in posts]), "log", cage=.04, dens=.75, copies=copies)
    b.lo(join(*[sweep([(a, .50, z), ((a + c) / 2, .37, z), (c, .50, z)], .040, 3, caps=False) for a, c in zip(posts, posts[1:])]), "rope", cage=.03, dens=.6, copies=copies)


def pier(b):
    """A stuffed stone under each end of the bridge. Its top is at 0, 2.5 along z."""
    g = melt([bevel(box(1.05, 1.0, 2.5), .16, 3).move(y=-.52)], .035, 6); s = [plane_seam((0, 0, z), (0, .1, 1)) for z in (-.55, .42)] + [plane_seam((0, -.55, 0), (0, 1, 0))]
    g = lump(sink(g, s, .07, .05, puff=.05, reach=.3, pucker=.5, tight=6), .03, 1.4, 2); b.sewn(g, "stone", s, style="cross", step=.18, r=.016, wide=.05); b.compact(g, "stone", 56, cage=.14, dens=.6)


# ------------------------------------------------------------------ the jeeps

def ring(b):
    """A swim ring around a jeep. Its middle is at 0."""
    a = np.linspace(0, TAU, 121); path = np.stack([np.sign(np.cos(a)) * np.abs(np.cos(a)) ** .8 * 1.16, 0 * a, np.sign(np.sin(a)) * np.abs(np.sin(a)) ** .8 * 1.66], 1); g = sweep(path, .27, 28, caps=False); seams = sew.round_seams(8, 11); g = lump(sink(g, seams, .035, .035, puff=.03, reach=.25, pucker=.8, tight=7), .012, 3, 1)
    c = np.array([g.v[list(q)].mean(0) for q in g.f]); k = np.floor(((np.arctan2(c[:, 2], c[:, 0]) / TAU + 11 / 360) * 8) % 8) % 2 < 1
    b.hi(Geo(g.v, [q for q, on in zip(g.f, k) if on]), "gold"); b.hi(Geo(g.v, [q for q, on in zip(g.f, k) if not on]), "cream"); b.hi(join(*[stitches(sew.cut_lines(g, s), .11, .6, .014, "ladder", .05) for s in seams]), "thread")
    b.lo(sweep(path[::8], .285, 7, caps=False), "cream", cage=.07, like=g, dens=.9)


def basket(b):
    """Carries the bananas on the roll bar of a jeep. The floor is at 0."""
    w, d = .46, .36; loop = lambda k, y, n: [(math.copysign(abs(math.cos(a)) ** .5, math.cos(a)) * w * k, y, math.copysign(abs(math.sin(a)) ** .5, math.sin(a)) * d * k) for a in np.linspace(0, TAU, n)]
    for i in range(4): b.hi(sweep(loop(1 + .05 * i, .03 + i * .065, 60), .042, 10, caps=False), "weave")
    b.hi(box(w * 1.9, .05, d * 1.9), "weave"); b.hi(piping(loop(1.22, .29, 60)[:-1], .045, 12, True), "red")
    o, i = loop(1.0, -.03, 9), loop(1.24, .31, 9); inner = loop(1.12, .29, 9); floor = loop(.92, .03, 9); rows = [o, i, inner, floor]; v = [p for r in rows for p in r[:-1]] + [(0, .03, 0)]; f = [(r * 8 + k, r * 8 + (k + 1) % 8, r * 8 + 8 + (k + 1) % 8, r * 8 + 8 + k) for r in range(3) for k in range(8)] + [(24 + k, 24 + (k + 1) % 8, 32) for k in range(8)]
    g = Geo(v, f); b.lo(g if geo.normals(g)[0] @ np.array(v[0]) > 0 else g.flip(), "weave", cage=.07, dens=.9)


# ------------------------------------------------------------------ drifting vines

def rail(b):
    """A round bar along x, 2 long, on which a vine slides. The game stretches it."""
    g = bark_form([(x, 0, 0) for x in np.linspace(-1, 1, 5)], [.075, .08, .075, .08, .075], 60, 60, 0, 5); b.hi(g, "board2"); b.lo(sweep([(-1, 0, 0), (1, 0, 0)], .085, 6, caps=False), "board2", cage=.03, like=g, dens=.8)


def knob(b):
    """The end of a rail: a red ball. The vine turns back here."""
    g = ball(.20, 40, 26); s = sew.round_seams(4, 20); g = sink(g, s, .02, .025, pucker=.6); b.sewn(g, "red", s, style="run", step=.07, r=.010); b.hi(sweep([(math.cos(a) * .19, math.sin(a) * .19, 0) for a in np.linspace(0, TAU, 40)], .035, 10, caps=False), "cream"); b.lo(ball(.215, 8, 5), "red", cage=.03, like=g, dens=1.0)


def pulley(b):
    """A wheel that rolls on the rail, with a loop that holds the vine. The rail runs through 0 along x."""
    g = lathe([(0, .10), (.13, .10), (.19, .08), (.13, 0), (.19, -.08), (.13, -.10), (0, -.10)], 40).rot("x", 90).move(y=.19); b.hi(g, "gold"); b.hi(ball(.06, 16, 10).move(y=.19, z=.10), "red"); b.hi(ball(.06, 16, 10).move(y=.19, z=-.10), "red")
    b.lo(lathe([(0, .11), (.19, .10), (.19, -.10), (0, -.11)], 9).rot("x", 90).move(y=.19), "gold", cage=.05, like=g, dens=1.0)
    loop = [(0, .22, .14), (0, -.02, .16), (0, -.24, .06), (0, -.26, -.06), (0, -.02, -.16), (0, .22, -.14)]; h = sweep(spline(loop, 40), .045, 12); b.hi(h, "leaves"); b.lo(sweep(loop, .055, 4, caps=False), "leaves", cage=.03, like=h, dens=.8); k = ball(.13, 20, 14, .9).move(y=-.30); b.hi(k, "leaves"); b.lo(ball(.135, 7, 4, .9).move(y=-.30), "leaves", cage=.03, like=k, dens=.9)


def mast(b):
    """Stands beside the way of a ferry. Its foot is 1 below the water, and the arm along +x holds the end of the rope at (2.4, 7.7, 0)."""
    g = bark_form([(0, y, 0) for y in np.linspace(-1, 8.7, 6)], [.24, .22, .20, .18, .17, .16], 80, 150, 0, 6); b.hi(g, "log"); b.lo(sweep([(0, -1, 0), (0, 8.7, 0)], [.25, .17], 7, caps=False), "log", cage=.07, dens=.45)
    for y in (2.0, 2.5, 3.0): r = .215; b.hi(lathe([(r, .13), (r + .035, .10), (r + .035, -.10), (r, -.13)], 40).move(y=y), "red" if y != 2.5 else "cream")
    a = sweep(spline([(0, 6.7, 0), (.5, 7.55, 0), (1.4, 7.8, 0), (2.4, 7.74, 0)], 40), np.linspace(.13, .085, 40), 20); b.hi(a, "log"); b.lo(sweep([(0, 6.7, 0), (.5, 7.55, 0), (1.4, 7.8, 0), (2.45, 7.74, 0)], [.14, .125, .11, .09], 5, caps=False), "log", cage=.05, like=a, dens=.6)
    k = ball(.26, 30, 20).move(y=8.85); b.hi(k, "gold"); b.lo(ball(.27, 8, 5).move(y=8.85), "gold", cage=.03, like=k); k = ball(.17, 24, 16).move(2.42, 7.72, 0); b.hi(k, "red"); b.lo(ball(.18, 7, 5).move(2.42, 7.72, 0), "red", cage=.03, like=k)


def line(b):
    """A rope along x, 8 long, with pennants, and a knot at both ends. The game stretches it."""
    b.hi(sweep([(x, 0, 0) for x in np.linspace(-4, 4, 60)], .045, 12), "rope"); b.lo(sweep([(-4, 0, 0), (4, 0, 0)], .055, 4, caps=False), "rope", cage=.03, dens=.5); n = 12; u = 8 / n
    for i in range(n):
        x = -4 + (i + .5) * u; t = prism([(-.21, 0), (0, -.44), (.21, 0)], .03); b.hi(bevel(t, .012, 1).move(x, -.03, 0), ("red", "gold", "teal", "cream")[i % 4])
        for s in (1, -1): q = Geo([(x - .21, -.02, .016 * s), (x, -.47, .016 * s), (x + .21, -.02, .016 * s)], [(0, 1, 2)]); b.lo(q if s > 0 else q.flip(), "red", cage=.02, dens=.9)


def buoy(b):
    """Marks on the water where a drifting vine turns back. It floats at 0, 0.62 high."""
    p = lambda k: [(0, -.14), (.20, -.10), (.27, .06), (.19, .28), (.09, .44), (0, .47)]; g = lathe(geo.resample(np.array(p(0)), 40), 44); c = np.array([g.v[list(q)].mean(0)[1] for q in g.f]); b.hi(Geo(g.v, [q for q, y in zip(g.f, c) if not .06 < y < .24]), "red"); b.hi(Geo(g.v, [q for q, y in zip(g.f, c) if .06 < y < .24]), "cream"); b.hi(ball(.085, 20, 14).move(y=.52), "gold")
    b.lo(lathe([(.19, -.12), (.28, .06), (.10, .44)], 8), "red", cage=.03, like=g, dens=1.0); b.lo(ball(.095, 6, 4).move(y=.52), "gold", cage=.03)


def cork(b):
    """One float of the line between two buoys, 0.26 along x."""
    g = limb([(-.09, 0, 0), (0, .005, 0), (.09, 0, 0)], [.062, .07, .062], 16, 12); b.hi(g, "cream"); b.lo(sweep([(-.14, 0, 0), (-.08, 0, 0), (.08, 0, 0), (.14, 0, 0)], [.02, .07, .07, .02], 5, caps=False), "cream", cage=.03, like=g, dens=.9)


# ------------------------------------------------------------------ the place of Lu

COOP = .66


def coop_bar(turn, n):
    a = math.radians(turn); out = []
    for k in np.linspace(0, 1, n): r = COOP * (1 if k < .62 else max(0, math.cos((k - .62) / .38 * math.pi / 2)) ** .7); y = .12 + (k / .62 * 1.02 if k < .62 else 1.02 + .46 * math.sin((k - .62) / .38 * math.pi / 2)); out.append((math.sin(a) * r, y, math.cos(a) * r))
    return out


def coop(b):
    """The cage of Long arms on a hook. The floor is at 0, the hook at 2.0. The door at +z is a model of its own."""
    for i in range(3): r = COOP + .02 - .012 * (i % 2); b.hi(lump(sweep([(math.cos(k / 70 * TAU) * r, .0 + i * .06, math.sin(k / 70 * TAU) * r) for k in range(71)], .046, 12, caps=False), .006, 12, i), "weave")
    b.hi(lathe([(0, -.20), (.36, -.16), (COOP, -.04), (COOP - .04, .03), (0, .03)], 60), "weave"); b.lo(lathe([(0, -.21), (.38, -.17), (COOP + .06, -.03), (COOP + .06, .16), (COOP - .03, .16), (COOP - .05, .04), (0, .04)], 14), "weave", cage=.07, dens=.7)
    bar = sweep(coop_bar(0, 44), .042, 14); copies = [(Geo(np.eye(3), []).rot("y", 34 + i * 41.7).v.T, np.zeros(3), None) for i in range(8)]
    for m, _, _ in copies: b.hi(turned(bar, m), "bar")
    b.lo(sweep(coop_bar(0, 7), .048, 4, caps=False), "bar", cage=.03, copies=copies, like=bar, dens=1.0)
    band = lambda n, k: sweep([(math.sin(a) * COOP, .72, math.cos(a) * COOP) for a in np.radians(np.linspace(34, 326, n))], .036, k); b.hi(band(60, 12), "red"); b.lo(band(11, 4), "red", cage=.03, like=band(60, 12), dens=.7)
    cap = lathe([(.30, 1.50), (.24, 1.62), (.09, 1.74), (0, 1.76)], 40); b.hi(cap, "teal"); b.lo(lathe([(.31, 1.49), (.22, 1.65), (0, 1.77)], 9), "teal", cage=.04, like=cap, dens=.9)
    hook = sweep([(math.cos(a) * .10, 1.90 + math.sin(a) * .13, 0) for a in np.linspace(0, TAU, 30)], .036, 10, caps=False); b.hi(hook, "gold"); b.lo(sweep([(math.cos(a) * .10, 1.90 + math.sin(a) * .13, 0) for a in np.linspace(0, TAU, 8)], .042, 4, caps=False), "gold", cage=.03, like=hook, dens=.8)


def coopdoor(b):
    """The hinge is at 0. It reaches along +x, 0.62 wide and 1.0 high, with a red heart as the lock."""
    w = .62; f = [(.02, .06, 0), (.02, 1.04, 0), (w, 1.04, 0), (w, .06, 0)]
    for a, c in zip(f, f[1:] + f[:1]): g = limb([a, c], [.045, .045], 16, 14); b.hi(g, "bar"); b.lo(sweep([a, c], .050, 4), "bar", cage=.03, like=g, dens=.8)
    for x in (.22, .42): g = limb([(x, .06, 0), (x, 1.04, 0)], [.036, .036], 14, 14); b.hi(g, "bar"); b.lo(rod((x, .06, 0), (x, 1.04, 0), .040, 4), "bar", cage=.03, like=g, dens=.8)
    shape = [(16 * math.sin(t) ** 3 / 17 * .18, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 17 * .18) for t in np.linspace(0, -TAU, 41)[:-1]]
    b.hi(bevel(prism(shape, .12), .035, 2).move(x=w - .02, y=.55, z=.05), "heart"); b.lo(prism(shape[::4], .15).move(x=w - .02, y=.55, z=.05), "heart", cage=.05)


def raft(b):
    """The stage in the middle of the ring: a round quilted cushion that swims. Radius 1.9, its top at 0.1."""
    g = lathe(geo.resample(np.array([(0, .10), (1.5, .10), (1.78, .06), (1.90, -.06), (1.80, -.20), (1.2, -.26)]), 70), 130); s = sew.round_seams(12, 0); g = sink(g, s, .05, .05, puff=.05, reach=.4, pucker=.5, tight=6); c = np.array([g.v[list(q)].mean(0) for q in g.f]); k = np.floor((np.arctan2(c[:, 0], c[:, 2]) / TAU * 12) % 12 + .0) % 2 < 1; mid = np.hypot(c[:, 0], c[:, 2]) < .55
    b.hi(Geo(g.v, [q for q, on, m in zip(g.f, k, mid) if on and not m]), "red"); b.hi(Geo(g.v, [q for q, on, m in zip(g.f, k, mid) if not on and not m]), "cream"); b.hi(Geo(g.v, [q for q, m in zip(g.f, mid) if m]), "gold")
    b.hi(join(*[stitches(sew.cut_lines(g, q, lambda p: p[:, 1] > 0), .13, .6, .016, "ladder", .05) for q in s]), "thread"); b.hi(piping([(math.cos(a) * 1.86, -.02, math.sin(a) * 1.86) for a in np.linspace(0, TAU, 90)[:-1]], .07, 12, True), "teal")
    b.lo(lathe([(1.72, -.24), (1.95, -.04), (1.72, .10), (0, .12)], 18), "cream", cage=.10, like=g, dens=.8)


def mark(b):
    """A sewn ring on the water where Lu will stand next. Radius 1.2."""
    arc = lambda n, m: join(*[Geo([(math.sin(t) * r, .02 + (.025 if 0 < j < m else 0), math.cos(t) * r) for t in np.linspace(a, a + TAU / 8 * .62, n + 1) for j, r in enumerate(np.linspace(.98, 1.24, m + 1))], [(i * (m + 1) + j, i * (m + 1) + j + 1, (i + 1) * (m + 1) + j + 1, (i + 1) * (m + 1) + j) for i in range(n) for j in range(m)]) for a in np.linspace(0, TAU, 9)[:-1]])
    up = lambda g: g if geo.normals(g)[0][1] > 0 else g.flip(); g = up(arc(14, 6)); b.hi(g, "gold"); b.lo(up(arc(3, 1)), "gold", cage=.05, dens=.8)
    b.hi(join(*[stitches([(np.array([(math.sin(t) * 1.11, .055, math.cos(t) * 1.11) for t in np.linspace(a + .06, a + TAU / 8 * .62 - .06, 12)]), np.tile([0, 1., 0], (12, 1)))], .11, .6, .015, "run") for a in np.linspace(0, TAU, 9)[:-1]]), "thread")


MODELS = {"mill": mill, "wheel": wheel, "bridge": bridge, "pier": pier, "ring": ring, "basket": basket, "rail": rail, "knob": knob, "pulley": pulley, "mast": mast, "line": line, "buoy": buoy, "cork": cork,
          "coop": coop, "coopdoor": coopdoor, "raft": raft, "mark": mark}

if __name__ == "__main__":
    run("world/river", MODELS, dyes, 1024, views={"mill": [(-25, 12), (-70, 8), (180, 10), (20, 8)], "bridge": [(20, 16), (90, 12), (0, 60), (0, 5)]}, quality=(80, 80), half=False, ao=.14)
