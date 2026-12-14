"""Demo program for the Plasma Physics Calculator Database (plasma-physics-calculator-signature).
Run: python3 demo-plasma-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# plasma-physics-calculator-signature record 1: What A Plasma Physics Calculator Is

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


E_CHARGE = 1.602176634e-19
EPS0 = 8.8541878128e-12
M_E = 9.1093837e-31

def calc_compute(inp):
    dens = inp.get("density_1e18")
    temp = inp.get("temperature_ev")
    if not _is_num(dens) or dens < 0:
        return {"error": "The density must be a number zero or larger."}
    if not _is_num(temp) or temp < 0:
        return {"error": "The temperature must be a number zero or larger."}
    if dens == 0:
        return {"error": "The density must be larger than zero for a plasma frequency."}
    n = dens * 1e18
    wp = math.sqrt(n * E_CHARGE * E_CHARGE / (EPS0 * M_E))
    freq_ghz = wp / (2.0 * math.pi) / 1e9
    debye_um = math.sqrt(EPS0 * temp / (n * E_CHARGE)) * 1e6 if temp > 0 else 0.0
    vth = math.sqrt(E_CHARGE * temp / M_E) / 1e6 if temp > 0 else 0.0
    return {"density_1e18": dens, "temperature_ev": temp,
            "plasma_frequency_ghz": _r5(freq_ghz),
            "debye_length_um": _r5(debye_um),
            "thermal_speed_1e6": _r5(vth)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A plasma of density " + _fmt(res["density_1e18"]) +
            " in units of ten to the eighteenth per cubic metre at " +
            _fmt(res["temperature_ev"]) + " electronvolts gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The plasma frequency for a density of " + _fmt(res["density_1e18"]) +
            " in units of ten to the eighteenth per cubic metre is " +
            _fmt(res["plasma_frequency_ghz"]) + " gigahertz.")

def reject_line(inp, res):
    return ("A plasma of density " + _fmt(inp.get("density_1e18")) + " at " +
            _fmt(inp.get("temperature_ev")) + " electronvolts is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The density is " + _fmt(inp["density_1e18"]) +
            " in units of ten to the eighteenth per cubic metre and the temperature is " +
            _fmt(inp["temperature_ev"]) + " electronvolts.",
            "The plasma frequency is the square root of the density times the charge squared over the permittivity times the electron mass, over twice pi: " +
            _fmt(res["plasma_frequency_ghz"]) + " gigahertz.",
            "The Debye length is the square root of the permittivity times the temperature over the density times the charge: " +
            _fmt(res["debye_length_um"]) + " micrometres.",
            "The thermal speed is the square root of the charge times the temperature over the electron mass: " +
            _fmt(res["thermal_speed_1e6"]) + " in units of a million metres per second."]

def alt_line(inp, res):
    if res["plasma_frequency_ghz"] == 0:
        return "The plasma frequency is zero, so the Debye length has no second form here."
    return ("The thermal speed over the plasma angular frequency is " +
            _fmt(res["thermal_speed_1e6"] * 1e6 / (2.0 * math.pi * res["plasma_frequency_ghz"] * 1e9) * 1e6) +
            " micrometres, the same Debye length.")

def alt_agrees(inp, res):
    if inp["temperature_ev"] == 0:
        return res["debye_length_um"] == 0 and res["thermal_speed_1e6"] == 0
    other = res["thermal_speed_1e6"] * 1e6 / (2.0 * math.pi * res["plasma_frequency_ghz"] * 1e9) * 1e6
    return abs(other - res["debye_length_um"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"plasma frequency {_fmt(res['plasma_frequency_ghz'])} gigahertz",
            f"Debye length {_fmt(res['debye_length_um'])} micrometres",
            f"thermal speed {_fmt(res['thermal_speed_1e6'])} in units of 1e6 m/s"]

def seeded_hundred():
    rng = random.Random(241)
    over = 0
    for _ in range(100):
        d = rng.uniform(0.1, 10.0)
        n = d * 1e18
        wp = math.sqrt(n * E_CHARGE * E_CHARGE / (EPS0 * M_E))
        if wp / (2.0 * math.pi) / 1e9 > 20.0:
            over += 1
    return f"100 seeded plasmas: {over} with a plasma frequency over 20 and {100 - over} at or under it."

inputs = {'density_1e18': 1, 'temperature_ev': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

