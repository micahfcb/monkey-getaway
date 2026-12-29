"""The giant poop of the volcano: huge, soft, and easily offended. One long stuffed roll of chocolate plush, wound three times around, with a tip that curls like a crown.

Nothing about him is dirty: he is clean, warm wool with thick pale thread along each turn, pink cheeks, and big eyes. All of him wobbles, so his bones lie one above the other: low, mid, top, tip.
He is made at about a quarter of his size in the game, so his stitches are as long as a hand."""
import math
from monkey import A, Print, cap, eyes, line2, stitch, stuffing, nap
from plush import Toy, rgb, mix, unit, noise, smoothstep, FLIP
import numpy as np
from geo import Geo, spline, sweep
from field import egg, weld, turn, onto, roll
from queen import Felt, one, FELT

COCOA, DEEP, WARM, THREAD, ROSE, NIGHT, CREAM = (rgb(x) for x in ("#7f4d2e", "#3f2216", "#a97045", "#f3d6a2", "#ff9a94", "#24100c", "#fff6e0"))

# The roll: turns since its end at the back, distance from the middle, height, thickness.
KEYS = np.array([[-.06, .235, .175, .125], [.10, .250, .180, .160], [.50, .245, .185, .175], [.90, .220, .245, .168], [1.10, .195, .330, .152], [1.50, .165, .432, .150], [1.90, .130, .505, .140], [2.10, .108, .565, .125], [2.50, .072, .668, .118], [2.80, .040, .740, .098]])
T = np.linspace(KEYS[0, 0], KEYS[-1, 0], 104)
def easy(k): return np.interp(T, KEYS[:, 0], np.convolve(np.pad(KEYS[:, k], 1, mode="edge"), [.12, .76, .12], "valid"))
R, Y, W = easy(1), easy(2), easy(3); TURN = math.pi + T * math.tau
LINE = np.stack([np.sin(TURN) * R, Y, np.cos(TURN) * R], 1)
# From there the tip rises, leans over, and curls.
TIP = spline([LINE[-1], A(.018, .808, .022), A(.016, .876, .038), A(-.026, .934, .046), A(-.086, .940, .042), A(-.108, .900, .040)], 16)[1:]; LINE = np.vstack([LINE, TIP]); W = np.concatenate([W, np.interp(np.linspace(0, 1, len(TIP)), [0, .25, .55, .82, 1], [.096, .088, .068, .046, .026])])
ALONG = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(LINE, axis=0), axis=1))])


def coil(p):
    """Distance to the roll, the place along it, and the angle around it: 0 outside, above 0 up."""
    best, at, ang = np.full(len(p), 9.), np.zeros(len(p)), np.zeros(len(p))
    for a, b, ra, rb, s, e in zip(LINE, LINE[1:], W, W[1:], ALONG, ALONG[1:]):
        d = b - a; t = np.clip((p - a) @ d / (d @ d), 0, 1); q = p - a - t[:, None] * d; k = np.linalg.norm(q, axis=1) - (ra + (rb - ra) * t); m = k < best
        out = a + t[m][:, None] * d; o = out[:, [0, 2]]; o = o / np.maximum(np.linalg.norm(o, axis=1, keepdims=True), .02); best[m] = k[m]; at[m] = s + t[m] * (e - s); ang[m] = np.arctan2(q[m][:, 1], (q[m][:, [0, 2]] * o).sum(1))
    return best, at, ang


def rolls(k):
    """The turns, melted softly into each other. A place melts only with another turn, not with its own neighbours along the roll."""
    seg = (ALONG[1:] + ALONG[:-1]) / 2
    def f(p):
        D = np.empty((len(seg), len(p)), np.float32)
        for i, (a, b, ra, rb) in enumerate(zip(LINE, LINE[1:], W, W[1:])): D[i] = roll(a, b, ra, rb)(p)
        i = D.argmin(0); d = D[i, np.arange(len(p))].astype(float); D[np.abs(seg[:, None] - seg[i][None]) < .42] = 9; e = D.min(0)
        h = np.maximum(k - (e - d), 0) / k; d = d - h * h * h * k / 6
        core = np.minimum(egg((0, .22, 0), (.27, .15, .27))(p), egg((0, .42, 0), (.17, .20, .17))(p)); h = np.maximum(k - np.abs(d - core), 0) / k; d = np.minimum(d, core) - h * h * h * k / 6
        foot = .045 - p[:, 1]; q = np.maximum(.05 - np.abs(d - foot), 0) / .05; return np.maximum(d, foot) + q * q * q * .05 / 6
    return f


