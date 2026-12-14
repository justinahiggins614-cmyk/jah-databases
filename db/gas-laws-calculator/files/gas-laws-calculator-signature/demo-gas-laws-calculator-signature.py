"""Demo program for the Gas Laws Calculator Database (gas-laws-calculator-signature).
Run: python3 demo-gas-laws-calculator-signature.py
The calculator computes from the numbers given.
"""
# gas-laws-calculator-signature record 1: What A Gas Laws Calculator Is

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
    p1 = inp.get("p1_kPa")
    v1 = inp.get("v1_L")
    t1 = inp.get("t1_K")
    v2 = inp.get("v2_L")
    t2 = inp.get("t2_K")
    if not _is_num(p1) or p1 < 0:
        return {"error": "The first pressure must be a number zero or larger."}
    if not _is_num(v1) or v1 <= 0:
        return {"error": "The first volume must be a number larger than zero."}
    if not _is_num(t1) or t1 <= 0:
        return {"error": "The first temperature must be a number larger than zero."}
    if not _is_num(v2) or v2 <= 0:
        return {"error": "The second volume must be a number larger than zero."}
    if not _is_num(t2) or t2 <= 0:
        return {"error": "The second temperature must be a number larger than zero."}
    k = p1 * v1 / t1
    p2 = k * t2 / v2
    return {"p1_kPa": p1, "v1_L": v1, "t1_K": t1, "v2_L": v2, "t2_K": t2,
            "combined_constant": _r5(k), "p2_kPa": _r5(p2)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A gas at " + _fmt(res["p1_kPa"]) + " kilopascals in " + _fmt(res["v1_L"]) +
            " litres at " + _fmt(res["t1_K"]) + " kelvin, moved to " + _fmt(res["v2_L"]) +
            " litres at " + _fmt(res["t2_K"]) +
            " kelvin, gives, in kilopascals, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The second pressure for a gas at " + _fmt(res["p1_kPa"]) + " kilopascals in " +
            _fmt(res["v1_L"]) + " litres at " + _fmt(res["t1_K"]) + " kelvin, moved to " +
            _fmt(res["v2_L"]) + " litres at " + _fmt(res["t2_K"]) + " kelvin, is " +
            _fmt(res["p2_kPa"]) + " kilopascals.")

def reject_line(inp, res):
    return (f"A gas at {_fmt(inp.get('p1_kPa'))} kilopascals in {_fmt(inp.get('v1_L'))} litres at "
            f"{_fmt(inp.get('t1_K'))} kelvin, moved to {_fmt(inp.get('v2_L'))} litres at "
            f"{_fmt(inp.get('t2_K'))} kelvin is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The combined constant is the first pressure times the first volume over the first temperature: " + _fmt(res["combined_constant"]) + ".",
            "The second pressure is the constant times the second temperature over the second volume: " + _fmt(res["p2_kPa"]) + " kilopascals.",
            "The constant stays the same before and after the move, which is the whole law."]

def alt_line(inp, res):
    return ("The other way, the first pressure times the first volume over the second volume times the second temperature over the first temperature is " +
            _fmt(inp["p1_kPa"] * (inp["v1_L"] / inp["v2_L"]) * (inp["t2_K"] / inp["t1_K"])) +
            " kilopascals, the same second pressure.")

def alt_agrees(inp, res):
    return abs(inp["p1_kPa"] * (inp["v1_L"] / inp["v2_L"]) * (inp["t2_K"] / inp["t1_K"]) - res["p2_kPa"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"combined constant {_fmt(res['combined_constant'])}",
            f"second pressure {_fmt(res['p2_kPa'])} kilopascals"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p1 = rng.uniform(50.0, 500.0)
        v1 = rng.uniform(1.0, 10.0)
        t1 = rng.uniform(250.0, 375.0)
        v2 = rng.uniform(1.0, 10.0)
        t2 = rng.uniform(250.0, 375.0)
        if p1 * v1 / t1 * t2 / v2 > 200.0:
            over += 1
    return f"100 seeded gases: {over} with a second pressure over 200 and {100 - over} at or under it."

inputs = {'p1_kPa': 100, 'v1_L': 2, 't1_K': 300, 'v2_L': 1, 't2_K': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

