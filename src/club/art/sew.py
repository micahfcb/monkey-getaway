"""Sews the pieces that the Clubhouse, the Heroes and the Village share, with the cloth of art/ui.
    python src/club/art/sew.py <work folder> [name ...]        Blender 5 as a Python module: writes PNG files
    python src/club/art/finish.py <work folder> [name ...]     numpy and Pillow: makes the pictures of this folder

`seam` and `pill` are frames without a dye: only the shade of the stuffing, the thread, and the piping. The style sheet lays them over
any color, so one picture serves every panel, tile, and button. `weave` is the cloth between them, and it repeats without a break."""
import json, math, os, sys

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "art", "ui"))
import bpy
import numpy as np
import shapes as S
import cloth as K
from cloth import Piece, cloth, even, start
import pieces as P
from adventure import B, C, J, L, rays
from village import Quilt, star

WORK, ONLY = sys.argv[1], sys.argv[2:]
CREAM, GOLD, RED, PINK, TEAL, WOOD, DARK = "#fff1d5", "#ffc23d", "#dc3f38", "#f27a9d", "#169682", "#8d5230", "#4a2f20"
GRAY, THREAD, PIPING = "#b9b9b9", "#fff3d6", "#e3bd80"


def shot(name):
    bpy.context.scene.render.filepath = os.path.join(WORK, name + ".png"); bpy.ops.render.render(write_still=True); print("shot", name, flush=True)


# ------------------------------------------------------------ frames without a dye

def glow(color):
    m = bpy.data.materials.new("glow"); m.use_nodes = True; t = m.node_tree; e = t.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (*color, 1); t.links.new(e.outputs[0], t.nodes["Material Output"].inputs[0]); return m


def frame(name, w, h, r, unit, seam, step, inset, pad=.15, tall=True):
    """`inset`: from the edge of the cloth to where the straight, repeated part begins. It is moved until that part holds whole stitches."""
    W, H = round((w + 2 * pad) * unit), round((h + 2 * pad) * unit); start(W, H, W / unit, samples=48)
    plain = K._made[("linen", GRAY, 1.0)] = bpy.data.materials.new("plain"); plain.use_nodes = True; I = plain.node_tree.nodes["Principled BSDF"].inputs
    I["Base Color"].default_value, I["Roughness"].default_value, I["Specular IOR Level"].default_value, I["Sheen Weight"].default_value = K.hexa(GRAY), .9, .2, .3  # the weave comes from its own tile
    p = Piece(S.box(0, 0, w, h, r), (-w / 2, -h / 2, w / 2, h / 2), "linen", GRAY, puff=.13, seam=seam, thread=THREAD, step=step, thick=.024, pucker=.75, piping=PIPING, res=420, edge=.09)
    line = p.seams[0]; one = np.hypot(*(np.roll(line, -1, 0) - line).T).sum() / len(even(line, step))
    n = math.floor((w - 2 * inset) / one); inset = (w - n * one) / 2
    shot(name + "-light")
    # The same again, but the thread and the piping shine: that tells them from the cloth.
    bright, dark = glow((1, 1, 1)), glow((0, 0, 0)); base = cloth("linen", GRAY)
    for o in bpy.context.scene.objects:
        if o.type == "MESH": o.data.materials[0] = dark if o.data.materials[0] == base else bright
    bpy.context.scene.cycles.samples = 16; shot(name + "-mask")
    with open(os.path.join(WORK, name + ".json"), "w") as f: json.dump(dict(w=w, h=h, r=r, unit=unit, seam=seam, one=one, n=n, inset=inset, pad=pad, tall=tall), f)


# ------------------------------------------------------------ signs

def lock(a):
    whole = J(B(0, -.30, 1.32, 1.02, .26), L([(-.38, .0), (-.38, .42), (0, .80), (.38, .42), (.38, .0)], .25)); P.backing(whole, (-1, -1, 1, 1))
    a(L([(-.38, .0), (-.38, .42), (0, .80), (.38, .42), (.38, .0)], .25), "#8b98b4", "satin")
    a(B(0, -.30, 1.32, 1.02, .26), GOLD, "linen", puff=.16, thread=CREAM, seam=.11)
    a(J(C(0, -.20, .15), L([(0, -.26), (0, -.50)], .13)), DARK)


