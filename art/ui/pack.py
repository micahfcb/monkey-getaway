"""Lays the renders on sheets for the game: public/ui/*.webp, src/ui/sheet.ts, and the app icons.
    python3 art/ui/pack.py <work folder> [sheet ...]     needs Pillow and `cwebp`. With names, the other sheets and the icons stay as they are.
Each piece gets its soft contact shade here. The light comes from the upper right, so the shade falls to the lower left."""
import os, re, subprocess, sys
from PIL import Image, ImageChops, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", ".."); OUT = os.path.join(ROOT, "public", "ui"); SRC, ONLY = sys.argv[1], sys.argv[2:]
SIGNS = ["pause", "gear", "back", "map", "sound", "sound-off", "music", "swing", "left", "right", "again"]; BOSSES = ["beaver", "loop", "soccer", "poop"]; FRIENDS = ["tiny", "long", "heavy", "bouncy"]
# Sheet: its quality, and the width of each picture in pixels. `play` and `rush` are all that a first play needs, `menu` is for the settings and the pause. The result and the map have `trip`, a boss has `foe`.
SHEETS = {
    "play": (80, {**{f"title-{n}": 330 for n in ("M", "o", "n", "k", "e", "y", "G2", "e2", "t2", "a2", "w2", "y2")}, "vine": 1240, "cord": 28, "go-play": 380, "banana": 170, "pip-on": 60, "tag": 320,
                  "tablet": 380, "needle": 200, "stitch": 56, "face-yaya": 420, **{f"b-{n}": 200 for n in SIGNS}}),
    "menu": (74, {"board": 840, "tag-long": 520, "knob": 140, "slot-on": 260, "slot-off": 260, "goal-friends": 270, "goal-friends-off": 270, **{f"face-{n}": 390 for n in FRIENDS}, **{f"face-{n}-off": 270 for n in ["yaya", *FRIENDS]}}),
    "trip": (72, {**{f"hoop-{n}": 380 for n in ("swings", *range(1, 12))}, "go-next": 340, "ribbon": 720, **{f"goal-{g}{e}": 270 for g in ("through", "queens") for e in ("", "-off")}, "cover": 380, **{f"cover-{n}": 210 for n in ("left", "right", "front", "knot")}, "sewn": 380}),
    "rush": (80, {"point": 218, "swipe": 260, "flag-on": 110, "flag-off": 110, "go-flag": 340, "queen-on": 230, "queen-off": 230, "queen-crown": 230, "queen-dive": 280, "splash": 520, "go-again": 340}),
    "foe": (74, {**{f"go-{n}": 240 for n in ("left", "right", "up", "down")}, **{f"hoop-{n}": 320 for n in BOSSES}, "heart": 120, "heart-off": 120, "fluff": 80}),
}
BARE = ("title-", "vine", "cord", "stitch", "pip")  # no contact shade: they hang free, or are small


def shaded(im, name, w):
    if name.startswith(BARE): return im
    a = im.getchannel("A"); solid = Image.new("L", im.size); out = Image.new("RGBA", im.size)
    for shift, blur, power in ((.010, .008, .34), (.026, .024, .30)):
        s = Image.new("L", im.size); s.paste(a, (-round(w * shift), round(w * shift))); solid = ImageChops.lighter(solid, s.filter(ImageFilter.GaussianBlur(w * blur)).point(lambda v, k=power: int(v * k)))
    out.paste(Image.new("RGBA", im.size, (38, 26, 44, 255)), (0, 0)); out.putalpha(solid); return Image.alpha_composite(out, im)


def webp(im, path, q):
    tmp = path + ".png"; im.save(tmp); subprocess.run(["cwebp", "-quiet", "-m", "6", "-q", str(q), "-alpha_q", "90", tmp, "-o", path], check=True); os.remove(tmp)


def main():
    os.makedirs(OUT, exist_ok=True); rows = []; sizes = {}; table = os.path.join(ROOT, "src", "ui", "sheet.ts"); old = open(table).read() if ONLY else ""
    for sheet, (q, want) in SHEETS.items():
        if ONLY and sheet not in ONLY:
            sizes[sheet] = tuple(map(int, re.search(rf"\b{sheet}: \[(\d+), (\d+)\]", old).groups())); rows += [(n, sheet, *map(int, r.split(", "))) for n, r in re.findall(rf"^  '([^']+)': \['{sheet}', ([^\]]+)\],$", old, re.M)]; continue
        cuts = []
        for name, width in want.items():
            im = Image.open(os.path.join(SRC, name + ".png")).convert("RGBA"); im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS); full = im.size; pad = round(width * .08)
            wide = Image.new("RGBA", (full[0] + 2 * pad, full[1] + 2 * pad)); wide.paste(im, (pad, pad)); im = shaded(wide, name, width)  # the shade may leave the picture
            box = im.getchannel("A").point(lambda v: 255 if v > 3 else 0).getbbox(); cuts.append((name, im.crop(box), (box[0] - pad, box[1] - pad), full))
        W = {"play": 1536, "rush": 1216, "foe": 1340}.get(sheet, 2048); x = y = tall = 0; places = []
        for name, im, box, full in sorted(cuts, key=lambda c: -c[1].height):  # shelves, highest first
            if x + im.width + 3 > W: x, y, tall = 0, y + tall + 3, 0
            places.append((name, im, box, full, x, y)); x += im.width + 3; tall = max(tall, im.height)
        H = (y + tall + 3) // 4 * 4; page = Image.new("RGBA", (W, H)); sizes[sheet] = (W, H)
        for name, im, box, full, x, y in places: page.paste(im, (x, y)); rows.append((name, sheet, x, y, im.width, im.height, box[0], box[1], *full))
        path = os.path.join(OUT, sheet + ".webp"); webp(page, path, q); print(sheet, W, H, os.path.getsize(path) // 1024, "kB")
    with open(table, "w") as f:
        f.write("// Written by art/ui/pack.py. Do not edit by hand.\n\nexport type Sheet = " + " | ".join(f"'{s}'" for s in SHEETS) + "\n/** Width and height of each sheet. */\nexport const SHEETS: Record<Sheet, readonly [number, number]> = " + "{ " + ", ".join(f"{s}: [{w}, {h}]" for s, (w, h) in sizes.items()) + " }\n")
        f.write("/** Sheet, its place there (x, y, width, height), where that lies in the full picture (x, y), and the size of the full picture. */\nexport type Cut = readonly [Sheet, number, number, number, number, number, number, number, number]\nexport const CUTS = {\n" + "".join(f"  '{n}': ['{s}', {', '.join(map(str, r))}],\n" for n, s, *r in sorted(rows)) + "} as const satisfies Record<string, Cut>\nexport type PicName = keyof typeof CUTS\n")
    if ONLY: return
    icon = Image.open(os.path.join(SRC, "icon.png")).convert("RGB")
    for name, size in (("icon-512", 512), ("icon-192", 192), ("apple-touch-icon", 180), ("icon-64", 64)): icon.resize((size, size), Image.LANCZOS).quantize(256 if size > 64 else 128, dither=Image.Dither.FLOYDSTEINBERG).save(os.path.join(ROOT, "public", "icons", name + ".png"), optimize=True)


main()
