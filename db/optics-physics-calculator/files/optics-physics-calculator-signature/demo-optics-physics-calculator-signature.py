"""Demo program for the Optics Physics Calculator Database (optics-physics-calculator-signature).
Run: python3 demo-optics-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# optics-physics-calculator-signature record 1: What An Optics Physics Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for escape-velocity
    # masses/radii, where 3-decimal scientific loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _pt2(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ")"

def _pt3(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ", " + _fmt(p[2]) + ")"

def _pt4(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ", " + _fmt(p[2]) + ", " + _fmt(p[3]) + ")"

def _pts2_str(pts):
    return ", ".join(_pt2(p) for p in pts)

def _dist2(ax, ay, bx, by):
    return math.hypot(bx - ax, by - ay)

def _tri_area(ax, ay, bx, by, cx, cy):
    return abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay)) / 2.0

def _circumcenter(ax, ay, bx, by, cx, cy):
    d = 2.0 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if abs(d) < 1e-12:
        return None
    sq = lambda x, y: x * x + y * y
    ux = (sq(ax, ay) * (by - cy) + sq(bx, by) * (cy - ay) + sq(cx, cy) * (ay - by)) / d
    uy = (sq(ax, ay) * (cx - bx) + sq(bx, by) * (ax - cx) + sq(cx, cy) * (bx - ax)) / d
    return (ux, uy)

def _tri_points(inp):
    return (inp.get("ax"), inp.get("ay"), inp.get("bx"), inp.get("by"),
            inp.get("cx"), inp.get("cy"))

def _check_tri(inp):
    ax, ay, bx, by, cx, cy = _tri_points(inp)
    for v in (ax, ay, bx, by, cx, cy):
        if not _is_num(v):
            return None, "Each vertex coordinate must be a number."
    if _tri_area(ax, ay, bx, by, cx, cy) < 1e-12:
        return None, "The three points must form a triangle: they must not lie on one line."
    return (ax, ay, bx, by, cx, cy), None


def calc_compute(inp):
    focal = inp.get("focal_cm")
    obj = inp.get("object_cm")
    height = inp.get("object_height_cm")
    if not _is_num(focal) or focal <= 0:
        return {"error": "The focal length must be a number larger than zero."}
    if not _is_num(obj) or obj <= 0:
        return {"error": "The object distance must be a number larger than zero."}
    if not _is_num(height) or height < 0:
        return {"error": "The object height must be a number zero or larger."}
    if obj == focal:
        return {"error": "The object distance must not equal the focal length: the image forms at infinity."}
    img = 1.0 / (1.0 / focal - 1.0 / obj)
    mag = -img / obj
    return {"focal_cm": focal, "object_cm": obj, "object_height_cm": height,
            "image_distance_cm": _r5(img), "magnification": _r5(mag),
            "power_dioptres": _r5(100.0 / focal), "image_height_cm": _r5(mag * height)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A lens of focal length " + _fmt(res["focal_cm"]) + " cm with an object " +
            _fmt(res["object_cm"]) + " cm away gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The image distance for a lens of focal length " + _fmt(res["focal_cm"]) +
            " cm with an object " + _fmt(res["object_cm"]) + " cm away is " +
            _fmt(res["image_distance_cm"]) + " cm.")

def reject_line(inp, res):
    return ("A lens of focal length " + _fmt(inp.get("focal_cm")) + " cm with an object " +
            _fmt(inp.get("object_cm")) + " cm away is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The focal length is " + _fmt(inp["focal_cm"]) + " cm and the object distance is " +
            _fmt(inp["object_cm"]) + " cm.",
            "One over the image distance is one over the focal length minus one over the object distance: the image distance is " +
            _fmt(res["image_distance_cm"]) + " cm.",
            "The magnification is minus the image distance over the object distance: " +
            _fmt(res["magnification"]) + ".",
            "The power is one hundred over the focal length: " + _fmt(res["power_dioptres"]) +
            " dioptres, and the image height is " + _fmt(res["image_height_cm"]) + " cm."]

def alt_line(inp, res):
    return ("The magnification times the object distance, with the sign changed, is " +
            _fmt(-res["magnification"] * inp["object_cm"]) +
            " cm, the same image distance.")

def alt_agrees(inp, res):
    return abs(-res["magnification"] * inp["object_cm"] - res["image_distance_cm"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"image distance {_fmt(res['image_distance_cm'])} cm",
            f"magnification {_fmt(res['magnification'])}",
            f"power {_fmt(res['power_dioptres'])} dioptres",
            f"image height {_fmt(res['image_height_cm'])} cm"]

def seeded_hundred():
    rng = random.Random(242)
    over = 0
    for _ in range(100):
        f = rng.uniform(5.0, 20.0)
        u = f + rng.uniform(10.0, 80.0)
        if 1.0 / (1.0 / f - 1.0 / u) > 20.0:
            over += 1
    return f"100 seeded lenses: {over} with an image distance over 20 and {100 - over} at or under it."

inputs = {'focal_cm': 10, 'object_cm': 30, 'object_height_cm': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