body, smooth_ = rolls(.032), rolls(.13)
GRIN = [(-.096, .352), (-.078, .327), (-.042, .310), (0, .304), (.042, .310), (.078, .327), (.096, .352)]
front = lambda p: smoothstep(.12, .18, p[:, 2])


class Plush:
    """Wool in soft clouds, a deep fold between two turns, and thick thread along both sides of it."""
    grin = staticmethod(line2(spline(GRIN, 40)))
    def seam(s, p):
        _, a, g = coil(p); w = np.interp(a, ALONG, W); on = smoothstep(.02, .10, a) * (1 - smoothstep(ALONG[-1] - .10, ALONG[-1] - .05, a)); return np.minimum(np.abs(g - .80), np.abs(g + .80)) * w, a, on * (np.abs(g) < 1.4)
    def height(s, p):
        d, a, on = s.seam(p); e = s.grin(p[:, 0], p[:, 1])[0]
        h = stuffing(p) * 1.5 + nap(p) * .0011 + .0044 * on * stitch(d, a, .050, .0145, .0105) - .0040 * on * np.exp(-(d / .013) ** 2) + .0016 * on * np.sin(a * 120 + 3 * noise(p, 14, 4)) * np.exp(-((d - .020) / .018) ** 2)
        return h - .0060 * front(p) * np.exp(-(e / .0085) ** 2)
    def color(s, p):
        d, a, on = s.seam(p); c = mix(np.broadcast_to(COCOA, p.shape), WARM, .60 * smoothstep(-.4, .9, noise(p, 4.2, 6)) + .25 * smoothstep(.35, .95, p[:, 1])); c = mix(c, DEEP, .50 * smoothstep(.0, 1, noise(p, 5.1, 17))) * (1 + .07 * nap(p))[:, None]
        c = c * (1 - .42 * smoothstep(.95, 1.45, np.abs(coil(p)[2])) * (p[:, 1] > .12))[:, None]
        rose = np.hypot(np.abs(p[:, 0]) - .188, (p[:, 1] - .392) * 1.25); c = mix(c, ROSE, .88 * np.exp(-(rose / .040) ** 4) * front(p))
        c = c * (1 - .22 * on * np.exp(-(d / .013) ** 2))[:, None]; c = mix(c, THREAD, .95 * on * smoothstep(.35, .6, stitch(d, a, .050, .0145, .0105)))
        return mix(c, NIGHT, (1 - smoothstep(.0056, .0086, s.grin(p[:, 0], p[:, 1])[0])) * front(p) * .95), np.full(len(p), .16)


def hold(p):
    y = p[:, 1]; a, b, c = smoothstep(.20, .36, y), smoothstep(.48, .64, y), smoothstep(.72, .86, y); return {"low": 1 - a, "mid": a * (1 - b), "top": b * (1 - c), "tip": c}


