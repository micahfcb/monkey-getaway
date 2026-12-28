"""Lu the loop: a big stuffed track, sewn into a ring that stands upright. He is made at a fifth of his size in the game, so his seams and stitches are large.

One piece of a third of his front is used six times: three times around, and mirrored to the back. His middle is a real hole. A curtain of satin, gathered
like a purse, sits rolled up at the edge of the hole. Its rings have bones that pull it shut. In the same mesh, on bones of their own: the butterfly of his
first show, the stars around him, and the stitched ghost of a flying monkey."""
import math
from monkey import A, Print, cap, eyes, line2, stitch, stuffing, nap
from plush import Toy, rgb, mix, unit, noise, smoothstep, FLIP
import numpy as np
from geo import Geo, spline, sweep, ball, join
from field import egg, roll, slab, weld, smin, slope, turn, onto, pull
from queen import Felt, one, SATIN, FELT, FABRIC, petal

MIDDLE = A(0, .64, 0)
MID, HALF, FRONT = .575, .062, .080            # the track: middle of its band, half of its breadth, how far the road stands to the front
KERB = ((.527, .076), (.623, .076)); PIPE = .0175      # the two soft edges: distance and depth of their middle, and how thick they are
EDGES = np.radians([0, 34, 60, 92, 120])      # one third of him: four patches, no two alike
RINGS = 12
CLOTH = [rgb(x) for x in ("#3f5cc9", "#8a55d2", "#23b0a8", "#fff0cd")]
CREAM, PINK, INK, LIME, NIGHT, ORANGE = (rgb(x) for x in ("#fff0cd", "#e0408f", "#2c2a63", "#b4d836", "#1c1440", "#ff9f43"))

around = lambda p: np.arctan2(p[:, 0], p[:, 1] - MIDDLE[1])            # 0 at the top, grows to his left
far = lambda p: np.hypot(p[:, 0], p[:, 1] - MIDDLE[1])
third = lambda a: a % (math.tau / 3)
spin = lambda degrees: turn(rz=-degrees)


def seam_at(p):
    """The seam between two patches: distance to the nearest one, and which patch this is."""
    a = third(around(p)); d = np.abs(a[:, None] - EDGES[None]); return d.min(1) * far(p), np.clip(np.searchsorted(EDGES, a, side="right") - 1, 0, 3)


def track(p):
    """The stuffed ring. It is drawn in at each seam, because the thread is tight and the stuffing is not."""
    r, z = far(p), np.abs(p[:, 2]); a = around(p); q = np.stack([np.abs(r - MID) - (HALF - .02), z - (FRONT - .02)], 1)
    d = np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(1), 0) - .02
    for x, y in KERB: d = smin(d, np.hypot(r - x, z - y) - PIPE, .012)
    near, _ = seam_at(p); return d + .0075 * np.exp(-(near / .016) ** 2) - .0022 * np.sin(6 * a + 1) - .0016 * np.sin(15 * a + 2)


