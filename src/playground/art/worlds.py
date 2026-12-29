"""The three places of Banana Rally, each a quilt with the models of the game standing on it.

The page is 8.8 wide and 4 high. A tall half of a split screen shows only the middle 2.7, so the two landmarks of a place stand near x = -1 and 1.
The road covers |x| < 1 below y = 1.2: what must be seen there reaches higher.
"""
import math

import numpy as np
import shapes as S
from cloth import capsules, cloth
from models import WORLD, put, skin
from sew import CREAM, GOLD, SIDES, Table

C, B, J, L, P = S.circle, S.box, S.join, S.stroke, S.polygon
WIDE, HIGH = 8.8, 4.0


class Land(Table):
    def __init__(s): super().__init__(-.6, .055, 330, .12, .018, .10)

    def sky(s, color, low):
        s(B(0, 1.2, 9.4, 2.0, .01), (0, 1.2, 9.6, 2.2), color, "linen", puff=.03, res=640, scale=1.4)
        s(S.both(J(*(C(x, .62, 1.5, .62) for x in np.linspace(-4.4, 4.4, 6)), soft=.3), B(0, .9, 9.3, 1.6, .01)), (0, .8, 9.5, 1.9), low, "linen", puff=.04, res=640, scale=1.4)

    def hill(s, x, y, rx, ry, color, thread=None, kind="felt", puff=.16):
        s(S.both(C(x, y, rx, ry), B(0, 0, 9.4, 4.4, .02)), (x, y, 2 * rx + .1, 2 * ry + .1), color, kind, thread=thread, puff=puff, seam=.08, res=min(520, round(170 * max(rx, ry, 1.4))))

    def cloud(s, x, y, k, color="#fffaf0", thread=None):
        s(J(C(x, y, .30 * k, .17 * k), C(x - .27 * k, y - .05 * k, .21 * k, .12 * k), C(x + .28 * k, y - .05 * k, .22 * k, .12 * k), C(x + .1 * k, y + .09 * k, .17 * k, .13 * k), soft=.03), (x, y, 1.3 * k, .8 * k), color, "plush", puff=.15, thread=thread, res=200)

    def sun(s, x, y, r, color="#ffd23f", thread="#fff3c0"):
        rays = J(*(S.place(P([(-.1 * r, 0), (.1 * r, 0), (0, .36 * r)], .05 * r), x + math.sin(a) * r * 1.16, y + math.cos(a) * r * 1.16, turn=-a) for a in np.linspace(0, math.tau, 12, endpoint=False)))
        s(rays, (x, y, r * 3.6, r * 3.6), color, puff=.05); s(C(x, y, r), (x, y, r * 2.2, r * 2.2), color, thread=thread, puff=.18, seam=.07)

    def flower(s, x, y, r, color, heart=GOLD, leaves="#4f9a3c"):
        s(J(*(S.place(C(0, 0, r * .95, r * .36), x + d * r * 1.1, y - r * .75, turn=d * .5) for d in SIDES)), (x, y - r * .5, r * 5, r * 4), leaves, puff=.04, res=110)
        s(J(*(C(x + r * .72 * math.cos(a), y + r * .72 * math.sin(a), r * .52) for a in np.linspace(.3, .3 + math.tau, 5, endpoint=False))), (x, y, r * 3, r * 3), color, puff=.07, res=110)
        s(C(x, y, r * .42), (x, y, r, r), heart, puff=.08, res=70)

    def bush(s, x, y, k, color, thread):
        s(J(C(x, y, .42 * k, .36 * k), C(x - .36 * k, y - .10 * k, .30 * k, .25 * k), C(x + .38 * k, y - .10 * k, .31 * k, .25 * k), soft=.05), (x, y, 1.6 * k, 1.0 * k), color, thread=thread, puff=.24, seam=.07, res=210)

    def stitches(s, lines, color, r=.02, long=.16, gap=.6):
        """Rows of thread on water and fields. Each line is (x, y, x, y)."""
        out = []
        for x0, y0, x1, y1 in lines:
            n = max(1, round(math.hypot(x1 - x0, y1 - y0) / long))
            for i in range(n):
                t = (i + np.linspace(.5 - gap / 2, .5 + gap / 2, 7)) / n; w = np.linspace(-1, 1, 7)
                out.append(np.column_stack([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, s.z + .13 + r * 1.4 * np.sqrt(np.clip(1 - w * w, 0, 1))]))
        capsules(out, r, cloth("thread", color))

    def up(s, by=.5): s.z += by; return s.z