class Poop:
    def __init__(s):
        t = s.toy = Toy("poop"); t.middle = A(0, .45, 0); t.bone("low", A(0, .05, 0)); t.bone("mid", A(0, .28, 0), "low"); t.bone("top", A(0, .56, 0), "mid"); t.bone("tip", A(0, .77, .01), "top"); s.body(); s.face(); s.arms(); s.feet(); s.stars()

    def body(s):
        s.toy.add("body", body, Plush(), hold, 2300, dens=1.0, step=.012, box=(A(-.47, .02, -.47), A(.47, 1.0, .47)), label=lambda p, n: (n[:, 2] < -.05) * 2 + (p[:, 1] < .30) + (n[:, 1] < -.80) * 8)

    def face(s):
        t = s.toy; r = .094; top = onto(smooth_, A(.104, .484, 0)[None], (0, 0, -1), 1.0)[0]; n = unit(A(.14, -.06, 1)); at = top + n * (.044 - r)
        eyes(t, at, n, r, rgb("#5a2c12"), COCOA * .92, DEEP, bone="mid", over=1.10)
        for k, side in ((np.ones(3), "L"), (FLIP, "R")):
            c, z = at * k, n * k; x = unit(np.cross([0, 1., 0], z)); F = np.stack([x, np.cross(z, x), z], 1); t.bone("swirl" + side, c, "mid")
            def swirl(p, c=c, F=F): u = unit((p - c) @ F); a = np.arccos(np.clip(u[:, 2], -1, 1)); w = np.sin(np.arctan2(u[:, 1], u[:, 0]) + a * 11.5); return mix(np.broadcast_to(rgb("#fffaf0"), p.shape), DEEP, smoothstep(-.12, .12, w - .05)), np.full(len(p), .7)
            t.add("swirl" + side, egg(c, r * 1.05), Print(swirl), one("swirl" + side), geo=cap(c, r * 1.05, 62, 3, 14, F), dens=1.5, own=False, flags=(0, 0, .15, 0))
        # Thick brows: his mood must be read from fourteen metres away.
        flat = A(.045, .108, .178)[:, None] * [1, 0, 0] + A(.600, .622, .592)[:, None] * [0, 1, 0]; b = onto(smooth_, flat, (0, 0, -1), 1.0) + A(0, 0, .036); L = spline(b, 12); w = .0230 * np.sin(np.linspace(.5, math.pi - .5, 12)) ** .5; t.pair("brow", b[1], "mid")
        t.add("brow", None, Felt(lambda p: np.broadcast_to(NIGHT, p.shape)), one("browL"), geo=sweep(L[[0, 2, 6, 9, 11]], w[[0, 2, 6, 9, 11]] * A(.6, 1, 1.15, 1, .5), 6, up=(0, 1, 0)), mirror=True, own=False)
        # The open mouth waits inside him, and a tongue behind it.
        m = onto(smooth_, A(0, .330, 0)[None], (0, 0, -1), 1.0)[0]; t.bone("mouth", m, "mid"); g = cap(np.zeros(3), 1, 90, 4, 20, np.eye(3)); u = g.v[:, :2]; v = onto(smooth_, np.stack([u[:, 0] * .118, m[1] + u[:, 1] * .072 + .014 * u[:, 0] ** 2, np.zeros(len(u))], 1), (0, 0, -1), 1.0) + A(0, 0, .010)
        def inside(p): x, y = p[:, 0], p[:, 1] - m[1]; k = mix(np.broadcast_to(rgb("#4a1236"), p.shape), rgb("#ff7f8e"), 1 - smoothstep(.044, .048, np.hypot(x, (y + .058) * 1.25))); return mix(k, CREAM, smoothstep(.034, .037, y) * (np.abs(np.abs(x) - .026) < .022)), np.full(len(p), .4)
        t.add("mouth", None, Print(inside), one("mouth"), geo=Geo(v, g.f, g.seams), dens=1.2, own=False)
        t.bone("tongue", m + A(0, -.012, .004), "mid"); q = m + A(0, -.012, .004); L = spline([q + A(0, 0, -.03), q + A(0, .004, .030), q + A(0, -.026, .060), q + A(0, -.078, .066), q + A(0, -.108, .058)], 7)
        lick = sweep(L, A(.030, .046, .054, .056, .050, .038, .014), 8, up=(1, 0, 0)); lick.v[:, 1:] = L[np.argmin(np.linalg.norm(lick.v[:, None] - L[None], axis=2), axis=1)][:, 1:] + (lick.v[:, 1:] - L[np.argmin(np.linalg.norm(lick.v[:, None] - L[None], axis=2), axis=1)][:, 1:]) * .36
        t.add("tongue", None, Felt(lambda p: mix(np.broadcast_to(rgb("#ff8896"), p.shape), rgb("#d9546c"), np.exp(-(p[:, 0] / .006) ** 2)), stuffing), one("tongue"), geo=lick, dens=.9, own=False, flags=(.12, 0, 0, FELT))

    def arms(s):
        """Short soft arms with round mittens."""
        t = s.toy; P = [A(.285, .335, .05), A(.375, .312, .065), A(.432, .318, .075), A(.480, .325, .080)]; t.pair("arm", P[0], "mid"); t.pair("fore", P[1], "arm"); t.pair("hand", P[3], "fore"); x = lambda p: p[:, 0]
        def w(p): a, b = smoothstep(.345, .405, x(p)), smoothstep(.460, .492, x(p)); return {"armL": 1 - a, "foreL": a * (1 - b), "handL": a * b}
        c = P[3] + A(.044, .004, 0); f = weld(roll(P[0], P[1], .046, .042), roll(P[1], P[2], .042, .040), roll(P[2], P[3], .040, .042), egg(c, (.078, .070, .060)), egg(c + A(-.012, .062, .012), (.030, .046, .030), (0, 0, -14)), k=.03); cuff = lambda p: np.abs(x(p) - .468)
        t.add("arm", f, Felt(lambda p: mix(mix(np.broadcast_to(COCOA, p.shape), WARM, smoothstep(.45, .58, x(p)) * .8), THREAD, .95 * smoothstep(.35, .6, stitch(cuff(p), np.arctan2(p[:, 1] - .325, p[:, 2] - .08) * .045, .024, .0070, .0070))), lambda p: stuffing(p) + nap(p) * .0008 - .004 * np.exp(-(cuff(p) / .007) ** 2)), w, 230, mirror=True, step=.008, box=(A(.22, .20, -.03), A(.63, .46, .17)), dens=.85)

    def feet(s):
        """Two round soles that look out below him. They only show when he hops."""
        t = s.toy; F = A(.150, .075, .235); t.pair("foot", F); f = weld(egg((.158, .048, .300), (.090, .050, .118), (0, 12, 0)), egg((.150, .080, .220), (.066, .060, .070)), k=.03); toe = lambda p: np.minimum(np.abs(p[:, 0] - .158 - .029), np.abs(p[:, 0] - .180 + .029))
        t.add("foot", lambda p: np.maximum(f(p), .004 - p[:, 1]), Felt(lambda p: mix(np.broadcast_to(COCOA * .86, p.shape), THREAD, .9 * (1 - smoothstep(.0042, .0066, toe(p))) * smoothstep(.372, .380, p[:, 2]) * (p[:, 1] > .022)), stuffing), one("footL"), 90, mirror=True, step=.008, box=(A(.03, -.01, .12), A(.29, .17, .45)), dens=.7)

    def stars(s):
        t = s.toy
        for i in range(2):
            c = A(.22 * (2 * i - 1), .7, .5); t.bone(f"star{i}", c); a = np.arange(10) / 10 * math.tau; r = np.where(np.arange(10) % 2, .032, .066); v = [c + A(0, 0, .022), *[c + A(math.sin(b) * q, math.cos(b) * q, 0) for b, q in zip(a, r)], c - A(0, 0, .022)]
            f = [(0, 1 + (k + 1) % 10, 1 + k) for k in range(10)] + [(11, 1 + k, 1 + (k + 1) % 10) for k in range(10)]; edge = lambda p, c=c: np.linalg.norm((p - c)[:, :2], axis=1)
            t.add(f"star{i}", None, Felt(lambda p, e=edge: mix(np.broadcast_to(rgb("#ffd83a"), p.shape), rgb("#fff6c0"), 1 - smoothstep(.0, .045, e(p)))), one(f"star{i}"), geo=Geo(v, f, [(1 + k, 1 + (k + 1) % 10) for k in range(10)]), own=False, flags=(.1, .16, 0, FELT))
