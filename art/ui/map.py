"""The stops of the trip, as pictures in embroidery hoops. One day passes from the first pond to the volcano.
python art/ui/map.py <work folder> [name ...]     A name with "-off" is the same picture before it is sewn: only the chalk of the tailor."""
import math
import numpy as np
import shapes as S
from cloth import *
from pieces import FULL, banana, bead, line, main, shade_hex
from title import leaf

IN = S.circle(0, 0, .885)


class Hoop:
    """Lays pieces into the round, or only draws them with chalk."""
    def __init__(s, sky, on=True, boss=False):
        s.on, s.z = on, .02; s.cloth = Piece(IN, FULL, "linen", sky if on else "#bfb292", puff=.05, res=260)
        a = np.linspace(0, math.tau, 140, endpoint=False); wood = ("#c98d4e" if not boss else "#a8432f") if on else "#b7a98c"; ring = lambda r, z: np.column_stack([np.cos(a) * r, np.sin(a) * r, a * 0 + z]); tube([ring(.975, .16)], .062, cloth("wood", wood)); tube([ring(.895, .13)], .038, cloth("wood", shade_hex(wood, .82)))
        b = Piece(S.box(0, 1.03, .22, .13, .04), FULL, "wood", wood, puff=.06, z=.18, res=200); tube([np.array([(x, 1.035, .30) for x in np.linspace(-.17, .17, 8)])], .030, cloth("bead", "#d9b45a" if on else "#b9ae90"), closed=False)

    def add(s, shape, color, kind="felt", puff=.07, seam=.045, thread=None, draw=False, **o):
        shape = S.both(shape, S.circle(0, 0, .87))
        if not s.on:
            if draw: s.cloth.chalk(shape, FULL, thick=.024, dash=.12)
            return None
        s.z += .035; return Piece(shape, FULL, kind, color, puff=puff, z=s.z, seam=seam if thread else 0, thread=thread, step=.09, thick=.013, res=240, edge=.045, pucker=.5, **o)

    def water(s, color, y=-.38, ripples=3, thread="#e4f2f6"):
        w = s.add(S.box(0, y - .55, 2, 1.1, .02), color, "satin", puff=.05)
        if w:
            for i in range(ripples): yy = y - .12 - i * .13; line(w, [(x, yy + .025 * math.sin(x * 9 + i * 2)) for x in np.linspace(-.78 + i * .16, .74 - i * .14, 9)], thread, .013, .09)

    def hill(s, x, y, rx, ry, color, thread=None): s.add(S.circle(x, y, rx, ry), color, thread=thread)

    def tree(s, x, y, k, leaf_="#6fa24a", bark="#8a5a36"): s.add(S.stroke([(x, y, .05 * k), (x + .02, y + .34 * k, .04 * k)]), bark); s.add(S.join(S.circle(x, y + .50 * k, .22 * k, .20 * k), S.circle(x - .15 * k, y + .38 * k, .15 * k), S.circle(x + .17 * k, y + .39 * k, .15 * k), soft=.02), leaf_, thread=shade_hex(leaf_, .7))

    def vine(s, x, y0, y1, color="#4d7c46"):
        t = np.linspace(0, 1, 8); s.add(S.stroke(np.column_stack([x + .03 * np.sin(t * 5), y0 + (y1 - y0) * t]), .05), color, draw=True)
        for i, k in enumerate((.25, .5, .75)): s.add(S.place(S.stroke([(0, 0, .015), (.07, .05, .04), (.15, .06, .01)]), x, y0 + (y1 - y0) * k, 1.1, flip=i % 2 == 1), "#8bb858", puff=.03)

    def sun(s, x, y, r, color="#f8c53c"): s.add(S.join(*[S.stroke([(x + math.cos(a) * r * 1.2, y + math.sin(a) * r * 1.2, .032), (x + math.cos(a) * r * 1.62, y + math.sin(a) * r * 1.62, .012)], smooth=False) for a in np.linspace(0, math.tau, 10, endpoint=False)]), color, puff=.03); s.add(S.circle(x, y, r), color, puff=.10, thread="#fff0c4")
    def cloud(s, x, y, k, color="#fbf6ea"): s.add(S.join(S.circle(x, y, .17 * k, .11 * k), S.circle(x - .16 * k, y - .03 * k, .12 * k, .08 * k), S.circle(x + .17 * k, y - .03 * k, .13 * k, .08 * k), soft=.02), color, puff=.08)
    def star(s, x, y, r): s.add(S.stroke([(x, .9), (x, y)], .012, smooth=False), "#e9dcc0", puff=.01); s.add(S.polygon([(x + math.sin(i * math.pi / 5) * (r if i % 2 == 0 else r * .5), y + math.cos(i * math.pi / 5) * (r if i % 2 == 0 else r * .5)) for i in range(10)], .02), "#ffdc6e", puff=.08)

    def house(s, x, y, k): s.add(S.box(x, y + .16 * k, .50 * k, .34 * k, .02), "#d9573f", thread="#ffe9c9", draw=True); s.add(S.polygon([(x - .33 * k, y + .33 * k), (x + .33 * k, y + .33 * k), (x + .16 * k, y + .58 * k), (x - .16 * k, y + .58 * k)], .02), "#f3e4c6", thread="#c79a63", draw=True); s.add(S.box(x, y + .10 * k, .15 * k, .22 * k, .02), "#7a4a2c"); s.add(S.box(x + .16 * k, y + .20 * k, .09 * k, .09 * k, .01), "#ffe08a", puff=.03)

    def truck(s, x, y, k, body="#d23f31", stripe="#f6c33c"):
        s.add(S.join(S.box(x, y, .74 * k, .20 * k, .06 * k), S.polygon([(x - .20 * k, y + .08 * k), (x + .16 * k, y + .08 * k), (x + .10 * k, y + .28 * k), (x - .15 * k, y + .28 * k)], .03 * k), soft=.02), body, "linen", thread="#ffe9c9", draw=True); s.add(S.box(x - .01 * k, y + .19 * k, .20 * k, .12 * k, .02), "#bfe3f0", puff=.02); s.add(S.box(x, y - .06 * k, .72 * k, .05 * k, .02), stripe, puff=.02)
        for q in (-.25, .25): s.add(S.circle(x + q * k, y - .15 * k, .155 * k), "#3a3435", puff=.12, thread="#6b6263", draw=True); s.add(S.circle(x + q * k, y - .15 * k, .06 * k), stripe, puff=.05)

    def lighthouse(s, x, y, k, lit=False):
        if lit: s.add(S.polygon([(x, y + .93 * k), (x - 1.2, y + 1.12 * k), (x - 1.2, y + .80 * k)], .01), "#ffe9a8", "satin", puff=.01)
        w = lambda t: (.17 - .06 * t) * k
        for i in range(5): a, b = i / 5, (i + 1) / 5; s.add(S.polygon([(x - w(a), y + a * .8 * k), (x + w(a), y + a * .8 * k), (x + w(b), y + b * .8 * k), (x - w(b), y + b * .8 * k)], .012), "#ee8a3c" if i % 2 == 0 else "#fbf4e4", puff=.05, draw=True)
        s.add(S.box(x, y + .93 * k, .15 * k, .18 * k, .02), "#ffd75e" if lit else "#f7e6b0", draw=True); s.add(S.box(x, y + .83 * k, .30 * k, .05 * k, .02), "#c96a2a", puff=.04); s.add(S.circle(x, y + 1.05 * k, .12 * k, .10 * k), "#d9702b", puff=.08, draw=True)

    def ball(s, x, y, r): soccer((x, y), r, s.z + .1) if s.on else s.cloth.chalk(S.circle(x, y, r), FULL, thick=.024, dash=.12)
    def rock(s, x, h, w, color): s.add(S.polygon([(x - w, -.9), (x + w, -.9), (x + w * .15, h), (x - w * .1, h)], .02), color, puff=.10, thread=shade_hex(color, 1.35 if color < "#a" else .8), draw=True)


