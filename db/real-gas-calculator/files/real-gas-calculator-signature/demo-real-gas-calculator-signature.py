"""Demo program for the Real Gas Calculator Database (real-gas-calculator-signature).
Run: python3 demo-real-gas-calculator-signature.py
The calculator computes from the numbers given.
"""
# real-gas-calculator-signature record 1: What A Real Gas Calculator Is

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
    n = inp.get("moles")
    v = inp.get("volume_L")
    T = inp.get("temp_K")
    a = inp.get("a_const")
    b = inp.get("b_const")
    if not _is_num(n) or n <= 0:
        return {"error": "The moles must be a number larger than zero."}
    if not _is_num(v) or v <= 0:
        return {"error": "The volume must be a number larger than zero."}
    if not _is_num(T) or T <= 0:
        return {"error": "The temperature must be a number larger than zero."}
    if not _is_num(a) or a < 0:
        return {"error": "The attraction constant must be a number zero or larger."}
    if not _is_num(b) or b < 0:
        return {"error": "The size constant must be a number zero or larger."}
    if v - n * b <= 0:
        return {"error": "The volume must be larger than the moles times the size constant."}
    nrt = n * R_GAS * T
    p_ideal = nrt / v
    p_real = nrt / (v - n * b) - a * n * n / (v * v)
    z = p_real * v / nrt
    return {"moles": n, "volume_L": v, "temp_K": T, "a_const": a, "b_const": b,
            "pressure_kPa": _r5(p_real), "ideal_pressure_kPa": _r5(p_ideal),
            "compressibility": _r5(z)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"{_fmt(res['moles'])} moles in {_fmt(res['volume_L'])} litres at {_fmt(res['temp_K'])} kelvin, "
            f"with attraction constant {_fmt(res['a_const'])} and size constant {_fmt(res['b_const'])}, "
            f"with the gas constant 8.314, gives, in kilopascals, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The real-gas pressure for {_fmt(res['moles'])} moles in {_fmt(res['volume_L'])} litres at "
            f"{_fmt(res['temp_K'])} kelvin, with attraction constant {_fmt(res['a_const'])} and size constant "
            f"{_fmt(res['b_const'])} is {_fmt(res['pressure_kPa'])} kilopascals.")

def reject_line(inp, res):
    return (f"{_fmt(inp.get('moles'))} moles in {_fmt(inp.get('volume_L'))} litres at {_fmt(inp.get('temp_K'))} kelvin, "
            f"with attraction constant {_fmt(inp.get('a_const'))} and size constant {_fmt(inp.get('b_const'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    nrt = inp["moles"] * 8.314 * inp["temp_K"]
    return ["The moles times the gas constant times the temperature is " + _fmt(nrt) + ".",
            "The free volume is the volume minus the moles times the size constant: " + _fmt(inp["volume_L"] - inp["moles"] * inp["b_const"]) + " litres.",
            "The real pressure is the first number over the free volume, minus the attraction term: " + _fmt(res["pressure_kPa"]) + " kilopascals."]

def alt_line(inp, res):
    nrt = inp["moles"] * 8.314 * inp["temp_K"]
    p_real = nrt / (inp["volume_L"] - inp["moles"] * inp["b_const"]) - inp["a_const"] * inp["moles"] * inp["moles"] / (inp["volume_L"] * inp["volume_L"])
    return ("The other way, the real pressure times the volume over the moles times the gas constant times the temperature is " +
            _fmt(p_real * inp["volume_L"] / nrt) +
            ", the same compressibility.")

def alt_agrees(inp, res):
    nrt = inp["moles"] * 8.314 * inp["temp_K"]
    p_real = nrt / (inp["volume_L"] - inp["moles"] * inp["b_const"]) - inp["a_const"] * inp["moles"] * inp["moles"] / (inp["volume_L"] * inp["volume_L"])
    return abs(p_real * inp["volume_L"] / nrt - res["compressibility"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"real pressure {_fmt(res['pressure_kPa'])} kilopascals",
            f"ideal pressure {_fmt(res['ideal_pressure_kPa'])} kilopascals",
            f"compressibility {_fmt(res['compressibility'])}"]

def seeded_hundred():
    rng = random.Random(7)
    under = 0
    for _ in range(100):
        n = rng.uniform(0.5, 2.0)
        v = rng.uniform(2.0, 18.0)
        T = rng.uniform(250.0, 350.0)
        a = rng.choice([359.0, 137.0, 24.7, 138.0, 228.0, 3.46])
        b = rng.choice([0.0427, 0.0387, 0.0266, 0.0318, 0.0428, 0.0237])
        nrt = n * 8.314 * T
        p = nrt / (v - n * b) - a * n * n / (v * v)
        if p * v / nrt < 1.0:
            under += 1
    return f"100 seeded gases: {under} with a compressibility under 1 and {100 - under} at or over it."

inputs = {'moles': 1, 'volume_L': 10, 'temp_K': 300, 'a_const': 359, 'b_const': 0.0427}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

