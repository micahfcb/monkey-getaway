"""The beaver on his dam: the monkey pattern grown big and round, with a snout, two felt teeth, a flat quilted tail and a quiff that he is proud of.
He is sewn at the size of the hero. The game draws him `size` times as big, so his cloth looks coarser, like that of a big cheap toy from a fair."""
import math
from monkey import A, Monkey, Plush, Print, side, disc, line2, stitch
from plush import rgb, mix, unit, noise, smoothstep
import numpy as np
from geo import Geo, ball, spline, box, bevel
from field import egg, roll, slab, weld, smin, turn, onto, pull
from queen import Felt, one, SATIN, FELT

BEAVER = dict(
    fur="#79535b", dark="#4f3247", tan="#efd7ae", paw="#573a4e", pad="#e0a070", thread="#c79ab0", eye="#3b2416", cheek="#ea8f8a", tongue="#e07f7c", lid="#a9798f", lash="#2a1420",
    head=A(0, .800, .010), skull=A(.196, .176, .180), jowl=(A(.098, .715, .055), A(.122, .092, .112)), nape=(A(0, .705, -.050), A(.185, .120, .130)),
    muzzle=(A(.050, .728, .176), A(.074, .058, .066)), eye_at=A(.076, .846), eye_r=.050, eye_out=.024, eye_aim=(.16, .20, 1), ear=A(.178, .935, -.030), ear_r=.056, ear_turn=22,
    belly=(A(0, .345, .0), A(.286, .238, .245)), chest=(A(0, .520, -.004), A(.178, .150, .150)), tummy=(A(0, .325, .085), A(.218, .195, .200)), bum=(A(0, .250, -.050), A(.232, .165, .190)),
    shoulder=A(.160, .565, .010), elbow=A(.325, .490, .010), wrist=A(.485, .425, .020), arm=(.064, .058, .056), hand=1.62,
    hip=A(.135, .190, .010), knee=A(.143, .130, .018), ankle=A(.150, .080, .014), leg=(.100, .084, .068), foot=1.0,
    faces=dict(body=640, head=470, hand=92, foot=92), panel=.106, under=-.3, sleeves=.370, mouth=(.078, 2.3), sleeve_at=.135, lump=.006, seed=17,
)
QUILT = .092      # one square of the quilted tail