def soccer(at, r, z=.1, tilt=(.35, -.25)):
    """The true pattern: 12 black five-sided patches, and 20 white six-sided ones between them. Each patch is stuffed a little."""
    g = (1 + 5 ** .5) / 2; C = np.array([(0, a, b * g) for a in (-1, 1) for b in (-1, 1)] + [(a, b * g, 0) for a in (-1, 1) for b in (-1, 1)] + [(b * g, 0, a) for a in (-1, 1) for b in (-1, 1)], float); C /= np.linalg.norm(C, axis=1, keepdims=True)
    H = [C[i] + C[j] + C[k] for i in range(12) for j in range(i) for k in range(j) if C[i] @ C[j] > .4 and C[j] @ C[k] > .4 and C[i] @ C[k] > .4]; H = np.array(H); H /= np.linalg.norm(H, axis=1, keepdims=True)
    a, b = tilt; R = np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]]) @ np.array([[math.cos(b), 0, math.sin(b)], [0, 1, 0], [-math.sin(b), 0, math.cos(b)]]); C, H = C @ R.T, H @ R.T
    n = 260; u = np.linspace(-1, 1, n); X, Y = np.meshgrid(u, u); q = np.hypot(X, Y); k = np.where(q > 1, 1 / np.maximum(q, 1e-9), 1); X, Y = X * k, Y * k; Z = np.sqrt(np.clip(1 - X * X - Y * Y, 0, 1)); P = np.stack([X, Y, Z], -1).reshape(-1, 3)
    dc = P @ C.T; dh = P @ H.T; cs = np.cos(np.radians(20.9)) # planes that cut the corners of the solid
    pent, hexa_ = dc.max(1) * .9393, dh.max(1) * .9106; gap = np.abs(dc.max(1) / .9393 ** 0 * 1.0 - dh.max(1) * (.9106 / .9393)); black = dc.max(1) * (1 / .9393) > dh.max(1) * (1 / .9106)
    f1, f2 = dc.max(1) / .9393, dh.max(1) / .9106; hh = np.sort(dh, 1); seam = np.minimum(np.abs(f1 - f2), np.where(black, 9, (hh[:, -1] - hh[:, -2]) / .9106)); dent = -.035 * np.exp(-(seam / .018) ** 2)
    V = P * (1 + dent[:, None]) * r + np.array((*at, z)); idx = np.arange(n * n).reshape(n, n); F = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4); keep = (q[:-1, :-1] < 1.0).ravel() | (q[1:, 1:] < 1.0).ravel() | (q[1:, :-1] < 1).ravel() | (q[:-1, 1:] < 1).ravel(); F = F[keep]; dark = black[F].mean(1) > .5
    for m, c in ((dark, "#33302f"), (~dark, "#f7f1e4")): used, G = np.unique(F[m], return_inverse=True); solid(V[used], G.reshape(-1, 4), cloth("felt", c, r * 1.4))


