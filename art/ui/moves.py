"""The cards of the three test games, and the button that leads to them.   python art/ui/moves.py <work folder> [name ...]
Each card shows its move without words. `-off`: the card is only cut and drawn, and still waits for its thread."""
from pieces import *
from toy import toy_posed

W, H = 2.0, 2.24
CARD, FRAME = S.box(0, 0, W, H, .24), (-W / 2, -H / 2, W / 2, H / 2)
INSIDE = S.grow(CARD, -.04)
CLOTH = {1: "#8fc7e6", 2: "#f6c768", 3: "#a5cf86"}
PATCH = {1: "#cf4436", 2: "#5a4f96", 3: "#e8853f"}
DIGIT = {
    1: [S.stroke([(-.17, .20), (.05, .38), (.05, -.38)], .19, smooth=False)],
    2: [S.stroke([(-.24, .18), (-.12, .35), (.10, .36), (.22, .19), (.12, -.02), (-.22, -.34)], .18), S.stroke([(-.22, -.34), (.26, -.34)], .18)],
    3: [S.stroke([(-.22, .30), (.0, .38), (.21, .24), (.14, .06), (-.04, .02)], .18), S.stroke([(-.04, .02), (.18, -.04), (.23, -.22), (.0, -.39), (-.24, -.29)], .18)],
}


def leafy(way, under, leaves, thick=.085, color=LEAF):
    """A vine with a few leaves. `leaves`: place, turn, length."""
    for x, y, turn, l in leaves: Piece(S.both(S.place(leaf_shape(l, .13), x, y, 1, turn), INSIDE), FRAME, "felt", "#6fa648", puff=.05, under=under, z=.02, edge=.03, res=300)
    Piece(S.both(S.stroke(way, thick), INSIDE), FRAME, "felt", color, puff=.08, under=under, z=.04, edge=.035, res=300)


def way(under, pts, color=WHITE, head=.17, both_ends=False):
    """Where he goes: big stitches with a point at the end."""
    L = S.curve(pts, 12); under.sew(L[:-3], color, .125, .030, closed=False, fill=.62)
    for a, b in [(L[-6], L[-1])] + ([(L[5], L[0])] if both_ends else []):
        t = (b - a) / np.hypot(*(b - a)); n = np.array((-t[1], t[0])); Piece(S.polygon([b + t * head * .7, b - t * head * .6 - n * head * .75, b - t * head * .6 + n * head * .75], .02), FRAME, "felt", color, puff=.05, under=under, z=.01, edge=.03, res=300)


def number(n, at=(-.62, .74), size=.36, under=None):
    p = Piece(S.circle(*at, size), FRAME, "felt", PATCH[n], puff=.14, z=.12, under=under, seam=.05, thread=WHITE, step=.09, thick=.015, piping=None, res=300)
    Piece(S.join(*[S.place(d, *at, size * 1.25) for d in DIGIT[n]]), FRAME, "felt", WHITE, puff=.07, under=p, z=-.01, edge=.04, res=340)


HANGS = {"clavL": (0, 0, 30), "armL": (0, 0, 55), "foreL": (0, 0, 10), "gripL": (0, 0, -80), "tipL": (0, 0, -70), "clavR": (0, 0, 0), "armR": (0, 0, 14), "foreR": (0, 0, -30), "legL": (0, 0, -26), "legR": (0, 0, -38), "shinL": (0, 0, -20), "shinR": (0, 0, -20), "head": (0, 0, 6), "tail0": (0, 90, 0)}

PIVOT = (.12, 1.10)


def hanging(deg, long): a = math.radians(deg); return PIVOT[0] + math.sin(a) * long, PIVOT[1] - math.cos(a) * long

ARC = [hanging(d, 1.54) for d in (-29, -15, 0, 14, 26)]
LANES = (-.60, 0, .60)


def big_swing(c):
    way(c, ARC, both_ends=True)
    for d in (-24, 0): c.sew(S.curve([hanging(d, .1), hanging(d, .7), hanging(d, 1.30)], 8), "#dff1fa", .11, .018, closed=False, fill=.6)
    leafy([hanging(24, -.05), hanging(25, .5), hanging(24, 1.0), hanging(22, 1.42)], c, [(*hanging(24.5, .55), -1.4, .28), (*hanging(24, 1.05), 1.9, .26), (*hanging(23, 1.28), -1.2, .28)])
    toy_posed("yaya", (-.02, .0), 1.12, HANGS, z=.55, tilt=-14)


FLIES = {"clavL": (0, 0, 18), "armL": (0, 0, 38), "foreL": (0, 0, 14), "clavR": (0, 0, -10), "armR": (0, 0, -14), "foreR": (0, 0, -16), "legL": (0, 0, 30), "legR": (0, 0, -52), "shinL": (0, 0, 14), "shinR": (0, 0, -24), "head": (0, 0, -8), "tail0": (0, 90, 0)}


