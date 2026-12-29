"""Lays the models of the game on the sewing table, with the colours and the relief that the game itself loads."""
import json
import os
import re
import struct
import zlib

import bpy
import numpy as np
from cloth import hexa, solid
from toy import mesh_of, turned

WORLD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/models/world")
_read = {}


def meshes(file):
    """The same steps as src/scene/moulds.ts: places, picture places, bones and faces by name."""
    if file in _read: return _read[file]
    data = zlib.decompress(open(os.path.join(WORLD, file + ".bin"), "rb").read())
    size = struct.unpack("<I", data[:4])[0]
    head, b, at = json.loads(data[4:4 + size]), np.frombuffer(data, np.uint8)[4 + size:], 0
    out = _read[file] = {}

    def wide(n):
        nonlocal at
        z = b[at:at + n].astype(int) | b[at + n:at + 2 * n].astype(int) << 8
        at += 2 * n
        return np.cumsum((z >> 1) ^ -(z & 1)) & 65535

    for m in head["meshes"]:
        n, lo, hi = m["verts"], np.array(m["min"]), np.array(m["max"])
        places = np.column_stack([wide(n) for _ in range(3)]) / 65535 * (hi - lo) + lo
        uv = np.column_stack([wide(n) for _ in range(2)]) / 65535
        normals = np.column_stack([np.cumsum(b[at + k * n:at + (k + 1) * n].astype(int)) & 255 for k in range(3)]).astype(np.uint8).astype(np.int8) / 127
        at += 8 * n  # after the normals: flags, and one bone per point. The table needs neither.
        out[m["name"]] = places, uv, wide(m["tris"] * 3).reshape(-1, 3), m["bones"], normals
    return out


def skin(folder, name, dye=None, swap=None, glow=0.0, relief=1.0):
    """`dye` colours the whole cloth. `swap` = (hue from, hue to, width): only the paint of a car changes, never its thread or tires."""
    m = bpy.data.materials.new(name); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]

    def picture(kind):
        t = n.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(os.path.join(folder, f"{name}-{kind}.webp"), check_existing=True)
        if kind == "relief": t.image.colorspace_settings.name = "Non-Color"
        return t.outputs["Color"]

    color = picture("color")
    if swap:
        hsv = n.new("ShaderNodeSeparateColor"); hsv.mode = "HSV"; l.new(color, hsv.inputs[0])
        # Red lies at both ends of the ring of hues, so the ring is turned by half before the comparison.
        ring = n.new("ShaderNodeMath"); ring.operation = "ADD"; l.new(hsv.outputs[0], ring.inputs[0]); ring.inputs[1].default_value = 1.5 - swap[0]
        part = n.new("ShaderNodeMath"); part.operation = "FRACT"; l.new(ring.outputs[0], part.inputs[0])
        near = n.new("ShaderNodeMath"); near.operation = "COMPARE"; l.new(part.outputs[0], near.inputs[0]); near.inputs[1].default_value, near.inputs[2].default_value = .5, swap[2]
        rich = n.new("ShaderNodeMath"); rich.operation = "GREATER_THAN"; l.new(hsv.outputs[1], rich.inputs[0]); rich.inputs[1].default_value = .55
        both = n.new("ShaderNodeMath"); both.operation = "MULTIPLY"; l.new(near.outputs[0], both.inputs[0]); l.new(rich.outputs[0], both.inputs[1])
        paint = n.new("ShaderNodeCombineColor"); paint.mode = "HSV"; paint.inputs[0].default_value = swap[1]; l.new(hsv.outputs[1], paint.inputs[1]); l.new(hsv.outputs[2], paint.inputs[2])
        mix = n.new("ShaderNodeMix"); mix.data_type = "RGBA"; l.new(both.outputs[0], mix.inputs[0]); l.new(color, mix.inputs[6]); l.new(paint.outputs[0], mix.inputs[7]); color = mix.outputs[2]
    if dye:
        mix = n.new("ShaderNodeMix"); mix.data_type, mix.blend_type = "RGBA", "MULTIPLY"; mix.inputs[0].default_value = 1; l.new(color, mix.inputs[6]); mix.inputs[7].default_value = hexa(dye); color = mix.outputs[2]
    l.new(color, b.inputs["Base Color"])
    if glow: l.new(color, b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = glow
    bump = n.new("ShaderNodeNormalMap"); bump.inputs["Strength"].default_value = relief; l.new(picture("relief"), bump.inputs["Color"]); l.new(bump.outputs[0], b.inputs["Normal"])
    b.inputs["Roughness"].default_value, b.inputs["Specular IOR Level"].default_value, b.inputs["Sheen Weight"].default_value = .82, .25, .3
    return m


def put(file, names, at, size, turn=(0, 0, 0), z=0.0, material=None, squash=1.0, **opts):
    """Stands a model at `at` on the table. `turn`: degrees around x, y, z. Its loose parts (wheels, eyes) hang on its bones, as in rig.ts. `squash`: soft toys give way under their load."""
    material, R, made = material or skin(WORLD, file, **opts), turned(*turn), []

    def one(name, spin, move, k):
        P, uv, F, bones, N = meshes(file)[name]
        spin_ = np.eye(3) if spin is None else spin
        V = (P * k @ spin_.T + move) * (1, squash, 1)
        made.append(solid(V @ R.T * size + (*at, z), F, material, uv=np.column_stack([uv[:, 0], 1 - uv[:, 1]])))
        # The game keeps soft normals on few points. Without them the stuffing would show its corners.
        made[-1].data.normals_split_custom_set_from_vertices([tuple(v) for v in N @ spin_.T @ R.T])
        for b in (bones[1:] if spin is None else ()):
            part, rest = re.split("@", b["name"])
            w, i, j, q = b["rot"]
            one(part, np.array([[1 - 2 * (j * j + q * q), 2 * (i * j - q * w), 2 * (i * q + j * w)], [2 * (i * j + q * w), 1 - 2 * (i * i + q * q), 2 * (j * q - i * w)], [2 * (i * q - j * w), 2 * (j * q + i * w), 1 - 2 * (i * i + j * j)]]), np.array(b["pos"]), float(rest.split("*")[1]) if "*" in rest else 1.0)

    for name in [names] if isinstance(names, str) else names: one(name, None, np.zeros(3), 1.0)
    return made