def tree(land, x, y, k, dye=None):
    """The round trees of the ponds: a sewn trunk with three stuffed crowns."""
    z = land.up(.12); bark, leaf = skin(WORLD, "scenery"), skin(WORLD, "scenery", dye=dye)
    put("scenery", "trunk", (x, y), .10 * k, z=z, material=bark)
    for dx, dy, r, turn in [(-.24, .86, .26, 20), (.25, .90, .27, 140), (0, 1.12, .34, 70)]: put("scenery", "puff", (x + dx * k, y + dy * k), r * k, (12, turn, 0), z=z + .2 + r * k, material=leaf)
    land.z += .1


def palm(land, x, y, k, flip=1):
    z = land.up(.12); cloth_ = skin(WORLD, "ocean"); top = np.array((3.9, 7.9)) * .15 * k
    put("ocean", "palm", (x, y), .15 * k, (0, 0 if flip > 0 else 180, 0), z=z, material=cloth_)
    # The light of the table falls on their backs, so they get a little of their own.
    put("ocean", "fronds", (x + flip * top[0], y + top[1]), .26 * k, (24, 30, 0), z=z + .5, material=skin(WORLD, "ocean", glow=.55))
    land.z += .2


def honey():
    a = Land(); a.sky("#5cc3e6", "#a6e0ec")
    for x, y, k in [(-3.5, 1.66, 1.15), (-1.85, 1.52, .75), (.42, 1.62, .7), (3.05, 1.70, 1.0), (4.0, 1.40, 1.0)]: a.cloud(x, y, k)
    a.sun(1.98, 1.66, .17)
    for x, y, rx, ry, c in [(-3.4, .55, 1.7, .80, "#86c5b0"), (3.2, .50, 1.9, .86, "#7dbfa9"), (-1.5, .42, 1.4, .72, "#9ad08f"), (1.3, .40, 1.5, .76, "#8fca86"), (0, .5, 1.2, .72, "#a9d98c")]: a.hill(x, y, rx, ry, c, CREAM)
    z = a.up(.3); put("scenery", "lighthouse", (-1.95, 1.02), .062, (4, 20, 0), z=z)
    for x, k in [(-3.05, .62), (-2.6, .5), (2.35, .55), (2.75, .7), (-.62, .42), (.60, .40)]: tree(a, x, .95, k)
    a.hill(-2.6, .1, 2.7, .98, "#8bc53f", "#e4f59a", "plush"); a.hill(2.7, .08, 2.8, 1.0, "#7dbb3a", "#e4f59a", "plush")
    z = a.up(.5); put("scenery", "farmhouse", (-1.12, .98), .125, (8, 24, 0), z=z + .3); put("scenery", "barn", (1.22, .96), .112, (8, -28, 0), z=z + .3)
    a.z += 1.1
    # The honey field: a gold patch with rows, and hives of stuffed rings.
    for d in SIDES:
        a(S.both(C(d * 2.75, .26, 1.15, .46), B(0, 0, 9, 4, .02)), (d * 2.75, .26, 2.5, 1.0), "#e9b23c", "linen", thread="#fff0b0", res=260)
        a.stitches([(d * 2.75 - w, .26 + v, d * 2.75 + w, .26 + v) for v, w in [(.24, .72), (.10, .95), (-.04, .98), (-.18, .85)]], "#b97a1c")
    for x, y, k in [(-2.25, .52, .85), (2.2, .50, .8), (-3.35, .50, 1.0), (3.3, .46, 1.0)]:
        for i, w in enumerate((.25, .24, .20, .13)): a(B(x, y + (i - 1.4) * .115 * k, 2 * w * k, .15 * k, .072 * k), (x, y, .6 * k, .7 * k), "#f7b733" if i % 2 else "#ffcb52", puff=.13, res=130)
        a(C(x, y - .13 * k, .065 * k), (x, y - .13 * k, .2, .2), "#5b3222", puff=.03, res=60)
    z = a.up(.2)
    for x in (-3.95, -3.55, 3.55, 3.95): put("scenery", "fence", (x, .72), .30, z=z)
    a.hill(0, -.55, 1.6, .95, "#76b53a", None, "plush")
    a.hill(-3.4, -1.0, 2.6, 1.28, "#6fb234", "#d6ec7a", "plush"); a.hill(3.4, -1.05, 2.6, 1.30, "#68aa35", "#d6ec7a", "plush")
    a.hill(-1.5, -1.9, 2.5, 1.35, "#83bf3b", "#e4f59a", "plush"); a.hill(1.6, -1.95, 2.6, 1.38, "#7bb838", "#e4f59a", "plush")
    z = a.up(.4); put("scenery", "hay", (-3.0, -.42), .52, (10, 50, 0), z=z + .3); put("scenery", "hay", (3.05, -.50), .52, (10, -40, 0), z=z + .3); a.z += .5
    for x, y, k in [(-4.1, -.32, 1.0), (4.1, -.36, 1.0), (-4.0, -1.55, 1.5), (4.0, -1.6, 1.5)]: a.bush(x, y, k, "#3f8f3a", "#a8d85c")
    for x, y, r, c in [(-2.4, -.62, .10, CREAM), (-2.05, -1.05, .12, "#ff7e9c"), (2.35, -.70, .11, "#ff7e9c"), (2.1, -1.15, .12, CREAM), (-3.3, -1.15, .13, "#ff8a4c"), (3.35, -1.2, .13, "#ff8a4c"), (-2.75, -1.6, .13, CREAM), (2.8, -1.65, .13, "#ff7e9c"), (-1.7, -.25, .08, CREAM), (1.75, -.28, .08, "#ff8a4c"), (-3.55, -.12, .08, "#ff7e9c"), (3.6, -.16, .08, CREAM)]: a.flower(x, y, r, c)
    return a


