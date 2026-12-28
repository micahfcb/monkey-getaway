"""One sewing pattern for all monkeys. `SPEC` holds the measures of the hero. The others change measures, and so their bodies.
The rest pose has the arms out to the sides, a little low, because they must reach from straight up to straight down."""
import math
from plush import Toy, rgb, mix, unit, noise, smoothstep, FLIP      # before numpy: it sets the number of threads
import numpy as np
from field import egg, roll, rope, weld, smin, turn, onto, cut, pull
from geo import Geo, spline, sweep, box

A = lambda *x: np.array(x, float)
side = lambda f: lambda p: f(np.abs(p) * [1, 0, 0] + p * [0, 1, 1])     # the same form on both sides

SPEC = dict(
    fur="#83583f", dark="#664331", tan="#cfa983", pad="#cc917a", thread="#6d4731", eye="#4a2a18", cheek="#e58e7e", tongue="#e07f7c",
    head=A(0, .800, -.005), skull=A(.222, .192, .195), jowl=(A(.095, .712, .050), A(.122, .092, .112)), nape=(A(0, .735, -.075), A(.155, .115, .115)),
    muzzle=(A(0, .702, .150), A(.112, .070, .076)), eye_at=A(.080, .797), eye_r=.060, eye_out=.021, eye_aim=(.62, .35, 1), mask=(.088, .150, .086),
    ear=A(.243, .800, -.012), ear_r=.086, ear_turn=28, ear_n=12, mouth=(.034, 1.0),
    belly=(A(0, .372, .004), A(.166, .162, .146)), chest=(A(0, .515, -.004), A(.120, .125, .104)), tummy=(A(0, .350, .062), A(.126, .122, .104)), bum=(A(0, .300, -.040), A(.152, .128, .122)),
    shoulder=A(.105, .530, -.002), elbow=A(.300, .472, -.006), wrist=A(.478, .418, .006), arm=(.062, .056, .055), hand=1.26,
    hip=A(.088, .272, .002), knee=A(.112, .182, .012), ankle=A(.128, .102, .002), leg=(.084, .074, .067), foot=1.2,
    tail=[(0, .285, -.115), (0, .245, -.225), (0, .262, -.345), (0, .355, -.425), (0, .475, -.430), (0, .570, -.365), (0, .590, -.275)], tail_r=.031,
    faces=dict(body=700, head=380, hand=88, foot=68), seed=0, panel=.100, under=.72, sleeves=-1.0, sleeve_at=.055, lump=.005, hk=1.0, tuft=1.0,
)


def grown(body=(1, 1, 1), head=(1, 1, 1), leg=1.0, limb=1.0, arm=1.0, legs=None, ear=1.0, apart=0.0, **more):
    """Measures of a relative of the hero: every number of SPEC, stretched part by part."""
    b, h, q = A(*body), A(*head), dict(SPEC); hip = SPEC["hip"][1]; Y = lambda y: y * leg if y < hip else hip * leg + (y - hip) * b[1]; P = lambda p: A(p[0] * b[0], Y(p[1]), p[2] * b[2]); neck = .600; N = Y(neck); hk = float(np.cbrt(h.prod()))
    H = lambda p: A(p[0] * h[0], N + (p[1] - neck) * h[1], p[2] * h[2]); legs = legs or limb
    for k in ("belly", "chest", "tummy", "bum"): q[k] = (P(q[k][0]), q[k][1] * b)
    q["shoulder"] = P(q["shoulder"]); q["elbow"] = q["shoulder"] + (SPEC["elbow"] - SPEC["shoulder"]) * arm; q["wrist"] = q["shoulder"] + (SPEC["wrist"] - SPEC["shoulder"]) * arm; q["arm"] = tuple(x * limb for x in SPEC["arm"]); q["leg"] = tuple(x * legs for x in SPEC["leg"])
    q["hand"] = more.pop("hand", SPEC["hand"] * limb); q["foot"] = more.pop("foot", SPEC["foot"] * legs); q["hip"] = P(q["hip"]); an = P(SPEC["ankle"]); an[1] = SPEC["ankle"][1] * q["foot"] / SPEC["foot"]; an[0] += apart; q["ankle"] = an; q["knee"] = (q["hip"] + an) / 2 + A(.004, 0, .010)
    for k in ("head",): q[k] = H(q[k])
    q["skull"] = q["skull"] * h; q["jowl"] = (H(q["jowl"][0]), q["jowl"][1] * h); q["nape"] = (H(q["nape"][0]), q["nape"][1] * h); q["muzzle"] = (H(q["muzzle"][0]), q["muzzle"][1] * h); q["eye_at"] = A(q["eye_at"][0] * h[0], H((0, q["eye_at"][1], 0))[1]); q["eye_r"] *= hk; q["eye_out"] *= hk; q["mask"] = (q["mask"][0] * hk, q["mask"][1] * h[0], q["mask"][2] * h[1])
    q["ear"] = H(q["ear"]) + A(.045 * (ear - 1), .02 * (ear - 1), 0); q["ear_r"] *= hk * ear; q["hk"] = hk; q["tuft"] = hk; t0 = A(*q["tail"][0]); q["tail"] = [tuple(P(t0) + (A(*p) - t0) * (.4 + .6 * hk)) for p in q["tail"]]; q["tail_r"] *= (1 + limb) / 2
    return {**q, **more}


# ------------------------------------------------------------------ cloth

def nap(p):
    """Very short dense pile, without a direction. The finest hairs come from the shared tile while the game draws."""
    return noise(p, 105, 3) + .6 * noise(p, 210, 5)


def stuffing(p):
    """Soft dents, because wool never fills a toy evenly."""
    return noise(p, 9, 13) * .0058 + noise(p, 19, 14) * .0014


