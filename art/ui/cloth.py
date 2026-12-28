"""The sewing room of the interface: it cuts shapes from cloth, stuffs them, sews them with real thread, and photographs them.

    python art/ui/<script>.py <work folder> [name ...]     writes PNG files (Blender 5 as a Python module)
    python art/ui/pack.py <work folder>                    makes the sheets in public/ui and src/ui/sheet.ts

One light for all pieces, the light of the ponds: a warm sun from the upper right, a cool sky from the left.
Lengths: a round button has the radius 1. Pieces lie in the xy plane and are seen from straight above.
"""
import bpy, math, os, sys
import numpy as np
from mathutils import Vector, kdtree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))


def hexa(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


CREAM, SUN, BARK, LEAF, MOSS = "#f1e2c4", "#f4b52e", "#5b3a26", "#7fae52", "#4d7c46"
POND, SKY, ROSE, ORANGE, WHITE = "#4f93c4", "#a9d3ea", "#e98bab", "#e8853f", "#f8f1e2"
RED, NIGHT, STONE, TAN, RAW = "#cf4436", "#5a4f96", "#8f8794", "#ecc9a0", "#b9b49b"
CHALK = "#fbf8ee"


# ------------------------------------------------------------ room

def start(width, height=None, view=2.3, center=(0, 0), samples=80):
    """`width` and `height` of the picture in pixels, `view`: how much of the cloth its width shows."""
    height = height or width
    bpy.ops.wm.read_factory_settings(use_empty=True); _made.clear(); sc = bpy.context.scene; sc.render.engine = "CYCLES"
    try:
        pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "METAL"; pr.get_devices()
        for d in pr.devices: d.use = d.type == "METAL"
        sc.cycles.device = "GPU"
    except (TypeError, KeyError): pass
    sc.cycles.samples, sc.cycles.use_denoising, sc.render.film_transparent = samples, True, True
    sc.render.resolution_x, sc.render.resolution_y = width, height
    sc.view_settings.view_transform, sc.view_settings.look, sc.view_settings.exposure = "Standard", "None", -.08
    sc.render.image_settings.color_mode = "RGBA"
    cam = bpy.data.cameras.new("cam"); cam.type = "ORTHO"; cam.ortho_scale = view * max(1, height / width)
    ob = bpy.data.objects.new("cam", cam); sc.collection.objects.link(ob); ob.location = (*center, 20); sc.camera = ob
    k = view / 2.3; w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value, bg.inputs[1].default_value = (.46, .60, .80, 1), .42

    def area(loc, size, color, power):
        li = bpy.data.lights.new("a", "AREA"); li.size, li.color, li.energy = size * k, color, power * k * k
        o = bpy.data.objects.new("a", li); sc.collection.objects.link(o)
        o.location = (loc[0] * k + center[0], loc[1] * k + center[1], loc[2] * k); o.rotation_euler = (Vector((*center, 0)) - o.location).to_track_quat("-Z", "Y").to_euler()
    area((6.0, 6.4, 3.9), 2.0, (1, .87, .68), 1750)
    area((-6.5, 1.0, 3.6), 4.5, (.60, .78, 1), 260)
    area((.8, 1, 11), 4, (1, .96, .9), 150)
    return sc


def shoot(folder, name):
    bpy.context.scene.render.filepath = os.path.join(folder, name + ".png"); bpy.ops.render.render(write_still=True); print("shot", name, flush=True)


# ------------------------------------------------------------ cloth

_made = {}


class Nodes:
    def __init__(s, m): s.n, s.l = m.node_tree.nodes, m.node_tree.links; s.at = s.n.new("ShaderNodeTexCoord").outputs["Object"]
    def put(s, sock, x):
        if isinstance(x, bpy.types.NodeSocket): s.l.new(x, sock)
        else: sock.default_value = x
    def math(s, op, a, b=0.0):
        n = s.n.new("ShaderNodeMath"); n.operation = op; s.put(n.inputs[0], a); s.put(n.inputs[1], b); return n.outputs[0]
    def noise(s, scale, detail=3, stretch=(1, 1, 1), turn=0.0):
        m = s.n.new("ShaderNodeMapping"); m.inputs["Scale"].default_value = stretch; m.inputs["Rotation"].default_value = (0, 0, turn); s.l.new(s.at, m.inputs[0])
        n = s.n.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value, n.inputs["Detail"].default_value = scale, detail; s.l.new(m.outputs[0], n.inputs["Vector"]); return n.outputs[0]
    def mix(s, f, a, b, mode="MIX"):
        n = s.n.new("ShaderNodeMix"); n.data_type, n.blend_type = "RGBA", mode; s.put(n.inputs[0], f); s.put(n.inputs[6], a); s.put(n.inputs[7], b); return n.outputs[2]
    def ramp(s, x, a, b, lo=0.0, hi=1.0):
        n = s.n.new("ShaderNodeMapRange"); n.interpolation_type = "SMOOTHSTEP"
        for i, v in enumerate((x, a, b, lo, hi)): s.put(n.inputs[i], v)
        return n.outputs[0]


def shade(hex_, k):
    """Darker (k < 1) or lighter, and a little richer in the dark."""
    c = np.array(hexa(hex_)[:3]); c = c * k if k <= 1 else c + (1 - c) * (k - 1); return (*np.clip(c, 0, 1), 1)


def cloth(kind, color, scale=1.0):
    """felt, linen, satin, plush, thread, wood, wax, chalk. Each one shows its material without its color."""
    key = (kind, color, scale)
    if key in _made: return _made[key]
    m = _made[key] = bpy.data.materials.new(kind); m.use_nodes = True; s = Nodes(m); b = m.node_tree.nodes["Principled BSDF"]; I = b.inputs
    base, dark, light = hexa(color), shade(color, .62), shade(color, 1.22); I["Roughness"].default_value = .95; I["Specular IOR Level"].default_value = .2
    cloud = s.noise(2.6 / scale, 3)
    if kind == "felt":
        a, c, d = (s.noise(34 / scale, 3, (1, 7, 1), t) for t in (.4, 1.5, 2.6)); fib = s.math("MULTIPLY", s.math("ADD", s.math("ADD", a, c), d), .333)
        col = s.mix(s.ramp(fib, .38, .62), shade(color, .80), s.mix(s.ramp(cloud, .3, .7), base, shade(color, 1.1))); h, power, depth = fib, .4, .016
        I["Sheen Weight"].default_value, I["Sheen Roughness"].default_value = .35, .5
    elif kind in ("linen", "satin"):
        t = (.034 if kind == "linen" else .03) * scale; sep = s.n.new("ShaderNodeSeparateXYZ"); s.l.new(s.at, sep.inputs[0]); wob = s.math("MULTIPLY", s.math("SUBTRACT", s.noise(3.2 / scale, 2), .5), .09 * scale)
        x, y = s.math("DIVIDE", s.math("ADD", sep.outputs[0], wob), t), s.math("DIVIDE", s.math("ADD", sep.outputs[1], wob), t)
        p = s.math("MODULO", s.math("ADD", s.math("ABSOLUTE", s.math("FLOOR", x)), s.math("ABSOLUTE", s.math("FLOOR", y))), 2)
        A, B = (s.math("ABSOLUTE", s.math("SINE", s.math("MULTIPLY", q, math.pi))) for q in (x, y))
        up = s.math("MULTIPLY", s.math("SQRT", A), s.math("ADD", .55, s.math("MULTIPLY", B, .45))); over = s.math("MULTIPLY", s.math("SQRT", B), s.math("ADD", .55, s.math("MULTIPLY", A, .45)))
        n = s.n.new("ShaderNodeMix"); s.put(n.inputs[0], p); s.put(n.inputs[2], up); s.put(n.inputs[3], over); h = n.outputs[0]
        slub = s.noise(9 / scale, 3, (1, 9, 1)); slub2 = s.noise(9 / scale, 3, (9, 1, 1))
        if kind == "linen":
            col = s.mix(s.ramp(h, .0, .75), shade(color, .66), s.mix(s.math("MULTIPLY", s.ramp(slub, .45, .7), .5), s.mix(s.math("MULTIPLY", s.ramp(slub2, .45, .7), .5), base, light), dark)); power, depth = .42, .012 * scale
            I["Sheen Weight"].default_value = .3
        else:
            col = base; power, depth = .12, .01; I["Roughness"].default_value = .36; I["Specular IOR Level"].default_value = .5; I["Anisotropic"].default_value = .6; I["Sheen Weight"].default_value = .3
    elif kind == "plush":
        fib = s.noise(46 / scale, 4); lock = s.noise(11 / scale, 3); col = s.mix(s.ramp(fib, .36, .62), dark, s.mix(s.ramp(lock, .35, .65), base, light)); h, power, depth = s.math("ADD", fib, s.math("MULTIPLY", lock, .7)), .7, .035
        I["Sheen Weight"].default_value, I["Sheen Roughness"].default_value = 1, .4
    elif kind == "fibre":  # hairs stand in the shade of each other, so they need a lighter dye than the cloth
        bright = [(*np.clip(np.array(hexa(color)[:3]) * k, 0, 1), 1) for k in (1.45, 2.1)]; col = s.mix(s.ramp(s.noise(9 / scale, 3), .3, .7), *bright); h, power, depth = cloud, 0, .001
    elif kind == "thread":
        # The twist of the thread runs across it. Every stitch brings its own direction in the UV map.
        uv = s.n.new("ShaderNodeUVMap").outputs[0]; sp = s.n.new("ShaderNodeSeparateXYZ"); s.l.new(uv, sp.inputs[0]); w = s.math("SINE", s.math("ADD", s.math("MULTIPLY", sp.outputs[0], 26), s.math("MULTIPLY", sp.outputs[1], 12.56)))
        h, power, depth = w, .55, .008; col = s.mix(s.ramp(w, -1, .4), dark, light); I["Roughness"].default_value = .6; I["Sheen Weight"].default_value = .4
    elif kind == "wood":
        g = s.noise(5 / scale, 6, (1, 8, 1)); f = s.noise(26 / scale, 3, (1, 6, 1)); col = s.mix(s.ramp(g, .35, .65), dark, s.mix(s.ramp(f, .5, .7), light, base)); h, power, depth = g, .3, .02; I["Roughness"].default_value = .5; I["Specular IOR Level"].default_value = .4
    elif kind == "wax":
        spots = s.ramp(s.noise(7 / scale, 5, (1, 1, 1)), .64, .72); col = s.mix(s.math("MULTIPLY", spots, .5), s.mix(s.ramp(cloud, .3, .7), base, light), "#8a5a22" and hexa("#8a5a22")); h, power, depth = cloud, .15, .03
        I["Roughness"].default_value = .4; I["Specular IOR Level"].default_value = .45; I["Subsurface Weight"].default_value = .25; I["Subsurface Radius"].default_value = (.12, .07, .02)
    elif kind == "chalk":
        g = s.noise(60 / scale, 4); col = s.mix(s.ramp(g, .35, .6), shade(color, .8), base); h, power, depth = g, .5, .01
    else:
        col, h, power, depth = base, cloud, .05, .01; I["Roughness"].default_value = .22; I["Specular IOR Level"].default_value = .5     # bead: eyes and buttons
    s.put(I["Base Color"], col); bump = s.n.new("ShaderNodeBump"); bump.inputs["Strength"].default_value, bump.inputs["Distance"].default_value = power, depth; s.put(bump.inputs["Height"], h); s.l.new(bump.outputs[0], I["Normal"])
    return m


# ------------------------------------------------------------ cut and stuffed

def contours(D, xs, ys):
    """Closed lines where the picture D is 0 (marching squares)."""
    pos = D > 0; H, W = D.shape; edges = {}
    code = pos[:-1, :-1] * 1 + pos[:-1, 1:] * 2 + pos[1:, 1:] * 4 + pos[1:, :-1] * 8

    def on(e):
        kind, j, i = e
        if kind == 0: t = D[j, i] / (D[j, i] - D[j, i + 1]); return xs[i] + (xs[i + 1] - xs[i]) * t, ys[j]
        t = D[j, i] / (D[j, i] - D[j + 1, i]); return xs[i], ys[j] + (ys[j + 1] - ys[j]) * t
    T = {1: [(3, 0)], 2: [(0, 1)], 3: [(3, 1)], 4: [(1, 2)], 5: [(3, 2), (1, 0)], 6: [(0, 2)], 7: [(3, 2)], 8: [(2, 3)], 9: [(2, 0)], 10: [(0, 3), (2, 1)], 11: [(2, 1)], 12: [(1, 3)], 13: [(1, 0)], 14: [(0, 3)]}
    for j, i in zip(*np.nonzero((code > 0) & (code < 15))):
        side = [(0, j, i), (1, j, i + 1), (0, j + 1, i), (1, j, i)]
        for a, b in T[int(code[j, i])]: edges[side[a]] = side[b]
    out = []
    while edges:
        a = first = next(iter(edges)); line = []
        while a in edges: line.append(on(a)); a = edges.pop(a)
        if a == first and len(line) > 8: out.append(np.array(line))
    return out


def even(line, step, closed=True):
    """Points with an even distance along a line."""
    P = np.vstack([line, line[:1]]) if closed else line; L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; n = max(3, round(L[-1] / step)); t = np.linspace(0, L[-1], n, endpoint=not closed)
    return np.column_stack([np.interp(t, L, P[:, k]) for k in range(P.shape[1])])


def tame(line, rounds=3):
    for _ in range(rounds): line = (np.roll(line, 1, 0) + 2 * line + np.roll(line, -1, 0)) / 4
    return line


def swell(inside, rounds=260):
    """The form of a skin over stuffing: it solves the equation of a pressed membrane, coarse first."""
    H, W = inside.shape; u = None
    for k in (16, 8, 4, 2, 1):
        m = inside[::k, ::k]; h, w = m.shape
        if min(h, w) < 6: continue
        u = np.zeros((h, w)) if u is None else np.kron(u, np.ones((2, 2)))[:h, :w] if u.shape[0] * 2 >= h and u.shape[1] * 2 >= w else np.pad(np.kron(u, np.ones((2, 2))), ((0, 2), (0, 2)))[:h, :w]
        for _ in range(rounds if k > 1 else rounds // 2):
            p = np.pad(u, 1); u = np.where(m, (p[2:, 1:-1] + p[:-2, 1:-1] + p[1:-1, 2:] + p[1:-1, :-2] + k * k) / 4, 0)
    return u


class Piece:
    """One cut piece. `top(x, y)` gives its height, so the next piece can lie on it."""
    def __init__(s, shape, frame, kind="felt", color=CREAM, puff=.1, z=0.0, under=None, seam=.0, thread=None, step=.14, thick=.026, pucker=1.0, piping=None, scale=1.0, res=230, edge=.06, seed=0, quilt=None, fuzz=0, wrap=False):
        x0, y0, x1, y1 = frame; dx = max(x1 - x0, y1 - y0) / res; xs, ys = np.arange(x0 - 3 * dx, x1 + 3 * dx, dx), np.arange(y0 - 3 * dx, y1 + 3 * dx, dx)
        X, Y = np.meshgrid(xs, ys); D = shape(X, Y); lines = [tame(even(c, dx * .8)) for c in contours(D, xs, ys)]; inside = D > 0
        if not lines: raise ValueError("this shape is empty")
        P = np.vstack(lines); tree = kdtree.KDTree(len(P))
        for i, p in enumerate(P): tree.insert((*p, 0), i)
        tree.balance(); near = np.array([(q[0][0], q[0][1], q[2], q[1]) for q in (tree.find((a, b, 0)) for a, b in zip(X.ravel(), Y.ravel()))]).reshape(*X.shape, 4)
        d = np.where(inside, near[..., 2], 0); s.d, s.xs, s.ys = d, xs, ys
        u = swell(inside); u = np.sqrt(u / max(u.max(), 1e-9)) if puff > 0 else u * 0; rim = np.sqrt(np.clip(1 - (1 - np.clip(d / edge, 0, 1)) ** 2, 0, 1))
        h = puff * u + .035 * rim * min(1, edge / .06)
        rnd = np.random.default_rng(seed); s.seams = []
        if seam:
            groove = np.exp(-((d - seam) / (.030 + .1 * puff)) ** 2); h -= groove * min(.045, .03 + puff * .12) * np.clip(h / .05, 0, 1)
            # The cloth is drawn together between the stitches: small folds that fade away from the seam.
            along = near[..., 3] * dx * .8; wave = np.sin(along * math.tau / (step * 1.0)) * .6 + np.sin(along * math.tau / (step * 2.63) + 2) * .5 + np.sin(along * math.tau / (step * 5.1) + 4) * .4
            h += pucker * .013 * wave * np.exp(-np.abs(d - seam) / .10) * np.clip(d / (seam * .5), 0, 1)
            s.seams = [tame(even(c, dx), 5) for c in contours(np.where(inside, d - seam, -.01), xs, ys) if len(c) > 20]
        if quilt:  # lines (points) that are sewn through the stuffing
            for q in quilt:
                Q = np.array(q); dist = np.full(X.shape, 9.)
                for a, b in zip(Q[:-1], Q[1:]):
                    e = b - a; t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1]) / max(e @ e, 1e-9), 0, 1); dist = np.minimum(dist, np.hypot(X - a[0] - e[0] * t, Y - a[1] - e[1] * t))
                h *= 1 - .55 * np.exp(-(dist / .06) ** 2)
        h += .012 * puff / .1 * (np.sin(X * 5.1 + seed) * np.sin(Y * 4.3 + seed * 2)) * np.clip(d / .2, 0, 1)
        base = z + (under.top(X, Y) if under else 0); s.h = np.where(inside, h, 0) + base; s.base = z
        keep = inside[:-1, :-1] | inside[:-1, 1:] | inside[1:, :-1] | inside[1:, 1:]; idx = np.arange(X.size).reshape(X.shape)
        F = np.stack([idx[:-1, :-1][keep], idx[:-1, 1:][keep], idx[1:, 1:][keep], idx[1:, :-1][keep]], 1); V = np.stack([np.where(inside, X, near[..., 0]), np.where(inside, Y, near[..., 1]), s.h], -1).reshape(-1, 3)
        used, F = np.unique(F, return_inverse=True); s.ob = solid(V[used], F.reshape(-1, 4), cloth(kind, color, scale))
        if fuzz: pile(s.ob, fuzz, cloth("fibre", color, scale), seed)
        if piping: tube([np.column_stack([l, s.top(l[:, 0], l[:, 1]) + .02]) for l in lines], .036, cloth("linen", piping, .6))
        if thread:
            for l in s.seams: s.sew(l, thread, step, thick)
            for q in quilt or []: s.sew(np.array(q), thread, step, thick, closed=False)
        if wrap: # a border of thread, laid close beside each other, as on a badge
            st = [];
            for l in lines:
                for a, b in zip(even(l, .034), np.roll(even(l, .034), -1, 0)):
                    t = (b - a) / max(np.hypot(*(b - a)), 1e-6); nrm = np.array((-t[1], t[0])); mid = (a + b) / 2
                    r = np.linspace(-.055, .055, 7); z_ = float(s.top(*(mid - 0))) ; st.append(np.column_stack([mid[0] + nrm[0] * r + t[0] * r * .25, mid[1] + nrm[1] * r + t[1] * r * .25, z_ + .03 + .055 * np.sqrt(np.clip(1 - (r / .06) ** 2, 0, 1))]))
            capsules(st, .021, cloth("thread", wrap))
        s.lines = lines

    def top(s, x, y):
        """Height at a place, 0 outside."""
        x, y = np.asarray(x, float), np.asarray(y, float); dx = s.xs[1] - s.xs[0]; i, j = np.clip((x - s.xs[0]) / dx, 0, len(s.xs) - 1.001), np.clip((y - s.ys[0]) / dx, 0, len(s.ys) - 1.001); a, b = i.astype(int), j.astype(int); u, v = i - a, j - b; H = s.h
        return (H[b, a] * (1 - u) + H[b, a + 1] * u) * (1 - v) + (H[b + 1, a] * (1 - u) + H[b + 1, a + 1] * u) * v

    def sew(s, line, color, step=.14, thick=.026, closed=True, fill=.7, dash=None):
        """Running stitches: thread comes out of the cloth, lies on it, and goes in again."""
        P = even(line, step, closed); n = len(P); st = []
        for i in range(n if closed else n - 1):
            a, b = P[i], P[(i + 1) % n]; r = np.linspace(.5 - fill / 2, .5 + fill / 2, 7); q = a + (b - a) * r[:, None]; w = np.clip(1 - ((r - .5) / (fill / 2)) ** 2, 0, 1)
            st.append(np.column_stack([q, s.top(q[:, 0], q[:, 1]) - thick * .5 + thick * 1.5 * np.sqrt(w)]))
        capsules(st, thick, cloth("thread", color))

    def cord(s, pts, color, thick=.02, n=10):
        """One long embroidered line, such as a smile."""
        q = np.array(pts, float); f = s.top(q[:, 0], q[:, 1]); tube([np.column_stack([q, f + thick * .35])], thick * np.clip(np.sin(np.linspace(.12, math.pi - .12, len(q))) * 2.2, .3, 1), cloth("thread", color), closed=False)

    def chalk(s, shape, frame, color=CHALK, dash=.12, thick=.02):
        """The drawing of a tailor on the cloth: this piece is not sewn yet."""
        x0, y0, x1, y1 = frame; dx = max(x1 - x0, y1 - y0) / 220; xs, ys = np.arange(x0 - 3 * dx, x1 + 3 * dx, dx), np.arange(y0 - 3 * dx, y1 + 3 * dx, dx); X, Y = np.meshgrid(xs, ys); st = []
        for c in contours(shape(X, Y), xs, ys):
            P = tame(even(c, dash / 6), 4); n = len(P)
            for i in range(0, n - 4, 6): q = P[i:i + 5]; st.append(np.column_stack([q, s.top(q[:, 0], q[:, 1]) + .004]))
        capsules(st, thick, cloth("chalk", color), flat=.35)