def waves(a, top, low, color, light, rows):
    """Quilted satin: wide bands that overlap, each with its row of thread."""
    a.up(.22)
    for i in range(rows):
        y = top - (top - low) * i / rows; h = (top - low) / rows; shift = (i % 2) * .55
        edge = J(B(0, y - h, 9.4, h * 1.6, .02), *(C(x + shift, y - h * .22, .62, h * .30) for x in np.arange(-5, 5.1, 1.1)), soft=.08)
        a(S.both(edge, B(0, 0, 9.3, 4.4, .02)), (0, y - h * .8, 9.5, h * 2.6), color[i % len(color)], "satin", thread=light, puff=.10, seam=.07, res=560)


def pier():
    a = Land(); a.sky("#ffb08a", "#ffd39b")
    a.sun(.22, 1.36, .30, "#ff8a3c", "#ffe2a8")
    for x, y, k, c in [(-3.7, 1.62, 1.2, "#ffe9dc"), (-2.0, 1.76, .8, "#f7c9c9"), (1.0, 1.70, .7, "#ffe9dc"), (3.2, 1.68, 1.1, "#f3bfca")]: a.cloud(x, y, k, c)
    for x, y, rx, ry, c in [(-3.5, .62, 1.6, .56, "#b98fb8"), (3.6, .60, 1.7, .60, "#c594b2"), (.2, .62, 1.9, .42, "#d3a0b0")]: a.hill(x, y, rx, ry, c, "#ffe2c9")
    waves(a, 1.02, -1.95, ["#3f93bd", "#378ab6", "#4a9cc4"], "#bfeaf0", 7)
    z = a.up(.2); put("ocean", ["hull", "mast", "sail"], (1.62, .92), .085, (0, 24, 0), z=z + .4); put("ocean", ["hull", "mast", "sail"], (3.35, .74), .10, (0, -30, 0), z=z + .4)
    for x, y, k in [(1.62, .74, 1), (3.35, .52, 1.2)]: a.z = z + .9; a(J(B(x, y - .06, .62 * k, .16, .05), *(C(x + i * .2 * k, y + .02, .12 * k, .07) for i in (-1, 0, 1)), soft=.03), (x, y, .9 * k, .5), "#418fbd", "satin", puff=.05, res=150)
    put("ocean", "whale", (2.45, .12), .30, (6, -38, 0), z=z + .9); a.z += 1.4
    a.hill(-1.35, .52, .95, .42, "#f2cf8e", "#fff0c9", "linen"); z = a.up(.2); put("scenery", "lighthouse", (-1.12, .84), .092, (4, 24, 0), z=z + .4); a.z += .9
    a.hill(-3.5, .10, 1.7, .72, "#f0c884", "#fff0c9", "linen"); a.hill(3.7, -.55, 1.7, .74, "#efc47f", "#fff0c9", "linen")
    palm(a, -3.75, .42, .95); palm(a, -2.75, .40, .74, -1); palm(a, 4.0, -.05, .92, -1)
    a.hill(-3.4, -1.45, 2.3, 1.25, "#f5d294", "#fff3d2", "linen"); a.hill(3.3, -1.75, 2.3, 1.15, "#f3cc8a", "#fff3d2", "linen")
    z = a.up(.4); put("ocean", "beachball", (-2.75, -.62), .20, (20, 30, 10), z=z + .3); put("ocean", "beachball", (2.9, -.98), .22, (30, -40, 0), z=z + .3)
    for x, y, k, t in [(-4.0, -.62, .30, 0), (3.95, -.95, .28, 0)]: put("ocean", "pier", (x, y), k, (6, 20 if x < 0 else -20, 0), z=z)
    a.z += .8
    star = P([(math.sin(i * math.pi / 5) * (.17 if i % 2 == 0 else .085), math.cos(i * math.pi / 5) * (.17 if i % 2 == 0 else .085)) for i in range(10)], .035)
    for x, y, c, t in [(-2.2, -1.15, "#ff7a59", .3), (2.35, -1.45, "#ff9a4a", -.2), (-3.35, -1.2, "#f7698a", .8), (3.5, -1.55, "#ff7a59", .5), (-2.65, -1.65, "#ffc440", 0), (2.8, -1.8, "#f7698a", .4)]: a(S.place(star, x, y, 1.15, t), (x, y, .6, .6), c, thread=CREAM, puff=.09, seam=.05, step=.07, thick=.011, res=120)
    return a


