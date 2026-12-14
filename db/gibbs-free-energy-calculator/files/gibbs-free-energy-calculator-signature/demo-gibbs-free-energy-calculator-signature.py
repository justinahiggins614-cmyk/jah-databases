"""Demo program for the Gibbs Free Energy Calculator Database (gibbs-free-energy-calculator-signature).
Run: python3 demo-gibbs-free-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# gibbs-free-energy-calculator-signature record 1: What A Gibbs Free Energy Calculator Is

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
    dh = inp.get("delta_h_kj")
    ds = inp.get("delta_s_jk")
    T = inp.get("temp_K")
    if not _is_num(dh):
        return {"error": "The enthalpy change must be a number."}
    if not _is_num(ds):
        return {"error": "The entropy change must be a number."}
    if not _is_num(T) or T <= 0:
        return {"error": "The temperature must be a number larger than zero."}
    ds_kj = ds / 1000.0
    dg = _r5(dh - T * ds_kj)
    if dg < 0:
        label = "spontaneous"
    elif dg > 0:
        label = "non-spontaneous"
    else:
        label = "at equilibrium"
    return {"delta_h_kj": dh, "delta_s_jk": ds, "temp_K": T,
            "delta_s_kj": _r5(ds_kj), "delta_g_kj": dg, "label": label}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("An enthalpy change of " + _fmt(res["delta_h_kj"]) +
            " kilojoules per mole with an entropy change of " + _fmt(res["delta_s_jk"]) +
            " joules per mole kelvin at " + _fmt(res["temp_K"]) +
            " kelvin gives, in kilojoules per mole, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The free energy change for an enthalpy change of " + _fmt(res["delta_h_kj"]) +
            " kilojoules per mole, an entropy change of " + _fmt(res["delta_s_jk"]) +
            " joules per mole kelvin and a temperature of " + _fmt(res["temp_K"]) +
            " kelvin is " + _fmt(res["delta_g_kj"]) + " kilojoules per mole.")

def reject_line(inp, res):
    return (f"An enthalpy change of {_fmt(inp.get('delta_h_kj'))} kilojoules per mole with an entropy change of "
            f"{_fmt(inp.get('delta_s_jk'))} joules per mole kelvin at {_fmt(inp.get('temp_K'))} kelvin "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The entropy change in kilojoules is the joules value over one thousand: " + _fmt(res["delta_s_kj"]) + " kilojoules per mole kelvin.",
            "The temperature times the entropy change is " + _fmt(inp["temp_K"] * res["delta_s_kj"]) + " kilojoules per mole.",
            "The free energy change is the enthalpy change minus that product: " + _fmt(res["delta_g_kj"]) + " kilojoules per mole."]

def alt_line(inp, res):
    return ("The other way, the enthalpy change in joules is " + _fmt(inp["delta_h_kj"] * 1000.0) +
            " joules per mole, minus the temperature times the entropy change is " +
            _fmt(inp["delta_h_kj"] * 1000.0 - inp["temp_K"] * inp["delta_s_jk"]) +
            " joules per mole, the same free energy change in joules.")

def alt_agrees(inp, res):
    return abs((inp["delta_h_kj"] * 1000.0 - inp["temp_K"] * inp["delta_s_jk"]) / 1000.0 - res["delta_g_kj"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"entropy change {_fmt(res['delta_s_kj'])} kilojoules per mole kelvin",
            f"free energy change {_fmt(res['delta_g_kj'])} kilojoules per mole",
            f"reaction {res['label']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dh = rng.uniform(-200.0, 200.0)
        ds = rng.uniform(-500.0, 500.0)
        T = rng.uniform(200.0, 500.0)
        if dh - T * ds / 1000.0 < 0:
            over += 1
    return f"100 seeded reactions: {over} run on their own and {100 - over} do not or rest at equilibrium."

inputs = {'delta_h_kj': -100, 'delta_s_jk': -200, 'temp_K': 298}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

