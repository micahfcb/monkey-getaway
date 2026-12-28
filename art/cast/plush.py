"""From a soft form in numbers to a sewn toy: light mesh, texture layout, surface pictures, weights, files.

A part has a smooth field (field.py), a fine height on top of it (seams, stitches, pile) and a color. Both are asked
directly at every dot of the texture, so there is no heavy sculpt between them, and a change shows after half a minute.
Parts with `mirror` are made for the left side (+x) and used twice. Axes: x is the toy's left, y up, z its front.
"""
import json, math, os, struct, subprocess, sys, zlib
for k in ("OPENBLAS_NUM_THREADS", "VECLIB_MAXIMUM_THREADS", "OMP_NUM_THREADS"): os.environ.setdefault(k, "1")      # Many threads wait for each other here: one is six times faster.
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, "..", "lib")]
import numpy as np
import bpy, bmesh
from geo import Geo, noise, smoothstep, to_object
from field import skin, slope, pull
from studio import MODELS, delta8, planes16, save_png, dilate, shrink, say, area2, area3, lin, Studio

FLIP = np.array([-1., 1., 1.])
STEPS = 4095      # places and texture places in the files have 12 bits: a quarter of a thousandth of the toy


def rgb(h): return np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])
def to_lin(c): return np.where(c <= .04045, c / 12.92, ((np.maximum(c, 0) + .055) / 1.055) ** 2.4)
def to_srgb(c): return np.where(c <= .0031308, c * 12.92, 1.055 * np.power(np.maximum(c, 1e-9), 1 / 2.4) - .055)
def mix(a, b, k): k = np.clip(np.asarray(k, float), 0, 1); k = k[:, None] if k.ndim == 1 else k; return a * (1 - k) + b * k
def unit(v): return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


class Part:
    def __init__(s, name, field, look, weights, faces=0, geo=None, mirror=False, dens=1.0, label=None, step=.007, box=None, bump=1.0, own=True, flags=(0, 0, 0, 0), copies=None):
        """field: smooth form. look: object with height(p) and color(p) -> (srgb, gloss). weights(p) -> {bone: share}.
        faces: four-sided faces of the light mesh, both sides together. geo: a light mesh made by hand instead.
        label(p, n): a number per face; the texture is cut where it changes. own=False: throws no soft shade on others.
        flags: light through it, glow, glass, and the kind of cloth / 8 (src/scene/shade.ts).
        copies: turns or mirrors around `Toy.middle` (3 x 3 each), for round toys: one piece of cloth, used that often. `weights` is asked at the place of each copy."""
        s.name, s.field, s.look, s.weights, s.faces, s.geo, s.mirror, s.dens, s.label, s.step, s.box, s.bump, s.own, s.flags, s.copies = name, field, look, weights, faces, geo, mirror, dens, label, step, box, bump, own, flags, copies


# ------------------------------------------------------------------ light mesh

def quads(part):
    """Even four-sided faces over a field. A form that crosses x = 0 is made as its left half with a clean edge there."""
    g = skin(part.field, *part.box, part.step); o = to_object(g, "hi"); half = part.mirror == "half"
    bm = bmesh.new(); bm.from_mesh(o.data)
    if half: bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-5, plane_co=(0, 0, 0), plane_no=(-1, 0, 0), clear_outer=True)
    bmesh.ops.triangulate(bm, faces=bm.faces[:]); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=5e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bad = [e for e in bm.edges if not e.is_manifold and not (half and e.is_boundary)]
    if bad: say(part.name, "torn edges", len(bad), [round(x, 3) for x in bad[0].verts[0].co])
    bm.to_mesh(o.data); bm.free()
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    r = bpy.ops.object.quadriflow_remesh(mode="FACES", target_faces=int(part.faces), use_preserve_boundary=half, use_mesh_symmetry=False, seed=3)
    if r != {"FINISHED"}: sys.exit(f"{part.name}: no even mesh")
    me = o.data; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    edge = {v.index for v in bm.verts if v.is_boundary}; near = [[e.other_vert(v).index for e in v.link_edges] for v in bm.verts]
    v = np.array([q.co[:] for q in bm.verts]); f = [[q.index for q in p.verts] for p in bm.faces]; bm.free(); bpy.data.objects.remove(o)
    rim = np.array(sorted(edge), int)
    for _ in range(4):
        w = np.array([v[n].mean(0) if n else v[i] for i, n in enumerate(near)])
        for i in rim: k = [j for j in near[i] if j in edge]; w[i] = v[k].mean(0) if len(k) == 2 else v[i]
        v = pull(part.field, v * .5 + w * .5, 2, .01)
        if half: v[rim, 0] = 0; v[:, 0] = np.maximum(v[:, 0], 0)
    n = slope(part.field, v.mean(0)[None]); a, b, c = v[[q[0] for q in f]], v[[q[1] for q in f]], v[[q[2] for q in f]]
    out = (np.cross(b - a, c - a) * slope(part.field, (a + b + c) / 3)).sum(1)
    if np.median(out) < 0: f = [q[::-1] for q in f]
    return Geo(v, f)


