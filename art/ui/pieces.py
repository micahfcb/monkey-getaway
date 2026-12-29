"""Buttons, signs, counters, toggles, and small things.   python art/ui/pieces.py <work folder> [name ...]"""
import math, sys
import numpy as np
import shapes as S
from cloth import *
from toy import toy_head, toy_posed, toy_shape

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


def bead(x, y, r, color, z, squash=1.0):
    u, v = np.meshgrid(np.linspace(0, math.tau, 33), np.linspace(0, math.pi / 2, 12)); V = np.stack([x + r * np.sin(v) * np.cos(u), y + r * squash * np.sin(v) * np.sin(u), z + r * .62 * np.cos(v)], -1).reshape(-1, 3)
    solid(V, [(j * 33 + i, (j + 1) * 33 + i, (j + 1) * 33 + i + 1, j * 33 + i + 1) for j in range(11) for i in range(32)], cloth("bead", color))


def line(piece, pts, color=BARK, thick=.02, step=.09):
    piece.sew(S.curve(pts, 10), color, step, thick, closed=False, fill=.86)


def shade_hex(h, k): return "#" + "".join(f"{int(int(h[i:i + 2], 16) * k):02x}" for i in (1, 3, 5))


# ------------------------------------------------------------ cloth under other things

def backing(shape, frame):
    """A pale cloth under the dark plush, a little wider than it. So a thing without a sign behind it reads in front of the sky, a tree, and flowers."""
    x0, y0, x1, y1 = frame; Piece(S.grow(shape, .15), (x0 - .2, y0 - .2, x1 + .2, y1 + .2), "felt", "#fff1cf", puff=.03, z=-.10, res=300, edge=.05)


def badge(color, on=True):
    return Piece(S.circle(0, 0, .97), FULL, "linen", color if on else "#bfb292", puff=.10, res=260, wrap="#e2b64c" if on else "#b9ae90")


def leaf_shape(l=1.0, w=.36): return S.polygon(S.ring([(0, 0), (w * .8, l * .3), (w * .72, l * .62), (0, l), (-w * .72, l * .62), (-w * .8, l * .3)], 8))


# ------------------------------------------------------------ needle, toggles, boards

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
# Closed eyes: he is still far away.
LIDS = [S.stroke([(k * .24 + math.sin(t) * .13, .04 - math.cos(t) * .11) for t in np.linspace(-1.05, 1.05, 7)], .03) for k in (-1, 1)]


def outline(*toy):
    """Head and ears each for itself: two clear drawings, where one line around both would only be a cloud."""
    head = toy_shape(*toy, ("head",)); return [head, S.cut(toy_shape(*toy, ("ear",)), S.grow(head, .03))]


def face(who, on=True):
    """A friend on a patch. Not caught yet: raw linen, and only the chalk of the tailor."""
    dye = {"yaya": SKY, "tiny": "#f6d98a", "long": "#b7d79a", "heavy": "#f0b98e", "bouncy": "#9fd3c7"}[who] if on else "#bfb292"
    b = Piece(S.circle(0, 0, 1.0), FULL, "linen", dye, puff=.12, seam=.10, thread=WHITE if on else "#d8cfb8", step=.14, thick=.024, piping="#dcb77f" if on else "#b9ae90", res=260)
    if on: toy_head(who, *HEAD_ON_PATCH, z=.35)
    else: [b.chalk(x, FULL, thick=.034, dash=.13) for x in (*outline(who, *HEAD_ON_PATCH), *LIDS)]


R = 2.3
HEART = S.join(S.polygon([(0, .42), (.70, .02), (0, -.80), (-.70, .02)], .10), S.circle(-.40, .30, .42), S.circle(.40, .30, .42), soft=.03)


def heart(full):
    """One good hit that a boss still takes. After the hit only the empty cloth is there, with the holes of its seam."""
    if full: Piece(HEART, FULL, "plush", "#e5394f", puff=.30, seam=.16, thread="#ffe3dc", step=.17, thick=.034, res=260, piping="#8f1f30")
    else: Piece(HEART, FULL, "linen", "#8a7a78", puff=.03, res=240, wrap="#5b4a4a").chalk(S.grow(HEART, -.20), FULL, thick=.034, dash=.13, color="#d8cbc0")


def fluff():
    """What flies out of a heart: a tuft of white stuffing."""
    Piece(S.join(*[S.circle(math.cos(a) * r, math.sin(a) * r, w) for a, r, w in ((0, .42, .34), (1.1, .46, .36), (2.2, .40, .32), (3.2, .46, .37), (4.3, .42, .33), (5.3, .46, .36), (0, 0, .45))], soft=.05), FULL, "plush", "#fffaf0", puff=.42, res=200, fuzz=6000)


ITEMS = {**{f"b-{n}": (300, 300, R, (lambda n=n: sign(cushion(), n))) for n in SIGNS}, **{
    "heart": (300, 300, R, lambda: heart(True)), "heart-off": (300, 300, R, lambda: heart(False)), "fluff": (160, 160, R, fluff),
    "go-play": (520, 520, R, lambda: sign(cushion(SUN, WHITE, "#fbe3a6", .5), "play", size=1.12, thread="#e9c48e")),
    "go-next": (520, 520, R, lambda: sign(cushion(SUN, WHITE, "#fbe3a6", .5), "next", size=1.12)),
    "go-again": (520, 520, R, lambda: sign(cushion(SUN, WHITE, "#fbe3a6", .5), "again", size=1.12)),
    "banana": (300, 300, 2.2, lambda: banana((0, .06), .92, .62)),
    "pip-on": (90, 90, 2.1, lambda: sewing_button(1.0, "#f6c33c", "#8a5a36")),
    "tag": (420, 200, 2.6, tag), "tag-long": (760, 200, 5.1, lambda: tag(4.8, 1.0)), "ribbon": (900, 200, 5.4, ribbon),
    "tablet": (560, 400, 2.1, tablet), "needle": (300, 160, 2.3, needle),
    "stitch": (100, 50, 1.0, lambda: Piece(S.box(0, 0, 1, .6, .1), (-.5, -.3, .5, .3), "felt", CREAM)),
    "knob": (240, 240, 2.1, sewing_button), "slot-on": (420, 240, 2.35, lambda: slot(True)), "slot-off": (420, 240, 2.35, lambda: slot(False)),
    "board": (1200, 960, 4.4, lambda: board(4.2, 2.72)),
    **{f"face-{n}{'' if on else '-off'}": (640, 640, R, (lambda n=n, on=on: face(n, on))) for n in ("yaya", "tiny", "long", "heavy", "bouncy") for on in (True, False)},
    "icon": (1024, 1024, 2.3, icon),
}}
CENTER = {"board": (0, .30)}


def main(items, center):
    folder = sys.argv[1]; os.makedirs(folder, exist_ok=True)
    for n in sys.argv[2:] or items:
        w, h, view, make = items[n]; start(w, h, view, center.get(n, (0, 0)))
        if n == "stitch": t = np.linspace(-.36, .36, 11); capsules([np.column_stack([t, t * 0, .08 * np.sqrt(np.clip(1 - (t / .36) ** 2, 0, 1))])], .085, cloth("thread", WHITE))
        else: make()
        shoot(folder, n)


if __name__ == "__main__": main(ITEMS, CENTER)
