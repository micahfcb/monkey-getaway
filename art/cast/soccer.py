"""The soccer ball of the oceans: a big stuffed ball, sewn from twelve dark and twenty light pieces, who thinks that all the stands have come for him.

The seams follow from the form alone: each point belongs to the piece whose middle is nearest, and the thread draws the form in between two pieces.
He is made at about a quarter of his size in the game, so his stitches are as long as a hand. He wears a sweatband under a curl of wool, mittens, and boots."""
import math
from monkey import A, Print, cap, eyes, line2, stitch, stuffing, nap
from plush import Toy, rgb, mix, unit, noise, smoothstep, FLIP
import numpy as np
from geo import Geo, spline, sweep, join
from field import egg, roll, weld, turn, onto
from queen import Felt, one, FELT
from loop import INK as NIGHTBLUE

R, C = .345, A(0, .475, 0)
WHITE, DARK, CORAL, SUN, CREAM, NIGHT, TEAL = (rgb(x) for x in ("#fbf4e4", "#34306e", "#f2603f", "#ffc42e", "#fff6e0", "#1c1440", "#1fa79c"))
DOWN = -8      # his face looks a little down, because everybody hangs lower than he bounces


def pieces():
    """Middles of the twelve small and the twenty big pieces, each over the distance of its flat side from the middle of a ball. One big piece is his face, and a dark one sits above it."""
    g = (1 + 5 ** .5) / 2; five = np.array([A(0, a, b * g) for a in (1, -1) for b in (1, -1)] + [A(a, b * g, 0) for a in (1, -1) for b in (1, -1)] + [A(b * g, 0, a) for a in (1, -1) for b in (1, -1)]); five /= np.linalg.norm(five[0])
    six = [a + b + c for i, a in enumerate(five) for j, b in enumerate(five[:i]) for c in five[:j] if min(a @ b, b @ c, a @ c) > .4]; six = unit(np.array(six))
    z = six[0]; near = five[np.argmax(five @ z)]; y = unit(near - z * (near @ z)); F = np.stack([np.cross(y, z), y, z], 1); return five @ F / .9393, six @ F / .9150

FIVE, SIX = pieces(); ALL = np.concatenate([FIVE, SIX]) @ turn(rx=-DOWN).T


def seam_at(p):
    """Distance to the nearest seam, the place along it, and is this piece a dark one?"""
    u = unit(p - C); k = u @ ALL.T; o = np.argsort(-k, axis=1)[:, :2]; i = np.arange(len(p)); a, b = ALL[o[:, 0]], ALL[o[:, 1]]; e = a - b
    d = (k[i, o[:, 0]] - k[i, o[:, 1]]) / np.linalg.norm(e, axis=1) * R; low = np.minimum(o[:, 0], o[:, 1]); high = np.maximum(o[:, 0], o[:, 1]); return d, ((p - C) * unit(np.cross(ALL[low], ALL[high]))).sum(1), o[:, 0] < 12


def round_(p):
    d, _, dark = seam_at(p); return np.linalg.norm(p - C, axis=1) - R + .016 * np.exp(-(d / .022) ** 2) - .010 * smoothstep(.0, .07, d)


GRIN = [(-.128, .418), (-.108, .384), (-.064, .357), (0, .346), (.064, .357), (.108, .384), (.128, .418)]
front = lambda p: smoothstep(.10, .16, p[:, 2])
class Leather:
    grin = staticmethod(line2(spline(GRIN, 40)))
    def height(s, p):
        d, a, _ = seam_at(p); e = s.grin(p[:, 0], p[:, 1])[0]
        h = stuffing(p) * 1.1 + nap(p) * .0006 - .0050 * np.exp(-(d / .0065) ** 2) + .0026 * stitch(d - .013, a, .034, .0078, .0110) + .0014 * np.sin(a * 130 + 3 * noise(p, 14, 4)) * np.exp(-((d - .030) / .018) ** 2)
        return h - .0060 * front(p) * np.exp(-(e / .0085) ** 2)
    def color(s, p):
        d, a, dark = seam_at(p); c = np.where(dark[:, None], DARK, WHITE) * (1 + .05 * nap(p) + .045 * noise(p, 20, 6) + .035 * noise(p, 5, 11))[:, None]
        rose = np.hypot(np.abs(p[:, 0]) - .176, (p[:, 1] - .432) * 1.1); c = mix(c, rgb("#ff8f86"), .75 * np.exp(-(rose / .036) ** 2) * front(p) * ~dark)
        c = c * (1 - .34 * np.exp(-(d / .0065) ** 2) - .10 * np.exp(-(d / .024) ** 2))[:, None]; c = mix(c, np.where(dark[:, None], CREAM * .96, rgb("#7f78b4")), .9 * smoothstep(.35, .6, stitch(d - .013, a, .034, .0078, .0110)))
        return mix(c, NIGHT, (1 - smoothstep(.0052, .0080, s.grin(p[:, 0], p[:, 1])[0])) * front(p) * .95), np.full(len(p), .16)