def lagoon():
    a = Land(); a.sky("#5b4bb8", "#8c6bcf")
    for x, y, r in [(-3.9, 1.35, .12), (-3.0, 1.62, .10), (-2.35, 1.28, .13), (-.62, 1.60, .10), (.12, 1.48, .12), (.72, 1.66, .08), (2.1, 1.62, .11), (3.0, 1.30, .13), (3.9, 1.60, .11)]:
        # Hanging stars, each on its thread.
        capsules([np.array([(x, yy, a.z + .1) for yy in np.linspace(y, 2.1, 7)])], .008, cloth("thread", "#e9dcc0"))
        a(P([(x + math.sin(i * math.pi / 5) * r * (1 if i % 2 == 0 else .55), y + math.cos(i * math.pi / 5) * r * (1 if i % 2 == 0 else .55)) for i in range(10)], .02), (x, y, r * 3, r * 3), "#ffdc6e", puff=.09, res=110)
    z = a.up(.2); put("scenery", "planet", (1.22, 1.38), .60, (12, 200, 14), z=z + .4, glow=.12); a.z += .7
    for x, y, k in [(-3.4, 1.12, 1.0), (2.6, 1.04, 1.0), (-1.9, 1.10, .6)]: a.cloud(x, y, k, "#c9b4f0")
    for x, y, rx, ry, c in [(-3.4, .45, 1.6, .74, "#5a55a8"), (3.3, .42, 1.7, .80, "#6158b0"), (-1.4, .40, 1.5, .62, "#4a78b4"), (1.4, .38, 1.6, .58, "#4574b2"), (0, .45, 1.2, .62, "#5689bb")]: a.hill(x, y, rx, ry, c, "#cfc4ff")
    waves(a, .98, -1.95, ["#1f9fae", "#1b93a6", "#28aab4"], "#c2fff0", 7)
    a.hill(-1.3, .56, .85, .36, "#3f9a86", "#c6f5cf", "plush"); z = a.up(.2); put("scenery", "lighthouse", (-1.10, .84), .090, (4, 24, 0), z=z + .4, glow=.10); a.z += .9
    for x, y, k, t in [(2.35, .42, .20, 25), (-2.05, .30, .19, -25)]: z = a.up(.1); put("ocean", "jelly", (x, y), k, (8, t, 0), z=z + .5, glow=.12); a.z += .5
    a.hill(-3.7, -.05, 1.35, .66, "#37907f", "#b7efc6", "plush"); a.hill(3.9, .30, 1.2, .58, "#338a80", "#b7efc6", "plush")
    palm(a, -3.85, .28, .90); palm(a, 3.95, .55, .74, -1)
    a.hill(-3.5, -1.50, 2.2, 1.20, "#3a9a7d", "#c6f5cf", "plush"); a.hill(3.5, -1.65, 2.3, 1.18, "#36937c", "#c6f5cf", "plush")
    for x, y, r in [(-1.62, -.30, .20), (2.05, -.28, .22), (-1.85, -.86, .24), (2.15, -.95, .24)]:
        a(C(x, y, r * 1.5, r * .78), (x, y, r * 3.4, r * 2), "#63b85f", thread="#d8f7a0", puff=.06, res=130); a.flower(x - r * .3, y + r * .28, r * .5, "#ff9cc4", leaves="#4ba254")
    # Warm lanterns on posts: the evening is bright.
    for x, y, k in [(-3.05, -.55, 1.0), (3.1, -.66, 1.0), (-4.0, -.95, 1.3), (4.05, -1.05, 1.3)]: lantern(a, x, y, k)
    for x, y, r, c in [(-2.4, -1.15, .12, "#ffb3d2"), (2.45, -1.3, .12, "#ffe08a"), (-3.2, -1.45, .13, "#ffe08a"), (3.35, -1.55, .13, "#ffb3d2"), (-2.6, -1.72, .13, "#cdb6ff"), (2.75, -1.8, .12, "#cdb6ff")]: a.flower(x, y, r, c, leaves="#2f7d6a")
    return a


