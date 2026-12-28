"""The queen: the monkey pattern in pink and yellow, with a sewn crown, a cape, and a flower swing under a blossom that carries her."""
import math
from monkey import A, Monkey, Plush, Print
from plush import rgb, mix, unit, noise, smoothstep, FLIP
import numpy as np
from geo import Geo, spline, sweep, lathe, ball, join
from field import egg

SATIN, FELT, FABRIC = .25, .375, .125
one = lambda b: lambda p: {b: np.ones(len(p))}


class Felt:
    """Thick felt: a matte color, fine grain, a stitched edge if there is one."""
    def __init__(s, paint, height=None): s.paint, s.high = paint, height
    def height(s, p): return noise(p, 95, 8) * .0011 + noise(p, 30, 9) * .0014 + (s.high(p) if s.high else 0)
    def color(s, p): return s.paint(p) * (1 + .05 * noise(p, 60, 4) + .04 * noise(p, 9, 6))[:, None], np.full(len(p), .1)


def petal(length, wide, thick, n=6, rise=0.0, droop=0.0, cup=.0):
    """A plump petal along +z from 0, five points across, closed below."""
    v, f = [], []; t = np.linspace(0, 1, n)
    for x in t:
        w = wide * (math.sin(math.pi * min(1, .16 + x * .84) ** 1.25) ** .62 if x < .999 else .12); z = length * x; y = rise * math.sin(math.pi * x * .5) - droop * x ** 2
        for u, h in ((-1, 0), (-.5, .8), (0, .62), (.5, .8), (1, 0), (0, -.55)): v.append((u * w, y + h * thick * (1 - .5 * x) + cup * abs(u) ** 2 * w, z))
    for i in range(n - 1): f += [(i * 6 + k, i * 6 + 6 + k, i * 6 + 6 + (k + 1) % 6, i * 6 + (k + 1) % 6) for k in range(6)]
    f.append(tuple((n - 1) * 6 + k for k in range(5, -1, -1))[::-1]); g = Geo(v, f); m = g.v.mean(0); vol = sum(np.dot(g.v[q[0]] - m, np.cross(g.v[q[1]] - g.v[q[0]], g.v[q[2]] - g.v[q[0]])) for q in g.f)
    return g if vol > 0 else g.flip()


