"""Buttons, signs, counters, toggles, and small things.   python art/ui/pieces.py <work folder> [name ...]"""
import math, sys
import numpy as np
import shapes as S
from cloth import *
from toy import toy_head, toy_shape

FULL = (-1.1, -1.1, 1.1, 1.1)
DENIM, SLATE = "#3a629a", "#8d8a76"


def cushion(color=CREAM, thread="#c79a63", piping="#dcb77f", puff=.42, r=1.0, kind="linen"):
    return Piece(S.circle(0, 0, r), FULL, kind, color, puff=puff, seam=.15, thread=thread, piping=piping, res=260)


# ------------------------------------------------------------ signs: one family, half width .115, round ends
T = .23


def arrow(x0, x1, head=.30): return S.join(S.stroke([(x0, 0), (x1, 0)], T), S.stroke([(x1 - math.copysign(head, x1 - x0), head), (x1, 0), (x1 - math.copysign(head, x1 - x0), -head)], T, smooth=False))


def round_arrow():
    a = np.radians(np.linspace(38, 330, 24)); r = .40; line = np.column_stack([np.cos(a) * r, np.sin(a) * r]); e = line[0]
    return S.join(S.stroke(line, .19), S.polygon([(e[0] - .20, e[1] + .02), (e[0] + .20, e[1] + .06), (e[0] + .05, e[1] - .28)], .05))


def gear():
    teeth = [S.place(S.box(0, .43, .20, .22, .05), turn=k * math.tau / 8) for k in range(8)]
    return S.cut(S.join(S.circle(0, 0, .40), *teeth, soft=.03), S.circle(0, 0, .16))


def speaker(): return S.polygon([(-.46, .12), (-.27, .12), (-.02, .36), (-.02, -.36), (-.27, -.12), (-.46, -.12)], .05)
def wave(r): a = np.radians(np.linspace(-42, 42, 9)); return S.stroke(np.column_stack([np.cos(a) * r - .04, np.sin(a) * r]), .13)


def note(): return S.join(S.circle(-.27, -.32, .17, .14), S.circle(.27, -.22, .17, .14), S.stroke([(-.14, -.30), (-.14, .36)], .11), S.stroke([(.40, -.20), (.40, .46)], .11), S.stroke([(-.14, .36), (.40, .46)], .20))


SIGNS = {
    "play": [S.polygon([(-.26, .38), (-.26, -.38), (.42, 0)], .11)],
    "pause": [S.stroke([(-.21, -.30), (-.21, .30)], .25), S.stroke([(.21, -.30), (.21, .30)], .25)],
    "gear": [gear()],
    "again": [round_arrow()],
    "back": [arrow(.42, -.42)], "next": [arrow(-.42, .42)],
    "left": [S.stroke([(.17, .38), (-.21, 0), (.17, -.38)], .25, smooth=False)], "right": [S.stroke([(-.17, .38), (.21, 0), (-.17, -.38)], .25, smooth=False)],
    "map": [S.circle(-.44, -.08, .085), S.circle(-.30, -.32, .085), S.circle(-.03, -.40, .085), S.join(S.stroke([(.20, -.34), (.20, .44)], .13), S.polygon([(.18, .45), (.18, .06), (-.22, .25)], .05))],
    "sound": [speaker(), wave(.24), wave(.46)],
    "sound-off": [speaker(), S.stroke([(.14, .16), (.46, -.16)], .12), S.stroke([(.14, -.16), (.46, .16)], .12)],
    "music": [note()],
    "swing": [S.join(S.stroke([(0, .48), (0, -.12)], .10), S.circle(0, -.24, .19)), S.stroke([(-.32, -.02), (-.42, -.18), (-.40, -.38)], .11), S.stroke([(.32, -.02), (.42, -.18), (.40, -.38)], .11)],
    "check": [S.stroke([(-.36, .02), (-.10, -.26), (.40, .30)], .22, smooth=False)],
}


