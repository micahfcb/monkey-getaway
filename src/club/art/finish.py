"""Second half of sew.py: gives the renders their contact shade, and turns the two frames into shade, thread, and piping without a dye."""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageChops, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__)); WORK, ONLY = sys.argv[1], sys.argv[2:]
SIZES = {"islands": 304, "playroom": 304, "race": 304, "book": 304, "moon": 208, "stand": 480}  # all others: 160


def shot(name): return Image.open(os.path.join(WORK, name + ".png")).convert("RGBA")


def shade(im, k=1.0):
    """The soft contact shade of art/ui/pack.py: the light comes from the upper right."""
    w = im.width * k; a = im.getchannel("A"); solid = Image.new("L", im.size); out = Image.new("RGBA", im.size, (38, 26, 44, 255))
    for shift, blur, power in ((.010, .008, .34), (.026, .024, .30)):
        s = Image.new("L", im.size); s.paste(a, (-round(w * shift), round(w * shift)))
        solid = ImageChops.lighter(solid, s.filter(ImageFilter.GaussianBlur(w * blur)).point(lambda v, p=power: int(v * p)))
    out.putalpha(solid); return Image.alpha_composite(out, im)


def save(im, name, q=82, aq=88):
    path = os.path.join(HERE, name + ".webp"); im.save(path, "WEBP", quality=q, alpha_quality=aq, method=6); print("saved", name, im.size, os.path.getsize(path) // 102 / 10, "kB", flush=True)


def box(w, h, r):
    def f(X, Y):
        x, y = np.abs(X) - w / 2 + r, np.abs(Y) - h / 2 + r
        return r - np.hypot(np.maximum(x, 0), np.maximum(y, 0)) - np.minimum(np.maximum(x, y), 0)
    return f


def frame(name):
    with open(os.path.join(WORK, name + ".json")) as f: q = json.load(f)
    w, h, r, unit, seam, one, n, inset, pad, tall = (q[k] for k in ("w", "h", "r", "unit", "seam", "one", "n", "inset", "pad", "tall"))
    light, sewn = (np.asarray(shot(name + end)).astype(float) / 255 for end in ("-light", "-mask")); sewn = sewn[..., 0]; H, W = sewn.shape
    if tall:  # the cord of the piping closes on the right side, a little above the corner: smooth over that knot
        i = H - round((pad + r) * unit); i0, i1 = i - 6, i + 8; j = slice(W - round((pad + .09) * unit), W); t = np.linspace(0, 1, i1 - i0 + 1)[:, None, None]
        light = light.copy(); light[i0:i1 + 1, j] = light[i0, j][None] * (1 - t) + light[i1, j][None] * t
    alpha, lum = light[..., 3], light[..., :3].mean(-1); m = H // 2, W // 2; k = round(.10 * unit)
    mid = np.median(lum[m[0] - k:m[0] + k, m[1] - k:m[1] + k]); ratio = lum / mid
    # In the middle the frame gives way to the cloth of the style sheet.
    y, x = np.mgrid[0:H, 0:W]; X, Y = (x + .5 - W / 2) / unit, (H / 2 - y - .5) / unit; d = box(w, h, r)(X, Y)
    fade = np.clip(1 - (d - seam - .05) / .20, 0, 1); fade = fade * fade * (3 - 2 * fade)
    down, up = np.clip(1 - ratio, 0, 1) * .95, np.clip((ratio - 1) * .85, 0, .75); a = np.maximum(down, up) * fade
    veil = np.where((down > up)[..., None], (34 / 255, 24 / 255, 50 / 255), (1, .957, .85)); s = sewn[..., None]
    A = np.where(alpha > 0, sewn + (1 - sewn) * a, 0); rgb = (light[..., :3] * s + veil * (1 - s) * a[..., None]) / np.maximum(A, 1e-6)[..., None]
    im = Image.fromarray((np.dstack([np.clip(rgb, 0, 1), A * alpha]) * 255).round().astype(np.uint8), "RGBA")
    # The shade below may only show outside of the cloth.
    body = Image.fromarray((alpha * 255).astype(np.uint8)); full = Image.new("RGBA", im.size); full.putalpha(body); low = shade(full, .5 if tall else .42)
    out = np.asarray(low).astype(float); out[..., 3] *= 1 - alpha; under = Image.fromarray(out.round().astype(np.uint8), "RGBA")
    # The strips that repeat must join their own beginning.
    A = np.asarray(Image.alpha_composite(under, im)).astype(float); A[..., :3] *= A[..., 3:] / 255; c = round((inset + pad) * unit); b = round(one * unit)

    def join(M, size):  # the end runs into the beginning, and the beginning into the far corner, which starts with a straight part
        t = np.linspace(0, 1, b + 2)[1:-1][:, None, None]; end = size - c
        M[end:end + b] = M[c:c + b] * (1 - t) + M[end:end + b] * t; M[end - b:end] = M[end - b:end] * (1 - t) + M[c - b:c] * t
    join(A.swapaxes(0, 1), W)
    if tall: join(A, H)
    A[..., :3] /= np.maximum(A[..., 3:], 1) / 255; save(Image.fromarray(np.clip(A, 0, 255).round().astype(np.uint8), "RGBA"), name, 78, 82)
    print(f"  {name}: slice {c} px of {W} x {H}, corner {inset + pad:.4f}, radius {r}, pad {round(pad * unit)} px, {n} stitches of {one * unit:.1f} px", flush=True)


def weave(n=144, threads=16):
    """The linen of `cloth.py`, drawn flat: warp over weft, each thread a little different, and no seam between two tiles."""
    rnd = np.random.default_rng(7); y, x = np.mgrid[0:n * 3, 0:n * 3] / (n * 3) * threads; i, j = x.astype(int), y.astype(int)
    a, b = np.abs(np.sin(x * math.pi)), np.abs(np.sin(y * math.pi)); over = (i + j) % 2
    h = np.where(over, np.sqrt(b) * (.55 + .45 * a), np.sqrt(a) * (.55 + .45 * b))
    gx, gy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)), (np.roll(h, -1, 0) - np.roll(h, 1, 0)); lit = np.clip((gy - gx) * 2.4, -1, 1)
    slub = np.where(over, rnd.normal(0, 1, threads)[j], rnd.normal(0, 1, threads)[i])
    v = -.20 * (1 - np.clip(h / .8, 0, 1)) + .055 * lit + .014 * slub + .02; big = lambda q: Image.fromarray((np.clip(q, 0, 1) * 255).astype(np.uint8)).resize((n, n), Image.BOX)
    dark, light = np.asarray(big(np.clip(-v, 0, 1))).astype(int), np.asarray(big(np.clip(v, 0, 1))).astype(int)
    im = np.zeros((n, n, 4), np.uint8); im[..., :3] = np.where((dark > light)[..., None], (34, 24, 50), (255, 246, 222)); im[..., 3] = np.maximum(dark, light); save(Image.fromarray(im, "RGBA"), "weave", 70, 70)



os.makedirs(HERE, exist_ok=True)
for n in ONLY or ["weave", *(f[:-4] for f in sorted(os.listdir(WORK)) if f.endswith(".png") and not f.endswith("-mask.png"))]:
    n = n.removesuffix("-light")
    if n == "weave": weave()
    elif n in ("seam", "pill"): frame(n)
    else: im = shot(n); px = SIZES.get(n, 160); save(shade(im).resize((px, round(im.height * px / im.width)), Image.LANCZOS), n)