class Track:
    """The cloth of the ring: patches, striped kerbs, a line of big dashes in the middle, and stitches as long as a hand."""
    def parts(s, p):
        r, z, a = far(p), np.abs(p[:, 2]), third(around(p)); near, patch = seam_at(p); low = np.minimum(r - .5445, .6055 - r)      # above 0 on the road
        face = smoothstep(.040, .050, z); kerb = np.hypot(np.minimum(np.abs(r - KERB[0][0]), np.abs(r - KERB[1][0])), z - KERB[0][1]) < PIPE + .0045
        run = a * MID; dash = (np.abs((run / .1003 + .25) % 1 - .5) - .30) * .1003; line = np.where(z > .05, np.abs(r - MID), z)
        return dict(near=near, patch=patch, low=low, kerb=kerb & (low < 0) & (z > .052), face=face, line=np.maximum(line - .0085, dash), run=run, across=np.where(z > .05, r, z), a=a)

    def height(s, p):
        k = s.parts(p); d = np.where(k["kerb"], 9, k["near"]); h = stuffing(p) * 1.2 + nap(p) * .0007
        h += -.0045 * np.exp(-(d / .0075) ** 2) - .007 * np.exp(-(d / .034) ** 2) + .0022 * stitch(np.abs(d), k["across"], .030, .0090, .0170)
        h += .0016 * np.sin(k["across"] * 150 + 3 * noise(p, 14, 4)) * np.exp(-((d - .026) / .020) ** 2)      # small folds that the thread pulls
        h += -.0040 * np.exp(-(k["low"] / .006) ** 2) * k["face"]
        return h + .0030 * (1 - smoothstep(-.002, .002, k["line"]))

    def color(s, p):
        k = s.parts(p); c = np.array(CLOTH)[k["patch"]]; ca, cb = k["run"] / .0669, k["across"] / .036
        flag = (k["patch"] == 3); c = mix(c, INK, flag * ((np.floor(ca * 2) + np.floor((k["across"] - MID) / .0335 + 9)) % 2))
        c = c * (1 + .06 * nap(p) + .05 * noise(p, 20, 6) + .04 * noise(p, 5, 11))[:, None]
        dash = 1 - smoothstep(-.0012, .0012, k["line"]); c = mix(c, INK, .35 * (1 - smoothstep(.0, .008, k["line"])) * ~flag); c = mix(c, mix(CREAM[None], ORANGE, flag * 1.), dash)
        d = np.abs(k["near"]); c = c * (1 - .28 * np.exp(-(d / .007) ** 2) - .10 * np.exp(-(d / .026) ** 2))[:, None]; c = mix(c, CREAM * .97, .92 * smoothstep(.35, .6, stitch(d, k["across"], .030, .0090, .0170)))
        c = c * (1 - .30 * np.exp(-(k["low"] / .006) ** 2) * k["face"])[:, None]
        stripe = np.floor(k["a"] / math.radians(20)) % 2; edge = np.abs((k["a"] / math.radians(20) + .5) % 1 - .5) * math.radians(20) * far(p); kerb = mix(mix(CREAM[None], INK, stripe) * np.ones((len(p), 1)), INK, .35 * np.exp(-(edge / .003) ** 2)); kerb = kerb * (1 + .05 * nap(p) + .03 * noise(p, 20, 6))[:, None]
        return np.where(k["kerb"][:, None], kerb, c), np.full(len(p), .12)


def on_rings(p):
    """Each point of the ring hangs on the two nearest of the twelve bones."""
    t = (np.degrees(around(p)) % 360) / (360 / RINGS); i = np.floor(t).astype(int); k = smoothstep(0, 1, t - i); return {f"ring{n}": (i % RINGS == n) * (1 - k) + ((i + 1) % RINGS == n) * k for n in range(RINGS)}


