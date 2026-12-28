"""Everything that stands in the land: trees, houses, the lighthouse, plants, and the planet above the way. One picture for all of it.
Usage: see bench.py. Writes public/models/world/scenery.*  The ground is at 0, 1 is the height of the monkey.
Models that end in .far are the light twins for the distance. src/scene/things puts trees together from trunk, puff and crown.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import sew
from sew import cloth, plane_seam, sink, lump, stitches, cut_lines, patch, blob, limb, leaf, piping, lay, drop
from bench import run, around, both_sides, half, snap_middle
import geo
from geo import Geo, TAU, ball, bevel, boolean, box, fillet, join, lathe, melt, noise, normals, prism, push, smoothstep, spline, subdivide, sweep


def dyes():
    cloth("thread", "satin", "#fff1d6", deep="#d9b98a", light="#ffffff", vary=.2, scale=2)
    cloth("lime", "satin", "#c6ea86", deep="#7fb050", vary=.2, scale=2); cloth("gold", "felt", "#ffd23a", deep="#dc9614", light="#ffee94")
    cloth("crown", "plush", "#3f9a4a", deep="#1c6040", light="#72b858", scale=3); cloth("crown2", "plush", "#3a9455", deep="#1c5c42", light="#6db860", scale=3); cloth("patch", "fabric", "#8fc94f", deep="#4a8a3a", scale=2)
    cloth("bark", "fabric", "#9a5f38", deep="#5a3128", light="#c98d56", scale=3); cloth("barkpatch", "canvas", "#c58a55", deep="#80502f", scale=2)
    cloth("needle", "felt", "#358a58", deep="#124c3c", light="#6fc071", scale=2); cloth("needlerim", "felt", "#79c163", deep="#3a8a4a", scale=2)
    cloth("cream", "fabric", "#fff3dc", deep="#ecd2b4", light="#ffffff", scale=3, vary=.6); cloth("white", "felt", "#fffaf0", deep="#e2d6d2", light="#ffffff", vary=.5, scale=2)
    cloth("roofblue", "felt", "#4a7fa8", deep="#264a72", light="#86b7cf", scale=2); cloth("roofdeep", "felt", "#3b6c96", deep="#213f66", light="#6fa3c2", scale=2)
    cloth("barnred", "fabric", "#a94f3d", deep="#65282f", light="#cf7d60", scale=3); cloth("roofsand", "felt", "#d9b98c", deep="#8f6a50", light="#f6e0b4", scale=2); cloth("roofsand2", "felt", "#c7a275", deep="#7f5a45", light="#ecd09c", scale=2)
    cloth("pane", "satin", "#ffe08a", deep="#f0a840", light="#fff6cf", glow=.12); cloth("door", "canvas", "#3f8f9f", deep="#1f5570", light="#86cfd0", scale=2); cloth("brick", "canvas", "#cf7a58", deep="#8a4038", light="#efa982", scale=2)
    cloth("stone", "fabric", "#b9b7bf", deep="#77748c", light="#e2dfe0", scale=1.5); cloth("orange", "fabric", "#f5822a", deep="#b84a18", light="#ffb45e", scale=3); cloth("towerwhite", "fabric", "#fff6e6", deep="#c3b0b4", light="#ffffff", scale=3, vary=.6)
    cloth("cliff", "fabric", "#c2a08c", deep="#7d5f6e", light="#ecd2b0", scale=1.2, vary=1.3)
    cloth("lampglass", "satin", "#fff0a8", deep="#ffc84a", light="#ffffff", glow=.9, shade=.2)
    cloth("sea", "satin", "#1f78d8", deep="#124aa0", light="#5fb2f0", scale=.7); cloth("land", "felt", "#4fb14a", deep="#23783e", light="#a5d46a", scale=.5); cloth("cloud", "plush", "#ffffff", deep="#c9d6ea", vary=.3)
    cloth("straw", "fabric", "#e8bf55", deep="#a87a2c", light="#ffe59a", vary=1.4); cloth("twine", "satin", "#e2563c", deep="#a03028")
    cloth("blade", "felt", "#63b244", deep="#2c7a3c", light="#b2dd62", thin=.4); cloth("petal", "felt", "#fff6ee", deep="#d8b8c4", light="#ffffff", thin=.3, vary=.5); cloth("cattail", "plush", "#8a5434", deep="#5a3226", light="#b27a4a"); cloth("pad", "felt", "#3a8f5a", deep="#1f6148", light="#5fae68", thin=.1)
    cloth("plank", "fabric", "#e3b878", deep="#a06c40", light="#f8dca4", scale=1.5); cloth("flag", "canvas", "#ff8a24", deep="#c9521a", light="#ffba66", thin=.35)


def far(b, name, form, mat, tris, dens=.45, cage=.2, mirror=False):
    """The light twin for the distance, with its own small place in the picture."""
    b.stand(name + ".far"); b.hi(form, mat); b.compact(form, mat, tris, mirror=mirror, cage=cage, dens=dens)


# ------------------------------------------------------------------ trees

def puff(b):
    """A stuffed ball of eight pieces, radius 1."""
    ground = geo.ico(1, 6).warp(lambda v: v * [1, .90, 1]); seams = sew.round_seams(8, 22.5)
    g = lump(sink(ground, seams, .06, .05, puff=.04, reach=.42, pucker=.5, tight=7), .05, 1.9, 3); b.sewn(g, "crown", seams, thread="lime", style="ladder", step=.125, r=.016, wide=.045)
    c = lathe([(0, .08), (.10, .07), (.13, .0), (.10, -.05)], 30).move(y=.82); b.hi(c, "patch"); b.lo(sew.net(ground, 4), "crown", cage=.14, like=ground, dens=.46)


def crown(b):
    """A wide cloud of a tree top, 4.4 across and 2.6 high. Its middle is at 0."""
    g = blob([(0, .25, 0, 1.35, 1.12, 1.30), (1.15, -.18, .25, .98, .84, .95), (-1.15, -.18, .25, .98, .84, .95), (.72, .10, -.75, .92, .82, .86), (-.72, .10, -.75, .92, .82, .86), (0, -.22, 1.02, 1.0, .74, .82), (1.62, -.42, -.30, .58, .50, .56), (-1.62, -.42, -.30, .58, .50, .56), (0, 1.02, -.12, .82, .60, .78)], .055, 10); ground = g
    seams = [plane_seam((0, 0, 0), (1, 0, 0)), plane_seam((.86, 0, 0), (1, .42, -.10)), plane_seam((-.86, 0, 0), (-1, .42, -.10)), plane_seam((0, 0, .30), (0, .35, 1))]
    g = sink(g, seams, .08, .075, puff=.05, reach=.4, pucker=.45, tight=4.5); g = lump(g, .05, 1.4, 5); b.sewn(g, "crown2", seams, thread="lime", style="ladder", step=.17, r=.022, wide=.065)
    b.lo(sew.net(ground, 6), "crown2", cage=.2, like=ground, dens=.42)


def bark_form(path, radii, n, steps, roots=0, ribs=11):
    """Corduroy around a trunk. Roots spread out at the foot."""
    p = spline(path, steps); t = np.linspace(0, 1, steps); r = np.interp(t, np.linspace(0, 1, len(radii)), radii); g = sweep(p, r, n, up=(0, 0, 1)); v = g.v.copy(); m = steps * n; ring = np.repeat(np.arange(steps), n); d = v[:m] - p[ring]; a = np.tile(np.arange(n) / n * TAU, steps)
    if roots: k = (1 + .42 * np.exp(-(t[ring] / .10) ** 1.4) * (.5 + .5 * np.cos(a * roots)) ** 1.3 * 1.6); d *= k[:, None]
    if n > 40: d *= (1 + .035 * np.sin(a * ribs * 2) * 1.0)[:, None]
    v[:m] = p[ring] + d; return Geo(v, g.f, g.seams)


def trunk(b):
    """8.6 high, for the big trees that hold the vines. The branch leaves it at 7.4."""
    path = [(0, -.4, 0), (.05, 1.2, .02), (-.10, 3.2, 0), (.05, 5.4, .04), (0, 7.2, 0), (-.05, 8.7, 0)]; radii = [.95, .70, .56, .50, .50, .54, .40]
    g = bark_form(path, radii, 132, 170, 5); g = push(g, noise(g.v * [1, .5, 1], 1.6, 2) * .035); wraps = [plane_seam((0, y, 0), (.10 * s, 1, .06)) for y, s in ((2.1, 1), (4.6, -1))]
    g = sink(g, wraps, .06, .05, pucker=.7, tight=6); b.sewn(g, "bark", wraps, style="ladder", step=.17, r=.022, wide=.07, thread="thread")
    p, (e, n) = patch(g, [(x, 3.35 + y, 1.) for x, y in ((-.26, -.30), (.25, -.26), (.28, .32), (-.24, .28))], .035); b.hi(p, "barkpatch"); b.hi(stitches([(e, n)], .12, .6, .016, "whip", .045), "thread")
    # Between two roots the light form lies far outside, so the cage has to be deep, or the bake leaves black spots.
    b.lo(bark_form(path, radii, 10, 9, 5), "bark", cage=.5, like=g, dens=.62); b.stand("trunk.far"); b.hi(g, "bark"); b.lo(bark_form(path, radii, 5, 5), "bark", cage=.35, like=g, dens=.2)


def stem(b):
    """2.6 high, for the trees of the wood."""
    path = [(0, -.3, 0), (.04, .5, 0), (-.05, 1.4, .03), (.02, 2.6, 0)]; radii = [.46, .30, .25, .24, .22]; g = bark_form(path, radii, 110, 80, 4, 9); g = push(g, noise(g.v, 2.4, 3) * .02); w = [plane_seam((0, 1.05, 0), (.15, 1, 0))]
    g = sink(g, w, .04, .035, pucker=.7, tight=9); b.sewn(g, "bark", w, style="ladder", step=.12, r=.016, wide=.05); b.lo(bark_form(path, radii, 8, 6, 4), "bark", cage=.32, like=g, dens=.7); b.stand("stem.far"); b.hi(g, "bark"); b.lo(bark_form(path, radii, 4, 3), "bark", cage=.25, like=g, dens=.25)


ARM = [(-.25, -.95, 0), (.35, -.30, .04), (1.25, .24, .05), (2.5, .46, -.05), (3.8, .40, .02), (4.65, .22, 0), (5.0, .10, 0)]


def arm(b):
    """A branch along +x from the trunk to the place of the vine, 5 long. The vine is tied at (5, 0, 0)."""
    radii = [.44, .40, .33, .28, .235, .20, .17]; g = bark_form(ARM, radii, 110, 130, 0, 8); g = join(g, ball(.172, 30, 16).move(5.0, .10, 0)); g = push(g, noise(g.v, 2.2, 4) * .02); w = [plane_seam((x, 0, 0), (1, .1, .05)) for x in (1.5, 3.3)]
    g = sink(g, w, .035, .04, pucker=.7, tight=8); b.sewn(g, "bark", w, style="ladder", step=.12, r=.017, wide=.055)
    low = bark_form(ARM, radii, 8, 10); tip = lathe([(.17, 0), (.12, .10), (0, .16)], 8); b.lo(low, "bark", cage=.06, like=g, dens=.7)
    # Where the vine is tied: five turns of green cord around the end.
    coil = sweep([(4.60 + .085 * a / TAU, .215 - .055 * (a / TAU) * .55 + math.cos(a) * .235, math.sin(a) * .235) for a in np.linspace(0, TAU * 4.6, 150)], .052, 12); coil = join(coil, ball(.235, 30, 18).warp(lambda v: v * [.55, 1, 1]).move(4.98, .11, 0)); b.hi(coil, "crown"); f = sweep([(4.55, .23, 0), (4.62, .22, 0), (4.98, .10, 0), (5.05, .08, 0)], [.20, .28, .27, .19], 9); b.lo(f, "crown", cage=.13, like=coil, dens=1.0)
    knot = ball(.13, 24, 16, .9).move(5.0, -.12, 0); b.hi(knot, "crown"); b.lo(ball(.135, 7, 5, .9).move(5.0, -.12, 0), "crown", cage=.03, like=knot, dens=.8)
    b.stand("arm.far"); b.hi(g, "bark"); b.hi(coil, "crown"); b.lo(bark_form(ARM, radii, 5, 6), "bark", cage=.25, like=g, dens=.25)


def skirt(b):
    """One ring of a felt fir: ten scallops, radius 1, hangs from y = .72 down to 0. The tree uses it in several sizes."""
    n = 10
    def piece(rows, cols, grow=0.0):
        v, f = [], []
        for i in range(rows + 1):
            t = i / rows
            for j in range(cols + 1):
                s = j / cols * 2 - 1; a = s * math.pi / n; tip = (1 - s * s) * smoothstep(.55, 1, t); r = .10 + .86 * t ** .9 + .06 * tip; y = .72 - .70 * t ** 1.35 - .10 * tip + .035 * (1 - s * s) * t + grow; v.append((r * math.sin(a), y, r * math.cos(a)))
        for i in range(rows):
            for j in range(cols): a = i * (cols + 1) + j; f.append((a, a + cols + 1, a + cols + 2, a + 1))
        return Geo(v, f)
    top = piece(16, 14); shell = join(top, piece(16, 14, -.045).flip()); rim = np.array([top.v[16 * 15 + j] for j in range(15)]) - [0, .022, 0]
    for m, o, _ in around(n): put = lambda g: Geo(g.v @ m.T + o, g.f); b.hi(put(shell), "needle"); b.hi(put(sweep(rim, .030, 10)), "needlerim"); q, k = drop(top, [(x * .8, 2, z * .93) for x, _, z in rim[2:-2]]); b.hi(put(stitches([(q, k)], .075, .6, .012, "run")), "lime")
    copies = around(n); b.lo(piece(3, 2), "needle", cage=.06, copies=copies, like=join(*[Geo(top.v @ m.T, top.f) for m, _, _ in copies]), dens=1.2)
    under = Geo([(0, .10, 0)] + [(.93 * math.sin((i + .5) * TAU / n), .03, .93 * math.cos((i + .5) * TAU / n)) for i in range(n)], [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]); b.hi(under, "needle"); b.lo(under, "needle", cage=.03, dens=.15)
    b.stand("skirt.far"); b.hi(lathe([(1.0, -.04), (.6, .38), (.0, .74)], 40), "needle"); b.lo(lathe([(1.0, -.04), (0, .74)], 6), "needle", cage=.2, dens=.2, like=lathe([(1.0, -.04), (0, .74)], 24))


def bush(b):
    g = blob([(0, .28, 0, .46, .40, .42), (.36, .20, .08, .32, .28, .30), (-.36, .20, .08, .32, .28, .30), (0, .22, .32, .34, .27, .28)], .024, 8); s = [plane_seam((0, 0, 0), (1, 0, 0)), plane_seam((0, 0, .16), (0, .3, 1))]; g = sink(g, s, .04, .03, puff=.02, reach=.2, pucker=.5, tight=10)
    b.sewn(g, "crown", s, thread="lime", style="ladder", step=.085, r=.011, wide=.03); b.compact(g, "crown", 170, mirror=True, cage=.07, dens=.8)


# ------------------------------------------------------------------ houses

def wall(outline, deep, lines, voxel=.045):
    """A stuffed block with a gable: a front view, pulled deep, with a seam at each board."""
    g = melt([prism(outline, deep)], voxel, 7); s = [plane_seam((0, y, 0), (0, 1, 0)) for y in lines]; return sink(g, s, .045, .035, puff=.03, reach=.2, pucker=.35, tight=6), s


def roof_tiles(b, line, deep, mats, size=.52, lap=.36):
    """Rows of felt tongues down a slope. line: from the ridge to the eave as (x, y)."""
    p = np.array(line, float); long = np.linalg.norm(np.diff(p, axis=0), axis=1).sum(); rows = int(long / lap); q = geo.resample(p, rows * 4 + 1); m = int(round(deep / size)); w = deep / m
    for i in range(rows, -1, -1):
        k = min(i * 4, len(q) - 5); a = q[k]; d = q[min(k + 4, len(q) - 1)] - q[max(k - 1, 0)]; d /= np.linalg.norm(d); up = np.array([-d[1], d[0]]); up = up if up[1] > 0 else -up; d, up = d * .985 + up * .174, up * .985 - d * .174          # the free end stands up, over the next row
        for j in range(m + 1):
            z = (j - .5 * (i % 2)) * w - deep / 2 + (.0 if i % 2 else w / 2)
            if abs(z) > deep / 2 + .05: continue
            t = leaf(size * 1.12, w * 1.06, .06, .05, .03, 8, 6, shape=lambda t: 1.0 if t < .55 else math.sqrt(max(0, 1 - ((t - .55) / .46) ** 2.4))); turn = np.array([[d[0], up[0], 0], [d[1], up[1], 0], [0, 0, 1.]]).T
            lift = .05 + .012 * ((i * 7 + j * 3) % 3); v = t.v @ turn + [a[0] + up[0] * lift, a[1] + up[1] * lift, z]; b.twin(Geo(v, t.f), mats[(i * 3 + j * 5) % 7 % len(mats)])


def roof(b, line, deep, thick, mats):
    """Both slopes. line: ridge to eave, x > 0."""
    p = np.array(line, float); n = len(p); nrm = []
    for i in range(n): d = p[min(i + 1, n - 1)] - p[max(i - 1, 0)]; d /= np.linalg.norm(d); nrm.append((-d[1], d[0]) if d[0] > 0 else (d[1], -d[0]))
    nrm = np.array(nrm) * np.sign(np.array(nrm)[:, 1:2] + 1e-9); nrm[0] = [0, 1]; low = p - nrm * thick * .4; top = p + nrm * thick; low[0, 0] = top[0, 0] = 0
    loop = np.vstack([low, top[::-1]]); 
    # Which way round the outline runs decides the outside.
    area = .5 * np.sum(loop[:, 0] * np.roll(loop[:, 1], -1) - np.roll(loop[:, 0], -1) * loop[:, 1]); g = prism(loop if area > 0 else loop[::-1], deep); b.twin(melt([bevel(g, .05, 2)], .05, 2), mats[1]); roof_tiles(b, line, deep, mats)
    g = Geo(g.v, [q for q in g.f if not all(abs(g.v[i][0]) < 1e-6 for i in q)]); b.half_too(g, mats[0], cage=.16, hard=40, dens=1.0)


def ridge(b, y, deep, r, mat):
    f = limb([(0, y, -deep / 2), (0, y + .02, 0), (0, y, deep / 2)], [r, r * 1.05, r], 20, 50); s = [plane_seam((0, 0, z), (0, 0, 1)) for z in np.linspace(-deep / 2 + .5, deep / 2 - .5, 7)]; f = sink(f, s, .04, .04, pucker=.5, tight=9); b.hi(f, mat); b.lo(join(sweep([(0, y, -deep / 2), (0, y, deep / 2)], r, 8), ), mat, cage=.16, like=f, hard=60, dens=.8)


def window(w, h):
    """Pieces of a window in the plane z = 0 that looks along +z: frame, bars, panes, sill."""
    o = bevel(box(w, h, .16), .05, 3); i = box(w * .74, h * .76, .4).move(z=.12); frame = boolean(o, i); pane = bevel(box(w * .78, h * .8, .06), .02, 2).move(z=-.02).warp(lambda v: v + np.stack([0 * v[:, 0], 0 * v[:, 0], .05 * (1 - (v[:, 0] / w * 2.6) ** 2) * (v[:, 2] > 0)], 1))
    return [(frame, "white"), (pane, "pane"), (bevel(box(.06, h * .8, .08), .02, 2).move(z=.05), "white"), (bevel(box(w * .78, .06, .08), .02, 2).move(z=.05), "white"), (bevel(box(w * 1.18, .13, .26), .05, 3).move(y=-h * .54, z=.05), "white")]


def windows(b, w, h, places, dens=1.0):
    """places: (x, y, z, turn). They share one picture."""
    parts = window(w, h); base = None; copies = []
    for x, y, z, turn in places:
        m = Geo(np.eye(3), []).rot("y", turn).v.T; o = np.array([x, y, z])
        for g, mat in parts: b.hi(Geo(g.v @ m.T + o, g.f), mat)
        if base is None: base = (m, o)
        r = m @ base[0].T; copies.append((r, o - r @ base[1], None))
    low = join(Geo([(-w / 2, -h / 2, .08), (w / 2, -h / 2, .08), (w / 2, h / 2, .08), (-w / 2, h / 2, .08), (-w / 2, -h / 2, -.05), (w / 2, -h / 2, -.05), (w / 2, h / 2, -.05), (-w / 2, h / 2, -.05)], [(0, 1, 2, 3), (4, 0, 3, 7), (1, 5, 6, 2), (3, 2, 6, 7)]), Geo([(sx * w * .59, -h * .54 + sy * .065, z) for z in (.18, -.05) for sy in (-1, 1) for sx in (-1, 1)], [(0, 1, 3, 2), (2, 3, 7, 6), (4, 5, 1, 0), (4, 0, 2, 6), (1, 5, 7, 3)]))
    b.lo(Geo(low.v @ base[0].T + base[1], low.f), "white", cage=.10, copies=copies, hard=30, dens=dens)


def farmhouse(b):
    """4.6 wide, 6.2 high, 5.6 deep."""
    W, D, H = 1.92, 4.7, 2.95; gable = [(-W, 0), (W, 0), (W, H), (0, 4.98), (-W, H)]; g, s = wall(gable, D, [.42, .95, 1.48, 2.01, 2.54, 3.07, 3.6, 4.1]); b.sewn(g, "cream", s, style="run", step=.17, r=.018, only=(1, 3, 5), long=.5)
    foot = melt([box(W * 2 + .22, .46, D + .22).move(y=.17)], .045, 6); foot = sink(foot, [plane_seam((x, 0, 0), (1, 0, 0)) for x in np.linspace(-1.6, 1.6, 6)] + [plane_seam((0, 0, z), (0, 0, 1)) for z in np.linspace(-1.9, 1.9, 7)], .05, .04, puff=.03, reach=.2, pucker=.5); b.hi(foot, "stone")
    low = prism([(0, .30), (W, .30), (W, H), (0, 4.98)], D); low = Geo(low.v, [q for q in low.f if not all(abs(low.v[i][0]) < 1e-6 for i in q) and not all(low.v[i][1] < .31 for i in q)]); b.half_too(low, "cream", cage=.10, hard=40, dens=.8)
    f = box(W + .11, .46, D + .22).move(x=(W + .11) / 2, y=.17); f = Geo(f.v, [q for q in f.f if not all(f.v[i][0] < 1e-6 for i in q) and not all(f.v[i][1] < 0 for i in q)]); b.half_too(f, "stone", cage=.06, hard=40, dens=.6)
    line = [(0, 5.16), (1.12, 3.92), (2.30, 2.80)]; roof(b, line, 5.6, .12, ("roofblue", "roofdeep", "roofblue")); ridge(b, 5.30, 5.62, .15, "white")
    for z in (D / 2 + .30, -D / 2 - .30):        # barge boards along the gable
        for q in ([(0, 5.08, z), (1.12, 3.84, z), (2.26, 2.74, z)],): t = sweep(spline(q, 40), .11, 16); b.twin(t, "white"); b.half_too(sweep(spline(q, 4), .115, 6), "white", cage=.13, like=t, dens=.7)
    c = melt([box(.72, 2.0, .72).move(0, 5.0, 0), box(.90, .26, .90).move(0, 5.98, 0)], .035, 4); c = sink(c, [plane_seam((0, y, 0), (0, 1, 0)) for y in (4.6, 4.95, 5.3, 5.65)], .03, .028, pucker=.5, tight=9); b.hi(c, "brick"); b.lo(join(box(.74, 1.9, .74).move(0, 4.95, 0), box(.92, .27, .92).move(0, 5.98, 0)), "brick", cage=.06, hard=30, dens=.8)
    windows(b, .82, 1.0, [(W + .02, 1.75, z, 90) for z in (-1.35, .0, 1.35)] + [(-W - .02, 1.75, z, -90) for z in (-1.35, 0, 1.35)] + [(-1.05, 1.75, D / 2 + .02, 0), (1.05, 1.75, D / 2 + .02, 0), (-1.0, 1.75, -D / 2 - .02, 180), (1.0, 1.75, -D / 2 - .02, 180), (0, 3.55, D / 2 + .02, 0), (0, 3.55, -D / 2 - .02, 180)], 1.0)
    for z, turn in ((D / 2 + .02, 0), (-D / 2 - .02, 180)):
        arch = [(-.42, .1), (.42, .1), (.42, 1.55)] + [(math.cos(t) * .42, 1.55 + math.sin(t) * .36) for t in np.linspace(0, math.pi, 12)][1:-1] + [(-.42, 1.55)]; d = bevel(prism(arch, .2), .05, 3); fr = bevel(prism([(x * 1.26, y * 1.07 - .01) for x, y in arch], .12), .04, 2); d = sink(subdivide(d, 1, False), [plane_seam((x, 0, 0), (1, 0, 0)) for x in (-.14, .14)], .02, .02, pucker=.5)
        for q, mat in ((fr, "white"), (d.move(z=.04), "door"), (ball(.055, 20, 12).move(.28, .92, .17), "gold"), (bevel(box(1.3, .2, .5), .06, 3).move(y=.16, z=.28), "stone")): b.hi(q.rot("y", turn).move(z=z), mat)
        if turn == 0:
            L = [(x * 1.26, y * 1.07) for x, y in [(-.42, .1), (.42, .1), (.42, 1.55), (.30, 1.82), (0, 1.91), (-.30, 1.82), (-.42, 1.55)]]; g2 = prism(L, .2).move(z=.03 + z); st = box(1.3, .2, .5).move(y=.16, z=.28 + z); b.lo(join(Geo(g2.v, g2.f[1:]), st), "door", cage=.08, hard=30, copies=around(2), dens=1.0)


def barn(b):
    """4.8 wide, 6 high, 7 deep, with a bent roof."""
    W, D = 2.05, 6.1; gable = [(-W, 0), (W, 0), (W, 3.05), (1.42, 4.55), (0, 5.42), (-1.42, 4.55), (-W, 3.05)]; g, _ = wall(gable, D, []); boards = [plane_seam((x, 0, 0), (1, 0, 0)) for x in np.linspace(-1.75, 1.75, 8)] + [plane_seam((0, 0, z), (0, 0, 1)) for z in np.linspace(-2.6, 2.6, 11)]
    n = normals(g); front = np.abs(n[:, 2]) > .7; g = sink(g, boards, .045, .032, puff=.03, reach=.2, pucker=.35, tight=6, where=lambda v, i: (front if i < 8 else ~front) * 1.0); b.hi(g, "barnred")
    low = prism([(0, 0), (W, 0), (W, 3.05), (1.42, 4.55), (0, 5.42)], D); low = Geo(low.v, [q for q in low.f if not all(abs(low.v[i][0]) < 1e-6 for i in q) and not all(low.v[i][1] < .01 for i in q)]); b.half_too(low, "barnred", cage=.17, hard=40, dens=.72)
    line = [(0, 5.62), (1.55, 4.70), (2.38, 2.92)]; roof(b, line, 6.95, .12, ("roofsand", "roofsand2", "roofsand")); ridge(b, 5.78, 6.98, .15, "white")
    for z in (D / 2 + .42, -D / 2 - .42): t = sweep(fillet([(0, 5.56, z), (1.52, 4.64, z), (2.36, 2.84, z)], .15, 4), .11, 16); b.twin(t, "white"); b.half_too(sweep([(0, 5.56, z), (1.52, 4.64, z), (2.36, 2.84, z)], .115, 6), "white", cage=.13, like=t, dens=.7)
    # Beams and bars lie half inside the cloth. If they stood on it, the bake would paint a black gap under them.
    for z in (D / 2 - .01, .01 - D / 2): b.hi(limb([(-W, 3.0, z), (W, 3.0, z)], [.09, .09], 14, 20), "white")
    # The big door: a white frame with a cross, the same at both ends.
    z = D / 2 + .03; w, h = 1.12, 2.35
    pieces = [bevel(box(2 * w, h, .12), .04, 2).move(y=h / 2 + .05)]; bars = [((-w, .12), (w, .12)), ((-w, h), (w, h)), ((-w, .12), (-w, h)), ((w, .12), (w, h)), ((0, .12), (0, h)), ((-w, .12), (0, h)), ((0, .12), (-w, h)), ((0, .12), (w, h)), ((w, .12), (0, h))]
    for turn in (0, 180):
        put = lambda q: q.move(z=z).rot("y", turn); b.hi(put(pieces[0]), "barnred")
        for (x0, y0), (x1, y1) in bars: b.hi(put(limb([(x0, y0, .062), (x1, y1, .062)], [.085, .085], 14, 12)), "white")
        loft = [(-.5, 3.45), (.5, 3.45), (.5, 4.2), (0, 4.62), (-.5, 4.2)]; b.hi(put(bevel(prism(loft, .1), .03, 2)), "door"); b.hi(put(piping([(x * 1.05, y, .06) for x, y in loft], .075, 12, True)), "white")
        hay = [limb([(math.sin(k * 2.4) * .34, 3.60 + (k % 5) * .06, .02), (math.sin(k * 2.4) * .44, 3.52 + (k % 4) * .05, .20 + (k % 3) * .04), (math.sin(k * 2.4) * .5, 3.30 + (k % 5) * .05, .24)], [.035, .035, .02], 8, 8) for k in range(26)]; b.hi(put(join(*hay)), "straw")
    d = box(2 * w + .16, h + .12, .16).move(y=h / 2 + .05, z=z + .02); d = Geo(d.v, [q for q in d.f if not all(d.v[i][2] < z for i in q)]); b.lo(d, "white", cage=.09, copies=around(2), hard=30, dens=1.0)
    d = prism([(-.58, 3.36), (.58, 3.36), (.58, 4.24), (0, 4.72), (-.58, 4.24)], .16).move(z=z + .02); b.lo(Geo(d.v, d.f[1:]), "white", cage=.24, copies=around(2), hard=30, dens=1.0)
    windows(b, .72, .82, [(W + .02, 1.7, q, 90) for q in (-1.9, 0, 1.9)] + [(-W - .02, 1.7, q, -90) for q in (-1.9, 0, 1.9)], .8)


def lighthouse(b):
    """11 high. Orange and white rings, a gallery with a railing, a lamp and a cap."""
    y0, y1, n = .75, 7.9, 7; rad = lambda y: 1.62 - .62 * ((y - y0) / (y1 - y0)) ** .85; step = (y1 - y0) / n; full = []
    for i in range(n):
        a, c = y0 + i * step, y0 + (i + 1) * step; pr = [(rad(a + (c - a) * t) + .085 * math.sin(math.pi * t) ** .6 - .02, a + (c - a) * t) for t in np.linspace(0, 1, 16)]; g = lathe(pr, 96); s = sew.round_seams(6, 15 + (i % 2) * 30); g = sink(g, s, .035, .04, pucker=.9, tight=6); mat = "orange" if i % 2 == 0 else "towerwhite"
        b.sewn(g, mat, s, style="ladder", step=.17, r=.020, wide=.06, thread="thread" if i % 2 == 0 else "orange"); full.append(g)
        ring = [(math.sin(t) * (rad(c) - .0), c, math.cos(t) * (rad(c) - .0)) for t in np.linspace(0, TAU, 90)]
        if i < n - 1: b.hi(sweep(ring, .035, 10, caps=False), "thread")
    pr = [];
    for i in range(n): a, c = y0 + i * step, y0 + (i + 1) * step; pr += [(rad(a), a), (rad((a + c) / 2) + .08, (a + c) / 2)]
    pr.append((rad(y1), y1)); smooth = lathe([(rad(y) + .04, y) for y in np.linspace(y0, y1, 20)], 40)
    v, f = [], []; sect = 6
    for r, y in pr:
        for j in range(3): t = (j / 2 - .5) * TAU / sect; v.append((r * math.sin(t), y, r * math.cos(t)))
    for i in range(len(pr) - 1):
        for j in range(2): k = i * 3 + j; f.append((k, k + 1, k + 4, k + 3))
    b.lo(Geo(v, f), "towerwhite", cage=.10, copies=around(sect), like=smooth, dens=.62)
    base = blob([(math.cos(t) * 1.35, .15, math.sin(t) * 1.35, .85, .62, .85) for t in np.linspace(0, TAU, 8)[:-1]] + [(0, .4, 0, 1.7, .55, 1.7)], .07, 6); base = Geo(np.maximum(base.v, [-9, -.3, -9]), base.f); s = sew.round_seams(6, 10); base = sink(base, s, .06, .06, pucker=.6, tight=4); b.hi(base, "stone"); b.compact(base, "stone", 150, cage=.18, dens=.35)
    deck = lathe([(0, 7.78), (.95, 7.78), (1.30, 7.98), (1.52, 8.02), (1.55, 8.14), (1.46, 8.24), (0, 8.24)], 80); b.hi(deck, "towerwhite"); b.lo(lathe([(.95, 7.76), (1.54, 8.02), (1.52, 8.24), (0, 8.26)], 14), "towerwhite", cage=.06, like=deck, dens=.6)
    post = lambda k: limb([(0, 8.2, 1.42), (0, 8.86, 1.42)], [.055, .055], k, 6) if k > 8 else sweep([(0, 8.2, 1.42), (0, 8.9, 1.42)], .06, k, caps=False); turn = around(12)
    for m, o, _ in turn: b.hi(Geo(post(12).v @ m.T, post(12).f), "orange")
    b.lo(post(4), "orange", cage=.03, copies=turn, like=post(12), dens=.5)
    for y in (8.52, 8.88): r = lambda k, n: sweep([(math.sin(t) * 1.42, y, math.cos(t) * 1.42) for t in np.linspace(0, TAU, n)], .05, k, caps=False); b.hi(r(12, 80), "orange"); b.lo(r(4, 15), "orange", cage=.02, like=r(12, 80), dens=.4)
    lamp = lathe([(.0, 8.2), (.72, 8.22), (.80, 8.5), (.82, 9.0), (.78, 9.45), (0, 9.5)], 60); b.hi(lamp, "lampglass"); b.lo(lathe([(.76, 8.22), (.83, 8.85), (.78, 9.5)], 10), "lampglass", cage=.05, like=lamp, dens=.6)
    for m, o, _ in around(6): g = limb([(0, 8.2, .82), (0, 9.5, .82)], [.045, .045], 10, 8); b.hi(Geo(g.v @ m.T, g.f), "towerwhite")
    cap = lathe([(0, 9.42), (1.0, 9.42), (1.12, 9.52), (1.04, 9.78), (.78, 10.16), (.42, 10.42), (0, 10.52)], 90); s = sew.round_seams(8, 0); cap = sink(cap, s, .05, .04, puff=.03, reach=.3, pucker=.5); b.sewn(cap, "orange", s, step=.14, r=.018, style="ladder", wide=.05); b.lo(lathe([(.9, 9.40), (1.13, 9.52), (.84, 10.12), (.0, 10.54)], 12), "orange", cage=.08, like=cap, dens=.7)
    k = ball(.24, 30, 20).move(y=10.70); b.hi(k, "gold"); b.lo(ball(.24, 8, 6).move(y=10.70), "gold", cage=.04, like=k, dens=.6)
    d = bevel(prism([(-.42, .7), (.42, .7), (.42, 1.75), (.28, 2.02), (0, 2.12), (-.28, 2.02), (-.42, 1.75)], .3), .06, 3).move(z=1.62); b.hi(d, "door"); b.hi(ball(.06, 14, 10).move(.26, 1.35, 1.80), "gold"); g = prism([(-.44, .68), (.44, .68), (.44, 1.76), (.28, 2.04), (0, 2.14), (-.28, 2.04), (-.44, 1.76)], .32).move(z=1.62); b.lo(Geo(g.v, g.f[1:]), "door", cage=.05, hard=30, dens=.6)


EARTH = [
    [(-168, 66), (-150, 71), (-125, 70), (-95, 72), (-80, 73), (-62, 60), (-56, 52), (-66, 45), (-75, 37), (-81, 27), (-84, 30), (-97, 27), (-97, 19), (-88, 21), (-83, 10), (-79, 8), (-92, 14), (-105, 20), (-113, 28), (-118, 34), (-124, 42), (-125, 50), (-135, 58), (-152, 59), (-165, 60)],
    [(-79, 8), (-72, 12), (-60, 9), (-50, 0), (-35, -6), (-39, -15), (-48, -26), (-57, -36), (-65, -42), (-68, -54), (-74, -50), (-72, -30), (-71, -18), (-81, -5)],
    [(-17, 15), (-16, 24), (-9, 32), (0, 36), (11, 37), (20, 32), (32, 31), (35, 27), (43, 12), (51, 12), (42, -2), (40, -15), (33, -27), (20, -35), (12, -18), (9, 0), (5, 5), (-8, 5)],
    [(-9, 37), (-9, 43), (-1, 44), (-4, 48), (4, 52), (9, 57), (5, 60), (14, 67), (25, 71), (40, 67), (60, 69), (80, 73), (105, 77), (140, 73), (170, 69), (180, 66), (170, 60), (162, 57), (156, 51), (155, 58), (140, 54), (131, 43), (127, 36), (121, 38), (121, 30), (110, 20), (107, 10), (101, 13), (103, 2), (98, 10), (94, 17), (88, 22), (80, 13), (77, 8), (72, 20), (60, 25), (56, 26), (58, 20), (45, 13), (36, 28), (36, 36), (27, 37), (22, 37), (18, 40), (12, 44), (3, 42), (0, 38)],
    [(114, -22), (122, -17), (131, -12), (136, -12), (142, -11), (146, -19), (153, -27), (149, -38), (140, -38), (131, -32), (116, -35)],
    [(95, 5), (105, -5), (115, -8), (118, 4), (110, 2)], [(132, -2), (150, -9), (140, -8)], [(44, -14), (50, -15), (47, -25), (43, -23)], [(131, 32), (141, 36), (144, 43), (139, 38)], [(-6, 50), (1, 52), (-3, 58), (-6, 56)], [(167, -46), (174, -41), (177, -38), (172, -43)]]
ICE = [[(-55, 60), (-42, 60), (-22, 70), (-20, 81), (-45, 83), (-68, 78), (-52, 68)]]


def planet(b):
    """Our blue, green and white planet, sewn. Radius 0.5, north is up, Africa and Europe look along +z."""
    g = geo.ico(1, 7); u = g.v / np.linalg.norm(g.v, axis=1)[:, None]; w = u + np.stack([noise(u, 9, k) for k in range(3)], 1) * .012; lon = np.degrees(np.arctan2(w[:, 0], w[:, 2])) + 12; lon = (lon + 180) % 360 - 180; lat = np.degrees(np.arcsin(np.clip(w[:, 1] / np.linalg.norm(w, axis=1), -1, 1)))
    def near(polys):                 # how deep inside a piece of land, in degrees; negative outside
        best = np.full(len(u), -99.)
        for q in polys:
            q = np.array(q, float); inside = np.zeros(len(u), bool); d = np.full(len(u), 1e9); squash = np.cos(np.radians(lat))
            for a, c in zip(q, np.roll(q, -1, 0)):
                e = c - a; hit = ((a[1] > lat) != (c[1] > lat)) & (lon < e[0] * (lat - a[1]) / (e[1] if e[1] else 1e-9) + a[0]); inside ^= hit; ex, px = e[0] * squash, (lon - a[0]) * squash; t = np.clip((px * ex + (lat - a[1]) * e[1]) / (ex * ex + e[1] ** 2 + 1e-9), 0, 1); d = np.minimum(d, np.hypot(px - ex * t, lat - a[1] - e[1] * t))
            best = np.maximum(best, np.where(inside, d, -d))
        return best
    land = near(EARTH); ice = np.maximum(near(ICE), np.maximum(np.abs(lat) - np.where(lat > 0, 80, 72) + noise(u, 5, 4) * 4, -99))
    up = .035 * smoothstep(-.4, 1.6, land) + .025 * smoothstep(-.4, 3, ice) + .012 * noise(u, 9, 6) * (land > 0); g2 = Geo(u * (.468 + .5 * up)[:, None], g.f); face = np.array(g.f); m = lambda k: k[face].mean(1) > 0
    cold = m(ice); green = m(land) & ~cold; rnd = np.random.RandomState(4)
    for lo_, la, long in ((-35, 28, 5), (15, -8, 4), (62, 8, 5), (-20, -38, 5), (95, 42, 4), (40, 52, 4), (-70, 2, 4), (-105, 45, 5), (150, 5, 5), (-150, -18, 5), (120, -45, 4), (-165, 32, 4), (55, -30, 3)):
        for k in range(long): a, c = math.radians(lo_ - 12 + (k - long / 2) * 8.5), math.radians(la + rnd.uniform(-2.5, 2.5)); q = np.array([math.cos(c) * math.sin(a), math.sin(c), math.cos(c) * math.cos(a)]) * .492; r = rnd.uniform(.032, .05) * (1 - .35 * abs(k - long / 2) / long * 2); x = np.cross([0, 1, 0], q); x /= np.linalg.norm(x); z = q / np.linalg.norm(q); s = ball(1, 18, 12).scale(r * 1.35, r * .85, r * .62); b.hi(Geo(s.v @ np.stack([x, np.cross(z, x), z]) + q, s.f), "cloud")
    for on, mat in ((cold, "white"), (green, "land"), (~(cold | green), "sea")): b.hi(Geo(g2.v, face[on]), mat, 180)
    b.lo(geo.ico(.49, 4), "land", cage=.05, like=geo.ico(.49, 5), dens=3.2)


# ------------------------------------------------------------------ small things

def flag(b):
    """A pole from 0 up, 3 long, and a pennant along +x. The cloth waves in the game."""
    p = lambda n, k: sweep([(0, y, 0) for y in np.linspace(-.1, 3.0, n)], .062, k); g = p(120, 40); a = np.arctan2(g.v[:, 0], g.v[:, 2]); on = np.sin(a + g.v[:, 1] * 7) > 0; fc = np.array([on[list(q)].mean() > .5 for q in g.f])
    b.hi(Geo(g.v, [q for q, k in zip(g.f, fc) if k]), "orange"); b.hi(Geo(g.v, [q for q, k in zip(g.f, fc) if not k]), "white"); b.lo(p(2, 7), "white", cage=.02, like=g, dens=1.0); k = ball(.13, 30, 20).move(y=3.08); b.hi(k, "gold"); b.lo(ball(.13, 7, 5).move(y=3.08), "gold", cage=.02, like=k)
    def cloth_(n, m, z):
        v = [(.05 + 1.75 * i / n, 2.88 - .04 * i / n + (-1.12 + .46 * (i / n)) * (j / m) - .10 * (i / n) * 0, z * (1 if 0 < i < n and 0 < j < m else .3)) for i in range(n + 1) for j in range(m + 1)]; f = [(i * (m + 1) + j, i * (m + 1) + j + 1, (i + 1) * (m + 1) + j + 1, (i + 1) * (m + 1) + j) for i in range(n) for j in range(m)]; g = Geo(v, f); return g if z > 0 else g.flip()
    for z in (.02, -.02):
        g = push(cloth_(60, 34, z), lambda v: .006 * noise(v, 6, 2)); b.hi(g, "flag"); s = .04 if z > 0 else -.04; c = np.array([.72, 2.36, 0]); star = [c + [math.sin(i * math.pi / 5) * (.32 if i % 2 == 0 else .15), math.cos(i * math.pi / 5) * (.32 if i % 2 == 0 else .15), s] for i in range(10)]
        q, (e, n) = patch(g, fillet(star, .03, 3, closed=True), .016); b.hi(q, "white"); b.hi(stitches([(e, n)], .07, .6, .009, "run"), "orange"); edge = [(.10, 2.80, s), (1.70, 2.76, s), (1.70, 2.22, s), (.10, 1.84, s), (.10, 2.80, s)]; r = [np.array(a) + (np.array(c) - a) * t for a, c in zip(edge, edge[1:]) for t in np.linspace(0, 1, 14, endpoint=False)]; b.hi(stitches([lay(g, r, .002)], .10, .6, .012, "run"), "thread")
    low = cloth_(6, 2, .022); b.lo(low, "flag", cage=.03, dens=1.1); b.lo(cloth_(6, 2, -.022), "flag", cage=.03, dens=1.1)


def fence(b):
    """One piece, 1.2 along x: three round pickets and two rails."""
    pick = lambda n: prism([(-.11, -.1), (.11, -.1), (.11, .78)] + ([(math.cos(t) * .11, .78 + math.sin(t) * .13) for t in np.linspace(0, math.pi, n)][1:-1]) + [(-.11, .78)], .09); hi = bevel(pick(12), .03, 3); hi = push(subdivide(hi, 1, False), lambda v: .008 * noise(v, 5, 1)); places = [(np.eye(3), np.array([x, 0, 0]), None) for x in (-.4, 0, .4)]
    for i, (_, o, _) in enumerate(places): b.hi(hi.move(*o), "white"); b.hi(stitches([lay(hi.move(*o), [(o[0], y, 1) for y in (.24, .30, .54, .60)][:2]), lay(hi.move(*o), [(o[0], y, 1) for y in (.54, .60)])], .06, .6, .012, "cross", .03), "orange")
    low = pick(3); b.lo(low, "white", cage=.03, copies=places, hard=40, dens=.9)
    for y in (.27, .57): r = limb([(-.62, y, -.075), (0, y + .01, -.075), (.62, y, -.075)], [.05] * 3, 14, 16); b.hi(r, "plank"); b.lo(sweep([(-.66, y, -.075), (.66, y, -.075)], .055, 4, caps=False), "plank", cage=.03, like=r, dens=.6)


def hay(b):
    """A round bale, radius 0.5, lies along x."""
    pr = [(0, .42), (.36, .44), (.47, .38), (.50, .2), (.505, 0), (.50, -.2), (.47, -.38), (.36, -.44), (0, -.42)]; g = lathe(geo.resample(np.array(pr), 60), 140).rot("z", -90); r = np.hypot(g.v[:, 1], g.v[:, 2]); a = np.arctan2(g.v[:, 1], g.v[:, 2]); end = smoothstep(.36, .40, np.abs(g.v[:, 0]))
    g = push(g, .018 * noise(np.stack([g.v[:, 0] * 2.2, np.cos(a) * 9, np.sin(a) * 9], 1), 1.6, 2) * (1 - end) + .020 * np.sin((r * 9 + a / TAU) * TAU) * end); g = sink(g, [plane_seam((x, 0, 0), (1, 0, 0)) for x in (-.2, .2)], .03, .028, pucker=.5, tight=14, where=lambda v, i: 1 - end); g = g.move(y=.47); b.hi(g, "straw")
    for x in (-.2, .2): b.hi(sweep([(x, .47 + math.cos(t) * .488, math.sin(t) * .488) for t in np.linspace(0, TAU, 60)], .022, 10, caps=False), "twine")
    b.lo(lathe([(0, .44), (.45, .43), (.51, .2), (.51, -.2), (.45, -.43), (0, -.44)], 14).rot("z", -90).move(y=.47), "straw", cage=.05, like=g, dens=.7)


def crate(b):
    """A soft box, 1.2 wide."""
    g = melt([box(1.12, 1.12, 1.12).move(y=.58)], .022, 8); b.hi(lump(g, .012, 4, 1), "plank"); e = [];
    for s in (-1, 1):
        for t in (-1, 1): e += [((-.55, .58 + s * .53, t * .54), (.55, .58 + s * .53, t * .54)), ((s * .54, .04, t * .54), (s * .54, 1.12, t * .54)), ((s * .54, .58 + t * .53, -.55), (s * .54, .58 + t * .53, .55))]
    for p, q in e: b.hi(limb([p, q], [.085, .085], 14, 12), "barkpatch")
    f = limb([(-.42, .16, .58), (.42, 1.0, .58)], [.07, .07], 12, 12)
    for m, o, _ in around(4): b.hi(Geo(f.v @ m.T, f.f), "barkpatch")
    l = bevel(box(1.26, 1.24, 1.26).move(y=.58), .09, 1); b.lo(l, "plank", cage=.06, hard=50, dens=.6, like=g)


def gate(b):
    """Crates in a stack with a round hole, for the way of the smallest monkey: 2.4 wide, 5.6 high, 0.7 deep, the middle of the hole at 3.9.
    Small paws climb up to the hole, and a banana is sewn beside it. The ring around the hole is the brightest thing, so it reads from far away."""
    H, R, D = 3.9, .85, .30; ring = lambda r, n, z=0: [(math.cos(k / n * TAU + math.pi / n) * r, H + math.sin(k / n * TAU + math.pi / n) * r, z) for k in range(n)]
    g = join(*[melt([box(w - .06, h - .06, 2 * D).move(x=x, y=y)], .028, 8) for x, y, w, h in ((-.6, .70, 1.2, 1.4), (.6, .70, 1.2, 1.4), (-.6, 2.1, 1.2, 1.4), (.6, 2.1, 1.2, 1.4))]); b.hi(lump(g, .015, 4, 1), "plank"); b.hi(box(2.2, 2.9, .3).move(y=1.5), "barkpatch")
    top = boolean(box(2.36, 2.74, 2 * D).move(y=4.2), sweep([(0, H, -1), (0, H, 1)], R + .02, 48)); b.hi(bevel(top, .03, 2), "plank")
    bars = [((x0, y0), (x1, y1)) for x, y, w, h in ((-.6, .70, 1.2, 1.4), (.6, .70, 1.2, 1.4), (-.6, 2.1, 1.2, 1.4), (.6, 2.1, 1.2, 1.4), (0, 4.2, 2.4, 2.8)) for x0, y0, x1, y1 in ((x - w / 2 + .09, y - h / 2 + .09, x + w / 2 - .09, y - h / 2 + .09), (x - w / 2 + .09, y + h / 2 - .09, x + w / 2 - .09, y + h / 2 - .09), (x - w / 2 + .09, y - h / 2 + .09, x - w / 2 + .09, y + h / 2 - .09), (x + w / 2 - .09, y - h / 2 + .09, x + w / 2 - .09, y + h / 2 - .09))]
    paw = [(0, 0, .125, .105), (-.12, .15, .045, .055), (0, .19, .048, .06), (.12, .15, .045, .055)]
    for turn in (0, 180):
        put = lambda q: q.rot("y", turn)
        for (x0, y0), (x1, y1) in bars: b.hi(put(limb([(x0, y0, D), (x1, y1, D)], [.08, .08], 14, 10)), "barkpatch")
        b.hi(put(piping(ring(R + .10, 64, D + .02), .12, 18, True)), "gold"); b.hi(put(stitches([(np.array(ring(R + .10, 65, D + .14)), np.tile([0, 0, 1.], (65, 1)))], .17, .6, .02, "ladder", .06)), "thread")
        for x, y, a in ((-.62, .56, 14), (.56, .92, -14), (-.60, 1.96, 14), (.52, 2.28, -10)):
            for px, py, rx, ry in paw: b.hi(put(ball(1, 24, 14).scale(rx * 1.25, ry * 1.25, .035).move(x=px * 1.25, y=py * 1.25).rot("z", a).move(x=x, y=y, z=D + .02)), "cream")
        fruit = limb([(-.52, 5.37, D + .01), (-.30, 5.24, D + .03), (0, 5.19, D + .03), (.30, 5.24, D + .03), (.50, 5.36, D + .01)], [.045, .11, .125, .10, .03], 16, 24); b.hi(put(fruit), "gold")
    # The light form: a front with the hole, copied to the back, the way through, and the outer sides.
    n = 16; hole = ring(R, n, D + .05); edge = []
    for x, y, _ in hole: d = np.array([x, y - H]); k = min(1.2 / max(1e-6, abs(d[0])), (1.7 if d[1] > 0 else 1.1) / max(1e-6, abs(d[1]))); edge.append((d[0] * k, H + d[1] * k, D + .05))
    v = hole + edge + [(-1.2, 5.6, D + .05), (1.2, 5.6, D + .05), (-1.2, 2.8, D + .05), (1.2, 2.8, D + .05), (-1.2, 0, D + .05), (1.2, 0, D + .05)]; f = []
    corner = {(1, 1): 2 * n + 1, (-1, 1): 2 * n, (-1, -1): 2 * n + 2, (1, -1): 2 * n + 3}
    for k in range(n):
        j = (k + 1) % n; f.append((k, n + k, n + j, j)); a, c = edge[k], edge[j]
        if abs(a[0] - c[0]) > 1e-4 and abs(a[1] - c[1]) > 1e-4: f.append((n + k, corner[(1 if a[0] + c[0] > 0 else -1, 1 if a[1] + c[1] > 2 * H else -1)], n + j))
    low = [i for i in range(n) if edge[i][1] < 2.8 + 1e-6]; low.sort(key=lambda i: v[n + i][0]); f.append((2 * n + 4, 2 * n + 5, 2 * n + 3, *[n + i for i in low[::-1]], 2 * n + 2)); front = Geo(v, f)
    b.lo(front, "plank", cage=.14, copies=around(2), dens=.85, hard=30)
    through = Geo(ring(R, n, D + .05) + ring(R, n, -D - .05), [(k, (k + 1) % n, n + (k + 1) % n, n + k) for k in range(n)]); b.hi(sweep([(0, H, -D), (0, H, D)], R + .02, 48, caps=False).flip(), "barkpatch"); b.lo(through, "barkpatch", cage=.05, dens=.4)
    for s in (0, 180): side = Geo([(1.2, 0, D + .05), (1.2, 0, -D - .05), (1.2, 5.6, -D - .05), (1.2, 5.6, D + .05)], [(0, 1, 2, 3)]).rot("y", s); b.lo(side, "plank", cage=.14, dens=.3)
    b.lo(Geo([(-1.2, 5.6, D + .05), (1.2, 5.6, D + .05), (1.2, 5.6, -D - .05), (-1.2, 5.6, -D - .05)], [(0, 1, 2, 3)]), "plank", cage=.14, dens=.3)


def stone(b):
    g = blob([(0, .16, 0, .34, .24, .27), (.16, .13, .06, .20, .17, .20), (-.14, .20, -.04, .19, .17, .18)], .013, 7); g = Geo(np.maximum(g.v, [-9, -.06, -9]), g.f); s = [plane_seam((.06, 0, 0), (1, .2, .35))]; g = sink(g, s, .028, .022, puff=.02, reach=.15, pucker=.6, tight=13); b.sewn(g, "stone", s, style="cross", step=.07, r=.008, wide=.022); b.compact(g, "stone", 80, cage=.05, dens=1.0)


def cliff(b):
    """A wall of big stuffed boulders with grass on top. It fills a box of 5 x 8 x 8, because it hides the monkey from the queen."""
    # A rounded box: the largest power keeps it full, so nothing can be seen past its corners.
    def boulder(x, y, z, w, h, d): g = geo.ico(1, 5); v = g.v / (np.abs(g.v) ** 5).sum(1, keepdims=True) ** .2; return Geo(v * [w / 2, h / 2, d / 2] + [x, y, z], g.f)
    g = melt([boulder(.0, 1.1, 2.0, 5.0, 3.6, 4.1), boulder(.05, 1.3, -2.0, 4.9, 4.0, 4.1), boulder(-.1, 3.9, .9, 4.7, 3.4, 5.9), boulder(.1, 4.2, -2.5, 4.6, 3.2, 3.0), boulder(.1, 6.1, 1.7, 4.4, 3.0, 4.0), boulder(-.05, 6.2, -1.7, 4.5, 3.0, 3.9)], .09, 5)
    seams = [plane_seam((.9, 0, 0), (1, .32, .1)), plane_seam((-1.2, 0, .5), (1, -.28, .2)), plane_seam((0, 3.6, 0), (.1, 1, .22)), plane_seam((0, 0, 1.4), (.1, .3, 1))]
    g = lump(sink(g, seams, .16, .09, puff=.12, reach=1.0, pucker=.6, tight=5), .13, .55, 3)
    b.sewn(g, "cliff", seams, thread="thread", style="cross", step=.30, r=.024, wide=.10)
    top = blob([(x, 7.45 + .12 * math.sin(x * 3 + z), z, 1.55, .72, 1.45) for x in (-1.0, 1.0) for z in (-2.5, -.8, .9, 2.5)] + [(x, y, z, .62, .75, .7) for x, y, z in ((1.9, 6.75, 2.4), (2.0, 6.5, .3), (-1.95, 6.6, 1.2), (-1.9, 6.8, -2.2), (1.9, 6.8, -2.3), (.7, 6.7, 3.45), (-1.1, 6.5, 3.4), (.2, 6.7, -3.4))], .08, 6)
    top = lump(top, .08, 1.3, 5); b.hi(top, "crown")
    b.compact(g, "cliff", 250, cage=.35, dens=.40); b.compact(top, "crown", 150, cage=.3, dens=.45)


def tuft(b):
    """Seven felt blades that lean apart."""
    for i in range(7):
        a = i * 2.4; r = .035 + .03 * (i % 3); tall = .46 - .05 * (i % 4); lean = .10 + .07 * (i % 3); c, s = math.cos(a), math.sin(a); path = [(c * r, -.06, s * r), (c * (r + lean * .25), tall * .5, s * (r + lean * .25)), (c * (r + lean), tall, s * (r + lean))]
        flat = lambda v: v; hi = sweep(spline(path, 24), np.interp(np.linspace(0, 1, 24), [0, .35, .9, 1], [.040, .052, .018, .006]), 18, up=(-s, 0, c), shape=lambda t: math.sqrt(math.cos(t) ** 2 + (.42 * math.sin(t)) ** 2)); b.hi(hi, "blade"); b.lo(sweep(spline(path, 3), [.046, .050, .006], 3, caps=False, up=(-s, 0, c)), "blade", cage=.03, like=hi, dens=.9)


def reed(b):
    """Two cattails and three long leaves."""
    for x, z, tall in ((-.05, .02, 1.15), (.09, -.05, .92)):
        s = [(x, -.35, z), (x * 1.3, tall * .5, z), (x * 2.0, tall, z * 1.4)]; h = sweep(spline(s, 24), .017, 10); b.hi(h, "blade"); b.lo(sweep(spline(s, 3), .019, 3, caps=False), "blade", cage=.02, like=h, dens=.6); p = spline(s, 40); q = p[27:38]; c = sweep(q, .058 * np.sqrt(np.sin(np.linspace(.18, math.pi - .18, 11))), 24); b.hi(c, "cattail"); b.lo(sweep(q[[0, 3, 7, 10]], [.02, .062, .062, .02], 6), "cattail", cage=.02, like=c, dens=1.0)
    for a, tall, lean in ((.6, .98, .30), (2.8, .84, .38), (4.6, 1.02, .22)): c, s = math.cos(a), math.sin(a); path = [(c * .03, -.35, s * .03), (c * .07, tall * .6, s * .07), (c * lean, tall, s * lean)]; h = sweep(spline(path, 24), np.interp(np.linspace(0, 1, 24), [0, .5, 1], [.030, .045, .005]), 16, up=(-s, 0, c), shape=lambda t: math.sqrt(math.cos(t) ** 2 + (.35 * math.sin(t)) ** 2)); b.hi(h, "blade"); b.lo(sweep(spline(path, 4), [.036, .046, .040, .005], 3, caps=False, up=(-s, 0, c)), "blade", cage=.03, like=h, dens=.8)


def sprig(b):
    """Stalk, two leaves and the yellow middle of a meadow flower. The petals are the model bloom, so that they can have any colour."""
    path = [(0, -.05, 0), (.02, .18, .0), (0, .36, 0)]; h = sweep(spline(path, 20), .017, 10); b.hi(h, "blade"); b.lo(sweep(spline(path, 3), .02, 3, caps=False), "blade", cage=.02, like=h, dens=.6)
    q = lambda n, m: leaf(.17, .075, .014, .1, .2, n, m).rot("z", 32).move(y=.06); b.hi(q(12, 6), "blade"); b.hi(q(12, 6).rot("y", 180), "blade"); b.lo(q(2, 1), "blade", cage=.02, copies=around(2), like=q(12, 6), dens=.8)
    c = ball(.058, 24, 16, .7).move(y=.392); b.hi(c, "gold"); b.lo(lathe([(.062, .378), (.045, .43), (0, .445)], 6), "gold", cage=.02, like=c)


def bloom(b):
    n = 6; one = leaf(.155, .115, .020, -.10, .1, 14, 8, shape=lambda t: (.45 + .55 * math.sin(min(1, t * 1.2) * math.pi * .6)) * math.sqrt(max(0, 1 - max(0, (t - .7) / .305) ** 2.4))).rot("z", 12).move(x=.02, y=.372); copies = around(n)
    for m, _, _ in copies: b.hi(Geo(one.v @ m.T, one.f), "petal")
    def side(up): v = [(0, .372 + up, 0)] + [(math.cos(i * math.pi / n) * r, .372 + y + up * .3, -math.sin(i * math.pi / n) * r) for i in range(2 * n) for r, y in ((((.178, .045) if i % 2 == 0 else (.128, .02)),))]; g = Geo(v, [(0, 1 + i, 1 + (i + 1) % (2 * n)) for i in range(2 * n)]); return g if up > 0 else g.flip()
    b.lo(side(.012), "petal", cage=.05, dens=1.2); b.lo(side(-.012), "petal", cage=.05, dens=.8)


def pad(b):
    """A felt lily pad with a notch, for the water. Radius 0.5."""
    form = lambda n, m: Geo([(math.cos(t) * r * .5, .012 + .028 * r ** 3 + (.010 if k else 0), math.sin(t) * r * .5) for k in (1,) for r in np.linspace(0.06, 1, m) for t in np.linspace(.22, TAU - .22, n)], [(i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j) for i in range(m - 1) for j in range(n - 1)]); g = form(60, 14); g = g if normals(g)[200][1] > 0 else g.flip(); g = push(g, lambda v: .006 * noise(v, 7, 2)); b.hi(g, "pad"); b.hi(join(*[stitches([drop(g, [(math.cos(t) * r, 1, math.sin(t) * r) for r in np.linspace(.08, .42, 9)])], .06, .6, .009, "run") for t in np.linspace(.6, TAU - .6, 7)]), "lime")
    rim = [(math.cos(t) * .5, .042, math.sin(t) * .5) for t in np.linspace(.22, TAU - .22, 60)]; b.hi(sweep(rim, .017, 8), "lime"); l = form(11, 2); l = Geo(l.v * [1.02, 1, 1.02], l.f); b.lo(l if normals(l)[3][1] > 0 else l.flip(), "pad", cage=.06, dens=.8)


MODELS = {"puff": puff, "crown": crown, "trunk": trunk, "stem": stem, "arm": arm, "skirt": skirt, "bush": bush, "farmhouse": farmhouse, "barn": barn, "lighthouse": lighthouse, "planet": planet,
          "flag": flag, "fence": fence, "hay": hay, "crate": crate, "gate": gate, "stone": stone, "cliff": cliff, "tuft": tuft, "reed": reed, "sprig": sprig, "bloom": bloom, "pad": pad}

if __name__ == "__main__":
    run("world/scenery", MODELS, dyes, 1024, quality=(80, 80), half=False, ao=.22)
