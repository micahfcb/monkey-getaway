"""The lettering: every letter is its own stuffed toy on a cord, so it can swing. "Monkey" is made of the monkey: the o is his face, the y ends in his tail.
python art/ui/title.py <work folder> [name ...]     then pack.py"""
import math
import numpy as np
import shapes as S
from cloth import *
from pieces import backing, main
from toy import toy_head, toy_shape

FUR = "#8f5b38"

W = .172  # half the width of a stroke. The small letters are 1 high
s = lambda *p, w=W: S.stroke([(*q, w) if len(q) == 2 else q for q in p])
bar = lambda *p, w=W: S.stroke([(*q, w) if len(q) == 2 else q for q in p], smooth=False)


def bow(cx, cy, rx, ry, a, b, w=W, n=16):
    t = np.radians(np.linspace(a, b, n)); return S.stroke(np.column_stack([cx + np.cos(t) * rx, cy + np.sin(t) * ry, np.full(n, w)]))


# Origin: the left foot of the letter. Then its width, and where the cord holds it.
LETTERS = {
    "M": (S.join(bar((.18, .18), (.24, 1.32)), bar((.24, 1.32), (.80, .52)), bar((.80, .52), (1.36, 1.32)), bar((1.36, 1.32), (1.42, .18)), soft=.05), 1.6, .80, 1.05),
    "n": (S.join(bar((.18, .18), (.18, .84)), s((.18, .56), (.34, .80), (.62, .82), (.80, .60), (.82, .18)), soft=.05), 1.0, .50, 1.0),
    "k": (S.join(bar((.18, .18), (.18, 1.36)), bar((.20, .46), (.76, .88)), bar((.40, .60), (.80, .18)), soft=.05), .98, .18, 1.5),
    "e": (S.join(bow(.55, .52, .40, .40, 0, 312, w=.135), bar((.20, .50), (.94, .50), w=.105), soft=.02), 1.10, .55, 1.0),
    "y": (S.join(s((.18, .84), (.28, .52), (.50, .30)), s((.88, .84), (.72, .42), (.50, -.04), (.20, -.34), (-.24, -.40), (-.60, -.22), (-.64, .02, .15), (-.44, .10, .11)), soft=.05), 1.06, .18, 1.0),
    "G": (S.join(bow(.74, .75, .56, .57, 44, 338), bar((.80, .66), (1.27, .66)), bar((1.27, .64), (1.27, .34)), soft=.04), 1.46, .74, 1.5),
    "t": (S.join(s((.36, 1.22), (.36, .60), (.40, .28), (.72, .20)), bar((.14, .84), (.68, .84), w=.16), soft=.04), .84, .36, 1.4),
    "a": (S.join(bow(.50, .50, .32, .33, 0, 360), bar((.84, .84), (.84, .18)), soft=.04), 1.04, .84, 1.0),
    "w": (S.join(bar((.18, .84), (.42, .18)), bar((.42, .18), (.70, .76)), bar((.70, .76), (.98, .18)), bar((.98, .18), (1.22, .84)), soft=.05), 1.40, .18, 1.0),
    "u": (S.join(s((.18, .84), (.18, .42), (.50, .18), (.82, .42)), bar((.84, .84), (.84, .18)), soft=.04), 1.02, .84, 1.0),
}
LETTERS["y2"] = (S.join(s((.18, .84), (.28, .52), (.50, .30)), s((.88, .84), (.72, .42), (.50, -.04), (.28, -.34), (.06, -.42)), soft=.05), 1.06, .18, 1.0)
FOOT = .45  # all letters stand on one line, and their cords have the length that this needs