def sign(under, name, color=BARK, size=1.0, at=(0, 0), thread=None):
    for s in SIGNS[name]: Piece(S.place(s, *at, size), (at[0] - .75 * size, at[1] - .75 * size, at[0] + .75 * size, at[1] + .75 * size), "felt", color, puff=.06, under=under, z=-.01, edge=.035, seam=.055 * size if thread else 0, thread=thread, step=.10, thick=.014, res=200, pucker=.4)


# ------------------------------------------------------------ things from the game

def banana(at=(0, 0), size=1.0, turn=0.0, z=.2, eaten=0.0):
    """Five flat sides, a stem, and a dark tip: that makes a banana, and not a moon."""
    a = np.linspace(-1.12, 1.02, 60) ; mid = np.column_stack([np.sin(a) * .95, -np.cos(a) * .95 + .62, a * 0]); t = np.linspace(0, 1, 60)
    r = .235 * np.clip(np.minimum((t / .16) ** .55, ((1 - t) / .13) ** .6), 0, 1) ** .8 * (1 - .10 * (2 * t - 1) ** 2); r = np.maximum(r, np.where(t > .5, .075, .05))
    c, s_ = math.cos(turn), math.sin(turn); sides = 40; ang = np.linspace(0, math.tau, sides, endpoint=False); five = 1 / np.maximum(np.cos((ang + .3) % (math.tau / 5) - math.pi / 5), .5); five = 1 + (five / five.mean() - 1) * .62; V = []
    tang = np.gradient(mid, axis=0); tang /= np.linalg.norm(tang, axis=1, keepdims=True)
    for i in range(60): side = np.array([-tang[i][1], tang[i][0], 0]); V.append(mid[i] + (r[i] * five)[:, None] * (np.cos(ang)[:, None] * side + np.sin(ang)[:, None] * np.array((0, 0, 1.))))
    V = np.vstack(V); R = np.array([[c, -s_, 0], [s_, c, 0], [0, 0, 1]]); put = lambda P: (P * size) @ R.T + np.array((*at, z))
    F = [(i * sides + j, i * sides + (j + 1) % sides, (i + 1) * sides + (j + 1) % sides, (i + 1) * sides + j) for i in range(59) for j in range(sides)]; solid(put(V), F, cloth("wax", "#f6c62f"))
    end = mid[-1]; tube([put(np.array([end + tang[-1] * k for k in np.linspace(-.02, .20, 8)]))], np.linspace(.074, .088, 8) * size, cloth("wax", "#a9a03c"), closed=False)
    tip = end + tang[-1] * .20; b = put(np.array([tip, tip + tang[-1] * .035])); tube([b], .086 * size, cloth("wood", "#6a4a2a"), closed=False)
    tip = put(np.array([mid[0] - tang[0] * k for k in np.linspace(-.05, .05, 6)])); tube([tip], np.linspace(.07, .035, 6) * size, cloth("wood", "#4d3522"), closed=False)