def solid(V, F, mat, smooth=True, uv=None):
    me = bpy.data.meshes.new("m"); me.from_pydata([tuple(v) for v in V], [], [tuple(int(i) for i in f) for f in F]); me.materials.append(mat)
    if smooth: me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool))
    if uv is not None:
        l = me.uv_layers.new(name="UVMap"); vi = np.empty(len(me.loops), int); me.loops.foreach_get("vertex_index", vi); l.data.foreach_set("uv", np.asarray(uv, float)[vi].ravel())
    ob = bpy.data.objects.new("m", me); bpy.context.scene.collection.objects.link(ob); return ob


def capsules(strokes, r, mat, sides=8, flat=1.0):
    """Many short round threads in one mesh. Each has the same number of points."""
    V, F, UV = [], [], []; base = 0; ang = np.linspace(0, math.tau, sides, endpoint=False)
    for q in strokes:
        n = len(q); t = np.gradient(q, axis=0); t /= np.maximum(np.linalg.norm(t, axis=1, keepdims=True), 1e-9); side = np.cross(t, (0, 0, 1.)); side /= np.maximum(np.linalg.norm(side, axis=1, keepdims=True), 1e-9); up = np.cross(side, t)
        k = np.linspace(-1, 1, n); rr = r * np.sqrt(np.clip(1 - np.abs(k) ** 5, .04, 1)); long = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))] / max(r, 1e-6) / 6
        for i in range(n):
            V.append(q[i] + rr[i] * (np.cos(ang)[:, None] * side[i] + flat * np.sin(ang)[:, None] * up[i])); UV.append(np.column_stack([np.full(sides, long[i]), ang / math.tau]))
        for i in range(n - 1):
            for j in range(sides): F.append((base + i * sides + j, base + i * sides + (j + 1) % sides, base + (i + 1) * sides + (j + 1) % sides, base + (i + 1) * sides + j))
        base += n * sides
    return solid(np.vstack(V), F, mat, uv=np.vstack(UV))


