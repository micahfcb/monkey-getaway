"""What toys.py and scenery.py share: a studio that builds one model per function, mirrored halves, and the choice on the command line.

    python art/world/toys.py <output folder> look [model ...]     pictures of the detailed forms, in color
    python art/world/toys.py <output folder> clay [model ...]     the same in gray
    python art/world/toys.py <output folder> bake                 light forms, pictures, files in public/models/world
"""
import os, sys
import numpy as np
import bpy, bmesh
import sew, geo
from geo import Geo, join, normals
from studio import MODELS, Studio, Surface, say

HERE = os.path.dirname(os.path.abspath(__file__))


class Bench(Studio):
    spot = 0

    def stand(s, name):
        """Starts a model. Each one stands far from the others, so that they do not shade each other."""
        s.model(name, at=((s.spot % 8) * 14.0, 0, -(s.spot // 8) * 14.0)); s.spot += 1

    def sewn(s, form, mat, seams=(), keep=None, thread="thread", style="whip", step=.12, r=.012, wide=.04, long=.6, only=None, hard=60):
        """A detailed form with thread along its seams. only: numbers of the seams that get thread."""
        s.hi(form, mat, hard)
        for i, q in enumerate(seams):
            if only is not None and i not in only: continue
            t = sew.stitches(sew.cut_lines(form, q, (lambda p, i=i: keep(p, i)) if keep else None), step, long, r, style, wide)
            if t: s.hi(t, thread)

    def compact(s, form, mat, triangles, mirror=False, cage=.05, dens=1.0, copies=None, smooth=0):
        """The light form of a compact lump, made from the detailed one. mirror: only the half x > 0 is baked, the other half uses the same picture."""
        g = half(form) if mirror else form
        l = geo.reduce(Geo(g.v, g.f), triangles // (2 if mirror else 1))
        if mirror: l = snap_middle(l); copies = both_sides(copies)
        s.lo(l, mat, cage=cage, dens=dens, copies=copies, like=form)

    def joint(s, name, pos, turn=0, size=1):
        """Where a loose part hangs, how far it is turned around y, and its size: "wheel@2*0.78" is the third wheel at 78 %."""
        s.bone(name if size == 1 else f"{name}*{size}", pos, Geo(np.eye(3), []).rot("y", turn).v.T)

    def twin(s, form, mat, hard=40):
        """A detailed form and its mirror image."""
        s.hi(form, mat, hard); s.hi(Geo(form.v * [-1, 1, 1], form.f).flip(), mat, hard)

    def felt(s, ground, outline, mat, thick=.018, puff=.0, thread=None, step=.07, r=.009, style="run", twin=False):
        """A cut piece of cloth that is sewn onto a form."""
        for m in (1, -1) if twin else (1,):
            p, (e, n) = sew.patch(ground, [(x * m, y, z) for x, y, z in outline], thick, puff=puff); s.hi(p, mat)
            if thread: s.hi(sew.stitches([(e, n)], step, .6, r, style, .02), thread)

    def half_too(s, form, mat, cage=.03, dens=1.0, like=None, hard=180):
        """A light part that also appears mirrored at -x."""
        s.lo(form, mat, cage=cage, dens=dens, copies=both_sides(None), like=like, hard=hard)


def assemble(b):
    """For pictures only: hangs the parts of a model at its joints. A joint "pig.leg@2" holds the model "pig.leg"."""
    parts = list(b.his)
    for k, joints in b.bones.items():
        for name, pos, rot, _ in joints[1:]:
            part = name.split("@")[0]; size = float(name.split("*")[1]) if "*" in name else 1
            for g, mat, hard, model in parts:
                if model == part: b.his.append((Geo(g.v @ rot.T * size + pos, g.f), mat, hard, k))


MIRROR = np.diag([-1., 1., 1.])


def both_sides(copies):
    out = []
    for rot, off, b in copies or [(np.eye(3), np.zeros(3), None)]: out += [(rot, off, b), (MIRROR @ rot, MIRROR @ np.asarray(off), b)]
    return out


def around(n, axis="y", start=0.0, center=(0, 0, 0)):
    """n turned copies that share one picture."""
    out = []; c = np.array(center, float)
    for i in range(n):
        r = Geo(np.eye(3), []).rot(axis, start + i * 360 / n).v.T; out.append((r, c - r @ c, None))
    return out


def half(g):
    bm = geo._to_bm(g); r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(-1, 0, 0), clear_outer=True)
    return geo._from_bm(bm)


def snap_middle(g):
    """The open edge of a half lies exactly in the middle, so that both halves meet."""
    n = {}
    for q in g.f:
        for a, b in zip(q, q[1:] + q[:1]): k = (min(a, b), max(a, b)); n[k] = n.get(k, 0) + 1
    v = g.v.copy()
    for (a, b), c in n.items():
        if c == 1:
            for i in (a, b):
                if abs(v[i, 0]) < .08: v[i, 0] = 0
    v[:, 0] = np.maximum(v[:, 0], 0); return Geo(v, g.f)


def run(name, models, surfaces, size=1024, views=None, ao=.10, **write):
    """models: name -> function(bench). surfaces: function that dyes the cloth."""
    out = sys.argv[1]; what = sys.argv[2] if len(sys.argv) > 2 else "look"; only = sys.argv[3:]
    b = Bench(name, size, ao=ao); surfaces()
    wanted = lambda k: not only or k in only or k.split(".")[0] in only
    for k, make in models.items():
        if wanted(k): b.stand(k); make(b); say("sewn", k)
    if what in ("look", "clay"):
        assemble(b)
        for k in models:
            if not (k in only if only else "." not in k): continue
            at = b.place[k]; v = np.concatenate([h[0].v for h in b.his if h[3] == k]); lo, hi = v.min(0), v.max(0); c = (lo + hi) / 2 + at
            b.picture(os.path.join(out, f"{what}-{k}.png"), (views or {}).get(k, [(35, 14), (90, 4), (180, 12), (0, 50)]), tuple(c), float(np.linalg.norm(hi - lo)) * .92, 520, clay=what == "clay", samples=32, sky="#9fc4ea", only=[k])
        return
    b.bake(up=2); b.write(**write); b.heavy()