def peel(at=(0, 0), size=1.0, z=.2):
    """An eaten banana. The flaps at the side curl up and show the pale inner side, the ones in front hang down."""
    P = lambda s: S.place(s, *at, size); fr = (at[0] - 1.05 * size, at[1] - 1.05 * size, at[0] + 1.05 * size, at[1] + 1.05 * size); o = dict(scale=size, res=230); yellow, pale = "#f6c62f", "#fbf0cd"
    for k in (-1, 1):
        way = [(k * .02, .20, .12), (k * .32, .32, .23), (k * .62, .20, .25), (k * .88, -.10, .15), (k * 1.0, -.36, .02)]
        out = Piece(P(S.stroke(way)), fr, "wax", yellow, puff=.05 * size, z=z, edge=.05 * size, **o); Piece(P(S.stroke([(x, y - .01, max(.008, w - .062)) for x, y, w in way[1:]])), fr, "wax", pale, puff=.04 * size, under=out, z=.02 * size, edge=.03 * size, **o)
    for way, up, k in (([(-.08, .22, .15), (-.22, -.06, .20), (-.38, -.42, .15), (-.62, -.76, .02)], .12, -1), ([(.08, .22, .15), (.20, -.10, .20), (.32, -.48, .15), (.52, -.86, .02)], .16, 1)):
        Piece(P(S.stroke([(x + k * .085 * min(1, i), y + .02 * i, w + .03) for i, (x, y, w) in enumerate(way)])), fr, "wax", pale, puff=.04 * size, z=z + up * size, edge=.05 * size, **o); Piece(P(S.stroke(way)), fr, "wax", yellow, puff=.12 * size, z=z + (up + .06) * size, edge=.12 * size, **o)
    rot = lambda q: np.column_stack([q[:, 0] * size + at[0], q[:, 1] * size + at[1], q[:, 2] * size + z]); tube([rot(np.array(S.curve([(0, .12, .26), (0, .32, .44), (.01, .52, .50), (.04, .70, .52), (.07, .86, .52)], 6)))], np.interp(np.linspace(0, 1, 25), [0, .3, .6, .8, 1], [.15, .19, .13, .085, .09]) * size, cloth("wax", yellow), closed=False, sides=20)
    tube([rot(np.array([(.07, .86, .52), (.078, .905, .52)]))], .094 * size, cloth("wood", "#6a4a2a"), closed=False)


def bead(x, y, r, color, z, squash=1.0):
    u, v = np.meshgrid(np.linspace(0, math.tau, 33), np.linspace(0, math.pi / 2, 12)); V = np.stack([x + r * np.sin(v) * np.cos(u), y + r * squash * np.sin(v) * np.sin(u), z + r * .62 * np.cos(v)], -1).reshape(-1, 3)
    solid(V, [(j * 33 + i, (j + 1) * 33 + i, (j + 1) * 33 + i + 1, j * 33 + i + 1) for j in range(11) for i in range(32)], cloth("bead", color))


def line(piece, pts, color=BARK, thick=.02, step=.09):
    piece.sew(S.curve(pts, 10), color, step, thick, closed=False, fill=.86)


def shade_hex(h, k): return "#" + "".join(f"{int(int(h[i:i + 2], 16) * k):02x}" for i in (1, 3, 5))


# ------------------------------------------------------------ the crown of the queen: her eye tells if she sees you

def crown_shape(): return S.join(S.polygon([(-.78, .36), (-.42, -.02), (0, .56), (.42, -.02), (.78, .36), (.62, -.52), (-.62, -.52)], .10), soft=.0)


def backing(shape, frame):
    """A pale cloth under the dark plush, a little wider than it. So a thing without a sign behind it reads in front of the sky, a tree, and flowers."""
    x0, y0, x1, y1 = frame; Piece(S.grow(shape, .15), (x0 - .2, y0 - .2, x1 + .2, y1 + .2), "felt", "#fff1cf", puff=.03, z=-.10, res=300, edge=.05)


def crown(at=(0, 0), size=1.0, z=0.0, eye="open", under=None):
    awake = eye != "shut"; P = lambda s: S.place(s, *at, size); fr = (at[0] - 1.05 * size, at[1] - 1.05 * size, at[0] + 1.05 * size, at[1] + 1.05 * size); body, band, ball = ("#ee7fa9", "#f6c33c", "#f6c33c") if awake else ("#93a08a", "#7c8a76", "#b3bba4")
    b = Piece(P(crown_shape()), fr, "felt", body, puff=.26 * size, z=z, under=under, seam=.075 * size, thread="#ffe9c9" if awake else "#c5ccb6", step=.12 * size, thick=.020 * size, piping=None, scale=size)
    for x, y in ((-.80, .44), (0, .66), (.80, .44)): Piece(P(S.circle(x, y, .15)), fr, "plush", ball, puff=.14 * size, z=z + .06 * size, under=under, fuzz=5000, res=200, scale=size)
    Piece(P(S.box(0, -.53, 1.36, .22, .10)), fr, "linen", band, puff=.08 * size, z=z + .04 * size, under=b, scale=size, res=200, seam=.05 * size, thread="#fff3d8" if awake else "#aab49f", step=.11 * size, thick=.014 * size)
    X = .27
    if eye == "open":
        for k in (-1, 1):
            w = Piece(P(S.circle(k * X, -.10, .185, .215)), fr, "felt", "#fffaf0", puff=.05 * size, under=b, z=-.01, edge=.03, scale=size, res=200); x, y = at[0] + (k * X + .02) * size, at[1] - .10 * size; t = float(w.top(x, y))
            bead(x, y, .125 * size, "#2a1a14", t - .01, 1.15); bead(x + .045 * size, y + .055 * size, .042 * size, "#ffffff", t + .06 * size)
    if eye == "shut":
        a = np.linspace(-1.15, 1.15, 17)
        for k in (-1, 1): b.cord([(at[0] + (k * X + math.sin(t) * .21) * size, at[1] + (.02 - math.cos(t) * .20) * size) for t in a], "#36432f", .042 * size)
    return b