def letter(name, coat):
    """The picture is 2.6 wide and 2.9 high. The cord ends in the middle of its upper edge."""
    shape, wide, hook, high = LETTERS["e" if name == "o" else name]; x = -hook; y = FOOT
    if name == "o": x = -.52
    tube([np.column_stack([.012 * np.sin(np.linspace(0, 9, 30)), np.linspace(high + y - .12, 2.65, 30), np.full(30, .16)])], .042, cloth("felt", MOSS), closed=False)
    if name == "o":
        at = (0, y + .52); backing(toy_shape("yaya", at, 1.62, ("head", "ear", "tuft")), (-1.1, y - .4, 1.1, y + 1.4)); toy_head("yaya", at, 1.62, z=.3); return
    frame = (x - .9, y - .75, x + wide + .2, y + 1.62); put = S.place(shape, x, y)
    if coat == "plush":
        backing(put, frame)
        Piece(put, frame, "plush", FUR, puff=.30, fuzz=90000, seed=ord(name[0]), res=330, edge=.14)
    else:
        Piece(put, frame, "linen", SUN, puff=.36, seam=.085, thread=WHITE, step=.13, thick=.022, piping="#fbe6b0", seed=ord(name[0]), res=330, edge=.14)
    Piece(S.circle(0, high + y - .10, .075), (-.1, high + y - .2, .1, high + y), "bead", "#7c4f30", puff=.05, z=.30, res=70)


def leaf(at, turn, size, color, z=.1, seed=0):
    sh = S.place(S.polygon(S.ring([(0, 0), (.20, .22), (.24, .52), (0, 1), (-.24, .52), (-.20, .22)], 8)), *at, size, turn); r = size * 1.1; p = Piece(sh, (at[0] - r, at[1] - r, at[0] + r, at[1] + r), "felt", color, puff=.07 * size, z=z, res=130, edge=.05, seed=seed)
    d = np.array((-math.sin(turn), math.cos(turn))) * size; p.sew(np.array([np.array(at) + d * k for k in (.08, .82)]), "#dbe9b4", .10, .014, closed=False)


def vine(n=9, bloom=True):
    """A garland that hangs a little. 10 wide."""
    x = np.linspace(-5.3, 5.3, 160); f = lambda x: .42 * (x / 5) ** 2 - .16 + .03 * np.cos(x * 2.3); P = np.column_stack([x, f(x), .10 + .03 * np.sin(x * 5)]); tw = np.column_stack([x, f(x) + .062 * np.sin(x * 6.5), .10 + .075 * np.cos(x * 6.5)])
    tube([P], .075, cloth("felt", MOSS), closed=False); tube([tw], .046, cloth("felt", "#6f9c48"), closed=False); rnd = np.random.default_rng(7)
    for i, a in enumerate(np.linspace(-4.7, 4.7, n * 2)):
        up = i % 2 == 0; leaf((a, f(a) + (.03 if up else -.03)), (-.6 if up else math.pi + .5) + rnd.uniform(-.5, .5), rnd.uniform(.44, .62), (LEAF, "#93bd5f", MOSS)[i % 3], z=.12 + .03 * (i % 3), seed=i)
    if bloom:
        for a, c in ((-3.6, "#ee7fa9"), (.4, "#f6c33c"), (3.3, "#ee7fa9")):
            for k in range(5): t = k * math.tau / 5; Piece(S.circle(a + math.cos(t) * .15, f(a) + math.sin(t) * .15, .125), (a - .4, f(a) - .4, a + .4, f(a) + .4), "felt", c, puff=.06, z=.26, res=90, edge=.05)
            Piece(S.circle(a, f(a), .09), (a - .2, f(a) - .2, a + .2, f(a) + .2), "plush", "#f6c33c" if c != "#f6c33c" else "#fff3d8", puff=.08, z=.36, res=70, edge=.05)


SIZE = (390, 435, 2.6)
ITEMS = {**{f"title-{n}": (*SIZE, lambda n=n: letter(n, "plush")) for n in ("M", "o", "n", "k", "e", "y")}, **{f"title-{n}2": (*SIZE, lambda n=n: letter({"y": "y2"}.get(n, n), "linen")) for n in ("G", "e", "t", "a", "w", "y")}, "vine": (1600, 260, 10, vine), "cord": (40, 500, .24, lambda: tube([np.column_stack([.012 * np.sin(np.linspace(0, 18, 60)), np.linspace(-1.6, 1.6, 60), np.full(60, .16)])], .046, cloth("felt", MOSS), closed=False))}
CENTER = {**{n: (0, 1.15) for n in ITEMS if n.startswith("title")}, "vine": (0, .06)}
if __name__ == "__main__": main(ITEMS, CENTER)
