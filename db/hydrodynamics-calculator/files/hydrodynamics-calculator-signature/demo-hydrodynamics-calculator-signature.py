"""Demo program for the Hydrodynamics Calculator Database (hydrodynamics-calculator-signature).
Run: python3 demo-hydrodynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# hydrodynamics-calculator-signature record 1: What A Hydrodynamics Calculator Is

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


def _regime(re):
    if re < 2000.0:
        return "laminar"
    if re < 4000.0:
        return "transitional"
    return "turbulent"

def calc_compute(inp):
    rho = inp.get("density")
    v = inp.get("velocity")
    d = inp.get("diameter_m")
    mu = inp.get("viscosity")
    if not _is_num(rho) or rho <= 0:
        return {"error": "The density must be a number larger than zero."}
    if not _is_num(v) or v < 0:
        return {"error": "The velocity must be a number zero or larger."}
    if not _is_num(d) or d <= 0:
        return {"error": "The diameter must be a number larger than zero."}
    if not _is_num(mu) or mu <= 0:
        return {"error": "The viscosity must be a number larger than zero."}
    re = rho * v * d / mu
    q = v * math.pi * d * d / 4.0
    return {"density": rho, "velocity": v, "diameter_m": d, "viscosity": mu,
            "reynolds_number": _r5(re), "regime": _regime(re),
            "flow_rate": _r5(q)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Water of density " + _fmt(res["density"]) + " moving at " +
            _fmt(res["velocity"]) + " m/s through a pipe of diameter " +
            _fmt(res["diameter_m"]) + " m with viscosity " +
            _fmt(res["viscosity"]) + " gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The Reynolds number is the density times the velocity times the "
            "diameter over the viscosity: " + _fmt(res["density"]) + " times " +
            _fmt(res["velocity"]) + " times " + _fmt(res["diameter_m"]) +
            " over " + _fmt(res["viscosity"]) + " is " +
            _fmt(res["reynolds_number"]) + ".")

def reject_line(inp, res):
    return (f"Water of density {_fmt(inp.get('density'))} moving at "
            f"{_fmt(inp.get('velocity'))} m/s through a pipe of diameter "
            f"{_fmt(inp.get('diameter_m'))} m with viscosity "
            f"{_fmt(inp.get('viscosity'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Water of density 1000 moves at 1 m/s through a pipe of diameter 0.1 m.",
            "The viscosity is 0.001.",
            "The Reynolds number is 1000 times 1 times 0.1 over 0.001, which is 100000.",
            "A Reynolds number over 4000 is turbulent flow."]

def alt_line(inp, res):
    return ("The flow rate is the velocity times the pipe area: " +
            _fmt(res["velocity"] * math.pi * res["diameter_m"] ** 2 / 4.0) +
            " cubic metres per second, the same flow rate.")

def alt_agrees(inp, res):
    return abs(res["velocity"] * math.pi * res["diameter_m"] ** 2 / 4.0 - res["flow_rate"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reynolds number {_fmt(res['reynolds_number'])}",
            f"regime {res['regime']}",
            f"flow rate {_fmt(res['flow_rate'])} cubic metres per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rho = rng.uniform(800.0, 1200.0)
        v = rng.uniform(0.0, 5.0)
        d = rng.uniform(0.05, 0.2)
        mu = rng.uniform(0.0005, 0.005)
        if rho * v * d / mu > 4000.0:
            over += 1
    return f"100 seeded flows: {over} turbulent and {100 - over} not turbulent."

inputs = {'density': 1000, 'velocity': 1, 'diameter_m': 0.1, 'viscosity': 0.001}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

