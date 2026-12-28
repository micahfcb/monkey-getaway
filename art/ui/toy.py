"""The heads of the real toys, for the portraits: read from public/models/cast, the same files that the game loads. So a friend on a patch and the friend in the world are one."""
import json, os, struct, zlib
import bpy
import numpy as np
from cloth import solid

CAST = os.path.join(os.path.dirname(__file__), "../../public/models/cast")
STEPS = 4095
HEAD = ("head", "ear", "tuft", "pupil", "lid", "brow", "mouth")


def mesh_of(who):
    """The near mesh, as src/scene/cast/files.ts reads it: places, picture places, bone names, faces."""
    raw = open(os.path.join(CAST, who + ".bin"), "rb").read(); data = zlib.decompress(raw); n = struct.unpack("<I", data[:4])[0]; head = json.loads(data[4:4 + n]); b = np.frombuffer(data, np.uint8)[4 + n:]; at = 0
    def wide(n):
        nonlocal at; z = b[at:at + n].astype(int) | b[at + n:at + 2 * n].astype(int) << 8; at += 2 * n; return np.cumsum((z >> 1) ^ -(z & 1)) & 65535
    def four(n, count):
        nonlocal at; out = np.zeros((n, 4), int)
        for k in range(count): out[:, k] = np.cumsum(b[at:at + n].astype(int)) & 255; at += n
        return out
    m = next(m for m in head["meshes"] if m["name"] == "near"); assert head["meshes"][0] is m; n = m["verts"]; lo, hi = np.array(m["min"]), np.array(m["max"])
    P = np.column_stack([wide(n) for _ in range(3)]) / STEPS * (hi - lo) + lo; uv = np.column_stack([wide(n) for _ in range(2)]) / STEPS; four(n, 3); four(n, 4); bone, weight = four(n, 4), four(n, 4); F = wide(m["tris"] * 3).reshape(-1, 3)
    names = [x["name"] for x in head["bones"]]; return P, uv, [names[i] for i in bone[np.arange(n), weight.argmax(1)]], F, (head["bones"], bone, weight / weight.sum(1, keepdims=True))


def turned(x, y, z):
    (a, b), (c, d), (e, f) = [(np.cos(t), np.sin(t)) for t in np.radians((x, y, z))]; return np.array([[e, -f, 0], [f, e, 0], [0, 0, 1]]) @ np.array([[c, 0, d], [0, 1, 0], [-d, 0, c]]) @ np.array([[1, 0, 0], [0, a, -b], [0, b, a]])


def toy_posed(who, at, size, pose, z=0.0, tilt=0.0, hide=("food", "bite")):
    """The whole toy. `pose`: bone name to turns in degrees around x, y, z, as in the game. `size`: page units for one unit of the model, `at`: the place of his chest."""
    P, uv, main_, F, (bones, bone, weight) = mesh_of(who); world = []
    for x in bones:
        R = turned(*pose.get(x["name"], (0, 0, 0))); p = np.array(x["pos"]); up = world[x["parent"]] if x["parent"] >= 0 else (np.eye(3), np.zeros(3)); world.append((up[0] @ R, up[0] @ (p - R @ p) + up[1]))
    V = sum(weight[:, k, None] * (np.einsum("nij,nj->ni", np.array([w[0] for w in world])[bone[:, k]], P) + np.array([w[1] for w in world])[bone[:, k]]) for k in range(4))
    V = (V - next(np.array(b["pos"]) for b in bones if b["name"] == "chest")) @ turned(0, 0, tilt).T * size + (*at, z); F = F[~np.array([b.startswith(hide) for b in main_])[F].any(1)]
    return solid(V, F, fur(who), uv=np.column_stack([uv[:, 0], 1 - uv[:, 1]]))