class Plush:
    """Short dense pile, sewn from panels. seams: functions p -> (distance, place along the seam, strength).
    paint: function (p, color) -> color for panels and prints. shape: more height, function of p. pile: how rough, a number or a function of p."""
    def __init__(s, base, seams=(), paint=None, shape=None, thread=None, pile=1.0, gloss=.12):
        s.base, s.seams, s.paint, s.shape, s.thread, s.pile, s.gloss = rgb(base), seams, paint, shape, None if thread is None else rgb(thread), pile, gloss

    def height(s, p):
        k = s.pile(p) if callable(s.pile) else s.pile; h = (nap(p) * .00090 + stuffing(p)) * k
        for seam in s.seams:
            d, a, on = seam(p); d = np.abs(d)
            h += on * (-.0026 * np.exp(-(d / .0062) ** 2) - .0052 * np.exp(-(d / .030) ** 2) + .0008 * np.sin(a * 120 + 2.6 * noise(p, 18, 4)) * np.exp(-((d - .018) / .016) ** 2))
            h += on * .0007 * stitch(d, a)
        return h + (s.shape(p) if s.shape else 0)

    def color(s, p):
        c = np.broadcast_to(s.base, p.shape).copy()
        if s.paint: c = s.paint(p, c)
        c = c * (1 + .080 * nap(p) + .035 * noise(p, 24, 6) + .035 * noise(p, 4.5, 11))[:, None]
        for seam in s.seams:
            d, a, on = seam(p); d = np.abs(d); c = c * (1 - on * (.22 * np.exp(-(d / .0050) ** 2) + .07 * np.exp(-(d / .022) ** 2)))[:, None]
            if s.thread is not None: c = mix(c, s.thread, on * stitch(d, a) * .26)
        return c, np.full(len(p), s.gloss)


def stitch(d, a, step=.027, wide=.0046, reach=.0080):
    """Short threads across the seam."""
    k = np.abs((a / step + .5) % 1 - .5) * step; return np.exp(-(k / wide * 1.5) ** 2) * (1 - smoothstep(reach * .75, reach, d))


class Print:
    """A smooth thing with a gloss, such as an eye. draw(p) -> (srgb, gloss)."""
    def __init__(s, draw, bump=None): s.draw, s.bump = draw, bump
    def height(s, p): return s.bump(p) if s.bump else np.zeros(len(p))
    def color(s, p): return s.draw(p)


def line2(points):
    """Distance to a drawn line in the front view, and the place along it."""
    P = np.asarray(points, float); at = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))])
    def f(x, y):
        best, where = np.full(len(x), 9.), np.zeros(len(x))
        for a, b, s in zip(P, P[1:], at):
            d = b - a; L = d @ d; t = np.clip(((x - a[0]) * d[0] + (y - a[1]) * d[1]) / L, 0, 1); e = np.hypot(x - a[0] - t * d[0], y - a[1] - t * d[1]); m = e < best; best[m] = e[m]; where[m] = s + t[m] * math.sqrt(L)
        return best, where
    return f


