"""Demo program for the Ideal Gas Calculator Database (ideal-gas-calculator-signature).
Run: python3 demo-ideal-gas-calculator-signature.py
The calculator computes from the numbers given.
"""
# ideal-gas-calculator-signature record 1: What An Ideal Gas Calculator Is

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


R_GAS = 8.314

def calc_compute(inp):
    p = inp.get("pressure_kPa")
    v = inp.get("volume_L")
    T = inp.get("temp_K")
    if not _is_num(p) or p < 0:
        return {"error": "The pressure must be a number zero or larger."}
    if not _is_num(v) or v <= 0:
        return {"error": "The volume must be a number larger than zero."}
    if not _is_num(T) or T <= 0:
        return {"error": "The temperature must be a number larger than zero."}
    pv = p * v
    n = pv / (R_GAS * T)
    return {"pressure_kPa": p, "volume_L": v, "temp_K": T,
            "pv_product": _r5(pv), "moles": _r5(n)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A gas at " + _fmt(res["pressure_kPa"]) + " kilopascals in " +
            _fmt(res["volume_L"]) + " litres at " + _fmt(res["temp_K"]) +
            " kelvin, with the gas constant 8.314, gives, in moles, " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The moles for a gas at " + _fmt(res["pressure_kPa"]) + " kilopascals in " +
            _fmt(res["volume_L"]) + " litres at " + _fmt(res["temp_K"]) +
            " kelvin are " + _fmt(res["moles"]) + " moles.")

def reject_line(inp, res):
    return (f"A gas at {_fmt(inp.get('pressure_kPa'))} kilopascals in {_fmt(inp.get('volume_L'))} litres at "
            f"{_fmt(inp.get('temp_K'))} kelvin is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The pressure times the volume is " + _fmt(res["pv_product"]) + " kilopascal litres.",
            "The gas constant times the temperature is " + _fmt(8.314 * inp["temp_K"]) + ".",
            "The moles are the first number over the second: " + _fmt(res["moles"]) + " moles."]

def alt_line(inp, res):
    return ("The other way, the pressure over the gas constant is " +
            _fmt(inp["pressure_kPa"] / 8.314) +
            ", times the volume over the temperature is " + _fmt(res["moles"]) + " moles, the same amount.")

def alt_agrees(inp, res):
    return abs((inp["pressure_kPa"] / 8.314) * (inp["volume_L"] / inp["temp_K"]) - res["moles"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"pressure times volume {_fmt(res['pv_product'])} kilopascal litres",
            f"moles {_fmt(res['moles'])} moles"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.uniform(50.0, 275.0)
        v = rng.uniform(1.0, 19.0)
        T = rng.uniform(250.0, 400.0)
        if p * v / (8.314 * T) > 1.0:
            over += 1
    return f"100 seeded gases: {over} with more than 1 mole and {100 - over} with 1 mole or less."

inputs = {'pressure_kPa': 101.325, 'volume_L': 22.4, 'temp_K': 273.15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