class Queen(Monkey):
    def food(s): pass

    def extra(s):
        s.crown(); s.collar(); s.cape(); s.swing()

    def crown(s):
        q, t = s.q, s.toy; H, S = q["head"], q["skull"]; r = .118; base = A(0, H[1] + S[1] * .80, H[2] + .012); n, T = 25, .016
        v, f = [], []; a = np.arange(n) / n * math.tau; peak = lambda x: .5 + .5 * np.cos(x * 5); top = .050 + .088 * peak(a) ** 1.5
        for rad, y in ((r, np.zeros(n)), (r * 1.04, top * .5), (r * 1.12 , top), (r * 1.12 - T, top), (r - T, top * .4), (r - T, np.zeros(n))): v += [(rad * math.sin(b), y0, rad * math.cos(b)) for b, y0 in zip(a, y)]
        for k in range(5): f += [(k * n + i, k * n + (i + 1) % n, k * n + n + (i + 1) % n, k * n + n + i) for i in range(n)]
        pts = np.array(v) + base
        def gold(p): u = p - base; b = np.arctan2(u[:, 0], u[:, 2]); k = np.broadcast_to(rgb("#eab93a"), p.shape); k = mix(k, rgb("#f08a1e"), .30 * (1 - smoothstep(.0, .05, u[:, 1]))); d = np.hypot((((b * 5 / math.tau + .5) % 1) - .5) * math.tau / 5 * r, u[:, 1] - .036); k = mix(k, rgb("#ee5f9a"), 1 - smoothstep(.0135, .0155, d)); return mix(k, rgb("#fff1b8"), .8 * np.exp(-((u[:, 1] - .010) / .0035) ** 2) * (np.sin(b * 60) > -.2))
        def dents(p): u = p - base; b = np.arctan2(u[:, 0], u[:, 2]); d = np.hypot((((b * 5 / math.tau + .5) % 1) - .5) * math.tau / 5 * r, u[:, 1] - .036); return .004 * np.exp(-(d / .012) ** 4) - .003 * np.exp(-((u[:, 1] - .010) / .004) ** 2)
        t.add("crown", None, Felt(gold, dents), one("head"), geo=Geo(pts, f, [(i, (i + 1) % n) for i in range(n)] + [(k * n, k * n + n) for k in range(5)]), dens=.9, flags=(.05, 0, 0, SATIN))
        balls = [ball(.0205, 7, 4).move(r * 1.10 * math.sin(k * math.tau / 5), .146, r * 1.10 * math.cos(k * math.tau / 5)) for k in range(5)]; g = join(*balls); t.add("pearls", None, Felt(lambda p: np.broadcast_to(rgb("#f56aa3"), p.shape)), one("head"), geo=Geo(g.v + base, g.f, g.seams), dens=.6, flags=(0, 0, 0, FELT))
        s.lock([(0, base[1] + .020, base[2] + .02), (.004, base[1] + .085, base[2] - .004), (0, base[1] + .125, base[2] + .022), (-.004, base[1] + .122, base[2] + .062)], .034, .016)

    def collar(s):
        q, t = s.q, s.toy; y = q["shoulder"][1] + .052; n = 28; a = np.arange(n) / n * math.tau; v, f = [], []; wavy = np.cos(a * 9)
        for r, h, w in ((.085, .012, 0), (.135, .012, .3), (.182, -.012, 1), (.180, -.026, 1), (.120, -.012, .3), (.085, -.010, 0)): v += [((r + .006 * w * c) * math.sin(b) * 1.05, y + h + .012 * w * c, (r + .006 * w * c) * math.cos(b) * .94 - .004) for b, c in zip(a, wavy)]
        for k in range(5): f += [(k * n + i, k * n + n + i, k * n + n + (i + 1) % n, k * n + (i + 1) % n) for i in range(n)]
        g = Geo(v, f, [(k * n, k * n + n) for k in range(5)] + [(2 * n + i, 2 * n + (i + 1) % n) for i in range(n)])
        def paint(p): r = np.hypot(p[:, 0] / 1.05, (p[:, 2] + .004) / .94); return mix(mix(np.broadcast_to(rgb("#e9dcc0"), p.shape), rgb("#ffd6e4"), .5 * (1 - smoothstep(.10, .15, r))), rgb("#f56aa3"), smoothstep(.168, .172, r))
        t.add("collar", None, Felt(paint, lambda p: .003 * np.sin(np.arctan2(p[:, 0], p[:, 2]) * 27)), one("chest"), geo=g, dens=.8, flags=(.2, 0, 0, FELT))

    def cape(s):
        q, t = s.q, s.toy; y0 = q["shoulder"][1] + .040; C, R, long = 9, 7, .42; u = np.linspace(-1, 1, C); w = np.linspace(0, 1, R)
        def at(a, b, d):
            wide = .135 + .235 * b ** .85; ang = a * (1.25 - .35 * b); fold = .020 * b * math.cos(a * 9.5); r = wide + fold + d; return (math.sin(ang) * r * 1.02, y0 - long * b + .030 * b * abs(a) ** 2 * 2, -math.cos(ang) * (.112 + .30 * b ** .9 + fold + d) - .015)
        v = [at(a, b, d) for d in (.007, -.007) for b in w for a in u]; f, N = [], C * R
        for i in range(R - 1):
            for j in range(C - 1): k = i * C + j; f += [(k, k + 1, k + C + 1, k + C), (N + k, N + k + C, N + k + C + 1, N + k + 1)]
        ring = [j for j in range(C)] + [i * C + C - 1 for i in range(1, R)] + [(R - 1) * C + j for j in range(C - 2, -1, -1)] + [i * C for i in range(R - 2, 0, -1)]
        f += [(a, N + a, N + b, b) for a, b in zip(ring, ring[1:] + ring[:1])]; g = Geo(v, f, [(a, b) for a, b in zip(ring, ring[1:] + ring[:1])] + [(N + a, N + b) for a, b in zip(ring, ring[1:] + ring[:1])]); m = g.v[f[4 * C][0]]; k = f[4 * C]; nrm = np.cross(g.v[k[1]] - g.v[k[0]], g.v[k[2]] - g.v[k[0]])
        if nrm[2] > 0: g = g.flip()
        for tag, x in (("R", -.20), ("", 0), ("L", .20)):
            for i in range(4): b = (.02, .27, .52, .76)[i]; t.bone(f"cape{tag}{i}", (x * (.5 + b * .7), y0 - long * b, -(.127 + .30 * b ** .9)), f"cape{tag}{i - 1}" if i else "chest")
        def hold(p):
            b = np.clip((y0 - p[:, 1]) / long, 0, 1); row = np.interp(b, (0, .14, .39, .64, .88, 1), (-.0, 0, 1, 2, 3, 3)); c = np.clip(p[:, 0] / (.11 + .16 * b), -1, 1); out = {}
            for tag, k in (("R", np.clip(-c, 0, 1)), ("", 1 - np.abs(c)), ("L", np.clip(c, 0, 1))):
                for i in range(4): out[f"cape{tag}{i}"] = k * np.clip(1 - np.abs(row - i), 0, 1)
            return out
        def paint(p):
            b = (y0 - p[:, 1]) / long; a = np.arctan2(p[:, 0], -(p[:, 2] + .015)); out = np.hypot(p[:, 0] / 1.02, p[:, 2] + .015) > np.interp(b, w, [np.hypot(math.sin(.0), 1) * (.112 + .245 * x ** .9) for x in w]) - .5
            k = mix(np.broadcast_to(rgb("#f2bd42"), p.shape), rgb("#e8a02e"), .5 * smoothstep(.2, 1, b)); hem = smoothstep(.885, .892, b); k = mix(k, rgb("#ee6a9f"), hem); gx, gy = (a / .30 + .5 * np.floor(b * 8 + .5) % 1), b * 8
            dx, dy = ((gx + .5) % 1 - .5) * .09, ((gy + .5) % 1 - .5) * .075; heart = np.minimum(np.hypot(np.abs(dx) - .0052, dy - .003) - .0072, np.abs(dx) + np.abs(dy + .0005) * 1.05 - .0122); return mix(k, rgb("#fbe3a0"), (1 - smoothstep(-.001, .001, heart)) * (1 - hem) * .9)
        def seam(p): b = (y0 - p[:, 1]) / long; return -.004 * np.exp(-((b - .888) / .009) ** 2) + .0022 * noise(p * [1, .25, 1], 16, 3)
        t.add("cape", None, Felt(paint, seam), hold, geo=g, dens=.85, flags=(.10, 0, 0, SATIN))

    def swing(s):
        q, t = s.q, s.toy; y = q["bum"][0][1] - q["bum"][1][1] + .008; t.bone("swing", (0, y, 0)); t.bone("guest", (-.40, y + .268, .05), "swing")
        # The seat: a big soft flower, wide enough for two.
        n = 10; petals = [petal(.40, .125, .030, 5, droop=.030, cup=.10).move(0, 0, .13).rot("y", i * 360 / n) for i in range(n)]; g = join(*petals); g = Geo((g.v + A(0, -.012, 0)) * [1.24, 1, .94] + A(0, y - .012, 0), g.f)
        def pink(p): r = np.hypot(p[:, 0] / 1.24, p[:, 2] / .94); a = np.arctan2(p[:, 0] / 1.24, p[:, 2] / .94); k = mix(np.broadcast_to(rgb("#e586ae"), p.shape), rgb("#eec9d6"), smoothstep(.30, .52, r)); return mix(k, rgb("#ee5f9a"), .45 * (1 - smoothstep(.16, .30, r)) + .30 * np.abs(np.cos(a * n / 2)) ** 14 * (1 - smoothstep(.3, .5, r)))
        t.add("petals", None, Felt(pink, lambda p: -.003 * np.abs(np.cos(np.arctan2(p[:, 0] / 1.24, p[:, 2] / .94) * n / 2)) ** 20), one("swing"), geo=g, dens=.62, flags=(.05, 0, 0, FELT))
        pr = [(0, -.050), (.12, -.046), (.205, -.018), (.215, .006), (.17, .020), (.08, .012), (0, .008)]; c = lathe(pr, 20); c = Geo(c.v * [1.24, 1, .94] + A(0, y - .006, 0), c.f, c.seams)
        t.add("cushion", None, Felt(lambda p: mix(np.broadcast_to(rgb("#e6ab2a"), p.shape), rgb("#f29a1c"), .5 * (noise(p, 42, 3) > .15)), lambda p: .0045 * noise(p, 42, 3)), one("swing"), geo=c, dens=.6, flags=(0, 0, 0, FELT))
        # Two green stems up to the blossom that floats.
        top = y + 1.36
        def stem(k): line = spline([(k * .50, y - .045, 0), (k * .515, y + .10, 0), (k * .50, y + .60, .0), (k * .40, y + 1.05, .0), (k * .13, top - .06, 0), (0, top, 0)], 10); return sweep(line, .0165, 5, up=(0, 0, 1))
        for k, tag in ((1, "L"), (-1, "R")): t.add("stem" + tag, None, Felt(lambda p: mix(np.broadcast_to(rgb("#2f5f30"), p.shape), rgb("#477a3c"), .6 * (np.sin(p[:, 1] * 62 + p[:, 0] * 60 + p[:, 2] * 60) > 0))), one("swing"), geo=stem(k), dens=.35, own=False, flags=(.1, 0, 0, FELT))
        leaves = join(*[petal(.13, .036, .010, 4, rise=.02).rot("x", -35).rot("y", r).move(k * x, y + h, 0) for k, x, h, r in ((1, .515, .22, 120), (-1, .505, .50, -70), (1, .455, .86, 60), (-1, .48, .74, -150))]); t.add("leaves", None, Felt(lambda p: np.broadcast_to(rgb("#3f7436"), p.shape)), one("swing"), geo=leaves, dens=.4, own=False, flags=(.1, 0, 0, FELT))
        m = 8; canopy = join(*[petal(.44, .185, .024, 5, rise=.02, droop=.24, cup=-.12).move(0, 0, .02).rot("y", i * 360 / m + 10) for i in range(m)]); canopy = Geo(canopy.v + A(0, top + .045, 0), canopy.f)
        def rose(p): r = np.hypot(p[:, 0], p[:, 2]); a = np.arctan2(p[:, 0], p[:, 2]) - math.radians(10); k = mix(np.broadcast_to(rgb("#e6b43c"), p.shape), rgb("#de6a9c"), smoothstep(.10, .20, r)); k = mix(k, rgb("#eb9dbd"), smoothstep(.26, .44, r)); return mix(k, rgb("#e2558f"), .5 * np.abs(np.cos(a * m / 2)) ** 16 * (1 - smoothstep(.28, .42, r)))
        t.add("canopy", None, Felt(rose, lambda p: -.003 * np.abs(np.cos((np.arctan2(p[:, 0], p[:, 2]) - math.radians(10)) * m / 2)) ** 22), one("swing"), geo=canopy, dens=.55, flags=(.10, 0, 0, FELT))
        knob = ball(.062, 10, 5, .8).move(0, top + .075, 0); t.add("knob", None, Felt(lambda p: mix(np.broadcast_to(rgb("#e6ab2a"), p.shape), rgb("#f29a1c"), .5 * (noise(p, 50, 5) > .1)), lambda p: .004 * noise(p, 50, 5)), one("swing"), geo=knob, dens=.6, flags=(0, 0, 0, FELT))
