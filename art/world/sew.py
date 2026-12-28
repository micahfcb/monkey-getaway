"""Sewing for the studio: seams with puckers, stitches, patches and piping on sculpted forms, and the surfaces of soft toys.

A seam is a cut plane or a line drawn on the form. The form sinks in along it, the cloth wrinkles across it, and thread lies on top.
All of that exists only in the detailed form. The light form gets it from the baked pictures.
"""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "lib"))
import numpy as np
import bpy
import bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import geo
from geo import Geo, TAU, ball, join, noise, normals, smoothstep, spline, resample, sweep
from studio import Surface

# Kind of cloth, stored per point. The order and the four flags (thin, glow, glass, kind / 8) are those of src/scene/shade.ts.
KINDS = dict(plush=0, fabric=1, satin=2, felt=3, canvas=4, rubber=5, wax=6)


def cloth(name, kind, color, deep=None, light=None, thin=0.0, glow=0.0, glass=0.0, scale=1.0, vary=1.0, ribs=None, weave=0.0, fuzz=.0, ink=None, shade=1.0):
    """A dyed cloth: soft clouds in the dye, paler where it is rubbed, deeper in the folds.
    ribs: (axis x, y, z, count per metre) raised lines, as in corduroy. ink(s, c): paints on the color."""
    s = Surface(name); s.flags = (thin, glow, glass, KINDS[kind] / 8)
    deep = deep or s.mix(.32, color, "#1c2a4a"); light = light or s.mix(.30, color, "#fff4d8")
    a = s.noise(1.6 / scale, 4, warp=.4); b = s.noise(11 / scale, 5, rough=.65)
    c = s.mix(s.mul(s.ramp(a, .32, .70), .55 * vary), color, light)
    c = s.mix(s.mul(s.sub(1.0, s.ramp(a, .28, .50)), .45 * vary), c, deep)
    c = s.mix(s.mul(s.ramp(b, .48, .74), .20 * vary), c, light)
    if ink: c = ink(s, c)
    c = s.mix(s.mul(s.edge(.03 * scale), .35), c, light)
    c = s.mix(s.mul(s.sub(1.0, s.cavity(.07 * scale, 1.2)), .62 * shade), c, deep)
    height = s.mul(b, .4 + fuzz)
    if ribs:
        x, y, z, n = ribs; v = s.add(s.add(s.mul(s.axis(0), x), s.mul(s.axis(1), y)), s.mul(s.axis(2), z))
        w = s.math("SINE", s.mul(v, n * TAU)); height = s.add(height, s.mul(w, .5)); c = s.mix(s.mul(s.ramp(w, -1., .2, 1., 0.), .4), c, deep)
    if weave:
        w = s.mul(s.math("SINE", s.mul(s.add(s.axis(0), s.axis(2)), weave * TAU)), s.math("SINE", s.mul(s.axis(1), weave * TAU))); height = s.add(height, s.mul(w, .3))
    rough = dict(plush=.95, fabric=.8, satin=.35, felt=.95, canvas=.75, rubber=.6, wax=.35)[kind]
    s.finish(c, rough, height, .35, .012 * scale)
    if glow: s._in(s.bsdf.inputs["Emission Color"], c); s.bsdf.inputs["Emission Strength"].default_value = 1.2 * glow
    return s


def _fast_normals(g):
    """The same as geo.normals without a loop over the faces: these forms have 100,000 and more."""
    n = np.zeros_like(g.v); sizes = {}
    for q in g.f: sizes.setdefault(len(q), []).append(q)
    for size, qs in sizes.items():
        q = np.array(qs); a = g.v[q[:, 0]]; k = np.zeros((len(q), 3))
        for i in range(1, size - 1): k += np.cross(g.v[q[:, i]] - a, g.v[q[:, i + 1]] - a)
        for i in range(size): np.add.at(n, q[:, i], k)
    l = np.linalg.norm(n, axis=1); l[l == 0] = 1
    return n / l[:, None]


normals = geo.normals = _fast_normals


# ------------------------------------------------------------------ seams

def plane_seam(point, normal):
    n = np.array(normal, float); n /= np.linalg.norm(n); p = np.array(point, float)
    return p, n