def cap(center, r, angle, rings, n, frame, start=0.0):
    """A piece of a sphere around the third axis of `frame`."""
    v, f = [], []; t0 = math.radians(start)
    if not start: v.append((0, 0, r))
    for i in range(1, rings + 1):
        t = t0 + (math.radians(angle) - t0) * i / rings; v += [(r * math.sin(t) * math.cos(a), r * math.sin(t) * math.sin(a), r * math.cos(t)) for a in np.arange(n) / n * math.tau]
    if not start: f += [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    o = 0 if start else 1
    for k in range(rings - 1): f += [(o + k * n + i, o + (k + 1) * n + i, o + (k + 1) * n + (i + 1) % n, o + k * n + (i + 1) % n) for i in range(n)]
    return Geo(np.array(v) @ np.array(frame).T + center, f, [(0, 0)])


def eyes(t, C, n, r, eye, skin, lash, bone="head", over=1.05):
    """Two sewn eyes: a white, a dark pupil that turns, and a lid. C: middle of the left ball, n: where it looks, r: its radius. over: the lid against the ball."""
    for k, tag in ((np.ones(3), "L"), (FLIP, "R")):
        c0, n0 = C * k, n * k; x0 = unit(np.cross([0, 1., 0], n0)); y0 = np.cross(n0, x0); F0 = np.stack([x0, y0, n0], 1); loc = lambda p, c0=c0, F0=F0: unit((p - c0) @ F0)
        t.bone("pupil" + tag, c0, bone); t.bone("lid" + tag, c0, bone); ball = egg(c0, r)
        def white(p, loc=loc): u = loc(p); a = np.arccos(np.clip(u[:, 2], -1, 1)); return mix(np.broadcast_to(rgb("#fffaf0"), p.shape), rgb("#d9b9a0"), smoothstep(.80, 1.12, a) * .8 + .25 * smoothstep(.1, .7, u[:, 1])), np.full(len(p), .7)
        w = lambda p, b: {b: np.ones(len(p))}
        t.add("white" + tag, ball, Print(white), lambda p: {bone: np.ones(len(p))}, geo=cap(c0, r, 66, 3, 14, F0), dens=1.4, own=False, flags=(0, 0, .15, 0))
        def pupil(p, loc=loc):
            u = loc(p); a = np.arccos(np.clip(u[:, 2], -1, 1)); k = mix(np.broadcast_to(rgb("#140b08"), p.shape), eye * 1.75, smoothstep(.36, .56, a) * (1 - .55 * smoothstep(-.2, .5, u[:, 1]))); k = mix(k, rgb("#1c0f0a"), smoothstep(.60, .67, a))
            k = mix(k, rgb("#ffffff"), 1 - smoothstep(.125, .16, np.hypot(u[:, 0] + .17, u[:, 1] - .24))); return mix(k, rgb("#ffffff"), .85 * (1 - smoothstep(.055, .085, np.hypot(u[:, 0] - .22, u[:, 1] + .22)))), np.full(len(p), 1.)
        t.add("pupil" + tag, egg(c0, r * 1.018), Print(pupil), lambda p, b="pupil" + tag: w(p, b), geo=cap(c0, r * 1.018, 40, 3, 16, F0), dens=2.6, own=False, flags=(0, 0, .32, 0))
        # The lid is a shell that rests above the eye. The runtime turns it down around the X axis.
        up = turn(rx=-122); L = F0 @ up
        def lid(p, L=L, c0=c0): return mix(np.broadcast_to(skin, p.shape), lash, smoothstep(60, 63, np.degrees(np.arccos(np.clip(unit((p - c0) @ L)[:, 2], -1, 1))))), np.full(len(p), .12)
        t.add("lid" + tag, egg(c0, r * over), Print(lid), lambda p, b="lid" + tag: w(p, b), geo=cap(c0, r * over, 74, 4, 12, L), dens=.9, own=False)


# ------------------------------------------------------------------ the monkey

class Monkey:
    def __init__(s, name, size=512, **change):
        s.name = name; q = s.q = {**SPEC, **change}; s.toy = Toy(name, size); s.colors = {k: rgb(v) for k, v in q.items() if isinstance(v, str)}
        s.lump = lambda p: q["lump"] * noise(np.abs(p) * [1, 0, 0] + p * [0, 1, 1], 7, 21 + q["seed"])
        s.skeleton(); s.body(); s.head(); s.hands(); s.feet(); s.tail(); s.face(); s.extra(); s.food()

    # Bones. The runtime finds them by name.
    def skeleton(s):
        t, q = s.toy, s.q; hy = q["hip"][1]; cy = q["chest"][0][1]
        t.bone("hips", (0, hy + .03, 0)); t.bone("chest", (0, (hy + cy) / 2 + .02, 0), "hips"); t.bone("head", (0, q["shoulder"][1] + .085, -.01), "chest")
        sh, el, wr = q["shoulder"], q["elbow"], q["wrist"]; s.hand_frame = np.stack([a := unit(wr - el), unit(np.cross(A(0, 0, 1), a)), unit(np.cross(a, np.cross(A(0, 0, 1), a)))], 1)
        t.pair("clav", (sh[0] * .35, sh[1] - .01, 0), "chest"); t.pair("arm", sh, "clav"); t.pair("fore", el, "arm"); t.pair("hand", wr, "fore"); t.pair("bend", el, "arm"); t.pair("cuff", wr, "fore")      # bend and cuff never turn: they carry the stretch of a long arm along the sleeve
        hs = q["hand"]; at = lambda x, y, z: wr + s.hand_frame @ (A(x, y, z) * hs); s.hand_at = at
        t.pair("grip", at(.068, 0, 0), "hand"); t.pair("tip", at(.104, -.004, 0), "grip"); t.pair("thumb", at(.030, -.004, .036), "hand")
        t.pair("leg", q["hip"], "hips"); t.pair("shin", q["knee"], "leg"); t.pair("foot", q["ankle"], "shin")
        s.tail_line = spline(q["tail"], 64); joints = s.tail_joints = s.tail_line[np.linspace(4, 56, 7).astype(int)]
        for i, p in enumerate(joints): t.bone(f"tail{i}", p, f"tail{i - 1}" if i else "hips")
        t.pair("ear", q["ear"] + (q["head"] - q["ear"]) * .22, "head"); t.bone("tuft", (0, q["head"][1] + q["skull"][1] * .93, q["head"][2] + .01), "head")

    # Which bones hold a point of the body.
    def hold(s, p):
        q = s.q; x = p * [1, 1, 1]; x[:, 0] = np.abs(x[:, 0]); left = p[:, 0] >= 0; sh, el, wr = q["shoulder"], q["elbow"], q["wrist"]; hip, kn, an = q["hip"], q["knee"], q["ankle"]
        def chain(a, b, c):
            u, v = b - a, c - b; lu, lv = np.linalg.norm(u), np.linalg.norm(v); s1 = (x - a) @ u / lu; s2 = (x - b) @ v / lv; m = smoothstep(-.03, .03, (x - b) @ unit(u + v))
            return s1 * (1 - m) + (lu + s2) * m, lu, lu + lv
        ta, l1, l2 = chain(sh, el, wr); ra = q["arm"][0]
        def off(a, b): d = b - a; return np.linalg.norm(x - a - np.clip((x - a) @ d / (d @ d), 0, 1)[:, None] * d, axis=1)
        middle = smoothstep(0, .04, x[:, 0])          # both halves of the toy meet at x = 0 and must move together there
        sleeve = 1 - smoothstep(ra * 1.10, ra * 1.75, np.minimum(off(sh, el), off(el, wr)))          # the flank below the armpit stays with the chest
        arm = smoothstep(-.045, .070, ta) * sleeve; tl, k1, k2 = chain(hip, kn, an)
        inner = smoothstep(-.03, .045, x[:, 0] - .012); leg = middle * smoothstep(-.045, .055, tl) * (.25 + .75 * inner); up = smoothstep(hip[1] + .03, q["chest"][0][1] + .01, x[:, 1])
        clav = middle * smoothstep(-.12, .0, ta) * (1 - arm) * smoothstep(sh[1] - .06, sh[1] + .02, x[:, 1]) * .55
        el_ = smoothstep(l1 - .048, l1 + .048, ta); kn_ = smoothstep(k1 - .035, k1 + .035, tl)          # Sleeves end at the wrist. The hand turns inside them.
        body = (1 - arm) * (1 - leg) * (1 - clav); up_ = np.clip(ta / l1, 0, 1); low_ = np.clip((ta - l1) / (l2 - l1), 0, 1)
        w = {"chest": body * up, "hips": body * (1 - up)}
        for t, on in (("L", left), ("R", ~left)):
            w |= {"clav" + t: clav * on, "arm" + t: arm * (1 - el_) * (1 - up_) * on, "bend" + t: arm * (1 - el_) * up_ * on, "fore" + t: arm * el_ * (1 - low_) * on, "cuff" + t: arm * el_ * low_ * on, "leg" + t: leg * (1 - arm) * (1 - kn_) * on, "shin" + t: leg * (1 - arm) * kn_ * on}
        return w

    def body(s):
        q, c = s.q, s.colors; sh, el, wr, hip, kn, an = (q[k] for k in ("shoulder", "elbow", "wrist", "hip", "knee", "ankle")); ra, rl = q["arm"], q["leg"]
        torso = weld(egg(*q["belly"]), egg(*q["chest"]), k=.16); torso = weld(torso, egg(*q["tummy"]), k=.09); torso = weld(torso, egg(*q["bum"]), k=.12)
        aw, al = unit(wr - el), unit(an - kn); lip = lambda f, at, way: lambda p: -smin(-f(p), -((p - at) @ way), .030)      # cloth ends in a round lip, and the hand comes out of it
        arm = lip(weld(roll(sh * [.6, 1, 1], el, ra[0], ra[1]), roll(el, wr, ra[1], ra[2] * 1.05), k=.05), wr + aw * .012, aw); leg = lip(weld(roll(hip, kn, rl[0], rl[1]), roll(kn, an, rl[1], rl[2] * 1.05), k=.05), an + al * .012, al)
        f0 = weld(weld(torso, arm, k=.13), leg, k=.075); f = side(lambda p: f0(p) - s.lump(p)); s.torso = f
        axis = unit(el - sh); axis2 = unit(wr - el)
        def patch(p): return (np.hypot(p[:, 0] / .114, (p[:, 1] - s.belly_y) / .114) - 1) * .115                   # the light panel on the tummy
        s.belly_y = q["tummy"][0][1] + .018; scale = (q["tummy"][1][0] / .118); round_ = lambda p: patch((p - A(0, s.belly_y, 0)) / scale + A(0, s.belly_y, 0)) * scale + .8 * np.maximum(q["tummy"][0][2] + q["tummy"][1][2] * q["under"] - p[:, 2], 0)      # where the belly turns under, the panel ends
        panel = lambda p: -smin(-round_(p), p[:, 1] - s.belly_y + q["panel"] * scale, .05)
        front = lambda p: smoothstep(.02, .05, p[:, 2])
        out = lambda p: smoothstep(-.02, .02, (p - sh) @ axis - q["sleeve_at"]) * smoothstep(q["sleeves"] - .02, q["sleeves"] + .02, p[:, 1])
        def back_seam(p): return p[:, 0], p[:, 1] - p[:, 2] * .3, 1 - smoothstep(-.03, .01, p[:, 2])
        def side_seam(p): z = p[:, 2] + .012; a = p[:, 1]; return z, a, (1 - out(p)) * smoothstep(.05, .08, p[:, 0]) * smoothstep(hip[1] - .02, hip[1] + .03, p[:, 1])
        def sleeve(p): r = p - sh; return r @ axis - .048 + .10 * r[:, 1] ** 2 / .05, np.arctan2(r[:, 2], r[:, 1]) * .055, .7 * smoothstep(.06, .09, p[:, 0]) * smoothstep(sh[1] - .12, sh[1] - .06, p[:, 1]) * smoothstep(-.01, .02, p[:, 2])      # only in front: the back is one round panel
        def arm_seam(p): r = p - el; low = r[:, 1] - (r @ axis2) * axis2[1]; return p[:, 2] - (el[2] + (p[:, 0] - el[0]) * (wr[2] - el[2]) / max(wr[0] - el[0], .01)), p[:, 0], out(p) * (1 - smoothstep(-.02, .005, low))
        def belly_seam(p): return panel(p), np.arctan2(p[:, 0], p[:, 1] - s.belly_y) * .11 * scale, front(p) * (1 - out(p))
        def paint(p, k):
            k = mix(k, c["dark"], .08 * np.exp(-(p[:, 0] / .05) ** 2) * (1 - smoothstep(-.09, .0, p[:, 2])))
            return mix(k, c["tan"], (1 - smoothstep(-.0015, .0015, panel(p))) * front(p) * (1 - out(p)))
        look = Plush(q["fur"], [back_seam, side_seam, sleeve, arm_seam, belly_seam], paint, s.creases, q["thread"])
        def label(p, n): o = (p - sh) @ axis > .05; r = p - el; low = r[:, 1] - (r @ axis2) * axis2[1]; b = p[:, 2] < -.012; leg_ = p[:, 1] < hip[1] - .03; return np.where(o, 4 + (p[:, 2] < 0), np.where(leg_, 2 + b, b))
        r = max(wr[0], .3) + .08; s.toy.add("body", f, look, s.hold, q["faces"]["body"] / 2, mirror="half", label=label, step=.0075, box=((-.03, .02, -.36), (r, sh[1] + .16, .36)))

    def creases(s, p):
        """Wide soft dents where stuffed cloth bends: hip, armpit, elbow."""
        q = s.q; h = 0
        for at, way, wide, deep in ((q["elbow"] + A(0, .03, .02), A(1, .1, .0), .030, .0040), (q["hip"] + A(.04, .02, .05), A(-.35, 1, 0), .034, .0050), (q["shoulder"] + A(.0, -.06, .05), A(.8, .6, 0), .034, .0045)):
            r = p - at; d = r @ unit(way); near = np.exp(-((r ** 2).sum(1)) / .075 ** 2); h = h - deep * near * np.exp(-(d / wide) ** 2)
        return h

    def head(s):
        q, c = s.q, s.colors; H = q["head"]; ex, ey = q["eye_at"]; me, mw, mh = q["mask"]; mz, mr = q["muzzle"]
        f0 = weld(egg(H, q["skull"]), egg(*q["jowl"]), k=.13); f0 = weld(f0, egg(*q["nape"]), k=.12); plain = f0
        f0 = weld(f0, egg(mz, mr), k=.050); nose = s.nose = A(0, mz[1] + mr[1] * .55, 0); hk = q["hk"]
        g = f0; tipz = onto(side(g), A(0, nose[1], 0)[None], (0, 0, -1), 1.0)[0]; f0 = weld(g, egg(tipz + A(0, 0, -.001), A(.027, .0195, .0095) * hk), k=.018); f = side(lambda p: f0(p) - s.lump(p)); s.skull = f
        front = lambda p: smoothstep(.0, .05, p[:, 2] - H[2])
        def mask(p):
            x, y = np.abs(p[:, 0]), p[:, 1]; a = np.hypot((x - ex) / 1.0, (y - ey - .006) / 1.12) - me; b = (np.hypot(x / mw, (y - mz[1] + .004) / mh) - 1) * mh; return smin(a, b, .055)
        s.mask = mask
        at = lambda x, y: (x * hk, mz[1] + y * hk); smile = line2(spline([at(-.066, -.010), at(-.040, -.031), at(0, -.037), at(.040, -.031), at(.066, -.010)], 24)); lip = line2([(0, nose[1]), at(0, -.037)])
        dimple = line2([at(.060, -.003), at(.073, -.013)])
        drawn = lambda p: np.minimum(np.minimum(smile(p[:, 0], p[:, 1])[0], lip(p[:, 0], p[:, 1])[0] + .0012), dimple(np.abs(p[:, 0]), p[:, 1])[0] + .0004)
        noseat = lambda p: (np.hypot(p[:, 0] / .0275, (p[:, 1] - nose[1] - .002) / .0205) / hk - 1) * .022 * hk
        def mask_seam(p): return mask(p), np.arctan2(p[:, 0], p[:, 1] - H[1] + .03) * .15, front(p)
        wide = q["skull"][0] / .222
        def gusset(p):
            """Two seams from the brow over the crown to the neck, the way a real head is cut."""
            a = np.arctan2(p[:, 1] - H[1] + .02, -(p[:, 2] - H[2])); w = (.030 + .062 * np.exp(-((a - .9) / .95) ** 2)) * wide; return np.abs(p[:, 0]) - w, a * .2, smoothstep(.004, .02, np.where(front(p) > .5, mask(p), 1.)) * smoothstep(-1.25, -1.1, a) * np.where((p[:, 2] > H[2]) & (p[:, 1] < H[1]), 0, 1)
        def side_seam(p): return p[:, 2] - H[2] + .030, p[:, 1], smoothstep(.10, .13, np.abs(p[:, 0]))
        def shape(p):
            d, a = smile(p[:, 0], p[:, 1]); e = drawn(p); on = front(p); h = on * (.0022 * np.exp(-(e / .0042) ** 2) * (1 + .5 * np.sin(p[:, 0] * 620)) - .0016 * np.exp(-(e / .012) ** 2))
            n = noseat(p); return h + on * np.where(n < 0, .00010 * np.sin(p[:, 1] * 800 + p[:, 0] * 160), 0) - on * .002 * np.exp(-(n / .004) ** 2)
        def paint(p, k):
            on = front(p); gus = 1 - smoothstep(-.001, .001, gusset(p)[0]); k = mix(k, c["dark"], .10 * gus * np.where(p[:, 2] > H[2] + .03, .5, 1)); k = mix(k, c["tan"], (1 - smoothstep(-.0015, .0015, mask(p))) * on)
            r = np.hypot((np.abs(p[:, 0]) - ex - .052 * hk) / 1.15, p[:, 1] - mz[1] - .022 * hk); k = mix(k, c["cheek"], .62 * np.exp(-(r / (.030 * hk)) ** 2) * on)
            k = mix(k, c["eye"], (1 - smoothstep(.0022, .0042, drawn(p))) * on * .95); return mix(k, c["eye"] * .8, (1 - smoothstep(-.001, .0015, noseat(p))) * on)
        look = Plush(q["fur"], [mask_seam, gusset, side_seam], paint, shape, q["thread"], pile=lambda p: 1 - .65 * front(p) * (1 - smoothstep(-.01, .0, mask(p)))); base = look.color
        look.color = lambda p: (lambda k, z: (k, np.where((noseat(p) < 0) & (p[:, 2] > H[2]), .55, z)))(*base(p))
        r = q["skull"] + .06
        s.toy.add("head", f, look, lambda p: {"head": np.ones(len(p))}, q["faces"]["head"] / 2, mirror="half", dens=1.18, step=.0075, label=lambda p, n: (p[:, 2] < H[2] - .03).astype(int), box=((-.03, H[1] - r[1] - .06, H[2] - r[2]), (r[0] + .03, H[1] + r[1], H[2] + r[2] + .06)))
        # Ears: two soft plates with a light inside.
        E, R = q["ear"], q["ear_r"]; m = turn(ry=q["ear_turn"], rz=-6); plate = egg((0, 0, 0), (R, R * 1.04, R * .36)); dent = egg((R * .06, 0, R * .47), (R * .64, R * .70, R * .34)); ef = lambda p: cut(plate, dent, .02)((p - E) @ m) - .4 * s.lump(p)
        def rim(p): u = (p - E) @ m; return np.hypot((u[:, 0] - R * .06) / .95, u[:, 1]) - R * .66, np.arctan2(u[:, 1], u[:, 0]) * R * .66, smoothstep(-.004, .004, u[:, 2])
        def hem(p): u = (p - E) @ m; return u[:, 2], np.arctan2(u[:, 1], u[:, 0]) * R, smoothstep(R * .7, R * .85, np.hypot(u[:, 0], u[:, 1])) * .6
        def inner(p, k): return mix(k, mix(np.broadcast_to(c["tan"], k.shape), c["cheek"], .28), (1 - smoothstep(-.0015, .0015, rim(p)[0])) * rim(p)[2])
        s.toy.add("ear", ef, Plush(q["fur"], [rim, hem], inner, None, q["thread"]), lambda p: {"earL": smoothstep(E[0] - R * .75, E[0] - R * .2, np.abs(p[:, 0])), "head": 1 - smoothstep(E[0] - R * .75, E[0] - R * .2, np.abs(p[:, 0]))}, geo=disc(ef, E, m, R, q["ear_n"]), mirror=True, flags=(.35, 0, 0, 0))

    def hands(s):
        q, c = s.q, s.colors; hs, W, M = q["hand"], q["wrist"], s.hand_frame; ins = lambda p: (p - W) @ M / hs; ra = q["arm"][2] / hs
        palm = weld(egg((.042, 0, 0), (.050, .038, .050)), roll((-.030, 0, 0), (.02, 0, 0), ra * .76), k=.03); fingers = [roll((.066, 0, z), (.108, -.012, z * 1.10), .0265, .0250) for z in (-.031, 0, .031)]
        f = lambda p: weld(weld(palm, *fingers, k=.024), roll((.022, -.004, .034), (.058, -.014, .072), .0250, .0235), k=.024)(ins(p)) * hs - .5 * s.lump(p)
        def between(p):
            u = ins(p); z = np.abs(u[:, 2]) - .0158; return z, u[:, 0], smoothstep(.066, .082, u[:, 0]) * .5
        def cuff(p): u = ins(p); return u[:, 0] - .016, np.arctan2(u[:, 2], u[:, 1]) * .04, np.ones(len(p)) * .5
        def pad(p): u = ins(p); return np.hypot((u[:, 0] - .042) / 1.1, u[:, 2]) - .030, np.arctan2(u[:, 2], u[:, 0] - .042) * .03, 1 - smoothstep(-.012, .0, u[:, 1])
        def paint(p, k): d, _, on = pad(p); return mix(k, c["pad"], (1 - smoothstep(-.001, .001, d)) * on * .75)
        def hold(p):
            u = ins(p); g, t = smoothstep(.054, .084, u[:, 0]), smoothstep(.096, .116, u[:, 0]); th = smoothstep(.040, .056, u[:, 2] - .25 * np.maximum(u[:, 0] - .05, 0)) * (1 - smoothstep(.075, .10, u[:, 0])); th = np.where(u[:, 2] - .9 * (u[:, 0] - .035) > .022, th, 0); g, t = g * (1 - th), t * (1 - th)
            n = smoothstep(-.014, .022, u[:, 0])          # the neck of the hand stays in the sleeve
            return {"cuffL": (1 - g) * (1 - th) * (1 - n), "handL": (1 - g) * (1 - th) * n, "gripL": g * (1 - t), "tipL": g * t, "thumbL": th}
        e = .20 * hs; s.toy.add("hand", f, Plush(q.get("paw", q["tan"]), [between, cuff, pad], paint, None, q["thread"]), hold, q["faces"]["hand"], mirror=True, dens=1.05, step=.0055 * hs, label=lambda p, n: (ins(p)[:, 1] < -.004).astype(int), box=(W - e, W + e))

    def feet(s):
        q, c = s.q, s.colors; fs, K = q["foot"], q["ankle"]; m = turn(ry=9); ins = lambda p: (p - A(K[0], 0, K[2])) @ m / fs; h = K[1] / fs
        sole = weld(egg((0, .044, .032), (.056, .043, .080)), roll((0, h + .02, 0), (0, .05, 0), q["leg"][2] / fs * .74, .046), k=.04); toes = [egg((x, .040, z), (.0255, .029, .030)) for x, z in ((-.032, .098), (.003, .108), (.036, .092))]
        f = lambda p: weld(weld(sole, *toes, k=.022), roll((-.034, .036, .040), (-.062, .032, .064), .0255, .0240), k=.024)(ins(p)) * fs - .5 * s.lump(p)
        def pad(p): u = ins(p); return (np.hypot(u[:, 0] / .040, (u[:, 2] - .035) / .066) - 1) * .045, np.arctan2(u[:, 0], u[:, 2] - .035) * .055, 1 - smoothstep(.018, .034, u[:, 1])
        def cuff(p): u = ins(p); return u[:, 1] - h + .020, np.arctan2(u[:, 2], u[:, 0]) * .05, np.ones(len(p)) * .5
        def toe(p): u = ins(p); return np.minimum(np.abs(u[:, 0] + .013), np.abs(u[:, 0] - .0195)), u[:, 2], smoothstep(.088, .108, u[:, 2]) * .5
        def paint(p, k): d, _, on = pad(p); return mix(k, c["pad"], (1 - smoothstep(-.001, .001, d)) * on * .8)
        s.toy.add("foot", f, Plush(q["tan"], [pad, cuff, toe], paint, None, q["thread"]), lambda p: (lambda n: {"shinL": n, "footL": 1 - n})(smoothstep(h - .016, h + .016, ins(p)[:, 1])), q["faces"]["foot"], mirror=True, step=.0055 * fs, label=lambda p, n: (ins(p)[:, 1] < .030).astype(int), box=(A(K[0], 0, K[2]) - A(.16, .06, .14) * fs, A(K[0], 0, K[2]) + A(.16, h / 1 + .10, .24) * fs))

    def tail(s):
        q = s.q; r = q["tail_r"]; L = s.tail_line; n = len(L); t = np.linspace(0, 1, n); R = r * (1.25 - .42 * t + .28 * smoothstep(.72, .93, t)); line = rope(L, R); at = s.tail_joints
        ring = np.concatenate([np.linspace(0, 58, 13), [61, 62.5, 63]]); P = np.stack([np.interp(ring, np.arange(n), L[:, i]) for i in range(3)], 1); end = unit(L[-1] - L[-3]); P[-3:] += end * r * A(.35, .8, 1.02)[:, None]; w = np.interp(ring, np.arange(n), R) * A(*[1] * 13, .93, .62, .16)
        g = sweep(P, w, 8, up=(1, 0, 0)); own = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))])
        def along(p): d = ((p[:, None] - L[None]) ** 2).sum(2); return d.argmin(1)
        J = np.array([along(x[None])[0] for x in at], float)
        def hold(p):
            k = np.clip(np.interp(along(p), J, np.arange(len(J))) - .5, -1, len(J) - 1); w = {}
            for i in range(len(J)): w[f"tail{i}"] = np.clip(1 - np.abs(k - i), 0, 1)
            w["hips"] = np.clip(-k, 0, 1); return w
        def seam(p): i = along(p); tg = np.gradient(L, axis=0)[i]; up = unit(np.cross(tg, [1., 0, 0])); r_ = p - L[i]; return p[:, 0], own[i], ((r_ * up).sum(1) > 0) * 1.
        c = s.colors; paint = lambda p, k: mix(k, c["dark"], .35 * smoothstep(40, 62, along(p)))
        def field(p): return line(p)
        s.toy.add("tail", field, Plush(q["fur"], [seam], paint, None, q["thread"]), hold, geo=g, dens=.95)

    def lock(s, points, r0, r1, name="tuft", bone="tuft", color=None, mirror=False, dens=1.0, sides=6):
        """A plump lock of the tuft."""
        L = spline(points, 40); t = np.linspace(0, 1, 40); R = (r0 + (r1 - r0) * t ** 1.5); f = rope(L, R); at = np.concatenate([np.linspace(0, 35, 5), [38.4, 39]]); P = np.stack([np.interp(at, np.arange(40), L[:, i]) for i in range(3)], 1); end = unit(L[-1] - L[-4]); P[-2:] += end * r1 * A(.55, 1.0)[:, None]
        g = sweep(P, np.interp(at, np.arange(40), R) * A(1, 1, 1, 1, 1, .72, .2), sides, up=(1, .2, 0)); near = lambda p: ((p[:, None] - L[None]) ** 2).sum(2).argmin(1)
        s.toy.add(name, f, Plush(color or s.q["fur"], [], lambda p, k: mix(k, s.colors["dark"], .5 * smoothstep(5, 34, near(p))), None), lambda p: {bone: np.ones(len(p))}, geo=g, dens=dens, mirror=mirror)

    def face(s):
        q, c, t = s.q, s.colors, s.toy; ex, ey = q["eye_at"]; r = q["eye_r"]; f = s.skull; H = q["head"]
        top = onto(f, A(ex, ey, 0)[None], (0, 0, -1), 1.0)[0]; n = unit(slope1(f, top)); n = unit(n * q["eye_aim"]); C = top + n * (q["eye_out"] - r); X = unit(np.cross([0, 1., 0], n)); Y = np.cross(n, X); F = np.stack([X, Y, n], 1); s.eye = (C, F)
        crown = A(0, H[1] + q["skull"][1], H[2])
        skin = c.get("lid", mix(c["tan"][None], c["fur"][None], .30)[0]); eyes(t, C, n, r, c["eye"], skin, c.get("lash", skin))
        # Brows: small soft rolls, sewn on.
        b = np.array([(ex + x, ey + r + dy, 0) for x, dy in ((-.030 * q["hk"], .034 * q["hk"]), (0, .044 * q["hk"]), (.032 * q["hk"], .036 * q["hk"]))]); b = onto(f, b, (0, 0, -1), 1.0); b = b + unit(np.array([slope1(f, x) for x in b])) * .003; t.pair("brow", b[1], "head"); L = spline(b, 12); R = .0088 * np.sin(np.linspace(.55, math.pi - .55, 12)) ** .5; g = sweep(L[[0, 3, 6, 8, 11]], R[[0, 3, 6, 8, 11]] * A(.55, 1.05, 1.1, 1.05, .55), 6, up=(0, 1, 0))
        t.add("brow", rope(L, R), Plush(q["dark"], [], None, None, pile=.8), lambda p: {"browL": np.ones(len(p))}, geo=g, mirror=True, own=False)
        # The open mouth waits inside the head. The runtime pulls it out and opens it.
        mz, mr = q["muzzle"]; m = onto(f, A(0, mz[1] - q["mouth"][0] * q["hk"], 0)[None], (0, 0, -1), 1.0)[0]; t.bone("mouth", m, "head"); F1 = np.stack([A(1, 0, 0), *(lambda z: (unit(np.cross(z, [1., 0, 0])), z))(unit(slope1(f, m)))], 1); F1[:, 1] = np.cross(F1[:, 2], F1[:, 0]); g = cap(np.zeros(3), .12, 17, 3, 14, np.eye(3)); g = Geo((g.v - A(0, 0, .118)) * [1.05, .82, .9] * q["hk"] * q["mouth"][1] @ F1.T + m, g.f, g.seams)
        def mouth(p): u = (p - m) @ F1 / q["hk"] / q["mouth"][1]; k = np.broadcast_to(rgb("#5a1f1c"), p.shape); return mix(k, c["tongue"], (1 - smoothstep(.019, .022, np.hypot(u[:, 0], (u[:, 1] + .020) * 1.2)))), np.full(len(p), .35)
        t.add("mouth", None, Print(mouth), lambda p: {"mouth": np.ones(len(p))}, geo=g, dens=1.1, own=False)

    def extra(s):
        """The tuft, and the cloth label that every bought toy has."""
        H, S = s.q["head"], s.q["skull"]; k = s.q["tuft"]; y = H[1] + S[1] - .022; z = H[2] + .010; at = lambda x, u, w: (x * k, y + u * k, z + w * k)
        s.lock([at(0, 0, 0), at(.004, .055, -.012), at(0, .098, .012), at(-.006, .108, .050)], .031 * k, .015 * k)
        s.lock([at(.026, -.004, -.004), at(.058, .040, -.010), at(.096, .056, .004), at(.122, .042, .016)], .026 * k, .013 * k, name="tuft2", mirror=True)
        s.label()

    def food(s):
        """A banana in the right hand. Three bites of it can vanish, and the peel stays."""
        t = s.toy; at = lambda p: s.hand_at(*p) * FLIP; k = s.q["hand"]; O = A(.064, -.056, 0); t.bone("food", at(O), "handR"); wax, thin = (.10, 0, 0, .75), (.25, 0, 0, .75)
        rot = lambda g: Geo(np.array([at(p) for p in g.v]), [f[::-1] for f in g.f], g.seams); curve = lambda z: O + A(-.012 * (z / .1) ** 2, 0, z)
        ins = lambda p: (p * FLIP - s.q["wrist"]) @ s.hand_frame / k - O
        def tube(z0, z1, r0, r1, end, n=8, m=4):
            z = np.linspace(z0, z1, m); P = np.array([curve(x) for x in z]); R = np.linspace(r0, r1, m); P = np.vstack([P, [curve(z1 + .55 * end), curve(z1 + end)]]); return sweep(P, np.concatenate([R, [r1 * .78, r1 * .12]]), n, up=(1, 0, 0))
        def skin(p): u = ins(p); k_ = np.broadcast_to(rgb("#f0b92a"), p.shape); k_ = mix(k_, rgb("#f0cc5c"), .5 * smoothstep(.0, .05, np.hypot(u[:, 0], u[:, 1]) - .02)); k_ = mix(k_, rgb("#8a9a3a"), .6 * (1 - smoothstep(-.088, -.060, u[:, 2]))); return mix(k_, rgb("#5b3a1c"), 1 - smoothstep(-.103, -.095, u[:, 2])), np.full(len(p), .3)
        def flesh(p): u = ins(p); return mix(np.broadcast_to(rgb("#f6e6b8"), p.shape), rgb("#d9bc7a"), .35 * np.abs(np.sin(np.arctan2(u[:, 1], u[:, 0]) * 2.5)) ** 6 + .25 * noise(p, 60, 2)), np.full(len(p), .2)
        one = lambda b: lambda p: {b: np.ones(len(p))}
        g = tube(.040, -.078, .0290, .0235, -.026); t.add("peel", None, Print(skin), one("food"), geo=rot(g), dens=.8, own=False, flags=wax)
        for i, a in enumerate((35, 125, 215, 305)):
            c, d = math.cos(math.radians(a)), math.sin(math.radians(a)); out = A(c, d, 0); P = [curve(.030) + out * .022, curve(.058) + out * .040, curve(.052) + out * .070, curve(.018) + out * .090, curve(-.022) + out * .092]; L = spline(P, 5); w = A(.017, .021, .020, .015, .003)
            side_ = unit(np.cross(out, [0, 0, 1.])); v, f = [], []
            tg = unit(np.gradient(L, axis=0)); nn = np.cross(tg, side_)
            for j in range(5): v += [L[j] - side_ * w[j], L[j] + nn[j] * .0045, L[j] + side_ * w[j], L[j] - nn[j] * .0045]
            for j in range(4): f += [(j * 4 + x, j * 4 + (x + 1) % 4, j * 4 + 4 + (x + 1) % 4, j * 4 + 4 + x) for x in range(4)]
            g = Geo(v, f); vol = sum(np.dot(g.v[q[0]] - g.v.mean(0), np.cross(g.v[q[1]] - g.v[q[0]], g.v[q[2]] - g.v[q[0]])) for q in g.f); g = g if vol > 0 else g.flip(); t.add(f"flap{i}", None, Print(skin), one("food"), geo=rot(g), dens=.7, own=False, flags=thin)
        for i, (z0, z1, r0, r1, end) in enumerate(((.030, .078, .0250, .0245, .006), (.074, .122, .0245, .0225, .006), (.118, .160, .0225, .0150, .018))):
            t.bone(f"bite{i}", at(curve(z0)), "food"); t.add(f"bite{i}", None, Print(flesh), one(f"bite{i}"), geo=rot(tube(z0, z1, r0, r1, end, m=3)), dens=.8, own=False, flags=wax)

    def label(s):
        q, c = s.q, s.colors; at = onto(s.torso, A(0, q["hip"][1] + .045, -.012)[None], (-1, 0, 0), q["belly"][1][0] * 1.12)[0]; g = box(.052, .036, .0045); m = turn(rx=8, ry=24, rz=-10); g = Geo(g.v @ m.T + at + A(.010, -.004, -.004), g.f)
        def draw(p): u = (p - at) @ m; k = np.broadcast_to(rgb("#fbf1dc"), p.shape); heart = np.hypot(np.abs(u[:, 0] - .018) - .0045, (u[:, 1] + .002) * 1.0) - .0062; low = np.abs(u[:, 0] - .018) + np.abs(u[:, 1] + .0035) * 1.05 - .0105; return mix(k, rgb("#d8493f"), 1 - smoothstep(-.0005, .0015, np.minimum(heart, low))), np.full(len(p), .1)
        s.toy.add("label", None, Print(draw), lambda p: {"hips": np.ones(len(p))}, geo=g, own=False)


