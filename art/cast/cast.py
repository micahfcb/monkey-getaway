"""Makes the cast. Usage: python art/cast/cast.py <name> <folder for pictures> [quick]
Names: yaya, tiny, long, heavy, bouncy, queen, beaver, loop, poop, soccer. `quick` leaves out the files and draws small pictures."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from plush import noise      # before numpy: it sets the number of threads
import numpy as np
from monkey import A, Monkey, grown
from queen import Queen
from beaver import Beaver
from loop import Loop
from poop import Poop
from soccer import SoccerBall

FACES = dict(body=720, head=370, hand=90, foot=64)
CAST = {
    "yaya": lambda: Monkey("yaya"),
    # Small and round, all head and ears.
    "tiny": lambda: Monkey("tiny", **grown(body=(.80, .62, .82), head=(.86, .84, .86), leg=.62, limb=.74, arm=.66, ear=1.55, fur="#a98262", dark="#836046", tan="#d3b896", thread="#c4a487", eye="#5a3a1e", faces=FACES, seed=3)),
    # Slim, with arms that nearly reach the ground.
    "long": lambda: Monkey("long", **grown(body=(.80, 1.12, .80), head=(.86, .96, .88), leg=1.10, limb=.80, legs=.78, arm=1.60, hand=1.16, foot=1.05, ear=.86, fur="#8b7d72", dark="#665a52", tan="#c8b8a6", thread="#a3978c", eye="#40352a", faces=FACES, seed=5)),
    # Wide, with a small head between his shoulders, and big fists.
    "heavy": lambda: Monkey("heavy", **grown(body=(1.46, 1.12, 1.34), head=(1.08, .94, 1.02), leg=.92, limb=1.36, legs=1.30, arm=1.16, hand=1.86, foot=1.46, ear=.78, apart=.03, fur="#5f4335", dark="#432e25", tan="#c39c7c", pad="#b17c64", thread="#73574a", eye="#2e1a10", faces=FACES, panel=.074, seed=7)),
    # A ball of a belly on short legs.
    "bouncy": lambda: Monkey("bouncy", **{**(g := grown(body=(1.28, .98, 1.30), head=(.95, .92, .95), leg=.80, limb=.95, legs=1.0, arm=.84, ear=.95, apart=.02, fur="#b36f47", dark="#8c5031", tan="#d9b88c", pad="#dd9a7a", thread="#d8a074", eye="#5a2c12", faces=FACES, panel=.074, seed=9)), "tummy": (g["tummy"][0] + A(0, .012, .022), g["tummy"][1] * 1.16)}),
    "queen": lambda: Queen("queen", **grown(body=(.94, 1.0, .94), head=(.98, .98, .98), leg=1.0, limb=.90, arm=1.0, ear=.95, fur="#d06f97", dark="#bd5a86", tan="#e2c078", pad="#eea898", cheek="#ee8896", thread="#eeb8cc", eye="#4a2440", faces=dict(body=360, head=270, hand=60, foot=48), ear_n=10, seed=11)),
    "beaver": Beaver,
    "loop": Loop,
    "poop": Poop,
    "soccer": SoccerBall,
}


def uneven(p):
    """No sewn toy has two equal sides."""
    return p + np.stack([noise(p, 3.1, 31), noise(p, 2.7, 32), noise(p, 3.3, 33)], 1) * [.006, .004, .005]


if __name__ == "__main__":
    name, out, quick = sys.argv[1], sys.argv[2], "quick" in sys.argv; toy = CAST[name]().toy; toy.layout(); toy.bake(1 if quick else 2)
    if not quick or "files" in sys.argv: toy.write(uneven)
    if "nopic" in sys.argv: sys.exit()
    toy.pose({k: .02 for k in ("mouth", "swirlL", "swirlR", "tongue") if k in [b[0] for b in toy.bones]}); views = [(0, 5), (90, 5), (180, 12), (-145, 18)]; high = float(max(p.mesh.v[:, 1].max() for p in toy.parts)); look = dict(warp=uneven, size=420 if quick else 640, span=max(1.25, high * 1.15), target=(0, high * .47, 0))
    toy.picture(f"{out}/{name}-gray.png", views, clay=True, **look); toy.picture(f"{out}/{name}-color.png", views, **look)
