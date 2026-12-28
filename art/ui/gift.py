"""The cover of everything that is still a secret: a present from the jungle.   python art/ui/gift.py <work folder> [name ...]"""
from pieces import *

WIDE = (-1.3, -1.3, 1.3, 1.3)
LIGHT, MIDDLE, DEEP, LINING = "#a9cf5c", "#83b750", "#4f8c43", "#fff0cc"


def nap(piece, color, count, long=.007, seed=0):
    """The short fibres of brushed cloth: soft at the edge, and still cloth, not grass."""
    pile(piece.ob, count, cloth("fibre", color), seed, long); st = piece.ob.particle_systems[0].settings; st.brownian_factor = st.factor_random = long * .5; st.radius_scale = .0026; return piece


def big_leaf(points, color, z, rib, veins=(), puff=.30, seed=0, hem=.09):
    """A stuffed leaf with a cream lining that shows at its edge. `rib`, `veins`: lines that are sewn through the stuffing."""
    shape = S.polygon(S.ring(points, 10)); nap(Piece(S.grow(shape, hem), WIDE, "felt", LINING, puff=.12, z=z - .03, res=300, edge=.08, seed=seed + 9), LINING, 9000)
    return nap(Piece(shape, WIDE, "plush", color, puff=puff, z=z, quilt=[S.curve(q, 8) for q in (rib, *veins)], thread="#f4f3cf", step=.13, thick=.026, res=380, edge=.10, seed=seed), color, 22000, seed=seed)


def yarn(points, thick=.040, turns=9, colors=("#d99a4e", "#f3d9a0")):
    """Two threads that are twisted around each other. Points: x, y, z."""
    L = S.curve(points, 16); n = len(L); t = np.gradient(L, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); side = np.cross(t, (0, 0, 1.)); up = np.cross(side, t); a = np.linspace(0, turns * math.tau, n)
    for k, c in enumerate(colors): w = a + k * math.pi; tube([L + thick * .62 * (np.cos(w)[:, None] * side + np.sin(w)[:, None] * up)], thick, cloth("thread", c), closed=False)


def flower(x, y, z, r=.2):
    for k in range(5): a = k * math.tau / 5 + .3; Piece(S.circle(x + math.cos(a) * r * .72, y + math.sin(a) * r * .72, r * .52), WIDE, "felt", "#ee7fa9", puff=.09, z=z, res=420, edge=.05)
    nap(Piece(S.circle(x, y, r * .46), WIDE, "plush", "#fff0cc", puff=.10, z=z + .08, res=420, edge=.05), "#fff0cc", 700)


def question(x, y, k, z, fat=1.0):
    """Fat, and sewn on by hand: the thread pulls small folds into the fleece."""
    P = lambda s: S.place(s, x, y, k); hook = S.stroke([(a, b, r * fat) for a, b, r in ((-.37, .32, .135), (-.27, .58, .14), (.0, .70, .145), (.29, .58, .15), (.35, .30, .15), (.18, .06, .145), (.02, -.12, .135), (.0, -.27, .13))]); dot = S.circle(.0, -.68, .175 * fat)
    Piece(S.grow(P(S.join(hook, dot)), .05), WIDE, "felt", "#fff6de", puff=.05, z=z - .02, res=400, edge=.05)
    for s in (hook, dot): nap(Piece(P(s), WIDE, "felt", "#ffc62e", puff=.36 * k, z=z + .02, seam=.055 * k, thread="#fff3d0", step=.125, thick=.021, pucker=1.9, res=480, edge=.11), "#ffc62e", 6000)


def tip(x, turn, color, z, long):
    """The end of a leaf above the knot."""
    s = S.place(leaf_shape(long, .20), x, .60, 1, turn); d = np.array((-math.sin(turn), math.cos(turn))); nap(Piece(S.grow(s, .05), WIDE, "felt", LINING, puff=.05, z=z - .02, res=380), LINING, 2500)
    nap(Piece(s, WIDE, "plush", color, puff=.14, z=z, res=380, edge=.06), color, 4000).sew(np.array([np.array((x, .60)) + d * q for q in (.18, long * .86)]), "#f4f3cf", .11, .020, closed=False)


def side(k):
    """One of the two outer leaves. `k`: -1 left, 1 right."""
    flip = lambda points: [(k * x, y) for x, y in points]
    tip(k * .125, -k * .95, LIGHT, .0, .62); tip(k * .06, -k * .43, MIDDLE, .09, .60)
    big_leaf(flip([(.08, .74), (.52, .54), (.98, .10), (1.04, -.42), (.72, -.90), (.10, -1.04), (-.20, -.60), (-.18, .20)]), LIGHT if k < 0 else MIDDLE, .10 + .06 * k, flip([(.12, .66), (.62, .28), (.82, -.25), (.62, -.84)]), puff=.34, seed=5 + k)


def front():
    tip(0, 0, DEEP, .18, .56)
    big_leaf([(0, .78), (-.28, .54), (-.62, .06), (-.68, -.44), (-.44, -.88), (0, -1.14), (.44, -.88), (.68, -.44), (.62, .06), (.28, .54)], DEEP, .42, [(0, .72), (0, .62), (0, .52)], puff=.40, seed=6)
    question(0, -.32, .86, .84, 1.2)


def knot():
    for dy in (-.045, .045): yarn([(-.27, .70 + dy, .30), (-.17, .665 + dy, .66), (0, .655 + dy, .78), (.17, .665 + dy, .66), (.27, .70 + dy, .30)], thick=.042, turns=5)
    flower(0, .69, .86, .185)


def present(): side(-1); side(1); front(); knot()


# The whole present, and its parts for the moment when it opens.
ITEMS = {"cover": (560, 560, 2.46, present), **{f"cover-{n}": (560, 560, 2.46, f) for n, f in (("left", lambda: side(-1)), ("right", lambda: side(1)), ("front", front), ("knot", knot))}}
if __name__ == "__main__": main(ITEMS, {})