def drawing(name):
    """A stop that is not open yet, where the outlines of the scene would be hard to read: one large, clear thing instead."""
    lamp = lambda t: .20 - .07 * t; wavy = lambda y: S.stroke([(x, y + .05 * math.sin(x * 8)) for x in np.linspace(-.62, .62, 11)], .05)
    shapes = {
        "house": [S.box(0, -.22, .80, .56, .03), S.polygon([(-.56, .08), (.56, .08), (.28, .50), (-.28, .50)], .02), S.box(0, -.31, .22, .36, .02)],
        "tree": [S.join(S.circle(0, .22, .40, .34), S.circle(-.28, .04, .26), S.circle(.30, .05, .26), soft=.03), S.stroke([(0, -.20, .09), (.02, -.62, .13)], smooth=False)],
        "river": [S.stroke([(.16, .60, .07), (-.16, .30, .11), (.18, -.10, .18), (-.06, -.60, .28)])],
        "light": [S.polygon([(-lamp(0), -.62), (lamp(0), -.62), (lamp(1), .26), (-lamp(1), .26)], .02), S.box(0, .37, .20, .18, .02), S.circle(0, .52, .17, .10), S.box(0, -.32, .32, .16, .01), S.box(0, .02, .27, .14, .01)],
        "boat": [S.polygon([(-.58, -.18), (.58, -.18), (.36, -.44), (-.36, -.44)], .03), S.polygon([(.04, -.08), (.04, .58), (.46, -.08)], .02), S.polygon([(-.06, -.08), (-.06, .42), (-.36, -.08)], .02), wavy(-.62)],
    }
    h = Hoop("#bfb292", False)
    for f in shapes[name]: h.cloth.chalk(f, FULL, thick=.024, dash=.12)