def tube(lines, r, mat, sides=12, closed=True):
    """A cord along closed or open lines of (x, y, z)."""
    for q in lines:
        n = len(q); t = (np.roll(q, -1, 0) - np.roll(q, 1, 0)) if closed else np.gradient(q, axis=0); t /= np.maximum(np.linalg.norm(t, axis=1, keepdims=True), 1e-9); side = np.cross(t, (0, 0, 1.)); side /= np.maximum(np.linalg.norm(side, axis=1, keepdims=True), 1e-9); up = np.cross(side, t); ang = np.linspace(0, math.tau, sides, endpoint=False); R = np.broadcast_to(np.asarray(r, float), (n,))
        V = np.vstack([q[i] + R[i] * (np.cos(ang)[:, None] * side[i] + np.sin(ang)[:, None] * up[i]) for i in range(n)])
        F = [(i * sides + j, i * sides + (j + 1) % sides, ((i + 1) % n) * sides + (j + 1) % sides, ((i + 1) % n) * sides + j) for i in range(n if closed else n - 1) for j in range(sides)]; solid(V, F, mat, uv=np.column_stack([np.repeat(np.arange(n) * .1, sides), np.tile(ang / math.tau, n)]))


def pile(ob, count, mat, seed=0, long=.022):
    """Real short fibres on the cloth, so its edge is soft against the light."""
    ob.data.materials.append(mat); m = ob.modifiers.new("pile", "PARTICLE_SYSTEM"); st = m.particle_system.settings; st.material = 2; m.particle_system.seed = seed; st.type, st.count, st.hair_length, st.hair_step = "HAIR", count, long, 2
    st.use_advanced_hair = True; st.brownian_factor, st.factor_random = .010, .010; st.root_radius, st.tip_radius, st.radius_scale = 1, .5, .0032; st.child_type = "NONE"