class Loop:
    def __init__(s):
        t = s.toy = Toy("loop"); t.middle = MIDDLE; t.bone("wheel", MIDDLE)
        for i in range(RINGS): a = math.tau * i / RINGS; t.bone(f"ring{i}", MIDDLE + A(math.sin(a), math.cos(a), 0) * MID, "wheel")
        s.track(); s.head(); s.arms(); s.purse(); s.butterfly(); s.stars(); s.ghost()

    def track(s):
        """A net of quads laid on the ring by hand, with a row of points in every seam."""
        a = np.concatenate([np.linspace(x, y, n + 1)[:-1] for x, y, n in zip(EDGES, EDGES[1:], (6, 4, 5, 5))] + [EDGES[-1:]])
        P = [(.511, 0), (.5095, .070), (.516, .0895), (.532, .0928), (.5455, .0815), (.575, .0810), (.6045, .0815), (.618, .0928), (.634, .0895), (.6405, .070), (.639, 0)]; n = len(P)
        v = np.array([(math.sin(b) * r, MIDDLE[1] + math.cos(b) * r, z) for b in a for r, z in P]); w = pull(track, v, 4, .01)
        # The points stay in their own cut through the ring, so that the copies fit together.
        r = far(w); b = np.repeat(a, n); v = np.stack([np.sin(b) * r, MIDDLE[1] + np.cos(b) * r, np.where(v[:, 2] == 0, 0, np.maximum(w[:, 2], 0))], 1)
        f = [(i * n + j, i * n + j + 1, i * n + n + j + 1, i * n + n + j) for i in range(len(a) - 1) for j in range(n - 1)]; g = Geo(v, f); q = f[5]
        if np.cross(v[q[1]] - v[q[0]], v[q[2]] - v[q[0]])[2] < 0: g = g.flip()
        s.toy.add("track", track, Track(), on_rings, geo=g, flags=(0, 0, 0, FABRIC), label=lambda p, _: np.clip(np.searchsorted(EDGES, np.arctan2(p[:, 0], p[:, 1] - MIDDLE[1]) % math.tau, side="right") - 1, 0, 3), copies=[spin(d) @ m for d in (0, 120, 240) for m in (np.eye(3), np.diag([1., 1, -1]))])

    def head(s):
        """A cushion over the top of the ring, with two high eyes. It looks a little down, because everybody stands below him."""
        t, y = s.toy, MIDDLE[1]; at = lambda x, up, z: A(x, y + up, z)
        lump = lambda p: .005 * noise(np.abs(p) * [1, 0, 0] + p * [0, 1, 1], 8, 23); t.bone("head", at(0, .575, 0), "wheel"); t.pair("cheek", at(.155, .548, .090), "head")
        # The cushion lies along the ring: half way between straight and bent like it.
        def lay(p): a, r = around(p), far(p); return np.stack([mix(p[:, 0], a * r, .8), y + mix(p[:, 1] - y, r, .8), p[:, 2]], 1)
        pads = [egg(at(k * .150, .560, .062), (.074, .058, .066)) for k in (1, -1)]; lids = [egg(at(k * .070, .640, .040), (.074, .060, .074)) for k in (1, -1)]
        cushion = weld(slab(at(0, .577, .0), (.232, .097, .126), .078), *lids, *pads, k=.05); f = lambda p: cushion(lay(p)) - lump(p); s.face = f
        front = lambda p: smoothstep(.03, .06, p[:, 2]); grin = line2(spline([(-.114, y + .572), (-.090, y + .548), (-.048, y + .531), (0, y + .526), (.048, y + .531), (.090, y + .548), (.114, y + .572)], 40))
        blush = lambda p: np.hypot(np.abs(p[:, 0]) - .158, (p[:, 1] - y - .556) * 1.1)
        class Skin:
            def height(_, p):
                e = grin(p[:, 0], p[:, 1])[0]; d, a = np.abs(p[:, 2] + .022), p[:, 0] + p[:, 1]
                return stuffing(p) + nap(p) * .0007 - .0050 * front(p) * np.exp(-(e / .0075) ** 2) - .0035 * np.exp(-(d / .007) ** 2) - .006 * np.exp(-(d / .03) ** 2) + .0020 * stitch(d, a, .030, .0085, .0155)
            def color(_, p):
                k = np.broadcast_to(ORANGE, p.shape) * (1 + .06 * nap(p) + .04 * noise(p, 20, 6) + .04 * noise(p, 5, 11))[:, None]; k = mix(k, PINK, .55 * np.exp(-(blush(p) / .030) ** 2) * front(p)); d, a = np.abs(p[:, 2] + .022), p[:, 0] + p[:, 1]
                k = k * (1 - .22 * np.exp(-(d / .006) ** 2))[:, None]; k = mix(k, CREAM, .92 * smoothstep(.35, .6, stitch(d, a, .030, .0085, .0155))); return mix(k, NIGHT, (1 - smoothstep(.0042, .0066, grin(p[:, 0], p[:, 1])[0])) * front(p) * .95), np.full(len(p), .12)
        def hold(p): k = {T: .9 * np.exp(-(np.linalg.norm((p - at(x, .548, .090)) / [.066, .060, .075], axis=1)) ** 2) for T, x in (("L", .155), ("R", -.155))}; return {"cheekL": k["L"], "cheekR": k["R"], "head": 1 - k["L"] - k["R"]}
        t.add("head", f, Skin(), hold, 230, mirror="half", dens=1.35, step=.0062, label=lambda p, n: (p[:, 2] < -.022).astype(int), box=(at(-.03, .40, -.17), at(.33, .75, .17)))
        # Eyes: big, close together, a little lower than straight ahead.
        r = .061; top = onto(f, at(.071, .640, 0)[None], (0, 0, -1), 1.0)[0]; n = unit(A(.10, -.20, 1)); C = top + n * (.026 - r); eyes(t, C, n, r, rgb("#5a2d8c"), ORANGE * .80, NIGHT, over=1.10)
        # A swirl lies over each eye. The game hides it, and turns it when he is dizzy.
        for k, T in ((np.ones(3), "L"), (FLIP, "R")):
            c, z = C * k, n * k; x = unit(np.cross([0, 1., 0], z)); F = np.stack([x, np.cross(z, x), z], 1); t.bone("swirl" + T, c, "head")
            def swirl(p, c=c, F=F): u = unit((p - c) @ F); a = np.arccos(np.clip(u[:, 2], -1, 1)); w = np.sin(np.arctan2(u[:, 1], u[:, 0]) + a * 11.5); return mix(np.broadcast_to(rgb("#fffaf0"), p.shape), rgb("#5a2d8c"), smoothstep(-.12, .12, w - .05)), np.full(len(p), .7)
            t.add("swirl" + T, egg(c, r * 1.05), Print(swirl), one("swirl" + T), geo=cap(c, r * 1.05, 62, 3, 14, F), dens=1.7, own=False, flags=(0, 0, .15, 0))
        # Brows: thick soft rolls, so that a child sees his mood from far away.
        b = np.array([(x, y + h, 0) for x, h in ((.030, .700), (.071, .714), (.116, .697))]); b = np.stack([b[:, 0], b[:, 1], np.full(3, .082)], 1); L = spline(b, 12); R = .0135 * np.sin(np.linspace(.5, math.pi - .5, 12)) ** .5; t.pair("brow", b[1], "head")
        t.add("brow", None, Felt(lambda p: np.broadcast_to(INK, p.shape)), one("browL"), geo=sweep(L[[0, 2, 6, 9, 11]], R[[0, 2, 6, 9, 11]] * A(.5, 1, 1.1, 1, .5), 6, up=(0, 1, 0)), mirror=True, own=False)
        # The open mouth waits inside his head.
        m = onto(f, at(0, .548, 0)[None], (0, 0, -1), 1.0)[0]; t.bone("mouth", m, "head"); g = cap(np.zeros(3), 1, 90, 3, 18, np.eye(3)); flat = onto(f, np.stack([g.v[:, 0] * .078, m[1] + g.v[:, 1] * .042, np.zeros(len(g.v))], 1), (0, 0, -1), 1.0); g = Geo(flat + A(0, 0, .005), g.f, g.seams)
        t.add("mouth", None, Print(lambda p: (mix(np.broadcast_to(rgb("#4a1236"), p.shape), rgb("#ff7f8e"), 1 - smoothstep(.030, .033, np.hypot(p[:, 0] - m[0], (p[:, 1] - m[1] + .034) * 1.2))), np.full(len(p), .35))), one("mouth"), geo=g, dens=1.2, own=False)

    def arms(s):
        """Short arms with big mittens, sewn to his sides."""
        t, y = s.toy, MIDDLE[1]; P = [A(.612, y, .0), A(.665, y - .012, .006), A(.720, y - .010, .012), A(.775, y, .018)]
        for T, k, ring in (("L", np.ones(3), "ring3"), ("R", FLIP, "ring9")): t.bone("arm" + T, P[0] * k, ring); t.bone("fore" + T, P[1] * k, "arm" + T); t.bone("hand" + T, P[3] * k, "fore" + T)
        L = spline(P, 7); x = lambda p: p[:, 0]; cuff = lambda p: x(p) - .752
        def hold(p): a, b = smoothstep(.640, .690, x(p)), smoothstep(.750, .778, x(p)); return {"armL": 1 - a, "foreL": a * (1 - b), "handL": a * b}
        t.add("arm", None, Felt(lambda p: mix(mix(CREAM[None], CLOTH[0], np.floor(x(p) / .0212) % 2) * np.ones((len(p), 1)), INK, .25 * np.exp(-((x(p) / .0212 + .5) % 1 - .5) ** 2 / .006)), lambda p: -.003 * np.exp(-((x(p) / .0212 + .5) % 1 - .5) ** 2 / .01)), hold, geo=sweep(L, np.full(7, .0235), 8), mirror=True)
        c = P[3] + A(.050, .004, 0); f = lambda p: weld(egg(c, (.080, .068, .052)), egg(c + A(-.014, .062, .014), (.031, .050, .031), (0, 0, -14)), k=.026)(p) - .003 * noise(p, 14, 5)
        t.add("mitten", lambda p: np.minimum(f(p), roll((.764, y - .001, .017), (.778, y, .018), .035)(p)), Felt(lambda p: mix(np.broadcast_to(LIME, p.shape), ORANGE, 1 - smoothstep(-.001, .001, x(p) - .792)), lambda p: stuffing(p) - .004 * np.exp(-(cuff(p) / .005) ** 2)), one("handL"), 78, mirror=True, step=.005, box=(c - A(.13, .11, .09), c + A(.13, .16, .09)))

    def purse(s):
        """The curtain, sewn half shut. Four rings of bones pull it over the hole or gather it at the edge."""
        t, y = s.toy, MIDDLE[1]; R = (.524, .465, .395, .315, .225); H = (.002, .008, .013, .018, .022); N, n = 18, len(R); a = np.linspace(0, math.tau / 3, N // 3 * 2 + 1) - math.pi / 2 / N      # it begins in the depth of a fold, where nobody sees the edge
        for i in range(4): t.bone(f"purse{i}", MIDDLE, "wheel")
        v = [(math.sin(b) * r, y + math.cos(b) * r, h * math.sin(N * b) + .002) for b in a for r, h in zip(R, H)]; f = [(i * n + j, i * n + j + 1, i * n + n + j + 1, i * n + n + j) for i in range(len(a) - 1) for j in range(n - 1)]; g = Geo(v, f); q = f[0]
        if np.cross(g.v[q[1]] - g.v[q[0]], g.v[q[2]] - g.v[q[0]])[2] < 0: g = g.flip()
        def hold(p): k = np.interp(-far(p), [-r for r in R], range(n)); rim = np.clip(1 - k, 0, 1); return {**{b: w * rim for b, w in on_rings(p).items()}, **{f"purse{i}": np.clip(1 - np.abs(k - i - 1), 0, 1) for i in range(4)}}
        fold = lambda p: np.interp(far(p), R[::-1], H[::-1]) * np.sin(N * around(p)); hem = lambda p: far(p) - .262
        def paint(p): k = np.broadcast_to(rgb("#c22f86"), p.shape); k = mix(k, rgb("#6a1758"), .7 * (1 - smoothstep(-.95, .1, np.sin(N * around(p))))); return mix(k, CREAM, .95 * smoothstep(.35, .6, stitch(np.abs(hem(p)), around(p) * .262, .0305, .011, .006)))
        t.add("purse", lambda p: p[:, 2] - .002 - fold(p), Felt(paint, lambda p: fold(p) * .8 - .004 * np.exp(-(hem(p) / .008) ** 2)), hold, geo=g, dens=.75, own=False, flags=(.10, 0, 0, SATIN), copies=[spin(d) @ m for d in (0, 120, 240) for m in (np.eye(3), np.diag([-1., 1, -1]))])

    def butterfly(s):
        """She flies along +z. Her wings turn around her body."""
        t = s.toy; c = A(0, .64, .26); t.bone("fly", c); t.pair("wing", c + A(.004, .002, 0), "fly"); g = sweep([c + A(0, 0, z) for z in (-.040, -.020, .010, .030, .042)], A(.005, .010, .011, .012, .004), 6, up=(0, 1, 0)); t.add("body", None, Felt(lambda p: np.broadcast_to(INK, p.shape)), one("fly"), geo=g, own=False, dens=.8)
        wing = lambda way, long, wide, back: (lambda q: Geo(q.v @ turn(ry=way).T + c + A(.004, .002, back), q.f, q.seams))(petal(long, wide, .006, 5)); g = join(wing(62, .085, .034, .008), wing(118, .062, .028, -.010))
        dots = lambda p: np.minimum(np.hypot(p[:, 0] - .064, p[:, 2] - c[2] - .036) - .013, np.hypot(p[:, 0] - .048, p[:, 2] - c[2] + .028) - .010)
        t.add("wing", None, Felt(lambda p: mix(mix(np.broadcast_to(rgb("#2fc4ff"), p.shape), rgb("#1b6fe0"), 1 - smoothstep(.012, .034, p[:, 0])), rgb("#ffffff"), 1 - smoothstep(-.001, .001, dots(p)))), one("wingL"), geo=g, mirror=True, own=False, flags=(.35, .10, 0, FELT), dens=1.2)

    def stars(s):
        """Two stuffed stars, one for each time that somebody flew through him."""
        t = s.toy
        for i in range(2):
            c = A(.22 * (2 * i - 1), .64, .26); t.bone(f"star{i}", c); a = np.arange(10) / 10 * math.tau; r = np.where(np.arange(10) % 2, .032, .066); v = [c + A(0, 0, .022), *[c + A(math.sin(b) * q, math.cos(b) * q, 0) for b, q in zip(a, r)], c - A(0, 0, .022)]
            f = [(0, 1 + (k + 1) % 10, 1 + k) for k in range(10)] + [(11, 1 + k, 1 + (k + 1) % 10) for k in range(10)]; edge = lambda p, c=c: np.linalg.norm((p - c)[:, :2], axis=1)
            t.add(f"star{i}", None, Felt(lambda p, e=edge: mix(np.broadcast_to(rgb("#ffd83a"), p.shape), rgb("#fff6c0"), 1 - smoothstep(.0, .045, e(p)))), one(f"star{i}"), geo=Geo(v, f, [(1 + k, 1 + (k + 1) % 10) for k in range(10)]), own=False, flags=(.1, .16, 0, FELT))

    def ghost(s):
        """A small white felt monkey who flies with his arms up: here is the way."""
        t = s.toy; at = lambda x, y, z=0: MIDDLE + A(x, y, z); t.bone("ghost", MIDDLE); half = lambda g: [g, Geo(g.v * FLIP, [f[::-1] for f in g.f])]
        limb = lambda *P, r=.022: sweep(np.array([at(*p) for p in P]), np.array([r, r * .95, r * 1.25, r * .4]), 5, up=(0, 0, 1)); egg_ = lambda c, r, n=10, m=5: Geo(ball(1.0, n, m).v * r + at(*c), ball(1.0, n, m).f)
        parts = [egg_((0, .118), A(.068, .062, .030)), egg_((0, -.005), A(.052, .078, .028)), *half(egg_((.074, .126), A(.028, .028, .014), 7, 4)), *half(limb((.030, .040), (.086, .078), (.128, .158), (.136, .186))), *half(limb((.024, -.058), (.050, -.112), (.066, -.168), (.084, -.184))), sweep(np.array([at(*p) for p in [(.0, -.060, -.02), (-.060, -.090, -.03), (-.112, -.066, -.03), (-.118, -.018, -.03)]]), np.array([.013, .012, .011, .005]), 5, up=(0, 0, 1))]
        t.add("ghost", None, Felt(lambda p: mix(np.broadcast_to(rgb("#efe6f6"), p.shape), rgb("#b9a6e0"), smoothstep(.0, .02, -p[:, 2]))), one("ghost"), geo=join(*parts), own=False, dens=.5, flags=(.2, .06, 0, FELT))