def hud_crown(eye):
    backing(S.place(S.join(crown_shape(), *(S.circle(x, y, .15) for x, y in ((-.80, .44), (0, .66), (.80, .44)))), size=.92), FULL); crown(size=.92, eye=eye)


# ------------------------------------------------------------ badges for the three picture goals

def badge(color, on=True):
    return Piece(S.circle(0, 0, .97), FULL, "linen", color if on else "#bfb292", puff=.10, res=260, wrap="#e2b64c" if on else "#b9ae90")


def leaf_shape(l=1.0, w=.36): return S.polygon(S.ring([(0, 0), (w * .8, l * .3), (w * .72, l * .62), (0, l), (-w * .72, l * .62), (-w * .8, l * .3)], 8))


def lids(size=.62): return [S.stroke([((k * .27 + math.sin(t) * .20) * size, (.02 - math.cos(t) * .16) * size) for t in np.linspace(-1.05, 1.05, 7)], .06) for k in (-1, 1)]


GOALS = {
    "friends": ("#9fd0e6", [("tiny", (-.24, .26), .92), ("yaya", (.14, -.20), 1.16)]),
    "bananas": ("#7fb45c", [S.join(S.stroke([(-.66, .16, .05), (-.46, -.22, .15), (-.02, -.40, .17), (.44, -.24, .14), (.62, .20, .05)]), S.stroke([(-.50, .34, .05), (-.36, .02, .14), (.02, -.10, .15), (.40, .10, .13), (.56, .48, .05)]))]),
    "hidden": ("#8f86c4", [S.place(crown_shape(), 0, -.04, .66), *[S.place(s, 0, -.04) for s in lids(.66)]]),
}


def goal(name, on):
    b = badge(GOALS[name][0], on)
    if not on:
        shapes = GOALS[name][1]
        if name == "friends": back, front = (outline(*x) for x in shapes); whole = S.join(*(S.grow(f, .05) for f in front)); shapes = [*(S.cut(b, whole) for b in back), *front]
        for s in shapes: b.chalk(s, FULL, thick=.027, dash=.10)
        return
    if name == "friends": [toy_head(*x, z=.2 + .3 * i) for i, x in enumerate(GOALS[name][1])]
    if name == "bananas": [banana((x, y), s, t, z=.3 + .06 * i) for i, (x, y, s, t) in enumerate([(-.05, .16, .72, .12), (.02, -.14, .76, -.06)])]
    if name == "hidden": crown((0, -.04), .66, under=b, eye="shut")


# ------------------------------------------------------------ hand, needle, toggles, boards