class Toy:
    def __init__(s, name, size=512):
        s.name, s.size, s.parts, s.bones, s.middle = name, size, [], [], np.zeros(3)
        bpy.ops.wm.read_factory_settings(use_empty=True)

    def add(s, *a, **k): s.parts.append(Part(*a, **k)); return s.parts[-1]
    def bone(s, name, pos, parent=None): s.bones.append((name, np.array(pos, float), parent))
    def pair(s, name, pos, parent=None):
        """L is the left side of the toy (+x)."""
        has = {b[0] for b in s.bones}
        for t, k in (("L", np.ones(3)), ("R", FLIP)): s.bone(name + t, np.array(pos, float) * k, parent + t if f"{parent}{t}" in has else parent)

    def layout(s):
        """One light mesh with its texture layout. Each corner of a triangle becomes a row: place, normal, uv, part."""
        objs = []
        for k, p in enumerate(s.parts):
            g = p.geo if p.geo is not None else quads(p); p.mesh = g
            o = to_object(Geo(g.v, g.f, g.seams), f"p{k}"); me = o.data; me.shade_smooth()
            me.attributes.new("part", "INT", "FACE").data.foreach_set("value", [k] * len(me.polygons)); me.uv_layers.new(name="uv")
            if p.label:
                c = np.array([f.center[:] for f in me.polygons]); n = np.array([f.normal[:] for f in me.polygons]); lab = settle(me, p.label(c, n)); two = {}
                for f in me.polygons:
                    for e in f.edge_keys: two.setdefault(e, []).append(lab[f.index])
                for e in me.edges: e.use_seam = len(set(two.get(e.key, [0]))) > 1
            bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
            bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
            if p.label or g.seams: bpy.ops.uv.unwrap(method="ANGLE_BASED", margin=0)
            else: bpy.ops.uv.smart_project(angle_limit=math.radians(70), island_margin=0)
            bpy.ops.uv.select_all(action="SELECT"); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode="OBJECT")
            uv = np.empty(len(me.loops) * 2); me.uv_layers[0].data.foreach_get("uv", uv); uv *= math.sqrt(area3(me) / max(area2(me, uv.reshape(-1, 2)), 1e-12)) * p.dens
            me.uv_layers[0].data.foreach_set("uv", uv); objs.append(o)
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs: o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.object; me = o.data
        uv = np.empty(len(me.loops) * 2); me.uv_layers[0].data.foreach_get("uv", uv); gap = .009 * math.sqrt(area2(me, uv.reshape(-1, 2)) / .7)
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.uv.select_all(action="SELECT")
        bpy.ops.uv.pack_islands(rotate=True, margin_method="ADD", margin=gap, shape_method="CONCAVE"); bpy.ops.object.mode_set(mode="OBJECT")
        s.o = o; s.read(); say(s.name, "triangles", s.count(), "texture used", round(area2(me, s.uv), 2))

    def read(s, o=None):
        me = (o or s.o).data; me.calc_loop_triangles(); s.tri = np.array([t.loops[:] for t in me.loop_triangles]); s.vi = np.array([l.vertex_index for l in me.loops]); s.tp = np.empty(len(me.polygons), int)
        me.attributes["part"].data.foreach_get("value", s.tp); s.tp = s.tp[[t.polygon_index for t in me.loop_triangles]]
        s.v = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("co", s.v); s.v = s.v.reshape(-1, 3); s.uv = np.empty(len(me.loops) * 2); me.uv_layers[0].data.foreach_get("uv", s.uv); s.uv = s.uv.reshape(-1, 2)
        vp = np.zeros(len(s.v), int); vp[s.vi[s.tri]] = s.tp[:, None]; flat = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("normal", flat); flat = flat.reshape(-1, 3); s.n = np.zeros_like(s.v)
        for k, p in enumerate(s.parts):
            i = np.where(vp == k)[0]
            if not len(i): continue
            n = unit(slope(p.field, s.v[i], .004)) if p.field else flat[i]
            s.n[i] = np.where((n * flat[i]).sum(1, keepdims=True) < .1, flat[i], n)

    def count(s): return sum(int((s.tp == k).sum()) * (len(p.copies) if p.copies else 2 if p.mirror else 1) for k, p in enumerate(s.parts))

    # -------------------------------------------------------------- pictures

    def bake(s, up=2, shade=.62):
        n = s.size * up; P = np.zeros((n, n, 3)); N = np.zeros((n, n, 3)); T = np.zeros((n, n, 3)); B = np.zeros((n, n, 3)); K = np.full((n, n), -1)
        vi = s.vi[s.tri]; uvs = s.uv[s.tri] * n
        for t in range(len(s.tri)):
            q = uvs[t]; d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
            if abs(d) < 1e-9: continue
            x0, y0 = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); x1, y1 = np.minimum(np.ceil(q.max(0) + 1).astype(int), n); X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5)
            b1 = ((X - q[0, 0]) * (q[2, 1] - q[0, 1]) - (Y - q[0, 1]) * (q[2, 0] - q[0, 0])) / d; b2 = ((Y - q[0, 1]) * (q[1, 0] - q[0, 0]) - (X - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; b0 = 1 - b1 - b2
            m = np.minimum(np.minimum(b0, b1), b2); ok = (m > -1e-6) | ((m > -.12) & (K[y0:y1, x0:x1] < 0))
            p = s.v[vi[t]]; e1, e2 = p[1] - p[0], p[2] - p[0]; u = (q[1:] - q[0]) / n; det = u[0, 0] * u[1, 1] - u[1, 0] * u[0, 1]
            tu, tv = (e1 * u[1, 1] - e2 * u[0, 1]) / det, (e2 * u[0, 0] - e1 * u[1, 0]) / det
            w = np.stack([b0[ok], b1[ok], b2[ok]], 1); r = (slice(y0, y1), slice(x0, x1)); P[r][ok] = w @ p; N[r][ok] = w @ s.n[vi[t]]; T[r][ok] = tu; B[r][ok] = tv; K[r][ok] = s.tp[t]
        col = np.zeros((n, n, 3)); gloss = np.zeros((n, n)); rel = np.zeros((n, n, 3)); rel[..., 2] = 1; open_ = np.ones((n, n))
        for k, part in enumerate(s.parts):
            m = K == k
            if not m.any(): continue
            p, g = P[m], unit(N[m])
            if part.field: p = pull(part.field, p, 2, .02); e = unit(slope(part.field, p, .002)); g0 = g; e = np.where((e * g).sum(1, keepdims=True) < .2, g, e)
            else: e = g
            t, b = T[m], B[m]; t = unit(t - g * (t * g).sum(1, keepdims=True)); b = b - g * (b * g).sum(1, keepdims=True); b = unit(b)
            h = .0016; h0 = part.look.height(p); a = unit(np.cross(e, np.where(np.abs(e[:, :1]) < .7, [[1., 0, 0]], [[0, 1., 0]]))); c = np.cross(e, a)
            da, dc = (part.look.height(p + a * h) - h0) / h, (part.look.height(p + c * h) - h0) / h
            f = unit(e - (a * da[:, None] + c * dc[:, None]) * part.bump)
            # The place where the light shape points one way and the sewn form another way, in the frame of the texture.
            nz = (f * g).sum(1); nx, ny = (f * t).sum(1), (f * b).sum(1); tb = (t * b).sum(1); q = 1 - tb * tb + 1e-6
            rel[m] = unit(np.stack([(nx - ny * tb) / q, (ny - nx * tb) / q, np.maximum(nz, .15)], 1))
            c, z = part.look.color(p); col[m] = to_lin(np.clip(c, 0, 1)); gloss[m] = z
            open_[m] = s.openness(p, e)
        mask = K >= 0; tone = (1 - shade * (1 - open_))[..., None] ** (1 + np.array([.12, .34, .42]))      # Shade in soft cloth stays warm, because light comes through it.
        col = col * tone; cover = mask[..., None]; small = mask.reshape(s.size, up, s.size, up).any((1, 3))
        c = to_srgb(shrink(col, cover, up)); z = shrink(gloss[..., None], cover, up); r = unit(shrink(rel, cover, up))
        s.maps = {"color": np.dstack([dilate(c, small), dilate(z, small)]), "relief": dilate(r * .5 + .5, small)}; say(s.name, "surface pictures made")

    def openness(s, p, n):
        """Soft shade from the forms nearby, 1 in the open."""
        out = np.zeros(len(p)); w = 1.0; total = 0
        fields = [f.field for f in s.parts if f.field and f.own]; twins = [f.field for f in s.parts if f.field and f.own and f.mirror is True]
        for r in (.015, .04, .085, .15):
            q = p + n * r; d = np.full(len(p), 9.)
            for f in fields: d = np.minimum(d, f(q))
            for f in twins: d = np.minimum(d, f(q * FLIP))
            out += w * np.clip(d / r, 0, 1); total += w; w *= .8
        return smoothstep(0, 1, np.clip(out / total, 0, 1)) * .6 + np.clip(out / total, 0, 1) * .4

    # -------------------------------------------------------------- files

    def rows(s, warp=None):
        """All points of the toy with both sides: place, normal, uv, four bones, four shares, and the triangles."""
        names = [b[0] for b in s.bones]; seen, V, I = {}, [], []; other = lambda b: b[:-1] + "R" if b[-1] == "L" else b[:-1] + "L" if b[-1] == "R" else b; same = lambda b: b; sides = {}
        for k, p in enumerate(s.parts):
            ids = np.unique(s.vi[s.tri[s.tp == k]]); hold = lambda at: {i: {b: float(x[j]) for b, x in w.items() if x[j] > .004} for w in [p.weights(at)] for j, i in enumerate(ids)}
            if p.copies: sides[k] = [(m, s.middle, hold((s.v[ids] - s.middle) @ m.T + s.middle), same) for m in p.copies]
            else: own = hold(s.v[ids]); sides[k] = [(np.eye(3), np.zeros(3), own, same)] + ([(np.diag(FLIP), np.zeros(3), own, other)] if p.mirror else [])
        for t, l3 in enumerate(s.tri):
            for side, (m, c, hold, name) in enumerate(sides[s.tp[t]]):
                ids = []
                for l in (l3 if np.linalg.det(m) > 0 else l3[::-1]):
                    i = s.vi[l]; key = (i, side, *np.round(s.uv[l], 5))
                    if key not in seen:
                        w = sorted(hold[i].items(), key=lambda q: -q[1])[:4]; tot = sum(q[1] for q in w); seen[key] = len(V)
                        b = [names.index(name(q[0])) for q in w] + [0] * (4 - len(w)); x = [q[1] / tot for q in w] + [0] * (4 - len(w)); V.append((*(m @ (s.v[i] - c) + c), *(m @ s.n[i]), *s.uv[l], *b, *x, *s.parts[s.tp[t]].flags))
                    ids.append(seen[key])
                I.append(ids)
        V, I = np.array(V), np.array(I)
        if warp: V[:, :3] = warp(V[:, :3])
        return V, I

    def pose(s, small):
        """For the quick pictures: shrinks what a bone holds, such as the open mouth."""
        s.small = small

    def far(s, share):
        """The same toy with fewer triangles on the same pictures."""
        o = s.o.copy(); o.data = s.o.data.copy(); bpy.context.scene.collection.objects.link(o); m = o.modifiers.new("d", "DECIMATE"); m.ratio = share; m.use_collapse_triangulate = True
        dg = bpy.context.evaluated_depsgraph_get(); o.data = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); return o

    def write(s, warp=None, far=.22, quality=(74, 62), info=None):
        meshes = [("near", *s.rows(warp))]
        if far: keep = (s.tri, s.vi, s.tp, s.v, s.uv, s.n); light = s.far(far); s.read(light); bpy.data.objects.remove(light); meshes.append(("far", *s.rows(warp))); s.tri, s.vi, s.tp, s.v, s.uv, s.n = keep
        at = lambda n, p: warp(p[None])[0] if warp and n.startswith(("pupil", "lid", "swirl")) else p      # eyes turn around the middle of the ball, also after the warp
        head = {"bones": [{"name": n, "pos": [round(float(x), 4) for x in at(n, p)], "parent": [b[0] for b in s.bones].index(q) if q else -1} for n, p, q in s.bones], "info": info or {}, "meshes": []}; blob = b""
        for name, V, I in meshes:
            lo, hi = V[:, :3].min(0), np.maximum(V[:, :3].max(0), V[:, :3].min(0) + 1e-6); w = np.round(V[:, 12:16] * 255); w[:, 0] += 255 - w.sum(1)
            blob += b"".join([planes16(np.round((V[:, k] - lo[k]) / (hi[k] - lo[k]) * STEPS)) for k in range(3)] + [planes16(np.round(np.clip(V[:, 6 + k], 0, 1) * STEPS)) for k in range(2)] + [delta8(np.round(V[:, 3 + k] * 127)) for k in range(3)]
                + [delta8(np.round(V[:, 16 + k] * 255)) for k in range(4)] + [delta8(V[:, 8 + k]) for k in range(4)] + [delta8(w[:, k]) for k in range(4)] + [planes16(I.ravel())])
            head["meshes"].append({"name": name, "verts": len(V), "tris": len(I), "min": [round(float(x), 5) for x in lo], "max": [round(float(x), 5) for x in hi]})
        h = json.dumps(head, separators=(",", ":")).encode(); h += b" " * (-len(h) % 4); out = os.path.join(MODELS, "cast", s.name); os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out + ".bin", "wb").write(zlib.compress(struct.pack("<I", len(h)) + h + blob, 9)); files = [out + ".bin"]
        for (k, m), q in zip(s.maps.items(), quality):
            a = (np.clip(m, 0, 1) * 255 + .5).astype(np.uint8)
            tmp = f"/tmp/getaway-{s.name}-{k}.png"; save_png(tmp, a); f = f"{out}-{k}.webp"; subprocess.run(["cwebp", "-quiet", "-m", "6", "-q", str(q), "-alpha_q", "60", "-exact", "-sharp_yuv", tmp, "-o", f], check=True); os.remove(tmp); files.append(f)
        say(s.name, [(m["name"], m["tris"], m["verts"]) for m in head["meshes"]], {os.path.basename(f): f"{os.path.getsize(f) / 1024:.0f} kB" for f in files})

    # -------------------------------------------------------------- a quick look without the game

    def picture(s, file, views, span=1.25, target=(0, .5, 0), size=640, clay=False, warp=None, samples=48):
        V, I = s.rows(warp); names = [b[0] for b in s.bones]
        for b, k in getattr(s, "small", {}).items(): i = names.index(b); m = V[:, 8] == i; V[m, :3] = s.bones[i][1] + (V[m, :3] - s.bones[i][1]) * k - [0, 0, .03]
        me = bpy.data.meshes.new("show"); me.from_pydata(V[:, :3].tolist(), [], I.tolist()); me.shade_smooth(); me.normals_split_custom_set_from_vertices(V[:, 3:6].tolist())
        lay = me.uv_layers.new(name="uv"); lay.data.foreach_set("uv", V[I.ravel(), 6:8].ravel()); o = bpy.data.objects.new("show", me); bpy.context.scene.collection.objects.link(o)
        m = bpy.data.materials.new("m"); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]; b.inputs["Roughness"].default_value = .85; b.inputs["Sheen Weight"].default_value = .35; b.inputs["Sheen Roughness"].default_value = .4
        for k, d in s.maps.items():
            im = bpy.data.images.new(k, s.size, s.size, float_buffer=False); im.colorspace_settings.name = "sRGB" if k == "color" else "Non-Color"; a = np.ones((s.size, s.size, 4), np.float32); a[..., :3] = d[..., :3]; im.pixels.foreach_set(a.ravel()); x = n.new("ShaderNodeTexImage"); x.image = im
            if k == "color" and not clay: l.new(x.outputs[0], b.inputs["Base Color"])
            if k == "relief": y = n.new("ShaderNodeNormalMap"); y.uv_map = "uv"; l.new(x.outputs[0], y.inputs["Color"]); l.new(y.outputs[0], b.inputs["Normal"])
        if clay: b.inputs["Base Color"].default_value = lin("#a8a29a")
        me.materials.append(m); s.o.hide_render = True
        st = Studio.__new__(Studio); st.sc = bpy.context.scene; st.his = []; st.hio = []; st.sc.render.engine = "CYCLES"
        try:
            pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "METAL"; pr.get_devices()
            for d in pr.devices: d.use = d.type == "METAL"
            st.sc.cycles.device = "GPU"
        except TypeError: pass
        if hasattr(s, "rig"): st.rig, st.cam = s.rig
        st.picture(file, views, target=target, span=span, size=size, samples=samples, sky="#8fb4dc"); s.rig = (st.rig, st.cam); bpy.data.objects.remove(o)


def settle(me, lab):
    """Gives lonely faces the label of most neighbors, so that the cuts run smoothly."""
    lab = np.asarray(lab).astype(int); by = {}
    for f in me.polygons:
        for e in f.edge_keys: by.setdefault(e, []).append(f.index)
    near = [[i for e in f.edge_keys for i in by[e] if i != f.index] for f in me.polygons]
    for _ in range(3):
        new = lab.copy()
        for i, n in enumerate(near):
            if n:
                k = np.bincount(lab[n])
                if k.max() * 2 > len(n) and k.argmax() != lab[i] and k.max() >= 3: new[i] = k.argmax()
        lab = new
    return lab