def lantern(a, x, y, k):
    a(B(x, y - .02 * k, .075 * k, .84 * k, .03 * k), (x, y, .4 * k, 1.0 * k), "#8a5636", "wood", puff=.08, res=120)
    a(B(x, y + .52 * k, .30 * k, .36 * k, .12 * k), (x, y + .52 * k, .5 * k, .5 * k), "#ffcf5c", "satin", thread="#fff4c8", puff=.16, seam=.05, step=.08, thick=.012, res=140)
    for yy, w in [(.72, .26), (.32, .24)]: a(B(x, y + yy * k, w * k, .08 * k, .035 * k), (x, y + yy * k, .5 * k, .2 * k), "#b4513b", puff=.09, res=100)


PLACES = [honey, pier, lagoon]


def prop(k):
    """What stands beside the road and comes past."""
    a = Table(0, .06, 220, .12, .018, .12)
    if k == 0: land = Land(); land.z = 0; tree(land, 0, -1.0, 1.42)
    if k == 1: lay_flowers()
    if k == 2: land = Land(); land.z = 0; palm(land, -.35, -1.02, 1.12)
    if k == 3: put("ocean", "beachball", (0, -.25), .72, (20, 30, 12), z=.8)
    if k == 4: land = Land(); land.z = 0; lantern(land, 0, -.45, 1.5)
    if k == 5: put("ocean", "jelly", (0, .25), .78, (8, 14, 0), z=1.0, glow=.12)


def lay_flowers():
    a = Land(); a.z = 0; a.bush(0, -.42, 1.7, "#4b9c3b", "#b5e06a")
    for x, y, r, c in [(-.48, -.30, .19, CREAM), (.10, -.10, .22, "#ff7e9c"), (.56, -.42, .19, "#ff8a4c")]: a.flower(x, y, r, c)


WORLDS = {
    **{f"world-{k}": (1936, 880, WIDE, (lambda k=k: PLACES[k]())) for k in range(3)},
    **{f"prop-{k}": (320, 320, 2.3, (lambda k=k: prop(k))) for k in range(6)},
}