def round_seams(n, start=0.0, center=(0, 0, 0), axis="y"):
    """n half planes around an axis, as on a stuffed ball of n gores. Returned as whole planes when n is even."""
    out = []
    for i in range(n // 2 if n % 2 == 0 else n):
        a = math.radians(start) + i / n * TAU
        out.append(plane_seam(center, {"y": (math.cos(a), 0, -math.sin(a)), "z": (math.cos(a), math.sin(a), 0), "x": (0, math.cos(a), math.sin(a))}[axis]))
    return out


def sink(g, seams, depth=.05, width=.07, puff=.0, reach=.5, pucker=.5, tight=9., seed=0, where=None):
    """Pulls the form in along the seams, lets the cloth stand up between them, and wrinkles it across the seam.
    where(points) -> 0 to 1 per seam plane limits a seam to a part of the form."""
    v = g.v; near = np.full(len(v), 1e9); wr = np.zeros(len(v)); cut = np.zeros(len(v))
    for i, (p, n) in enumerate(seams):
        d = (v - p) @ n; k = np.ones(len(v)) if where is None else where(v, i)
        flat = v - d[:, None] * n
        w = np.exp(-(d / width) ** 2) * k; cut = np.maximum(cut, w)
        wr += np.exp(-(d / (width * 2.6)) ** 2) * (1 - .6 * np.exp(-(d / (width * .5)) ** 2)) * noise(flat, tight, seed + i) * k
        near = np.minimum(near, np.abs(d) + (1 - k) * reach)
    up = puff * (1 - np.exp(-(near / reach) ** 2)) if puff else 0
    return geo.push(g, up - depth * cut + depth * pucker * wr)


def lump(g, amount, scale, seed=0, octaves=2):
    """Uneven stuffing."""
    return geo.push(g, geo.fbm(g.v, scale, octaves, seed) * amount)


def cut_lines(g, seam, keep=None, short=.25):
    """The lines where a plane meets the form, each as evenly spaced points, with the direction out of the cloth.
    keep(points) -> bool per point leaves out a part."""
    p, n = seam; bm = geo._to_bm(g); r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=p.tolist(), plane_no=n.tolist())
    es = [e for e in r["geom_cut"] if isinstance(e, bmesh.types.BMEdge)]; bm.normal_update()
    link = {}
    for e in es:
        a, b = e.verts; link.setdefault(a, []).append(b); link.setdefault(b, []).append(a)
    out, seen = [], set()
    for first in sorted(link, key=lambda q: len(link[q])):
        if first in seen: continue
        line, at = [first], first; seen.add(first)
        while True:
            nxt = [q for q in link[at] if q not in seen]
            if not nxt: break
            at = nxt[0]; seen.add(at); line.append(at)
        if len(link[first]) == 2 and first in link[at] and len(line) > 2: line.append(first)
        pts = np.array([q.co[:] for q in line]); nor = np.array([q.normal[:] for q in line])
        if keep is None: runs = [(pts, nor)]
        else:
            ok = keep(pts); runs, start = [], None
            for i in range(len(pts) + 1):
                on = i < len(pts) and ok[i]
                if on and start is None: start = i
                if not on and start is not None: runs.append((pts[start:i], nor[start:i])); start = None
        for a, b in runs:
            if len(a) > 2 and np.linalg.norm(np.diff(a, axis=0), axis=1).sum() > short: out.append((a, b))
    bm.free(); return out


def lay(g, line, lift=0.0):
    """Drops a drawn line onto the form. Returns points and the direction out of the cloth."""
    if not hasattr(g, "ground"): g.ground = BVHTree.FromPolygons(g.v.tolist(), [list(q) for q in g.f]), normals(g)      # many lines on one form
    tree, vn = g.ground; P, N = [], []
    for p in np.asarray(line, float):
        co, no, i, _ = tree.find_nearest(Vector(p)); n = vn[list(g.f[i])].mean(0); n /= max(np.linalg.norm(n), 1e-6); P.append(np.array(co) + n * lift); N.append(n)
    return np.array(P), np.array(N)


def drop(g, line, way=(0, -1, 0)):
    """Like lay, but the line falls straight in one direction, for thin and folded forms."""
    lay(g, [g.v[0]]); tree = g.ground[0]; P, N = [], []
    for p in np.asarray(line, float):
        co, no, _, _ = tree.ray_cast(Vector(p), Vector(way))
        if co is not None: P.append(np.array(co)); N.append(np.array(no) * (-1 if np.dot(no, way) > 0 else 1))
    return np.array(P), np.array(N)


def even(line, step):
    p, n = line; long = np.linalg.norm(np.diff(p, axis=0), axis=1).sum(); k = max(2, int(round(long / step)) + 1)
    both = resample_with(p, n, k); return both