class Beaver(Monkey):
    def __init__(s): super().__init__("beaver", **BEAVER)
    def food(s): pass
    def label(s): pass

    def skeleton(s):
        super().skeleton(); t = s.toy; keep = [b for b in t.bones if not b[0].startswith("tail")]; t.bones[:] = keep
        t.bone("belly", (0, s.q["tummy"][0][1], .15), "hips"); t.bone("teeth", (0, .690, .200), "head")
        for i, z in enumerate((-.205, -.340, -.475, -.610)): t.bone(f"flap{i}", (0, .150, z), f"flap{i - 1}" if i else "hips")

    def hold(s, p):
        """The middle of the belly has a bone of its own: it gives way when something hits it, and it wobbles when he laughs."""
        w = super().hold(p); x = np.abs(p * [1, 0, 0]) + p * [0, 1, 1]; a, d = s.q["hip"], s.q["ankle"] - s.q["hip"]; off = np.linalg.norm(x - a - np.clip((x - a) @ d / (d @ d), 0, 1)[:, None] * d, axis=1); own = 1 - smoothstep(.080, .150, off)      # a short leg must not pull the big belly along
        for b in ("legL", "legR", "shinL", "shinR"): w["hips"] = w["hips"] + w[b] * (1 - own); w[b] = w[b] * own
        c = A(0, s.q["tummy"][0][1] + .02, .24); near = np.linalg.norm((p - c) / A(.20, .19, .16), axis=1); k = (1 - smoothstep(.25, 1.05, near)) * .9; hips, chest = w["hips"], w["chest"]
        return {**w, "hips": hips * (1 - k), "chest": chest * (1 - k), "belly": (hips + chest) * k}

    def head(s):
        q, c = s.q, s.colors; H = q["head"]; ex, ey = q["eye_at"]; mz, mr = q["muzzle"]
        skull = weld(weld(egg(H, q["skull"]), egg(*q["jowl"]), k=.13), egg(*q["nape"]), k=.12)
        pads = egg(mz, mr); chin = egg((0, .668, .150), (.070, .040, .058)); f0 = weld(weld(skull, chin, k=.05), pads, k=.034); s.nose = A(0, .780, .234)
        f = side(lambda p: f0(p) - s.lump(p)); s.skull = f
        front = lambda p: smoothstep(.0, .05, p[:, 2] - H[2] - .02); low = lambda p: smin(np.hypot(np.abs(p[:, 0]) - .052, (p[:, 1] - .722) * 1.12) - .082, np.hypot(p[:, 0], (p[:, 1] - .690) * 1.1) - .088, .03)
        cleft = line2([(0, .752), (0, .694)]); grin = line2(spline([(-.118, .722), (-.095, .690), (-.050, .676), (0, .694), (.050, .676), (.095, .690), (.118, .722)], 30))
        drawn = lambda p: np.minimum(cleft(p[:, 0], p[:, 1])[0], grin(p[:, 0], p[:, 1])[0])
        def snout_seam(p): return low(p), np.arctan2(p[:, 0], p[:, 1] - .72) * .11, front(p)
        def crown(p): return p[:, 0], p[:, 1] - p[:, 2], (1 - smoothstep(.02, .07, p[:, 2])) * 1.
        def side_seam(p): return p[:, 2] - H[2] + .035, p[:, 1], smoothstep(.09, .12, np.abs(p[:, 0]))
        def shape(p):
            e = drawn(p); on = front(p); h = -on * .0042 * np.exp(-(e / .007) ** 2)
            for x, y in ((.062, .742), (.092, .728), (.066, .712)): h = h - on * .0030 * np.exp(-(np.hypot(np.abs(p[:, 0]) - x, p[:, 1] - y) / .006) ** 2)      # where whiskers would be, three tufted dots
            return h
        def paint(p, k):
            on = front(p); k = mix(k, c["dark"], .16 * smoothstep(.0, .15, p[:, 1] - H[1]) * (1 - on)); k = mix(k, c["tan"], (1 - smoothstep(-.0015, .0015, low(p))) * on)
            r = np.hypot((np.abs(p[:, 0]) - .134) / 1.1, p[:, 1] - .775); k = mix(k, c["cheek"], .60 * np.exp(-(r / .030) ** 2) * on)
            for x, y in ((.062, .742), (.092, .728), (.066, .712)): k = mix(k, c["dark"], (1 - smoothstep(.0035, .0055, np.hypot(np.abs(p[:, 0]) - x, p[:, 1] - y))) * on * .8)
            return mix(k, c["lash"], (1 - smoothstep(.0028, .0050, drawn(p))) * on * .95)
        look = Plush(q["fur"], [snout_seam, crown, side_seam], paint, shape, q["thread"], pile=lambda p: 1 - .55 * front(p) * (1 - smoothstep(-.01, .0, low(p))))
        s.toy.add("head", f, look, lambda p: {"head": np.ones(len(p))}, q["faces"]["head"] / 2, mirror="half", dens=1.15, step=.0068, label=lambda p, n: (p[:, 2] < H[2] - .035).astype(int), box=((-.03, .55, -.24), (.27, 1.02, .31)))
        # The nose is a satin button of its own.
        r = A(.050, .034, .034); g = ball(1.0, 12, 7); s.toy.add("nose", egg(s.nose, r), Print(lambda p: (mix(np.broadcast_to(rgb("#38202f"), p.shape), rgb("#7a5468"), .7 * smoothstep(.2, .9, (p[:, 1] - s.nose[1]) / r[1])), np.full(len(p), .7))), one("head"), geo=Geo(g.v * r + s.nose, g.f, g.seams), dens=.8, flags=(0, 0, 0, SATIN))
        E, R = q["ear"], q["ear_r"]; m = turn(ry=q["ear_turn"], rz=-24); ef = lambda p: egg((0, 0, 0), (R, R * 1.05, R * .46))((p - E) @ m) - .4 * s.lump(p); ring = lambda p: (lambda u: np.where(u[:, 2] > 0, np.hypot(u[:, 0], u[:, 1]) - R * .62, 1.))((p - E) @ m)
        s.toy.add("ear", ef, Plush(q["fur"], [lambda p: (ring(p), np.arctan2(p[:, 1] - E[1], p[:, 0] - E[0]) * R * .62, np.ones(len(p)))], lambda p, k: mix(k, c["pad"], .75 * (1 - smoothstep(-.0015, .0015, ring(p)))), None, q["thread"]), lambda p: {"earL": np.ones(len(p))}, geo=disc(ef, E, m, R, 12), mirror=True)

    def feet(s):
        """Webbed feet of thick felt, with two stitched folds."""
        q, c = s.q, s.colors; K = q["ankle"]; m = turn(ry=14); ins = lambda p: (p - A(K[0], 0, K[2])) @ m; toe = lambda x, z: roll((x * .35, .030, .03), (x, .024, z), .036, .026)
        f = lambda p: weld(weld(egg((0, .040, .015), (.070, .042, .082)), *[toe(x, z) for x, z in ((-.066, .135), (0, .158), (.066, .135))], k=.050), roll((0, K[1] + .02, 0), (0, .05, 0), .062, .060), k=.03)(ins(p)) - .4 * s.lump(p)
        folds = lambda p: np.abs(np.abs(ins(p)[:, 0]) - .012 - .20 * np.maximum(ins(p)[:, 2] - .02, 0)); far = lambda p: smoothstep(.030, .055, ins(p)[:, 2])
        paint = lambda p: mix(np.broadcast_to(c["pad"], p.shape), c["dark"], (.55 * np.exp(-(folds(p) / .0042) ** 2) * far(p))[:, None][:, 0] + .25 * (1 - smoothstep(.0, .02, p[:, 1])))
        s.toy.add("foot", f, Felt(paint, lambda p: -.0040 * np.exp(-(folds(p) / .008) ** 2) * far(p)), lambda p: (lambda n: {"shinL": n, "footL": 1 - n})(smoothstep(K[1] - .016, K[1] + .016, p[:, 1])), q["faces"]["foot"], mirror=True, step=.006, flags=(0, 0, 0, FELT), label=lambda p, n: (p[:, 1] < .020).astype(int), box=(A(K[0] - .15, -.03, K[2] - .13), A(K[0] + .19, K[1] + .12, K[2] + .22)))

    def tail(s):
        """A flat paddle, stuffed and quilted: lines of stitches cross, and between them the cloth stands up like small pillows."""
        c = s.colors; y, z0, long, n = .150, -.165, .570, 14; rows = np.array([0, .10, .20, .32, .45, .58, .71, .83, .93, .985]); wide = lambda t: np.interp(t, (0, .10, .28, .50, .72, .88, .96, 1), (.054, .066, .122, .182, .202, .172, .116, .040)); thick = lambda t: np.interp(t, (0, .25, .8, 1), (.050, .042, .032, .012))
        a = np.arange(n) / n * math.tau; v = [(math.cos(b) * wide(t), y + math.sin(b) * thick(t), z0 - long * t) for t in rows for b in a]; v += [(0, y, z0 - long * 1.005)]; k = len(rows)
        f = [(i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n) for i in range(k - 1) for j in range(n)] + [((k - 1) * n + j, len(v) - 1, (k - 1) * n + (j + 1) % n) for j in range(n)]
        g = Geo(v, f, [(i * n + j, i * n + n + j) for j in (0, n // 2) for i in range(k - 1)] + [((k - 1) * n + j, len(v) - 1) for j in (0, n // 2)])
        if np.cross(g.v[f[0][1]] - g.v[f[0][0]], g.v[f[0][2]] - g.v[f[0][0]]) @ (g.v[f[0][0]] - A(0, y, z0)) < 0: g = g.flip()
        def cross(p): a, b = (p[:, 0] + p[:, 2] + 9) / QUILT, (p[:, 0] - p[:, 2] + 9) / QUILT; near = lambda x: np.abs((x + .5) % 1 - .5) * QUILT * .707; return near(a), near(b), b * QUILT * .707, a * QUILT * .707
        rim = lambda p: wide((z0 - p[:, 2]) / long) - np.abs(p[:, 0])
        def puff(p): d, e, *_ = cross(p); on = smoothstep(.004, .020, rim(p)); return on * .0090 * np.minimum(1, (np.minimum(d, .02) * np.minimum(e, .02)) / .0004) ** .55 + noise(p, 30, 9) * .0012
        def paint(p):
            d, e, x, y_ = cross(p); k = np.broadcast_to(rgb("#4f7f86"), p.shape); k = mix(k, rgb("#3a6470"), np.exp(-(np.minimum(d, e) / .007) ** 2) * .6); th = np.maximum(stitch(d, x, .016, .0052, .0042), stitch(e, y_, .016, .0052, .0042)); return mix(mix(k, rgb("#f3dcae"), th * .95), rgb("#f0c46a"), 1 - smoothstep(.011, .013, rim(p)))
        def hold(p): r = np.interp(-p[:, 2], (.175, .235, .340, .475, .610), (-1, 0, 1, 2, 3)); return {"hips": np.clip(-r, 0, 1), **{f"flap{i}": np.clip(1 - np.abs(r - i), 0, 1) for i in range(4)}}
        s.toy.add("tail", None, Felt(paint, puff), hold, geo=g, dens=1.05, flags=(0, 0, 0, FELT)); s.toy.parts[-1].bump = 1.2

    def extra(s):
        s.quiff(); s.teeth(); s.bow()

    def quiff(s):
        """The hair that he combs every morning: one big wave to the front and a smaller one behind it."""
        top = s.q["head"][1] + s.q["skull"][1]; at = lambda x, y, z: (x, top + y, z)
        s.lock([at(-.040, -.034, .020), at(-.052, .050, .030), at(.010, .092, .072), at(.082, .064, .100)], .066, .030, sides=9)
        s.lock([at(.020, -.030, -.040), at(.020, .046, -.052), at(.074, .074, -.030), at(.128, .044, -.006)], .054, .024, name="tuft2", sides=8)

    def teeth(s):
        """Two pads of soft felt. They hang over the lower lip, and one is a little longer."""
        for x, long in ((.0335, .108), (-.0335, .100)):
            c = A(x, .692 - long / 2, .212); half = A(.0315, long / 2, .015); m = turn(rx=5, rz=-2 if x > 0 else 3); g = bevel(box(*(half * 2)), .009, 1, seams=False); g = Geo(g.v @ m.T + c, g.f, g.seams)
            paint = lambda p, c=c, m=m, half=half: (lambda u: mix(np.broadcast_to(rgb("#fff6e2"), p.shape), rgb("#d9b98a"), .55 * smoothstep(.015, .055, u[:, 1]) + .5 * np.exp(-((half[0] - .0055 - np.abs(u[:, 0])) / .0014) ** 2) * (np.sin(u[:, 1] * 900) > -.1)))((p - c) @ m)
            s.toy.add("tooth", None, Felt(paint), one("teeth"), geo=g, dens=1.1, own=False, flags=(.12, 0, 0, FELT))

    def bow(s):
        """A satin bow tie, sewn on by hand."""
        c = A(0, .560, .196); blob = lambda x, w: egg((x, 0, 0), (w, .040, .020)); m = turn(rx=-14)
        f = lambda p: (lambda u: np.minimum(weld(egg((.066, 0, 0), (.062, .052, .026)), roll((.0, 0, 0), (.035, 0, 0), .014, .026), k=.02)(np.abs(u) * [1, 0, 0] + u * [0, 1, 1]), egg((0, 0, .008), (.022, .026, .022))(u)))((p - c) @ m)
        dots = lambda p: (lambda u: np.hypot(((u[:, 0] + 9.012) % .034) - .017, ((u[:, 1] + 9 + .017 * (np.floor((u[:, 0] + 9.012) / .034) % 2)) % .034) - .017))((p - c) @ m)
        folds = lambda p: (lambda u: .0035 * np.sin(np.arctan2(u[:, 1], np.abs(u[:, 0]) + .004) * 7) * np.exp(-(np.abs(u[:, 0]) / .05) ** 2))((p - c) @ m)
        s.toy.add("bow", f, Felt(lambda p: mix(np.broadcast_to(rgb("#e9ad35"), p.shape), rgb("#fff0c4"), 1 - smoothstep(.0062, .0080, dots(p))), folds), one("chest"), 110, step=.0045, dens=.95, own=False, flags=(.05, 0, 0, SATIN), box=(c - A(.16, .09, .08), c + A(.16, .09, .08)))
