"""The display of the rush: four buttons with the four moves, the queens that are his lives, and the page after the last fall.   python art/ui/rush.py <work folder> [name ...]"""
from gift import WIDE, nap
from pieces import *

GOLD, DEEP_GOLD = "#ffcb35", "#e8962a"


# ------------------------------------------------------------ the four moves

# A wide head with a straight back and a slim, long shaft: so the way is still clear when the eye sees only a blur.
ARROW = S.polygon([(.81, 0), (.14, .67), (.14, .15), (-.74, .15), (-.74, -.15), (.14, -.15), (.14, -.67)], .06)
# Turn in quarters, button, its thread and its edge, arrow, thread of the arrow. A dark arrow on a light button, or a light one on a dark button.
MOVES = {
    "left": (2, CREAM, "#c79a63", "#dcb77f", "#d63a1e", "#ffe6bd"), "right": (0, CREAM, "#c79a63", "#dcb77f", "#d63a1e", "#ffe6bd"),
    "up": (1, SUN, WHITE, "#fbe3a6", "#4a2f86", "#f0e2ff"), "down": (3, "#2f78c8", WHITE, "#d5e8f6", "#fffaf0", "#6fa3d8"),
}


def move(name):
    """The arrow is the whole picture: a child knows the way from the corner of the eye."""
    quarter, color, thread, edge, dye, seam = MOVES[name]
    b = Piece(S.circle(0, 0, 1), FULL, "linen", color, puff=.30, seam=.07, thread=thread, piping=edge, res=260)
    Piece(S.place(ARROW, 0, 0, 1, quarter * math.pi / 2), FULL, "felt", dye, puff=.34, under=b, z=.02, edge=.10, seam=.075, thread=seam, step=.13, thick=.020, res=320, pucker=.7)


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
    "queen-on": (420, 460, 2.5, queen_on), "queen-off": (420, 460, 2.5, queen_off), "queen-crown": (420, 460, 2.5, lambda: (gold(.1), bead(0, .57, .09, "#e8447a", .32))), "queen-dive": (420, 420, 2.5, queen_dive),
    "splash": (640, 520, 2.75, splash),
}
if __name__ == "__main__": main(ITEMS, {})