DRAWN = {1: "house", 3: "tree", 4: "river", 7: "light", 9: "boat"}


def pond(n, on):
    h = Hoop("#a9d8ee", on); h.sun(.50, .52, .13); h.cloud(-.42, .56, .9); h.hill(-.6, -.45, .8, .62, "#9cc76a"); h.hill(.6, -.52, .85, .66, "#7fb455")
    if n == 1: h.tree(-.62, -.02, .8); h.water("#5aa3d0", -.30); h.house(.44, -.18, .95); h.vine(-.12, .88, -.02)
    if n == 2: h.tree(.60, -.05, .85); h.water("#5aa3d0", -.36); h.truck(-.02, .0, 1.15); h.cloud(.0, -.46, .01 + .5, "#dff0f6")
    if n == 3: h.tree(-.66, -.08, .7); h.water("#5aa3d0", -.26, 4); h.tree(.40, -.22, 1.25, "#5d9444"); h.add(S.stroke([(.02, .25), (.02, .60)], .035), "#8a5a36", draw=True); h.add(S.polygon([(.05, .58), (.05, .36), (.30, .47)], .015), "#e98bab", thread=WHITE, draw=True); h.vine(-.30, .88, .0)


def river(n, on):
    h = Hoop("#f6d592", on); h.sun(-.42, .36, .16, "#f5a53a"); h.hill(-.7, -.30, .75, .52, "#a9a94e"); h.hill(.7, -.26, .78, .60, "#8e9a42"); bed = S.stroke([(.10, .22, .05), (-.10, .02, .12), (.16, -.30, .24), (-.05, -.85, .44)])
    r = n < 3 and h.add(bed, "#5e9fc0", "satin", puff=.05, draw=True)
    if r:
        for k in (-.10, 0, .10): line(r, [(-.05 + k * .4, .0), (.12 + k, -.30), (.02 + k * 2, -.75)], "#e9f3ee", .013, .10)
    if n == 1: h.tree(-.58, .02, .85, "#8f9b3c"); h.vine(.34, .88, .06)
    if n == 2: a = np.linspace(-1, 1, 15); h.add(S.cut(S.stroke([(x * .72, .02 + .20 * (1 - x * x)) for x in a], .17), ), "#a86a3c", "wood", draw=True); h.truck(.02, .44, .82, "#c8372d", "#3f3a3a")
    if n == 3:
        for k, c in ((-1, "#9a6d4a"), (1, "#7d8fa8")): h.add(S.polygon([(k * .95, .44), (k * .22, .40), (k * .17, -.30), (k * .95, -.36)], .03), c, puff=.12, thread="#e0c09a" if k < 0 else "#c9d6e4", draw=True)
        w = h.add(S.box(0, .06, .32, .74, .05), "#a9dcec", "satin", puff=.08, draw=True)
        if w: [line(w, [(x, .36), (x + .01, .05), (x, -.24)], "#ffffff", .013, .10) for x in (-.08, 0, .08)]
        h.water("#5e9fc0", -.30); h.add(S.join(*[S.circle(x, -.32, .09, .07) for x in (-.18, -.05, .09, .2)], soft=.03), "#eef7f8", puff=.07); h.tree(-.60, .40, .62, "#8f9b3c"); h.tree(.60, .40, .55, "#7f8f38")


def ocean(n, on):
    h = Hoop("#f7b48a", on); h.add(S.box(0, .05, 2, .34, .02), "#f2927e", puff=.03); h.sun(.10 if n != 1 else .28, .12, .22, "#ffcf5c"); h.cloud(-.44, .58, .9, "#fbd9c4"); h.water("#7a78b8", .02, 5, "#f6d7c8")
    if n == 1: h.hill(-.62, -.10, .50, .22, "#8c9a5a"); h.lighthouse(-.40, .02, .66, True)
    if n == 2:
        a = np.linspace(-.6, 3.5, 22); h.add(S.join(S.circle(-.12, -.62, .74, .40), S.stroke(np.column_stack([.20 + np.cos(a) * .24 * (1 - a * .10), .02 + np.sin(a) * .24 * (1 - a * .10), np.linspace(.17, .04, 22)])), soft=.10), "#5f6cb4", "satin", thread="#f6e9e0", draw=True); h.ball(-.40, .30, .22)
    if n == 3: h.hill(.10, -.24, .52, .20, "#e3c48c"); h.tree(.12, -.18, 1.15, "#6d8f56"); h.vine(-.46, .88, .10); h.add(S.polygon([(.46, -.40), (.86, -.40), (.76, -.54), (.54, -.54)], .02), "#d9573f", draw=True); h.add(S.polygon([(.64, -.34), (.64, -.02), (.86, -.34)], .01), "#fbf4e4", draw=True)


