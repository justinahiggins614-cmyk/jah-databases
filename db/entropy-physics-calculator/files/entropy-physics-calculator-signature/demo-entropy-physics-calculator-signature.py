"""Demo program for the Entropy Physics Calculator Database (entropy-physics-calculator-signature).
Run: python3 demo-entropy-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# entropy-physics-calculator-signature record 1: What An Entropy Physics Calculator Is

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
    heat = inp.get("heat_j")
    temp = inp.get("temperature_k")
    moles = inp.get("moles")
    if not _is_num(heat) or heat < 0:
        return {"error": "The heat must be a number zero or larger."}
    if not _is_num(temp) or temp <= 0:
        return {"error": "The temperature must be a number larger than zero."}
    if not _is_num(moles) or moles <= 0:
        return {"error": "The amount must be a number larger than zero."}
    ds = heat / temp
    return {"heat_j": heat, "temperature_k": temp, "moles": moles,
            "entropy_change": _r5(ds), "molar_entropy_change": _r5(ds / moles)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Heat of " + _fmt(res["heat_j"]) + " J at " + _fmt(res["temperature_k"]) +
            " K gives, in joules per kelvin, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The entropy change for heat of " + _fmt(res["heat_j"]) + " J at " +
            _fmt(res["temperature_k"]) + " K is " + _fmt(res["entropy_change"]) + " J/K.")

def reject_line(inp, res):
    return ("Heat of " + _fmt(inp.get("heat_j")) + " J at " + _fmt(inp.get("temperature_k")) +
            " K is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The heat is " + _fmt(inp["heat_j"]) + " J and the temperature is " +
            _fmt(inp["temperature_k"]) + " K.",
            "The entropy change is the heat divided by the temperature: " +
            _fmt(inp["heat_j"]) + " divided by " + _fmt(inp["temperature_k"]) + " is " +
            _fmt(res["entropy_change"]) + " J/K.",
            "The amount is " + _fmt(inp["moles"]) + " moles, so the molar entropy change is " +
            _fmt(res["entropy_change"]) + " divided by " + _fmt(inp["moles"]) + ", which is " +
            _fmt(res["molar_entropy_change"]) + " J/K per mole.",
            "The entropy change is " + _fmt(res["entropy_change"]) + " J/K."]

def alt_line(inp, res):
    return ("The molar entropy change times the amount is " +
            _fmt(res["molar_entropy_change"] * inp["moles"]) +
            " J/K, the same entropy change.")

def alt_agrees(inp, res):
    return abs(res["molar_entropy_change"] * inp["moles"] - res["entropy_change"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"entropy change {_fmt(res['entropy_change'])} J/K",
            f"molar entropy change {_fmt(res['molar_entropy_change'])} J/K per mole"]

def seeded_hundred():
    rng = random.Random(232)
    over = 0
    for _ in range(100):
        heat = rng.uniform(100.0, 5000.0)
        temp = rng.uniform(100.0, 900.0)
        if heat / temp > 5.0:
            over += 1
    return f"100 seeded heat flows: {over} with an entropy change over 5 and {100 - over} at or under it."

inputs = {'heat_j': 1000, 'temperature_k': 300, 'moles': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

