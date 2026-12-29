"""Photographs everything that Banana Rally shows: karts, toys, roads, worlds and the cloth of its pages.

    <Blender Python> src/playground/art/sew.py <work folder> [name ...]     writes PNG files
    python3 src/playground/art/pack.py <work folder> [name ...]             makes the WebP files in this folder

Run from the project root. The sewing room and its one light come from art/ui, the models from public/models.
"""
import math
import os
import sys

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.join(HERE, "../../../art/ui")]

import bpy
import numpy as np
import shapes as S
from mathutils import Matrix
from cloth import Piece, capsules, cloth, shoot, solid, start
from models import put, skin, WORLD
from toy import toy_posed

C, B, J, L, P = S.circle, S.box, S.join, S.stroke, S.polygon
CREAM, GOLD, RED, BARK, TEAL, PLUM, GREEN = "#fff2d7", "#ffc440", "#e2402f", "#5b3222", "#18a5b4", "#4a2f4d", "#8fd052"
SIDES = (-1, 1)


class Table:
    """Lays one piece on the other, each a little higher. A small `frame` keeps the weave of a small piece fine."""
    def __init__(s, z=0.0, lift=.05, res=230, step=.11, thick=.016, puff=.09): s.z, s.lift, s.res, s.step, s.thick, s.puff = z, lift, res, step, thick, puff

    def __call__(s, shape, frame, color, kind="felt", thread=None, puff=None, seam=.06, edge=.05, **o):
        s.z += s.lift
        x, y, w, h = frame
        o = {"res": s.res, "step": s.step, "thick": s.thick, "pucker": .7, "seed": round(abs(s.z) * 100), **o}
        return Piece(shape, (x - w / 2, y - h / 2, x + w / 2, y + h / 2), kind, color, puff=s.puff if puff is None else puff, z=s.z, seam=seam if thread else 0, thread=thread, edge=edge, **o)


def even_light():
    """For cloth that repeats: the lamps of the room become far suns, so both ends of a tile are equally bright."""
    for o in [o for o in bpy.data.objects if o.type == "LIGHT"]:
        turn = o.rotation_euler.copy(); color, power = o.data.color[:], {1750: 3.3, 260: .8, 150: .9}
        k = min(power, key=lambda v: abs(v - o.data.energy / (o.data.size / {1750: 2, 260: 4.5, 150: 4}[v]) ** 2))
        sun = bpy.data.lights.new("sun", "SUN"); sun.color, sun.energy, sun.angle = color, power[k], .2
        new = bpy.data.objects.new("sun", sun); new.rotation_euler = turn; bpy.context.scene.collection.objects.link(new)
        bpy.data.objects.remove(o)


# ------------------------------------------------------------ karts

ONE = [[(-.12, .22), (.06, .36), (.06, -.36)], [(-.14, -.36), (.26, -.36)]]
TWO = [[(-.23, .17), (-.12, .34), (.10, .36), (.23, .20), (.14, .0), (-.22, -.35)], [(-.22, -.35), (.25, -.35)]]


def number(n, at=(0, 0), size=1.0, z=.3, color=RED):
    """The round patch of a player: on his kart, in his display, and on the button."""
    x, y = at; lay = Table(z, .04 * size, 200, .15 * size, .024 * size, .16 * size)
    disc = lay(C(x, y, size * .98), (x, y, size * 2, size * 2), CREAM, "linen", scale=size, edge=.08 * size)
    lay.z = 0
    paint = lay(C(x, y, size * .80), (x, y, size * 2, size * 2), color, thread=CREAM, seam=.10 * size, scale=size, puff=.05 * size, under=disc)
    lay.z = 0
    figure = J(*(L([(x + a * size * .98, y + b * size * .98) for a, b in line], .23 * size, smooth=len(line) > 3) for line in (ONE, TWO)[n]))
    lay(figure, (x, y, size * 1.3, size * 1.3), CREAM, scale=size, puff=.10 * size, under=paint)