def hand():
    skin, n = CREAM, "#c98f58"; o = dict(res=260, scale=1)
    Piece(S.stroke([(-.40, -.20, .15), (-.62, .10, .13)], smooth=False), FULL, "felt", skin, puff=.14, **o)                                      # thumb
    p = Piece(S.join(S.box(.02, -.32, .86, .72, .26), S.stroke([(-.26, -.1, .145), (-.26, .82, .135)], smooth=False), *[S.stroke([(x, -.15, .15), (x, y, .145)], smooth=False) for x, y in ((.0, .12), (.24, .08), (.42, -.04))], soft=.03), FULL, "felt", skin, puff=.30, seam=.06, thread=n, step=.11, thick=.016, z=.04, **o)
    for x, y in ((-.115, .16), (.125, .12), (.335, .02)): line(p, [(x, y), (x + .005, y - .16), (x, y - .30)], n, .018, .10)
    Piece(S.box(.02, -.74, .98, .30, .10), FULL, "linen", DENIM, puff=.14, z=.08, seam=.06, thread=WHITE, step=.11, thick=.016, piping="#e8d8b8", **o)


def sewing_button(r=.9, color="#f7ecd2", thread=ORANGE):
    ring = S.cut(S.circle(0, 0, r), *[S.circle(x * r, y * r, r * .13) for x in (-.24, .24) for y in (-.24, .24)]); b = Piece(ring, FULL, "bead", color, puff=0, edge=.10, res=300); Vs = np.linspace(0, math.tau, 100, endpoint=False)
    tube([np.column_stack([np.cos(Vs) * r * .84, np.sin(Vs) * r * .84, Vs * 0 + .02])], .11 * r, cloth("bead", color)); 
    for a, c in (((-.24, -.24), (.24, .24)), ((-.24, .24), (.24, -.24))): q = np.linspace(0, 1, 9)[:, None]; L = np.array(a) + (np.array(c) - np.array(a)) * q; tube([np.column_stack([L * r, .05 + .07 * np.sin(q[:, 0] * math.pi)])], .055 * r, cloth("thread", thread), closed=False)


def slot(on):
    b = Piece(S.box(0, 0, 2.1, 1.12, .54), (-1.1, -.62, 1.1, .62), "felt", LEAF if on else "#a9a694", puff=.10, seam=.11, thread="#eef6d8" if on else "#d6d3c2", step=.13, thick=.022, piping="#5f8d3c" if on else "#8a8877", res=260)
    line(b, [(-.42, 0), (0, 0), (.42, 0)], "#d9ecb8" if on else "#cfccba", .03, .12)


def board(w, h, r=.22):
    n = 460; b = Piece(S.box(0, 0, w, h, r), (-w / 2, -h / 2, w / 2, h / 2), "linen", CREAM, puff=.10, seam=.11, thread="#c79a63", step=.13, thick=.022, piping="#dcb77f", res=n, edge=.10)
    for x in (-w / 2 + .42, w / 2 - .42):
        tube([np.column_stack([np.full(12, x) + np.linspace(-.03, .03, 12), np.linspace(h / 2 - .20, h / 2 + .62, 12), np.full(12, .22)])], .055, cloth("felt", MOSS), closed=False); s = Piece(S.circle(x, h / 2 - .20, .11), (x - .2, h / 2 - .4, x + .2, h / 2), "bead", "#8a5a36", puff=.05, z=.2, res=120)
    return b


def tag(w=2.3, h=1.0, color=CREAM, thread="#c79a63", kind="linen", piping=None): return Piece(S.box(0, 0, w, h, h * .42), (-w / 2, -h / 2, w / 2, h / 2), kind, color, puff=.12, seam=.09, thread=thread, step=.13, thick=.020, res=300, edge=.08, piping=piping)


def ribbon():
    for k in (-1, 1): Piece(S.polygon([(k * 1.62, .30), (k * 2.62, .30), (k * 2.38, -.04), (k * 2.62, -.38), (k * 1.62, -.38)], .02), (-2.7, -.6, 2.7, .6), "satin", "#d8658f", puff=.03, res=420, edge=.04)
    Piece(S.polygon([(-1.98, .46), (1.98, .46), (1.98, -.30), (-1.98, -.30)], .04), (-2.2, -.6, 2.2, .6), "satin", "#f08db0", puff=.10, z=.09, seam=.075, thread="#fff0d8", step=.14, thick=.020, res=420, edge=.05)


