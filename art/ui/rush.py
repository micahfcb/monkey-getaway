"""The display of the rush: four buttons with the four moves, the queens that are his lives, and the page after the last fall.   python art/ui/rush.py <work folder> [name ...]"""
from gift import WIDE, nap
from pieces import *

GOLD, DEEP_GOLD = "#ffcb35", "#e8962a"


# ------------------------------------------------------------ the four moves

ARROW = S.polygon([(.74, 0), (.02, .58), (.02, .24), (-.52, .24), (-.52, -.24), (.02, -.24), (.02, -.58)], .09)
# Turn in quarters, button, its thread and its edge, arrow, thread of the arrow. Each move has a color of its own, so a child who cannot read knows its button from the corner of the eye.
MOVES = {
    "left": (2, "#e2452b", "#ffe6bd", "#ffd9b8", "#fffaf0", "#eba48c"), "right": (0, "#3b9a45", "#eaf7c8", "#d9efb4", "#fffaf0", "#93c78f"),
    "up": (1, SUN, WHITE, "#fbe3a6", "#4a2f86", "#f0e2ff"), "down": (3, "#2f78c8", WHITE, "#d5e8f6", "#fffaf0", "#6fa3d8"),
}


def move(name):
    """The arrow is the picture: a child knows the way from the corner of the eye. He only rides along at its end, small."""
    quarter, color, thread, edge, dye, seam = MOVES[name]; b = cushion(color, thread, edge, .34); turn = quarter * math.pi / 2; x, y = round(math.cos(turn)), round(math.sin(turn))
    Piece(S.place(ARROW, x * .06, y * .06, 1, turn), FULL, "felt", dye, puff=.34, under=b, z=.02, edge=.10, seam=.085, thread=seam, step=.13, thick=.022, res=320, pucker=.7)
    toy_head("yaya", (-x * .60, -y * .60), .62, z=.78)


def swipe():
    """The way of a swipe, to the right: the page turns it. No button, so nobody taps it."""
    long = S.polygon([(1.02, 0), (.34, .58), (.34, .27), (-1.02, .19), (-1.02, -.19), (.34, -.27), (.34, -.58)], .10)
    b = Piece(S.grow(long, -.09), LONG, "felt", "#fffaf0", puff=.10, res=300, edge=.08)
    Piece(long, LONG, "felt", "#ff9a2e", puff=.26, under=b, z=.02, seam=.10, thread=WHITE, step=.15, thick=.026, res=320, pucker=.7)


LONG = (-1.25, -.8, 1.25, .8)
HAND = (-1.2, -1.9, 1.2, 1.9)


def point():
    """A hand with one long finger, like the hand that everybody knows from a screen. The middle of its tip is at (-.22, 1.17), and there it touches the glass. The page turns it."""
    skin, n = "#f2c79a", "#a8683a"; o = dict(res=260)
    Piece(S.stroke([(-.42, -.92), (-.72, -.48), (-.80, -.14)], .42), HAND, "felt", skin, puff=.22, seam=.06, thread=n, step=.12, thick=.018, z=.02, **o)
    Piece(S.join(S.stroke([(-.22, -.40), (-.22, 1.16)], .54), S.box(.18, -.66, 1.26, 1.04, .34), soft=.08), HAND, "felt", skin, puff=.30, seam=.07, thread=n, step=.12, thick=.02, z=.08, **o)
    for i, (x, y) in enumerate(((.22, .08), (.51, 0), (.75, -.15))): Piece(S.stroke([(x, y), (x + .01, y - .46)], .34, smooth=False), HAND, "felt", skin, puff=.22, seam=.055, thread=n, step=.11, thick=.017, z=.20 - .02 * i, **o)
    Piece(S.box(-.22, 1.17, .29, .32, .12), HAND, "satin", "#ffe9e0", puff=.05, z=.40, **o)
    Piece(S.box(.14, -1.36, 1.40, .50, .14), HAND, "linen", "#3a629a", puff=.16, z=.20, seam=.08, thread=WHITE, step=.13, thick=.02, piping="#e8d8b8", **o)


# ------------------------------------------------------------ the queens

QUEEN_HEAD = ((0, -.22), 1.74)
FACE = ("head", "ear", "pupil", "lid", "brow", "mouth")
CROWN = S.place(S.polygon([(-.70, .34), (-.37, .02), (0, .46), (.37, .02), (.70, .34), (.58, -.34), (-.58, -.34)], .08), 0, .52, .84)
BALLS = [(-.61, .87), (0, .99), (.61, .87)]
ROUND = S.circle(0, -.36, .80)


def queen_shape():
    """A crown on a round face. Her ears lie inside of the circle, so the raw cloth without her still reads as that."""
    return S.join(CROWN, *(S.circle(x, y, .13) for x, y in BALLS), ROUND)