def tick():
    """The place that is chosen."""
    lay = Table(0, .04, 200, .15, .024, .16); under = lay(C(0, 0, .98), (0, 0, 2, 2), CREAM, "linen", edge=.08); lay.z = 0
    under = lay(C(0, 0, .80), (0, 0, 2, 2), "#3f9d4c", thread=CREAM, seam=.10, puff=.05, under=under); lay.z = 0
    lay(L([(-.36, .02), (-.10, -.27), (.40, .30)], .23, smooth=False), (0, 0, 1.3, 1.3), CREAM, puff=.10, under=under)


def kart(n):
    """The jeep of the rivers from behind, with a monkey of the game at the wheel."""
    paint = skin(WORLD, "toys", swap=(0, .52, .05) if n else None)
    # He sits first, so the back of the jeep hides his legs.
    pose = {"clavL": (0, 0, 10), "armL": (-50, 0, -48), "clavR": (0, 0, -10), "armR": (-50, 0, 48), "legL": (-85, 0, 16), "legR": (-85, 0, -16), "head": (6, 0, 6 - 12 * n), "tail0": (0, 60, 0)}
    who = toy_posed(("yaya", "tiny")[n], (0, 0), (1.62, 1.86)[n], pose)
    who.matrix_world = Matrix.Translation((0, .60, .1)) @ Matrix.Rotation(math.radians(24), 4, "X") @ Matrix.Rotation(math.pi, 4, "Y")
    put("toys", "jeep", (0, -1.22), 1.08, (-24, 180, 0), z=.35, material=paint, squash=.80)
    number(n, (0, -.46), .43, 3.2, (RED, TEAL)[n])


# ------------------------------------------------------------ toys on the road

def bead(x, y, z, rx, ry, color):
    a, b = np.meshgrid(np.linspace(0, math.tau, 25), np.linspace(0, math.pi, 13)); i = np.arange(a.size).reshape(a.shape)
    V = np.column_stack([(x + rx * np.cos(a) * np.sin(b)).ravel(), (y + ry * np.sin(a) * np.sin(b)).ravel(), (z + rx * .7 * np.cos(b)).ravel()])
    solid(V, np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4), cloth("bead", color))


def face(x, y, k, on):
    """Two bead eyes and a sewn smile, on the cloth of the piece `on`."""
    for d in SIDES:
        top = float(on.top(x + d * .20 * k, y + .03 * k))
        bead(x + d * .20 * k, y + .03 * k, top, .072 * k, .098 * k, "#2f1c2b"); bead(x + d * .20 * k + .022 * k, y + .072 * k, top + .05 * k, .024 * k, .026 * k, "#ffffff")
    t = np.linspace(-1, 1, 15); px, py = x + t * .12 * k, y - .10 * k - .07 * k * (1 - t * t)
    capsules([np.column_stack([px, py, on.top(px, py) + .012])], .024 * k, cloth("thread", "#5b2a2f"))


def star():
    points = [(math.sin(i * math.pi / 5) * (.92 if i % 2 == 0 else .53), math.cos(i * math.pi / 5) * (.92 if i % 2 == 0 else .53)) for i in range(10)]
    s = Piece(P(points, .13), (-1.1, -1.1, 1.1, 1.1), "plush", GOLD, puff=.34, seam=.11, thread="#fff7cf", step=.15, thick=.026, res=260)
    face(0, 0, 1.25, s)


def chevron(lay, x, y, k, up, color):
    d = 1 if up else -1
    lay(L([(x - .30 * k, y - .15 * k * d), (x, y + .17 * k * d), (x + .30 * k, y - .15 * k * d)], .21 * k, smooth=False), (x, y, 1.2 * k, 1.2 * k), color, puff=.10)


def cap():
    lay = Table(0, .06, 230, .13, .022, .22)
    stem = lay(J(B(0, -.52, .84, .80, .30), C(0, -.76, .50, .20), soft=.1), (0, -.5, 1.3, 1.1), CREAM, "plush")
    face(0, -.60, 1.0, stem)
    lay(B(0, -.13, 1.62, .22, .11), (0, -.13, 1.9, .5), "#ffe0ae", puff=.12)
    dome = S.both(C(0, -.16, .99, 1.08), B(0, .45, 2.2, 1.24, .16))
    lay(dome, (0, .4, 2.3, 1.6), RED, puff=.42, thread=CREAM, seam=.10)
    lay.z += .34
    for x, y, r in [(-.62, .20, .13), (.63, .18, .12), (-.36, .66, .10), (.38, .66, .11)]: lay(C(x, y, r), (x, y, r * 3, r * 3), CREAM, puff=.06)
    chevron(lay, 0, .32, 1.0, True, CREAM)