def icon():
    """The sign of the game on the first page of a tablet: full to the edges, because the system cuts its own round corners."""
    b = Piece(S.box(0, 0, 2.6, 2.6, .01), (-1.3, -1.3, 1.3, 1.3), "linen", "#7cc4ea", puff=.02, res=300); Piece(S.both(S.box(0, 0, 2.6, 2.6, .01), S.circle(0, -1.5, 1.9, .95)), (-1.3, -1.3, 1.3, 1.3), "felt", "#86bb55", puff=.08, under=b, seam=.10, thread="#e6f0c4", res=300)
    toy_head("yaya", (0, .10), 1.86, z=.4); banana((.30, -.70), .44, .2, z=.75)


def tablet():
    b = Piece(S.box(0, 0, 1.96, 1.34, .24), (-1, -.7, 1, .7), "felt", "#5a4a44", puff=.12, seam=.075, thread="#c9b59d", step=.12, thick=.018, res=300); s = Piece(S.box(0, 0, 1.52, .96, .10), (-.8, -.5, .8, .5), "linen", SKY, puff=.02, under=b, res=260, edge=.03)
    scr = S.box(0, 0, 1.50, .94, .09); h = Piece(S.both(scr, S.circle(-.35, -.62, .85, .50)), (-.8, -.5, .8, .5), "felt", LEAF, puff=.05, under=s, res=260, edge=.03); Piece(S.both(scr, S.circle(.55, -.66, .8, .40)), (-.8, -.5, .8, .5), "felt", MOSS, puff=.05, under=s, z=.03, res=260, edge=.03); toy_head("yaya", (.0, .0), .84, z=.3)


def needle():
    n = 40; t = np.linspace(0, 1, n); L = np.column_stack([(t - .5) * 2.0, t * 0, t * 0 + .1]); tube([L], np.interp(t, [0, .06, .75, 1], [.045, .062, .05, .006]), steel(), closed=False, sides=16); a = np.linspace(0, math.tau, 24, endpoint=False)
    q = np.linspace(0, 1, 30); tube([np.column_stack([-.86 - q * .10 + .0 * q, -.02 - q * .5 + .10 * np.sin(q * 5), .16 - q * .05])], .030, cloth("thread", ORANGE), closed=False)


def steel():
    m = bpy.data.materials.new("steel"); m.use_nodes = True; i = m.node_tree.nodes["Principled BSDF"].inputs; i["Metallic"].default_value, i["Roughness"].default_value, i["Base Color"].default_value = 1, .22, (.86, .88, .92, 1); return m


HEAD_ON_PATCH = ((0, .02), 1.68)


def outline(*toy):
    """Head and ears each for itself: two clear drawings, where one line around both would only be a cloud."""
    head = toy_shape(*toy, ("head",)); return [head, S.cut(toy_shape(*toy, ("ear",)), S.grow(head, .03))]


def chalk_face(who):
    b = Piece(S.circle(0, 0, 1.0), FULL, "linen", "#bfb292", puff=.12, seam=.10, thread="#b9ae90", step=.14, thick=.022, res=260); [b.chalk(s, FULL, thick=.032, dash=.13) for s in outline(who, *HEAD_ON_PATCH)]
    for x in (-.21, .21): b.chalk(S.circle(x, -.04, .09), FULL, thick=.026, dash=.12)


def face(who):
    b = Piece(S.circle(0, 0, 1.0), FULL, "linen", {"yaya": SKY, "tiny": "#f6d98a", "long": "#b7d79a", "heavy": "#f0b98e", "bouncy": "#9fd3c7", "queen": "#c9b6e6"}[who], puff=.12, seam=.10, thread=WHITE, step=.14, thick=.024, piping="#dcb77f", res=260)
    toy_head(who, *HEAD_ON_PATCH, z=.35)


