"""Demo program for the Statistical Mechanics Calculator Database (statistical-mechanics-calculator-signature).
Run: python3 demo-statistical-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# statistical-mechanics-calculator-signature record 1: What A Statistical Mechanics Calculator Is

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


KB = 1.380649e-23

def calc_compute(inp):
    micro = inp.get("microstates")
    temp = inp.get("temperature_k")
    if not _is_num(micro) or micro < 1:
        return {"error": "The microstate count must be a number of one or more."}
    if not _is_num(temp) or temp < 0:
        return {"error": "The temperature must be a number zero or larger."}
    s23 = KB * math.log(micro) / 1e-23
    e21 = KB * temp / 1e-21
    return {"microstates": micro, "temperature_k": temp,
            "entropy_1e-23": _r5(s23), "thermal_energy_1e-21": _r5(e21)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _fmt(res["microstates"]) + " microstates at " + _fmt(res["temperature_k"]) +
            " K, the model gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The entropy for " + _fmt(res["microstates"]) + " microstates is " +
            _fmt(res["entropy_1e-23"]) + " in units of ten to the minus twenty-three joules per kelvin.")

def reject_line(inp, res):
    return ("With " + _fmt(inp.get("microstates")) + " microstates at " +
            _fmt(inp.get("temperature_k")) + " K, the model is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The microstate count is " + _fmt(inp["microstates"]) + " and the temperature is " +
            _fmt(inp["temperature_k"]) + " K.",
            "The natural logarithm of " + _fmt(inp["microstates"]) + " is " +
            _fmt(math.log(inp["microstates"])) + ".",
            "The Boltzmann constant times that logarithm is the entropy: " +
            _fmt(res["entropy_1e-23"]) + " in units of ten to the minus twenty-three joules per kelvin.",
            "The thermal energy per particle is " + _fmt(res["thermal_energy_1e-21"]) +
            " in units of ten to the minus twenty-one joules."]

def alt_line(inp, res):
    return ("The Boltzmann constant times the common logarithm times the natural logarithm of ten is " +
            _fmt(1.380649 * math.log10(inp["microstates"]) * math.log(10.0)) +
            " in units of ten to the minus twenty-three joules per kelvin, the same entropy.")

def alt_agrees(inp, res):
    return abs(1.380649 * math.log10(inp["microstates"]) * math.log(10.0) - res["entropy_1e-23"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"entropy {_fmt(res['entropy_1e-23'])} in units of 1e-23 J/K",
            f"thermal energy per particle {_fmt(res['thermal_energy_1e-21'])} in units of 1e-21 J"]

def seeded_hundred():
    rng = random.Random(233)
    over = 0
    for _ in range(100):
        micro = 10.0 ** rng.uniform(1.0, 9.0)
        if 1.380649 * math.log(micro) > 15.0:
            over += 1
    return f"100 seeded systems: {over} with an entropy over 15 and {100 - over} at or under it."

inputs = {'microstates': 1000000, 'temperature_k': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