def grab_and_fly(c):
    leafy([(-.80, 1.15), (-.74, .4), (-.84, -.3), (-.74, -.66)], c, [(-.79, .1, -1.5, .26), (-.83, -.32, -1.9, .26)])
    leafy([(.74, 1.15), (.82, .5), (.74, -.1), (.84, -.66)], c, [(.80, .72, 1.4, .28), (.76, -.05, 1.9, .28), (.79, -.38, -1.2, .16)])
    way(c, [(-.62, -.22), (-.32, -.52), (.06, -.60), (.40, -.44), (.58, -.16)])
    toy_posed("yaya", (.02, .04), 1.20, FLIES, z=.55, tilt=-12)


# His other arm stays close, so all three vines can be seen.
CLIMBS = {**HANGS, "clavL": (0, 0, 34), "armL": (0, 0, 60), "foreL": (0, 0, 14), "armR": (0, 0, 46), "foreR": (0, 0, 10), "legR": (0, 0, -10)}


def vine_rush(c):
    for i, x in enumerate(LANES): leafy([(x * .86, 1.15), (x * .98 + .02, .4), (x - .02, -.2), (x * 1.04, -.70)], c, [(x * .97, .50 - .2 * i, 1.5, .24), (x, -.24, -1.5, .24)][: 2 if i != 1 else 0])
    for k in (-1, 1): Piece(S.place(arrow(-.24, .24, .20), k * .52, -.42, .92, 0, flip=k < 0), FRAME, "felt", WHITE, puff=.12, under=c, z=.10, edge=.05, res=320)
    toy_posed("yaya", (-.15, .20), 1.0, CLIMBS, z=.55, tilt=-4)


SCENE = {1: big_swing, 2: grab_and_fly, 3: vine_rush}


def card(n): c = Piece(CARD, FRAME, "linen", CLOTH[n], puff=.12, seam=.10, thread=WHITE, step=.13, thick=.022, piping="#fbeecb", res=420, edge=.08); SCENE[n](c); number(n)


DRAWN = {
    1: [S.stroke([hanging(d, .0), hanging(d, 1.36)], .08) for d in (-24, 0, 24)] + [S.stroke(ARC, .07)],
    2: [S.stroke([(x, 1.15), (x * 1.06, .4), (x, -.66)], .10) for x in (-.76, .76)] + [S.stroke([(-.60, -.10), (0, .36), (.60, -.10)], .08)],
    3: [S.stroke([(x, 1.15), (x * 1.04, .3), (x, -.68)], .10) for x in LANES],
}


def unsewn(n):
    """Flat raw cloth with the drawing of the tailor. One side of the seam is done, the rest is open."""
    c = Piece(CARD, FRAME, "linen", "#cfc5aa", puff=.015, res=420, edge=.05)
    for s in DRAWN[n]: c.chalk(S.both(s, S.cut(S.grow(CARD, -.10), S.circle(-.62, .74, .40))), FRAME, color="#fffdf4", thick=.017, dash=.10)
    c.chalk(S.circle(-.62, .74, .34), FRAME, color="#fffdf4", thick=.02, dash=.10)
    c.chalk(S.join(*[S.place(d, -.62, .74, .46) for d in DIGIT[n]]), FRAME, color="#fffdf4", thick=.02, dash=.07)
    edge = even(contours(*sampled(S.grow(CARD, -.10)))[0], .02); done = edge[(edge[:, 0] > .2) | (edge[:, 1] < -.9)]; done = done[np.argsort(-np.arctan2(done[:, 1], done[:, 0] + .4))]; c.sew(done, CLOTH[n], .13, .026, closed=False)


def sampled(shape): xs, ys = np.linspace(-1.1, 1.1, 220), np.linspace(-1.2, 1.2, 240); return shape(*np.meshgrid(xs, ys)), xs, ys


def testing():
    """Three small cards on one patch: choose one of three."""
    b = cushion(CREAM, "#c79a63", "#dcb77f", .30)
    for n, (x, y, turn) in {1: (-.46, .10, .20), 3: (.46, .10, -.20), 2: (0, .20, 0)}.items():
        z = .16 if n == 2 else .04; p = Piece(S.place(S.box(0, 0, .60, .82, .12), x, y, 1, turn), FULL, "linen", CLOTH[n], puff=.08, under=b, z=z, seam=.055, thread=WHITE, step=.09, thick=.014, piping="#fbeecb", res=320, edge=.05)
        Piece(S.place(S.join(*DIGIT[n]), x, y, .62, turn), FULL, "felt", PATCH[n], puff=.06, under=p, z=0, edge=.035, res=340)


SIZE = (640, 710, 2.12)
ITEMS = {**{f"card-{n}": (*SIZE, (lambda n=n: card(n))) for n in (1, 2, 3)}, **{f"card-{n}-off": (*SIZE, (lambda n=n: unsewn(n))) for n in (1, 2, 3)}, "go-testing": (420, 420, R, testing)}

if __name__ == "__main__": main(ITEMS, {})