def peel_button(on=True):
    b = cushion(DENIM if on else "#7f8894", WHITE if on else "#a9afb6", "#f1e2c4" if on else "#b4b5ae", puff=.42)
    if on: peel((0, -.02), .80, z=.42)
    else: b.chalk(S.join(S.stroke([(0, .62, .07), (0, .32, .12)], smooth=False), *[S.stroke([(0, .30, .10), (x * .4, y * .1 + .12, .13), (x, y, .04)]) for x, y in ((-.62, -.34), (.62, -.32), (-.24, -.56), (.26, -.58))], soft=.06), FULL, thick=.026, dash=.14)


R = 2.3
ITEMS = {**{f"b-{n}": (300, 300, R, (lambda n=n: sign(cushion(), n))) for n in SIGNS}, **{
    "go-play": (520, 520, R, lambda: sign(cushion(SUN, WHITE, "#fbe3a6", .5), "play", size=1.12, thread="#e9c48e")),
    "go-next": (520, 520, R, lambda: sign(cushion(SUN, WHITE, "#fbe3a6", .5), "next", size=1.12)),
    "go-again": (520, 520, R, lambda: sign(cushion(SUN, WHITE, "#fbe3a6", .5), "again", size=1.12)),
    "peel-on": (420, 420, R, peel_button), "peel-off": (420, 420, R, lambda: peel_button(False)),
    "banana": (300, 300, 2.2, lambda: banana((0, .06), .92, .62)), "peel": (300, 300, 2.2, lambda: peel((0, .05), 1.0)),
    "crown-open": (320, 280, 2.2, lambda: hud_crown("open")), "crown-shut": (320, 280, 2.2, lambda: hud_crown("shut")),
    "pip-on": (90, 90, 2.1, lambda: sewing_button(1.0, "#f6c33c", "#8a5a36")), "pip-off": (90, 90, 2.1, lambda: Piece(S.circle(0, 0, .8), FULL, "felt", "#6d7683", puff=.02, res=160, wrap="#a9afb6")),
    "tag": (420, 200, 2.6, tag), "tag-long": (760, 200, 5.1, lambda: tag(4.8, 1.0)), "ribbon": (900, 200, 5.4, ribbon),
    "hand": (400, 400, 2.2, hand), "tablet": (560, 400, 2.1, tablet), "needle": (300, 160, 2.3, needle),
    "stitch": (100, 50, 1.0, lambda: Piece(S.box(0, 0, 1, .6, .1), (-.5, -.3, .5, .3), "felt", CREAM)),
    "knob": (240, 240, 2.1, sewing_button), "slot-on": (420, 240, 2.35, lambda: slot(True)), "slot-off": (420, 240, 2.35, lambda: slot(False)),
    "board": (1200, 960, 4.4, lambda: board(4.2, 2.72)),
    **{f"goal-{n}{'' if on else '-off'}": (330, 330, 2.25, (lambda n=n, on=on: goal(n, on))) for n in GOALS for on in (True, False)},
    **{f"face-{n}": (640, 640, R, (lambda n=n: face(n))) for n in ("yaya", "tiny", "long", "heavy", "bouncy")}, "face-queen": (400, 400, R, lambda: face("queen")),
    **{f"face-{n}-off": (640, 640, R, (lambda n=n: chalk_face(n))) for n in ("tiny", "long", "heavy", "bouncy")},
    "icon": (1024, 1024, 2.3, icon),
}}
CENTER = {"board": (0, .30), "crown-open": (0, .03), "crown-shut": (0, .03)}


def main(items, center):
    folder = sys.argv[1]; os.makedirs(folder, exist_ok=True)
    for n in sys.argv[2:] or items:
        w, h, view, make = items[n]; start(w, h, view, center.get(n, (0, 0)))
        if n == "stitch": t = np.linspace(-.36, .36, 11); capsules([np.column_stack([t, t * 0, .08 * np.sqrt(np.clip(1 - (t / .36) ** 2, 0, 1))])], .085, cloth("thread", WHITE))
        else: make()
        shoot(folder, n)


if __name__ == "__main__": main(ITEMS, CENTER)
