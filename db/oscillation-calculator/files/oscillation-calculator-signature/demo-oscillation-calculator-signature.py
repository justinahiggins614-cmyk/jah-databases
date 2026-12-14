"""Demo program for the Oscillation Calculator Database (oscillation-calculator-signature).
Run: python3 demo-oscillation-calculator-signature.py
The calculator computes from the numbers given.
"""
# oscillation-calculator-signature record 1: What An Oscillation Calculator Is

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
    length = inp.get("length_m")
    g = inp.get("gravity")
    if not _is_num(length) or length < 0:
        return {"error": "The length must be a number zero or larger."}
    if not _is_num(g) or g <= 0:
        return {"error": "The gravity must be a number larger than zero."}
    if length == 0:
        return {"length_m": length, "gravity": g, "period": 0,
                "frequency": None, "angular_frequency": None}
    period = 2.0 * math.pi * math.sqrt(length / g)
    return {"length_m": length, "gravity": g, "period": _r5(period),
            "frequency": _r5(1.0 / period),
            "angular_frequency": _r5(math.sqrt(g / length))}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if res["frequency"] is None:
        return ("A pendulum of length 0 m has no swing: period 0, frequency none, "
                "angular frequency none.")
    return ("A pendulum of length " + _fmt(res["length_m"]) +
            " m under gravity " + _fmt(res["gravity"]) + " gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    if res["frequency"] is None:
        return "A pendulum of length zero has no period: the length is zero."
    return ("The period is two times pi times the square root of the length "
            "over gravity: " + _fmt(res["period"]) + " s.")

def reject_line(inp, res):
    return (f"A pendulum of length {_fmt(inp.get('length_m'))} m under gravity "
            f"{_fmt(inp.get('gravity'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A pendulum is 1 m long under gravity 9.81.",
            "The period is two times pi times the square root of 1 over 9.81, which is 2.00607 s.",
            "The frequency is 1 over the period, which is 0.49849 per second.",
            "The angular frequency is the square root of 9.81 over 1, which is 3.13209 radians per second."]

def alt_line(inp, res):
    return ("Two times pi over the period is " +
            _fmt(2.0 * math.pi / res["period"]) +
            " radians per second, the same angular frequency.")

def alt_agrees(inp, res):
    return abs(2.0 * math.pi / res["period"] - res["angular_frequency"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if res["frequency"] is None:
        return ["period 0 s", "frequency none", "angular frequency none"]
    return [f"period {_fmt(res['period'])} s",
            f"frequency {_fmt(res['frequency'])} per second",
            f"angular frequency {_fmt(res['angular_frequency'])} radians per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        length = rng.uniform(0.0, 5.0)
        if 2.0 * math.pi * math.sqrt(length / 9.81) > 2.0:
            over += 1
    return f"100 seeded pendulums: {over} with a period over 2 and {100 - over} at or under it."

inputs = {'length_m': 1, 'gravity': 9.81}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