def volcano(n, on):
    h = Hoop("#6d60ae", on); h.add(S.box(0, -.30, 2, .7, .02), "#a874a8", puff=.03); h.star(-.52, .46, .11); h.star(.50, .56, .10)
    if n != 3: h.star(-.14, .66, .075)
    top = .22 if n < 3 else .38; cone = S.polygon([(-.72, -.80), (.72, -.80), (.20, top), (-.20, top)], .05); c = h.add(cone, "#8a5560", puff=.14, thread="#d79a8c", draw=True)
    h.add(S.join(S.stroke([(-.17, top), (.17, top)], .12), S.stroke([(-.10, top, .05), (-.16, top - .26, .045), (-.10, top - .44, .03)]), S.stroke([(.08, top, .06), (.13, top - .36, .05), (.06, top - .62, .03)]), soft=.05), "#ff9a3c", puff=.08, draw=True)
    if n == 1: h.hill(-.5, -.78, .7, .32, "#5f8a6a"); h.hill(.55, -.80, .7, .30, "#6d9a70"); h.vine(.60, .40, -.30, "#5f9a70")
    if n == 2: h.rock(-.55, -.02, .20, "#6a5a86"); h.rock(.52, .06, .22, "#6a5a86"); h.rock(-.12, -.36, .17, "#7c6a98"); h.rock(.20, -.44, .15, "#7c6a98")
    if n == 3:
        for x, y, r in ((0, .60, .10), (-.18, .56, .06), (.18, .68, .07)): h.add(S.circle(x, y, r), "#ffb347", puff=.08)
        h.rock(-.62, -.10, .18, "#6a5a86"); h.hill(.4, -.86, .8, .34, "#5f8a6a"); h.add(S.box(.50, -.30, .20, .26, .06), "#ffd978", draw=True); h.add(S.box(.50, -.15, .24, .05, .02), "#7a4a2c"); h.add(S.box(.50, -.45, .24, .05, .02), "#7a4a2c")


def beaver(on):
    h = Hoop("#a9d8ee", on, True); h.water("#5aa3d0", -.42, 3); f = "#a9713f"
    for k in (-1, 1): h.add(S.circle(k * .36, .40, .14), f, "plush", draw=True)
    h.add(S.join(S.circle(0, .16, .52, .44), S.circle(0, -.14, .44, .34), soft=.06), f, "plush", puff=.20, draw=True); h.z += .16; h.add(S.join(S.circle(-.15, -.06, .22, .19), S.circle(.15, -.06, .22, .19), soft=.02), "#e8c89a", puff=.10, seam=.045, thread="#a8743c", draw=True)
    h.add(S.box(-.075, -.29, .135, .22, .03), "#fffaf0", puff=.05, draw=True); h.add(S.box(.075, -.29, .135, .22, .03), "#fffaf0", puff=.05, draw=True); h.add(S.circle(0, .06, .12, .085), "#4a2c1e", puff=.08, draw=True); eyes(h, .20, .28, .085)
    h.add(S.stroke([(-.62, -.58), (.62, -.54)], .24, smooth=False), "#8a5a36", thread="#caa06a", draw=True); h.add(S.circle(.62, -.54, .12), "#e8c89a", thread="#a8743c")


def eyes(h, x, y, r):
    if not h.on: [h.cloth.chalk(S.circle(k * x, y, r), FULL, thick=.022, dash=.10) for k in (-1, 1)]; return
    for k in (-1, 1): bead(k * x, y, r, "#2a1a14", h.z + .05, 1.14); bead(k * x + r * .34, y + r * .4, r * .32, "#ffffff", h.z + .05 + r * .5)