def fur(who, relief=1.0):
    m = bpy.data.materials.new("toy " + who); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]
    def picture(kind):
        t = n.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(os.path.join(CAST, f"{who}-{kind}.webp"))
        if kind == "relief": t.image.colorspace_settings.name = "Non-Color"
        return t.outputs["Color"]
    l.new(picture("color"), b.inputs["Base Color"]); k = n.new("ShaderNodeNormalMap"); k.inputs["Strength"].default_value = relief; l.new(picture("relief"), k.inputs["Color"]); l.new(k.outputs[0], b.inputs["Normal"])
    b.inputs["Roughness"].default_value, b.inputs["Specular IOR Level"].default_value, b.inputs["Sheen Weight"].default_value, b.inputs["Sheen Roughness"].default_value = .85, .25, .35, .45
    return m


def head_of(who, at, width, parts=HEAD, by=HEAD, within=9.0):
    """`parts`: names of the bones to show. `width` and the middle are those of `by`. What lies farther than `within` from the middle of the picture is cut off."""
    P, uv, bones, F, _ = mesh_of(who); has = lambda parts: F[np.array([b.startswith(parts) for b in bones])[F].all(1)]; whole = P[has(by)].reshape(-1, 3); lo, hi = whole.min(0), whole.max(0); used, F = np.unique(has(parts), return_inverse=True); V = P[used]
    V = (V - (lo + hi) / 2) * width / (hi[0] - lo[0]) + (*at, 0); F = F.reshape(-1, 3); return V, uv[used], F[(np.hypot(V[:, 0], V[:, 1]) < within)[F].all(1)]


def toy_head(who, at, width, z=0.0, parts=HEAD, by=HEAD, within=9.0):
    """`width`: from ear to ear. The head lies half inside of the cloth under it, like a sewn-on toy."""
    V, uv, F = head_of(who, at, width, parts, by, within); return solid(V + (0, 0, z), F, fur(who), uv=np.column_stack([uv[:, 0], 1 - uv[:, 1]]))


def toy_shape(who, at, width, parts, n=150, by=HEAD):
    """The outline of the same head, as one of the shapes of shapes.py. `parts`: names of its bones."""
    V, _, F = head_of(who, at, width, parts, by); r = np.abs(V[:, :2] - at).max() * 1.1; g = np.linspace(-r, r, n); X, Y = np.meshgrid(g + at[0], g + at[1]); inside = np.zeros(X.shape, bool)
    for a, b, c in V[F][:, :, :2]:
        (x0, y0), (x1, y1) = np.minimum(np.minimum(a, b), c), np.maximum(np.maximum(a, b), c); i, j = np.searchsorted(g + at[0], (x0, x1)), np.searchsorted(g + at[1], (y0, y1)); at_box = (slice(j[0], j[1] + 1), slice(i[0], i[1] + 1)); x, y = X[at_box], Y[at_box]
        if not x.size: continue
        side = lambda p, q: (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]); s = np.array([side(a, b), side(b, c), side(c, a)]); inside[at_box] |= (s >= 0).all(0) | (s <= 0).all(0)
    edge = inside & ~(np.roll(inside, 1, 0) & np.roll(inside, -1, 0) & np.roll(inside, 1, 1) & np.roll(inside, -1, 1)); E = np.column_stack([X[edge], Y[edge]])
    D = np.array([np.hypot(E[:, 0] - x, E[:, 1] - y).min() for x, y in zip(X.ravel(), Y.ravel())]).reshape(X.shape); D = np.where(inside, D, -D)
    def f(x, y):
        u, v = (np.clip((x - at[0] + r) / (2 * r), 0, .9999) * (n - 1), np.clip((y - at[1] + r) / (2 * r), 0, .9999) * (n - 1)); i, j = u.astype(int), v.astype(int); u, v = u - i, v - j
        return (D[j, i] * (1 - u) + D[j, i + 1] * u) * (1 - v) + (D[j + 1, i] * (1 - u) + D[j + 1, i + 1] * u) * v
    return f
