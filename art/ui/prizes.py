"""The three prizes under a place, and the hoop that ends the map as long as more places are being sewn.   python art/ui/prizes.py <work folder> [name ...]"""
from map import Hoop
from rush import *

# He got through: the flag at the end of the way.
FLAG = S.polygon([(-.16, .66), (-.16, -.06), (.68, .30)], .05)
POLE = S.stroke([(-.24, .70), (-.24, -.50)], .10, smooth=False)
HILL = S.both(S.circle(.06, -.98, .95, .56), S.circle(0, 0, .90))
FRIENDS = [("tiny", (-.24, .26), .92), ("yaya", (.14, -.20), 1.16)]
COLOR = {"through": "#8fcbe8", "friends": "#9fd0e6", "queens": "#c9b6e6"}
small = lambda s: S.place(s, 0, -.08, .76)


def drawing(name):
    if name == "through": return [S.cut(HILL, S.grow(POLE, .05)), POLE, FLAG]
    if name == "queens": return [S.cut(small(ROUND), S.grow(small(CROWN), .02)), small(CROWN)]
    back, front = (outline(*x) for x in FRIENDS); whole = S.join(*(S.grow(f, .05) for f in front)); return [*(S.cut(b, whole) for b in back), *front]


def flag(z=.0, put=lambda s: s, k=1.0, at=(0, 0), under=None):
    """The flag that also stands on the way, on its pole."""
    x, y = at; tube([np.array([(x - .24 * k, y + h * k, z + .04) for h in np.linspace(-.62, .70, 12)])], .06 * k, cloth("wood", "#8a5a36"), closed=False); bead(x - .24 * k, y + .74 * k, .11 * k, "#ffcb35", z + .02)
    Piece(put(FLAG), FULL, "felt", "#ec5a3c", puff=.20 * k, z=z + .06, seam=.085 * k, thread="#ffe6bd", step=.12 * k, thick=.020 * k, res=320, piping="#b83a22")


def flag_on(): backing(S.join(FLAG, S.grow(POLE, -.02), S.circle(-.24, .74, .13)), FULL); flag(.10)


def flag_off():
    """Not there yet: raw cloth, and the chalk lines of the tailor."""
    whole = S.join(FLAG, POLE); b = Piece(S.grow(whole, .10), FULL, "linen", "#a39a86", puff=.02, res=300, edge=.05)
    for s in (POLE, FLAG): b.chalk(s, FULL, thick=.030, dash=.12)


def go_flag():
    """On from the flag: the same gold button as "play", with the flag on it."""
    cushion(SUN, WHITE, "#fbe3a6", .5); big = lambda s: S.place(s, -.20, -.06, 1.10); flag(.56, big, 1.10, (-.20, -.06))


def prize(name, on):
    """Not won yet: raw linen, and the chalk lines of the tailor."""
    b = badge(COLOR[name], on)
    if not on: [b.chalk(s, FULL, thick=.027, dash=.10) for s in drawing(name)]
    elif name == "friends": [toy_head(*x, z=.2 + .3 * i) for i, x in enumerate(FRIENDS)]
    elif name == "queens": toy_head("queen", (0, -.19), 1.32, z=.24, parts=FACE); gold(.50, small, .76)
    else:
        Piece(HILL, FULL, "felt", "#86bb55", puff=.12, under=b, seam=.07, thread="#e6f0c4", step=.10, thick=.014, res=300)
        tube([np.array([(-.24, y, .24) for y in np.linspace(-.50, .70, 12)])], .055, cloth("wood", "#8a5a36"), closed=False); bead(-.24, .74, .105, "#ffcb35", .22)
        Piece(FLAG, FULL, "felt", "#ec5a3c", puff=.22, z=.26, seam=.085, thread="#ffe6bd", step=.12, thick=.020, res=320, piping="#b83a22")


def being_sewn():
    """The end of the map for now: the left half of the picture is finished, the right half is still chalk, and the needle waits in the cloth."""
    h = Hoop("#f3e6c8"); left = S.polygon([(-1, 1), (.10, 1), (.22, .5), (.02, 0), (.14, -.5), (.0, -1), (-1, -1)], .02); part = lambda s: S.both(s, left)
    hills = [S.circle(-.55, -.62, .80, .62), S.circle(.55, -.66, .85, .60)]; tree = S.circle(.46, .30, .27, .25)
    for s in (S.cut(hills[1], S.grow(left, .04)), tree): h.cloth.chalk(S.both(s, IN_CLOTH), FULL, thick=.026, dash=.11, color="#a98a5e")
    h.add(part(S.box(0, 0, 2, 2, .02)), "#a9d8ee", "linen", puff=.03, thread="#ffffff"); h.sun(-.13, .50, .13); h.add(part(hills[1]), "#7fb455", thread="#d3e8a6"); h.add(part(hills[0]), "#9cc76a", thread="#e6f0c4"); h.tree(-.50, -.20, .95, "#5d9444")
    # The thread comes out of the last stitch, makes a loose bow, and goes through the eye of the needle.
    a, b = np.array((.30, -.62)), np.array((.86, .52)); n = 40; t = np.linspace(0, 1, n)[:, None]; tube([np.column_stack([b + (a - b) * t, .52 + .10 * np.sin(t[:, 0] * math.pi)])], np.interp(t[:, 0], [0, .06, .75, 1], [.034, .046, .038, .006]), steel(), closed=False, sides=16)
    tube([np.array(S.curve([(.10, -.28, .30), (.26, .02, .50), (.10, .42, .56), (.42, .66, .60), (.70, .74, .64), (.86, .60, .66), (.81, .43, .62)], 14))], .026, cloth("thread", ORANGE), closed=False)


IN_CLOTH = S.circle(0, 0, .82)
ITEMS = {**{f"goal-{n}{'' if on else '-off'}": (330, 330, 2.25, lambda n=n, on=on: prize(n, on)) for n in COLOR for on in (True, False)}, "sewn": (540, 540, 2.25, being_sewn),
         "flag-on": (330, 330, 2.1, flag_on), "flag-off": (330, 330, 2.1, flag_off), "go-flag": (520, 520, R, go_flag)}
if __name__ == "__main__": main(ITEMS, {"sewn": (0, .06), "flag-on": (.2, .06), "flag-off": (.2, .06)})