def loop(on):
    h = Hoop("#f6d592", on, True); h.hill(0, -.84, .95, .40, "#a9a94e"); a = np.radians(np.linspace(-78, 258, 40)); ring = np.column_stack([np.cos(a) * .44, .12 + np.sin(a) * .44]); way = np.vstack([[(-.86, -.44), (-.4, -.42)], ring[:1] * 0 + (.0, -.40), ring[2:-2], [(.05, -.42), (.45, -.42), (.86, -.44)]])
    for w, c, z in ((.24, "#e8703a", 1), (.14, "#f6a93c", 0)): h.add(S.join(S.stroke([(-.86, -.46), (.86, -.46)], w, smooth=False), S.stroke(ring, w)), c, "linen" if z else "felt", puff=.06, draw=bool(z))
    if h.on:
        h.z += .03; h.add(S.circle(0, .60, .001 + .30, .16), "#e8703a", "linen", puff=.10, thread="#ffe9c9")
    for k in (-1, 1):
        if h.on: h.add(S.circle(k * .16, .60, .115, .13), "#fffaf0", puff=.06); bead(k * .16 + .02, .59, .07, "#2a1a14", h.z + .06); bead(k * .16 + .045, .62, .024, "#ffffff", h.z + .11)
        else: h.cloth.chalk(S.circle(k * .16, .60, .115, .13), FULL, thick=.022, dash=.10)


def ball(on):
    h = Hoop("#f7b48a", on, True); h.add(S.box(0, -.72, 2, .5, .02), "#8c9a5a", thread="#c9d08a"); net = "#fbf4e4"
    for x in np.linspace(-.6, .6, 7): h.add(S.stroke([(x, .52), (x * 1.08, -.44)], .018, smooth=False), net, puff=.01)
    for y in np.linspace(-.3, .4, 5): h.add(S.stroke([(-.62, y), (.62, y)], .018, smooth=False), net, puff=.01)
    h.add(S.join(S.stroke([(-.66, -.50), (-.66, .54), (.66, .54), (.66, -.50)], .10, smooth=False)), "#fffaf0", draw=True); h.ball(.0, -.10, .46)
    if h.on:
        for k in (-1, 1): bead(k * .15, -.02, .075, "#2a1a14", h.z + .50, 1.14); bead(k * .15 + .026, .01, .025, "#ffffff", h.z + .55)


def poop(on):
    h = Hoop("#6d60ae", on, True); h.star(-.56, .44, .10); h.star(.56, .50, .10); h.hill(0, -.86, .95, .36, "#5f8a6a"); c = "#a06a48"; t = "#d9a57c"
    h.add(S.stroke([(-.42, -.42, .20), (.42, -.42, .20)], smooth=False), c, puff=.22, seam=.06, thread=t, draw=True); h.add(S.stroke([(-.28, -.12, .18), (.28, -.12, .18)], smooth=False), c, puff=.22, seam=.06, thread=t, draw=True); h.add(S.stroke([(-.14, .16, .15), (.10, .16, .15), (.10, .34, .10), (-.02, .46, .03)]), c, puff=.20, seam=.05, thread=t, draw=True)
    h.z += .17; eyes(h, .17, -.08, .085)
    if h.on: h.add(S.stroke([(-.14, -.26, .02), (0, -.33, .035), (.14, -.26, .02)]), "#5a2f20", puff=.06); [h.add(S.circle(k * .36, -.20, .07, .05), "#f0a08c", puff=.02) for k in (-1, 1)]


PLACES = {"pond": pond, "river": river, "ocean": ocean, "volcano": volcano}; BOSSES = {"beaver": beaver, "loop": loop, "soccer": ball, "poop": poop}
ITEMS = {}
for i, (p, f) in enumerate(PLACES.items()):
    for n in (1, 2, 3):
        for on in (True, False): ITEMS[f"hoop-{i * 3 + n}{'' if on else '-off'}"] = (540, 540, 2.25, lambda f=f, n=n, on=on, k=i * 3 + n: f(n, on) if on or k not in DRAWN else drawing(DRAWN[k]))
for b, f in BOSSES.items():
    for on in (True, False): ITEMS[f"hoop-{b}{'' if on else '-off'}"] = (540, 540, 2.25, lambda f=f, on=on: f(on))
CENTER = {n: (0, .06) for n in ITEMS}
if __name__ == "__main__": main(ITEMS, CENTER)
