"""Flat outlines for the sewing room. A shape is a function of points (x, y) that gives the distance to its edge: positive inside.
Shapes are cut, joined, moved, and turned here. `cloth.py` stuffs and sews them."""
import math
import numpy as np


def circle(x, y, r, ry=None):
    ry = ry or r
    return lambda X, Y: (1 - np.hypot((X - x) / r, (Y - y) / ry)) * min(r, ry)


def box(x, y, w, h, r=.1):
    def f(X, Y):
        qx, qy = np.abs(X - x) - w / 2 + r, np.abs(Y - y) - h / 2 + r
        return r - np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) - np.minimum(np.maximum(qx, qy), 0)
    return f


def polygon(points, r=0.0):
    """r rounds the corners: the outline is given for r = 0 and grows by r, so draw it smaller."""
    P = np.array(points, float); Q = np.roll(P, -1, 0)

    def f(X, Y):
        d = np.full(X.shape, 1e9); inside = np.zeros(X.shape, bool)
        for (ax, ay), (bx, by) in zip(P, Q):
            ex, ey, wx, wy = bx - ax, by - ay, X - ax, Y - ay
            t = np.clip((wx * ex + wy * ey) / max(ex * ex + ey * ey, 1e-12), 0, 1)
            d = np.minimum(d, np.hypot(wx - ex * t, wy - ey * t))
            if abs(ey) > 1e-12:
                inside ^= ((ay > Y) != (by > Y)) & (X < ex * (Y - ay) / ey + ax)
        return np.where(inside, d, -d) + r
    return f


def curve(points, n=14):
    """A smooth line through the points (Catmull-Rom). Further numbers of a point, such as its width, run along."""
    P = np.array(points, float); P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); out = []
    for i in range(1, len(P) - 2):
        a, b, c, d = P[i - 1:i + 3]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out + [P[-2]])


def ring(points, n=14):
    """The same, closed."""
    P = np.array(points, float); m = len(P); out = []
    for i in range(m):
        a, b, c, d = P[(i - 1) % m], P[i], P[(i + 1) % m], P[(i + 2) % m]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out)


def stroke(points, width=None, smooth=True):
    """A soft line. Points are (x, y) with one width, or (x, y, half width)."""
    P = np.array(points, float)
    if P.shape[1] == 2: P = np.column_stack([P, np.full(len(P), width / 2)])
    if smooth and len(P) > 2: P = curve(P)

    def f(X, Y):
        d = np.full(X.shape, -1e9)
        for (ax, ay, ar), (bx, by, br) in zip(P[:-1], P[1:]):
            ex, ey = bx - ax, by - ay
            t = np.clip(((X - ax) * ex + (Y - ay) * ey) / max(ex * ex + ey * ey, 1e-12), 0, 1)
            d = np.maximum(d, ar + (br - ar) * t - np.hypot(X - ax - ex * t, Y - ay - ey * t))
        return d
    return f


def join(*fs, soft=0.0):
    def f(X, Y):
        d = fs[0](X, Y)
        for g in fs[1:]:
            e = g(X, Y)
            if soft:
                h = np.clip(.5 + .5 * (d - e) / soft, 0, 1); d = e * (1 - h) + d * h + soft * h * (1 - h)
            else: d = np.maximum(d, e)
        return d
    return f


def cut(a, *bs):
    def f(X, Y):
        d = a(X, Y)
        for b in bs: d = np.minimum(d, -b(X, Y))
        return d
    return f


def both(a, b): return lambda X, Y: np.minimum(a(X, Y), b(X, Y))
def grow(a, by): return lambda X, Y: a(X, Y) + by


def place(f, x=0, y=0, size=1.0, turn=0.0, flip=False):
    c, s = math.cos(-turn), math.sin(-turn)

    def g(X, Y):
        U, V = (X - x) / size, (Y - y) / size
        U, V = U * c - V * s, U * s + V * c
        return f(-U if flip else U, V) * size
    return g