P.SIGNS["plus"] = [J(L([(-.40, 0), (.40, 0)], .25), L([(0, -.40), (0, .40)], .25), soft=.03)]
P.SIGNS["minus"] = [L([(-.40, 0), (.40, 0)], .25)]
def patch(name, color, piping): return lambda a: P.sign(P.cushion(color, CREAM, piping), name, CREAM, 1.12)


def one_star(a): a(star(0, -.05, .92), GOLD, "linen", puff=.26, thread=CREAM, seam=.12)


def moon(a):
    b = a(C(0, 0, .96), "#ffd98a", "felt", puff=.34, thread="#d99a4e", seam=.12)
    for x in P.LIDS: Piece(S.place(x, 0, .04, 1.5), (-1, -1, 1, 1), "felt", DARK, puff=.03, under=b, z=-.005, edge=.02)
    Piece(L([(-.20, -.24), (0, -.35), (.20, -.24)], .07), (-1, -1, 1, 1), "felt", DARK, puff=.03, under=b, z=-.005, edge=.02)
    for d in (-1, 1): Piece(C(d * .50, -.20, .13, .09), (-1, -1, 1, 1), "felt", "#f7ab8a", puff=.02, under=b, z=-.02, edge=.03)


def stand(a):
    a(C(0, -.135, 1.06, .315), "#c2592c", "linen", puff=.14, thread="#ffcf83", seam=.06)
    a.__self__.z += .16  # clear of the stuffing below
    a(C(0, .0, 1.06, .315), GOLD, "linen", puff=.16, thread=CREAM, seam=.07)


# ------------------------------------------------------------ rooms

def islands(a):
    a(C(0, -.52, 1.04, .46), "#2f9fd0", "satin", thread="#cdf4ff")
    a(C(.02, -.40, .74, .27), "#f3cf8b", "linen", thread=CREAM)
    a(L([(-.16, -.38, .10), (-.08, .0, .085), (.10, .40, .07)], ), WOOD, "wood")
    leaf = S.polygon(S.ring([(0, 0), (.15, .24), (.12, .50), (0, .74), (-.12, .50), (-.15, .24)], 8))
    for t, c in ((1.95, "#3f8a45"), (-1.95, "#3f8a45"), (1.15, "#63a83c"), (-1.15, "#63a83c"), (.15, "#8cc63f")): a(S.place(leaf, .10, .38, turn=t), c, thread="#d8ee9a", seam=.05)
    a(J(C(.0, .33, .095), C(.20, .32, .095)), "#7a4526", "bead")
    a(L([(.52, -.36), (.52, .20)], .07), WOOD, "wood")
    a(S.polygon([(.55, .20), (.55, -.10), (.90, .05)], .035), PINK, thread=CREAM, seam=.045)


def on(under, shape, color, lift=.0, **o):
    """Sewn onto a stuffed piece, and it follows its form."""
    return Piece(shape, (-1.1, -1.1, 1.1, 1.1), o.pop("kind", "felt"), color, under=under, z=lift - .012, puff=o.pop("puff", .03), edge=.03, res=200, step=.10, thick=.015, pucker=.4, **o)


def playroom(a):
    ball = C(-.30, -.30, .66); b = a(ball, CREAM, "linen", puff=.30)
    for k, c in enumerate((RED, "#2f8fd0", GOLD)):
        t = k * math.tau / 3 + .5; w = [(math.cos(t + q) * r - .30, math.sin(t + q) * r - .30) for q, r in ((-.52, 1.2), (0, 1.6), (.52, 1.2))]
        on(b, S.both(S.grow(ball, -.035), S.polygon([(-.30, -.30), *w])), c, thread=CREAM, seam=.06)
    on(b, C(-.30, -.30, .15), CREAM, .03, puff=.05)
    b = a(S.place(B(0, 0, .80, .80, .14), .52, -.50, turn=.16), "#8f5bc4", puff=.16, thread=CREAM, seam=.08)
    on(b, S.place(star(0, 0, .24), .52, -.50, turn=.16), GOLD, puff=.06)
    a(S.place(star(0, 0, .46), .34, .48, turn=-.2), GOLD, "linen", puff=.2, thread=CREAM, seam=.08)