def bee():
    lay = Table(0, .06, 220, .12, .02, .15)
    for d in SIDES:
        lay(S.place(C(0, 0, .50, .31), d * .58, .56, turn=d * .62), (d * .58, .56, 1.2, 1.2), "#dff6ff", "satin", thread="#7cc4e8", seam=.07)
        lay(S.place(C(0, 0, .40, .22), d * .66, .12, turn=-d * .12), (d * .66, .12, 1, .8), "#c4ebfb", "satin", thread="#7cc4e8", seam=.06)
        lay(L([(d * .12, .66), (d * .20, .86), (d * .32, .93)], .07), (d * .2, .8, .6, .6), "#3a2b3f")
    body = lay(C(0, .10, .60, .58), (0, .10, 1.4, 1.4), GOLD, "plush", puff=.40)
    top = float(body.top(0, .1))
    for y, w in [(.40, .50), (-.27, .52)]: lay(S.both(B(0, y, 1.3, .17, .06), C(0, .10, .60, .58)), (0, y, 1.4, .4), "#3a2b3f", "plush", puff=.05, under=body)
    face(0, .10, 1.12, body)
    lay.z = top - .1
    lay(C(0, -.66, .40, .33), (0, -.66, 1, .9), CREAM, "linen", puff=.10, thread=RED, seam=.06)
    chevron(lay, 0, -.665, .68, False, RED)


# ------------------------------------------------------------ roads: one tile is two rows long

LANE, KERB, ROW = .935, 2.68, 1.7
ROADS = [(("#a56a50", "#97604a"), (RED, CREAM), "#7b4636"), (("#4279b4", "#3a6ca5"), ("#f2852f", CREAM), "#27507f"), (("#6d58b8", "#614da9"), (GOLD, "#3fc4c0"), "#46358a")]


def road(k):
    even_light(); tints, kerbs, dark = ROADS[k]
    flat = Table(0, 0, 150, .17, .02, .085)
    flat(B(0, 0, 7, 12, .02), (0, 0, 7.2, 12.2), dark, "linen", puff=0, seed=1); flat.z = .01
    for row in range(-2, 4):
        y = (row - .5) * ROW
        for lane in (-1, 0, 1):
            x, w = lane * (LANE + (KERB - LANE) / 2), (KERB - LANE) if lane else 2 * LANE
            flat(B(x, y, w + .02, ROW + .02, .06), (x, y, w + .1, ROW + .1), tints[(row + lane) % 2], "linen", thread=dark, seam=.13, edge=.09, scale=1.5, seed=row % 2 * 3 + lane + 5)
        for d in SIDES:
            for i in range(2):
                yy = y + (i - .5) * ROW / 2
                flat(B(d * 2.86, yy, .30, ROW / 2 + .01, .11), (d * 2.86, yy, .5, ROW / 2 + .1), kerbs[i], "felt", puff=.20, edge=.10)
    stitches = []
    for d in SIDES:
        for i in range(-10, 16):
            t = np.linspace(-.5, .5, 9); y = (i + .5) * ROW / 4
            stitches.append(np.column_stack([t * 0 + d * LANE, y + t * .29, .10 + .055 * np.sqrt(np.clip(1 - (2 * t) ** 2, 0, 1))]))
    capsules(stitches, .052, cloth("thread", CREAM))


def finish_line():
    even_light(); lay = Table(0, 0, 90, .11, .016, .10)
    for i in range(14):
        for j in range(3):
            x, y = (i - 6.5) * .4, (j - 1) * .4
            lay(B(x, y, .41, .41, .05), (x, y, .5, .5), CREAM if (i + j) % 2 else "#3b2a42", seed=i + j)
    capsules([np.array([(x + t * .11, d * .62, .06 + .03 * (1 - 4 * t * t)) for t in np.linspace(-.5, .5, 7)]) for d in SIDES for x in np.arange(-2.7, 2.75, .2)], .028, cloth("thread", GOLD))


# ------------------------------------------------------------ cloth of the pages