def resample_with(p, n, k):
    d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]); t = np.linspace(0, d[-1], k)
    q = np.stack([np.interp(t, d, p[:, j]) for j in range(3)], 1); m = np.stack([np.interp(t, d, n[:, j]) for j in range(3)], 1)
    m /= np.maximum(np.linalg.norm(m, axis=1), 1e-6)[:, None]; return q, m


def _pill(a, b, up, r, sides=6):
    """One stitch: a short thread that dives into the cloth at both ends."""
    a, b, up = map(np.asarray, (a, b, up)); t = np.linspace(0, 1, 6); line = a + (b - a) * t[:, None] + up * (np.sin(t * math.pi) ** .6 * r * 1.0 - r * .35)[:, None]
    return sweep(line, r * np.array([.7, 1, 1.05, 1.05, 1, .7]), sides, up=tuple(np.cross(b - a, up) + 1e-6))


def stitches(lines, step=.12, long=.6, r=.012, style="run", wide=.05, lift=.004):
    """run: dashes along the line. pair: dashes on both sides of it. whip: slanted across it. ladder: straight across it. cross: small crosses."""
    out = []
    for line in lines:
        p, n = even(line, step); closed = np.linalg.norm(p[0] - p[-1]) < step * .5
        t = np.gradient(p, axis=0)
        if closed: t[0] = t[-1] = p[1] - p[-2]
        t /= np.maximum(np.linalg.norm(t, axis=1), 1e-6)[:, None]; s = np.cross(n, t); up = n; base = p + n * lift
        for i in range(len(p) - (1 if closed else 0)):
            a, d, w, u = base[i], t[i] * step * long * .5, s[i] * wide, up[i]
            if style == "run": out.append(_pill(a - d, a + d, u, r))
            elif style == "pair": out += [_pill(a - d + w, a + d + w, u, r), _pill(a - d - w, a + d - w, u, r)]
            elif style == "whip": out.append(_pill(a - w - d * .5, a + w + d * .5, u, r))
            elif style == "ladder": out.append(_pill(a - w, a + w, u, r))
            elif style == "cross": out += [_pill(a - w - d, a + w + d, u, r), _pill(a - w + d, a + w - d, u, r)]
    return join(*out) if out else None


def piping(line, r, n=8, closed=False, wobble=0.0):
    """A cord sewn along an edge."""
    p = np.asarray(line, float)
    if closed: p = np.vstack([p, p[:1]])
    p = p[np.concatenate([[True], np.linalg.norm(np.diff(p, axis=0), axis=1) > 1e-6])]          # two points in one place have no direction
    rr = r * (1 + wobble * np.sin(np.arange(len(p)) * 1.7))
    return sweep(p, rr, n, caps=not closed)


def patch(g, outline, thick=.02, n=26, puff=.0, lift=0.0):
    """A felt piece cut to `outline` (closed 3D line near the form), laid onto the form with a rounded edge.
    Returns the piece and its edge line for the stitches."""
    o = np.asarray(outline, float); c = o.mean(0); edge = resample(np.vstack([o, o[:1]]), n * 4 + 1)[:-1]
    rings = [1., .985, .93, .8, .6, .35]; high = [0., .75, 1., 1.0, 1.0, 1.0]; v, f = [], []; m = len(edge)
    for k, h in zip(rings, high):
        q, nn = lay(g, c + (edge - c) * k); v.append(q + nn * (thick * h - (.35 * thick if h == 0 else 0) + puff * (1 - k * k) + lift))
    q, nn = lay(g, [c]); v.append(q + nn * (thick + puff + lift)); v = np.concatenate(v)
    # The outline should run against the clock, seen from outside.
    for r in range(len(rings) - 1):
        for i in range(m): j = (i + 1) % m; f.append((r * m + i, r * m + j, (r + 1) * m + j, (r + 1) * m + i))
    r = len(rings) - 1; f += [(r * m + i, r * m + (i + 1) % m, r * m + m) for i in range(m)]
    piece = Geo(v, f); nn = lay(g, [c])[1][0]
    if (normals(piece)[-1] @ nn) < 0: piece = piece.flip()
    q, n2 = lay(g, np.vstack([c + (edge - c) * .91, (c + (edge - c) * .91)[:1]])); return piece, (q + n2 * (thick + puff * .17 + lift), n2)


def smooth_melt(geos, voxel, smooth=8):
    return geo.melt(geos, voxel, smooth)


def blob(points, voxel, smooth=8):
    """points: (x, y, z, radius) or (x, y, z, rx, ry, rz). Melted into one stuffed form."""
    out = []
    for q in points:
        r = q[3:] if len(q) == 6 else (q[3],) * 3; out.append(ball(1, 28, 18).scale(*r).move(*q[:3]))
    return geo.melt(out, voxel, smooth)