def disc(f, at, m, R, n=12):
    """A light mesh for a flat round form: rings from the middle of the front over the rim to the middle of the back."""
    rings = [(.001, 1), (.34, 1), (.62, 1), (.84, 1), (.99, .35), (.99, -.35), (.80, -1), (.42, -1), (.001, -1)]; v, f_, seams = [], [], []; a = np.arange(n) / n * math.tau
    for r, z in rings: v += [(R * r * math.cos(t), R * r * math.sin(t), z * R * .3) for t in a]
    v = np.array(v); flat = np.abs(v[:, 2]) > R * .2; p = v @ m.T + at; way = m[:, 2]
    p[flat] = np.where((v[flat, 2] > 0)[:, None], onto(f, p[flat] + way * R, -way, 0), onto(f, p[flat] - way * R, way, 0)); p = pull(f, p, 3, .02)
    for k in range(len(rings) - 1):
        for i in range(n): f_.append((k * n + i, (k + 1) * n + i, (k + 1) * n + (i + 1) % n, k * n + (i + 1) % n)); seams += [(5 * n + i, 5 * n + (i + 1) % n)] if not k else []
    return clean(Geo(p, f_, seams))


def clean(g):
    """Joins points on one place."""
    key = {}; to = [key.setdefault(tuple(np.round(p, 4)), i) for i, p in enumerate(g.v)]; use = sorted(set(to)); new = {a: i for i, a in enumerate(use)}
    f = [tuple(dict.fromkeys(new[to[i]] for i in q)) for q in g.f]; return Geo(g.v[use], [q for q in f if len(q) > 2], [(new[to[a]], new[to[b]]) for a, b in g.seams])


def slope1(f, p):
    from field import slope
    return slope(f, p[None], .004)[0]