def racer(a):
    a(L([(.62, -.30), (.74, .86)], .075), WOOD, "wood")
    f = a(S.place(B(0, 0, .80, .56, .06), .33, .60, turn=.10), CREAM, puff=.04)
    on(f, J(*(S.place(B((i - 1.5) * .17, (j - 1) * .155, .165, .15, .015), .33, .60, turn=.10) for i in range(4) for j in range(3) if (i + j) % 2)), DARK)
    a(J(L([(-.80, -.34), (-.80, .04)], .10), L([(-1.0, .06), (-.62, .10)], .13)), GOLD)
    car = a(J(B(0, -.40, 1.96, .46, .20), S.polygon([(-.52, -.22), (-.28, .16), (.28, .16), (.50, -.22)], .08), soft=.08), RED, "felt", puff=.17, thread=CREAM, seam=.075)
    on(car, S.polygon([(-.28, -.14), (-.17, .08), (.17, .08), (.28, -.14)], .04), "#8fd6ee", .02, kind="satin", puff=.05, thread=CREAM, seam=.045)
    for x in (-.56, .56): w = a(C(x, -.62, .33), "#3c3535", puff=.16, thread="#a79c90", seam=.07); on(w, C(x, -.62, .15), GOLD, puff=.06)
    n = a(C(0, -.42, .18), CREAM, puff=.12); on(n, L([(.0, -.33), (.0, -.51)], .07), DARK)


def book(a):
    a(B(0, -.10, 2.02, 1.44, .14), "#b9483f", "linen", puff=.08, thread=GOLD, seam=.055)
    for d in (-1, 1): a(S.place(B(0, 0, .92, 1.24, .10), d * .47, -.04, turn=-d * .02), CREAM, "linen", puff=.15, thread="#d3a566", seam=.075)
    a(L([(0, .56), (0, -.64)], .055), "#c79a63")
    a(rays(5, -.46, .24, .12, .10), PINK, thread=CREAM, seam=.04); a(C(-.46, .24, .09), GOLD)
    a(S.place(star(0, 0, .23), -.46, -.32, turn=.2), GOLD, thread=CREAM, seam=.045)
    P.banana((.46, .20), .30, .62, z=1.1)
    a(P.HEART and S.place(P.HEART, .46, -.30, .27), RED, "plush", thread=CREAM, seam=.045)
    a(S.polygon([(.12, .70), (.26, .70), (.26, .28), (.19, .36), (.12, .28)], .012), TEAL, "satin")


THINGS = {"lock": (lock, 160), "check": (patch("check", "#2f9b6c", "#bfe3a6"), 160), "plus": (patch("plus", "#1d8f7c", "#a9e0c4"), 160), "minus": (patch("minus", "#c9563c", "#f6c49a"), 160),
          "star": (one_star, 160), "moon": (moon, 208), "islands": (islands, 304), "playroom": (playroom, 304), "race": (racer, 304), "book": (book, 304), "stand": (stand, 480)}
wanted = lambda n: not ONLY or n in ONLY
os.makedirs(WORK, exist_ok=True)
if wanted("seam"): frame("seam", 2.0, 2.0, .34, 160, .115, .15, .50)
if wanted("pill"): frame("pill", 2.4, 1.0, .495, 160, .115, .15, .60, tall=False)
for n, (draw, px) in THINGS.items():
    if not wanted(n): continue
    start(px * 2, px * (46 if n == "stand" else 100) // 50, 2.4, samples=40); draw(Quilt().add); shot(n)