def limb(path, radii, n=20, steps=24):
    """A sausage with round ends through the points."""
    p = spline(path, steps); t = np.linspace(0, 1, len(radii)); r = np.interp(np.linspace(0, 1, steps), t, radii)
    g = sweep(p, r, n); return join(g, ball(r[0] * .995, n, 12).move(*p[0]), ball(r[-1] * .995, n, 12).move(*p[-1]))


def light(g, triangles, smooth=0):
    """A light form for compact lumps."""
    h = geo.reduce(g, triangles); h.seams = []; return h


def leaf(long, wide, thick=.014, bend=.25, fold=.18, n=10, m=5, tip=.0, shape=None):
    """A felt leaf along +x with its face up (+y): a fold in the middle and a curve down. Closed on both sides."""
    top, bottom, f = [], [], []; prof = shape or (lambda t: math.sin(math.pi * min(1, t ** .8)) ** .8)
    for i in range(n + 1):
        t = i / n; w = max(prof(t), .02) * wide / 2; x = t * long
        for j in range(m + 1):
            s = j / m * 2 - 1; y = abs(s) * fold * w * 1.6 - bend * long * t * t; e = thick * .5 * math.sqrt(max(0, 1 - s ** 4)) * min(1, 6 * min(t, 1 - t) + .15)
            top.append((x, y + e, s * w)); bottom.append((x, y - e, s * w))
    k = len(top); idx = lambda i, j: i * (m + 1) + j
    for i in range(n):
        for j in range(m):
            f.append((idx(i, j), idx(i, j + 1), idx(i + 1, j + 1), idx(i + 1, j)))
            f.append((k + idx(i, j), k + idx(i + 1, j), k + idx(i + 1, j + 1), k + idx(i, j + 1)))
        f.append((idx(i, 0), idx(i + 1, 0), k + idx(i + 1, 0), k + idx(i, 0))); f.append((idx(i, m), k + idx(i, m), k + idx(i + 1, m), idx(i + 1, m)))
    for i in (0, n):
        for j in range(m): q = (idx(i, j), k + idx(i, j), k + idx(i, j + 1), idx(i, j + 1)); f.append(q if i == 0 else q[::-1])
    return Geo(top + bottom, f)


# ------------------------------------------------------------------ an even net over a stuffed form

GOLD = (1 + math.sqrt(5)) / 2
CORNERS = np.array([(-1, GOLD, 0), (1, GOLD, 0), (-1, -GOLD, 0), (1, -GOLD, 0), (0, -1, GOLD), (0, 1, GOLD), (0, -1, -GOLD), (0, 1, -GOLD), (GOLD, 0, -1), (GOLD, 0, 1), (-GOLD, 0, -1), (-GOLD, 0, 1)])
SIDES = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]
PIECES = [(0, 1, 2, 3, 4), (10, 11, 12, 13, 14), (5, 15, 6, 16, 7), (17, 8, 18, 9, 19)]


def net(ground, n):
    """20 n x n even triangles, pressed onto a round form around 0 from outside. Its picture has four pieces, and each lies inside whole sides of the
    icosahedron. So lighten.mjs can lay a coarser net into the same picture without crossing a seam."""
    lay(ground, [ground.v[0]]); tree = ground.ground[0]; known, v, f, owner = {}, [], [], {}
    def at(side, i, j):
        a, b, c = CORNERS[list(side)]; p = (a * (n - i - j) + b * i + c * j) / n; p /= np.linalg.norm(p); k = tuple(np.round(p, 4) + 0.0)
        if k not in known: hit = tree.ray_cast(Vector(p * 20), Vector(-p))[0]; known[k] = len(v); v.append(np.array(hit))
        return known[k]
    for m, side in enumerate(SIDES):
        piece = next(i for i, q in enumerate(PIECES) if m in q)
        for i in range(n):
            for j in range(n - i):
                ts = [(at(side, i, j), at(side, i + 1, j), at(side, i, j + 1))] + ([(at(side, i + 1, j), at(side, i + 1, j + 1), at(side, i, j + 1))] if i + j < n - 1 else [])
                for t in ts:
                    f.append(t)
                    for a, b in zip(t, t[1:] + t[:1]): owner.setdefault((min(a, b), max(a, b)), set()).add(piece)
    return Geo(np.array(v), f, [e for e, k in owner.items() if len(k) > 1])