def gold(z, put=lambda s: s, k=1.0):
    """`put`: brings a shape to its place, and `k` is the size there."""
    b = nap(Piece(put(CROWN), WIDE, "felt", GOLD, puff=.24 * k, z=z, seam=.07 * k, thread="#fff3cf", step=.12 * k, thick=.020 * k, res=300), GOLD, 5000)
    Piece(put(S.box(0, .29, 1.0, .16, .07)), WIDE, "linen", DEEP_GOLD, puff=.07 * k, z=z + .06 * k, res=300, seam=.045 * k, thread="#fff3cf", step=.10 * k, thick=.013 * k)
    for x, y in BALLS: Piece(put(S.circle(x, y, .13)), WIDE, "plush", "#ff7fae", puff=.13 * k, z=z + .06 * k, fuzz=4000, res=300)
    return b


def queen_on():
    """She is there: a big gold crown, and a face that looks at him."""
    backing(queen_shape(), WIDE); toy_head("queen", *QUEEN_HEAD, z=.30, parts=FACE); gold(.62); bead(0, .57, .09, "#e8447a", .84)


def queen_off():
    """She is gone: raw cloth, and the chalk lines of the tailor."""
    whole = queen_shape(); b = Piece(S.grow(whole, .09), WIDE, "linen", "#a39a86", puff=.02, res=300, edge=.05)
    for s in (S.cut(ROUND, S.grow(CROWN, .02)), CROWN): b.chalk(s, WIDE, thick=.036, dash=.14)


def queen_dive():
    """She comes to catch him: arms wide open."""
    toy_posed("queen", (0, -.24), 1.62, CATCHES, z=.6, hide=("swing", "guest"))


CATCHES = {"clavL": (0, 0, 14), "armL": (0, 0, 34), "foreL": (0, 0, 14), "clavR": (0, 0, -14), "armR": (0, 0, -34), "foreR": (0, 0, -14), "legL": (0, 0, 34), "legR": (0, 0, -20), "shinL": (0, 0, 16), "head": (0, 0, 5), "tail0": (0, 90, 0)}


# ------------------------------------------------------------ after the last fall

def splash():
    """A soft landing: he sits in the water and laughs, with a leaf on his head."""
    pool = Piece(S.join(S.circle(0, -.62, 1.02, .36), S.circle(-.62, -.52, .42, .26), S.circle(.66, -.56, .46, .28), soft=.1), WIDE, "felt", "#4f93c4", puff=.12, seam=.08, thread="#d9effa", step=.13, thick=.02, res=360, edge=.07)
    Piece(S.circle(.04, -.60, .66, .20), WIDE, "felt", "#8fc9ea", puff=.06, under=pool, z=0, res=360, edge=.05)
    for x, y, r, turn in ((-.92, .06, .15, .5), (.96, .02, .17, -.5), (-.70, .46, .11, .3), (.74, .44, .12, -.3), (-1.10, -.18, .09, .7), (1.14, -.24, .09, -.7)): Piece(S.place(S.join(S.circle(0, 0, 1), S.polygon([(-.8, .5), (.8, .5), (0, 1.9)], .06), soft=.1), x, y, r, turn), WIDE, "satin", "#7cc4ea", puff=.14, res=420, edge=.05)
    toy_posed("yaya", (0, -.22), 1.72, SITS, z=.9)
    nap(Piece(S.place(leaf_shape(.74, .24), .30, .70, 1, 1.35), WIDE, "felt", LEAF, puff=.10, z=1.45, seam=.05, thread="#e6f0c4", step=.10, thick=.014, res=360), LEAF, 2500)


SITS = {"clavL": (0, 0, 10), "armL": (0, 0, 22), "foreL": (0, 0, 40), "clavR": (0, 0, -10), "armR": (0, 0, -22), "foreR": (0, 0, -40), "legL": (-78, 0, 34), "legR": (-78, 0, -34), "head": (0, 0, 7), "tail0": (0, 90, 0)}


ITEMS = {
    **{f"go-{n}": (420, 420, R, (lambda n=n: move(n))) for n in MOVES},
    "swipe": (480, 300, 2.5, swipe), "point": (360, 570, 2.4, point),
    "queen-on": (420, 460, 2.5, queen_on), "queen-off": (420, 460, 2.5, queen_off), "queen-crown": (420, 460, 2.5, lambda: (gold(.1), bead(0, .57, .09, "#e8447a", .32))), "queen-dive": (420, 420, 2.5, queen_dive),
    "splash": (640, 520, 2.75, splash),
}
if __name__ == "__main__": main(ITEMS, {})