def button(color, thread, rim):
    Piece(B(0, 0, 3.1, 1.0, .5), (-1.62, -.6, 1.62, .6), "felt", color, puff=.20, seam=.13, thread=thread, step=.15, thick=.022, piping=rim, res=330, scale=1.2)


def plate(color, thread, rim, kind="linen", w=3.0, h=2.2, r=.24, puff=.07):
    Piece(B(0, 0, w, h, r), (-w / 2 - .1, -h / 2 - .1, w / 2 + .1, h / 2 + .1), kind, color, puff=puff, seam=.15, thread=thread, step=.15, thick=.024, piping=rim, res=330, scale=1.2)


def cell(empty):
    patch = Piece(B(0, 0, 1.9, 1.9, .26), (-1, -1, 1, 1), "linen", "#f7dcae" if empty else "#fff0cf", puff=.14, seam=.14, thread="#c08a52", step=.17, thick=.024, res=230, scale=1.5)
    # One piece of felt. Two crossed threads would twist into a pinwheel.
    if empty: Table(0, 0, 200)(J(B(0, 0, .56, .16, .07), B(0, 0, .16, .56, .07), soft=.02), (0, 0, .8, .8), "#b06f42", puff=.07, under=patch)


def quilt():
    even_light(); lay = Table(0, 0, 150, .19, .017, .10)
    for i in range(-1, 3):
        for j in range(-1, 3): lay(B(i - .5, j - .5, 1.01, 1.01, .05), (i - .5, j - .5, 1.1, 1.1), ("#2f8b86", "#2a827f")[(i + j) % 2], "felt", thread="#54aaa0", seam=.10, seed=i % 2 + 2 * (j % 2))


def rail(color):
    even_light(); Piece(B(0, 0, 5.2, .92, .12), (-2.7, -.5, 2.7, .5), "felt", color, puff=.10, res=330)
    capsules([np.array([(x + t * .5, 0, .13 + .05 * (1 - 4 * t * t)) for t in np.linspace(-.5, .5, 9)]) for x in np.arange(-2, 2.1, .8)], .05, cloth("thread", CREAM))


# width, height, how much of the table the width shows, what lies there
ITEMS = {
    **{f"kart-{n}": (520, 600, 2.75, lambda n=n: kart(n)) for n in (0, 1)},
    **{f"badge-{n}": (240, 240, 2.2, lambda n=n: number(n, color=(RED, TEAL)[n])) for n in (0, 1)},
    "tick": (240, 240, 2.2, tick),
    "star": (400, 400, 2.4, star), "cap": (400, 400, 2.4, cap), "bee": (400, 400, 2.4, bee),
    **{f"road-{k}": (1080, round(1080 * 2 * ROW / 6.02), 6.02, lambda k=k: road(k)) for k in range(3)},
    "finish": (1000, 236, 5.6, finish_line),
    "btn": (680, 256, 3.4, lambda: button("#ffe3a0", "#b8743a", "#e0a453")), "btn-go": (680, 256, 3.4, lambda: button("#a5df5b", "#f4ffd0", "#5fa03c")),
    "board": (720, 540, 3.2, lambda: plate("#fbeccb", "#b8743a", "#e0a453")), "board-on": (720, 540, 3.2, lambda: plate("#ffdc62", "#fff6cf", "#f08a35", "felt")),
    **{f"panel-{k}": (720, 540, 3.2, lambda k=k: plate(ROADS[k][0][0], CREAM, ROADS[k][1][0], w=3.0)) for k in range(3)},
    "cell": (300, 300, 2.0, lambda: cell(False)), "cell-empty": (300, 300, 2.0, lambda: cell(True)),
    "quilt": (640, 640, 2, quilt),
    **{f"rail-{n}": (400, 100, 4.0, lambda c=c: rail(c)) for n, c in enumerate((RED, TEAL, PLUM))},
}

if __name__ == "__main__":
    from worlds import WORLDS
    ITEMS.update(WORLDS)
    folder = sys.argv[1]; os.makedirs(folder, exist_ok=True)
    for name in sys.argv[2:] or ITEMS:
        width, height, view, make = ITEMS[name]
        start(width, height, view, samples=28)
        make(); shoot(folder, name)