class SoccerBall:
    def __init__(s):
        t = s.toy = Toy("soccer"); t.middle = C; t.bone("ball", C); s.body(); s.face(); s.band(); s.curl(); s.arms(); s.boots(); s.stars()

    def body(s):
        s.toy.add("body", round_, Leather(), one("ball"), 1500, mirror="half", dens=1.12, step=.013, box=(C - A(.03, .40, .40), C + A(.40, .40, .40)), label=lambda p, n: (p[:, 2] < 0) * 2 + (p[:, 1] < C[1]))

    def face(s):
        t = s.toy; r = .086; f = round_; top = onto(f, A(.093, .560, 0)[None], (0, 0, -1), 1.0)[0]; n = unit(A(.12, -.10, 1)); at = top + n * (.036 - r)
        eyes(t, at, n, r, rgb("#1f7d8c"), DARK * 1.25, NIGHT, bone="ball", over=1.10)
        for k, T in ((np.ones(3), "L"), (FLIP, "R")):
            c, z = at * k, n * k; x = unit(np.cross([0, 1., 0], z)); F = np.stack([x, np.cross(z, x), z], 1); t.bone("swirl" + T, c, "ball")
            def swirl(p, c=c, F=F): u = unit((p - c) @ F); a = np.arccos(np.clip(u[:, 2], -1, 1)); w = np.sin(np.arctan2(u[:, 1], u[:, 0]) + a * 11.5); return mix(np.broadcast_to(rgb("#fffaf0"), p.shape), DARK, smoothstep(-.12, .12, w - .05)), np.full(len(p), .7)
            t.add("swirl" + T, egg(c, r * 1.05), Print(swirl), one("swirl" + T), geo=cap(c, r * 1.05, 62, 3, 14, F), dens=1.5, own=False, flags=(0, 0, .15, 0))
        # Thick brows: his mood must be read from sixteen metres away.
        flat = A(.030, .095, .165)[:, None] * [1, 0, 0] + A(.655, .682, .652)[:, None] * [0, 1, 0]; b = onto(f, flat, (0, 0, -1), 1.0) + A(0, 0, .034); L = spline(b, 12); W = .0205 * np.sin(np.linspace(.5, math.pi - .5, 12)) ** .5; t.pair("brow", b[1], "ball")
        t.add("brow", None, Felt(lambda p: np.broadcast_to(NIGHTBLUE, p.shape)), one("browL"), geo=sweep(L[[0, 2, 6, 9, 11]], W[[0, 2, 6, 9, 11]] * A(.6, 1, 1.15, 1, .5), 6, up=(0, 1, 0)), mirror=True, own=False)
        # The open mouth waits inside him: teeth above, tongue below.
        m = onto(f, A(0, .372, 0)[None], (0, 0, -1), 1.0)[0]; t.bone("mouth", m, "ball"); g = cap(np.zeros(3), 1, 90, 4, 20, np.eye(3)); u = g.v[:, :2]; v = onto(f, np.stack([u[:, 0] * .116, m[1] + u[:, 1] * .062 + .016 * u[:, 0] ** 2, np.zeros(len(u))], 1), (0, 0, -1), 1.0) + A(0, 0, .007)
        def inside(p):
            x, y = p[:, 0], p[:, 1] - m[1] - .016 * (p[:, 0] / .116) ** 2; k = mix(np.broadcast_to(rgb("#4a1236"), p.shape), rgb("#ff7f8e"), 1 - smoothstep(.040, .044, np.hypot(x, (y + .050) * 1.25)))
            teeth = smoothstep(.026, .029, y) * (1 - .55 * np.exp(-((np.abs((x / .030 + .5) % 1 - .5) * .030) / .0018) ** 2)); return mix(k, rgb("#fffaf0"), teeth), np.full(len(p), .4)
        t.add("mouth", None, Print(inside), one("mouth"), geo=Geo(v, g.f, g.seams), dens=1.2, own=False)

    def band(s):
        """A sweatband of towel, pulled down on his forehead. It dips to the back."""
        t = s.toy; lean = turn(rx=-9); h = .232; n = 26; a = np.linspace(0, math.tau, n, endpoint=False); v, f = [], []
        for off, up in ((-.004, -.040), (.018, -.034), (.026, 0), (.018, .034), (-.004, .040)):
            y = h + up; r = math.sqrt(R * R - y * y) + off + .004; v += [C + lean @ A(r * math.sin(b), y, r * math.cos(b)) for b in a]
        for k in range(4): f += [(k * n + i, k * n + (i + 1) % n, k * n + n + (i + 1) % n, k * n + n + i) for i in range(n)]
        high = lambda p: ((p - C) @ lean)[:, 1] - h; round__ = lambda p: np.arctan2(*((p - C) @ lean)[:, [0, 2]].T)
        t.add("band", None, Felt(lambda p: mix(np.broadcast_to(CORAL, p.shape), CREAM, 1 - smoothstep(.0085, .0105, np.abs(high(p)))), lambda p: .0022 * np.sin(round__(p) * 95) + .0012 * np.sin(high(p) * 420)), one("ball"), geo=Geo(v, f, [(0, n), (n, 2 * n), (2 * n, 3 * n), (3 * n, 4 * n)]), dens=.8, own=False, flags=(.1, 0, 0, FELT))

    def curl(s):
        """Five thick strands of wool that fall over the band. He is very proud of them."""
        t = s.toy; b = C + A(0, R - .02, .03); t.bone("curl", b, "ball"); parts = []
        for x, lean, long, w in ((0, .02, 1.25, .036), (.045, .10, 1.05, .032), (-.045, -.06, 1.1, .032), (.082, .17, .8, .027), (-.080, -.15, .82, .027)):
            L = spline([b + A(x * .5, -.02, -.02), b + A(x + lean * .3, .085 * long, .010), b + A(x + lean * .8, .130 * long, .085 * long), b + A(x + lean, .100 * long, .150 * long), b + A(x + lean * 1.1, .058 * long, .150 * long)], 7); parts.append(sweep(L, w * A(.8, 1, 1.05, .95, .8, .55, .22), 6, up=(1, 0, 0)))
        turns = lambda p: np.sin(p[:, 0] * 170 + p[:, 1] * 120 + p[:, 2] * 90)
        t.add("curl", None, Felt(lambda p: mix(np.broadcast_to(SUN, p.shape), rgb("#e88a1a"), .55 * smoothstep(.1, 1, turns(p))), lambda p: .0030 * turns(p)), one("curl"), geo=join(*parts), dens=.75, own=False, flags=(.12, 0, 0, FELT))

    def arms(s):
        """Short arms in striped sleeves with big mittens."""
        t = s.toy; y = C[1] - .010; P = [A(.325, y, .0), A(.392, y - .022, .008), A(.450, y - .016, .014), A(.505, y, .020)]; t.pair("arm", P[0], "ball"); t.pair("fore", P[1], "arm"); t.pair("hand", P[3], "fore")
        x = lambda p: p[:, 0]; cuff = lambda p: x(p) - .488
        def hold(p): a, b = smoothstep(.365, .420, x(p)), smoothstep(.480, .510, x(p)); return {"armL": 1 - a, "foreL": a * (1 - b), "handL": a * b}
        t.add("arm", None, Felt(lambda p: mix(CREAM[None], TEAL, np.floor(x(p) / .024) % 2) * np.ones((len(p), 1)), lambda p: -.003 * np.exp(-((x(p) / .024 + .5) % 1 - .5) ** 2 / .01)), hold, geo=sweep(spline(P, 7), np.full(7, .030), 8), mirror=True)
        c = P[3] + A(.058, .004, 0); f = lambda p: weld(egg(c, (.092, .080, .060)), egg(c + A(-.012, .074, .018), (.036, .058, .036), (0, 0, -14)), k=.03)(p) - .003 * noise(p, 14, 5)
        t.add("mitten", lambda p: np.minimum(f(p), roll((.498, y - .002, .019), (.514, y, .020), .044)(p)), Felt(lambda p: mix(np.broadcast_to(SUN, p.shape), CORAL, 1 - smoothstep(-.001, .001, x(p) - .530)), lambda p: stuffing(p) - .004 * np.exp(-(cuff(p) / .005) ** 2)), one("handL"), 84, mirror=True, step=.006, box=(c - A(.14, .13, .10), c + A(.14, .19, .10)))

    def boots(s):
        """Striped socks and boots with a white lace and four soft studs."""
        t = s.toy; K, F = A(.125, .165, .02), A(.150, .070, .045); t.pair("leg", K, "ball"); t.pair("foot", F, "leg")
        t.add("sock", None, Felt(lambda p: mix(CREAM[None], CORAL, np.floor(p[:, 1] / .021) % 2) * np.ones((len(p), 1))), lambda p: (lambda k: {"legL": 1 - k, "footL": k})(1 - smoothstep(.070, .110, p[:, 1])), geo=sweep(spline([K + A(-.006, .035, -.006), K, (K + F) / 2 + A(.006, 0, 0), F], 5), np.full(5, .042), 8), mirror=True, dens=.8)
        toe = lambda p: weld(egg((.160, .050, .110), (.066, .050, .092), (0, 10, 0)), egg((.150, .062, .030), (.054, .060, .060)), k=.03)(p); sole = lambda p: np.maximum(toe(p) - .007, p[:, 1] - .022)
        boot = lambda p: np.maximum(weld(toe, sole, k=.006)(p), .004 - p[:, 1])
        def paint(p): lace = np.abs((p[:, 2] / .019 + .5) % 1 - .5) * .019; on = (np.abs(p[:, 0] - .150 - (p[:, 2] - .03) * .176) < .026) * smoothstep(.050, .056, p[:, 2]) * (1 - smoothstep(.116, .122, p[:, 2])) * (p[:, 1] > .05); return mix(mix(mix(np.broadcast_to(CORAL, p.shape), SUN, smoothstep(.142, .145, p[:, 2])), CREAM, on * (1 - smoothstep(.0040, .0058, lace))), NIGHTBLUE, 1 - smoothstep(.021, .024, p[:, 1]))
        t.add("boot", boot, Felt(paint, stuffing), one("footL"), 110, mirror=True, step=.006, box=(A(.05, -.01, -.06), A(.27, .15, .24)))

    def stars(s):
        t = s.toy
        for i in range(2):
            c = A(.22 * (2 * i - 1), .475, .5); t.bone(f"star{i}", c); a = np.arange(10) / 10 * math.tau; r = np.where(np.arange(10) % 2, .032, .066); v = [c + A(0, 0, .022), *[c + A(math.sin(b) * q, math.cos(b) * q, 0) for b, q in zip(a, r)], c - A(0, 0, .022)]
            f = [(0, 1 + (k + 1) % 10, 1 + k) for k in range(10)] + [(11, 1 + k, 1 + (k + 1) % 10) for k in range(10)]; edge = lambda p, c=c: np.linalg.norm((p - c)[:, :2], axis=1)
            t.add(f"star{i}", None, Felt(lambda p, e=edge: mix(np.broadcast_to(rgb("#ffd83a"), p.shape), rgb("#fff6c0"), 1 - smoothstep(.0, .045, e(p)))), one(f"star{i}"), geo=Geo(v, f, [(1 + k, 1 + (k + 1) % 10) for k in range(10)]), own=False, flags=(.1, .16, 0, FELT))
