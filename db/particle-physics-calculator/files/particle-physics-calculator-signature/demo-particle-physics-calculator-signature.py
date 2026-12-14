"""Demo program for the Particle Physics Calculator Database (particle-physics-calculator-signature).
Run: python3 demo-particle-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# particle-physics-calculator-signature record 1: What A Particle Physics Calculator Is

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
    mass = inp.get("mass_mev_c2")
    beta = inp.get("beta")
    if not _is_num(mass) or mass < 0:
        return {"error": "The mass must be a number zero or larger."}
    if not _is_num(beta) or beta < 0 or beta >= 1:
        return {"error": "The velocity fraction must be a number from zero up to, but not including, one."}
    gamma = 1.0 / math.sqrt(1.0 - beta * beta)
    return {"mass_mev_c2": mass, "beta": beta, "gamma": _r5(gamma),
            "rest_energy_mev": _r5(mass), "total_energy_mev": _r5(gamma * mass),
            "kinetic_energy_mev": _r5((gamma - 1.0) * mass)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A particle of mass " + _fmt(res["mass_mev_c2"]) + " MeV/c squared at a velocity fraction of " +
            _fmt(res["beta"]) + " gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The total energy of a particle of mass " + _fmt(res["mass_mev_c2"]) +
            " MeV/c squared at a velocity fraction of " + _fmt(res["beta"]) + " is " +
            _fmt(res["total_energy_mev"]) + " MeV.")

def reject_line(inp, res):
    return ("A particle of mass " + _fmt(inp.get("mass_mev_c2")) +
            " MeV/c squared at a velocity fraction of " + _fmt(inp.get("beta")) +
            " is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The mass is " + _fmt(inp["mass_mev_c2"]) + " MeV/c squared and the velocity fraction is " +
            _fmt(inp["beta"]) + ".",
            "The Lorentz factor is one over the square root of one minus the velocity fraction squared: " +
            _fmt(res["gamma"]) + ".",
            "The rest energy is the mass itself: " + _fmt(res["rest_energy_mev"]) + " MeV.",
            "The total energy is the Lorentz factor times the rest energy: " +
            _fmt(res["total_energy_mev"]) + " MeV, and the kinetic energy is the difference: " +
            _fmt(res["kinetic_energy_mev"]) + " MeV."]

def alt_line(inp, res):
    return ("The total energy minus the rest energy is " +
            _fmt(res["total_energy_mev"] - res["rest_energy_mev"]) +
            " MeV, the same kinetic energy.")

def alt_agrees(inp, res):
    return abs(res["total_energy_mev"] - res["rest_energy_mev"] - res["kinetic_energy_mev"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Lorentz factor {_fmt(res['gamma'])}",
            f"rest energy {_fmt(res['rest_energy_mev'])} MeV",
            f"total energy {_fmt(res['total_energy_mev'])} MeV",
            f"kinetic energy {_fmt(res['kinetic_energy_mev'])} MeV"]

def seeded_hundred():
    rng = random.Random(239)
    over = 0
    for _ in range(100):
        m = rng.uniform(100.0, 1000.0)
        b = rng.uniform(0.1, 0.9)
        g = 1.0 / math.sqrt(1.0 - b * b)
        if (g - 1.0) * m > 100.0:
            over += 1
    return f"100 seeded particles: {over} with a kinetic energy over 100 and {100 - over} at or under it."

inputs = {'mass_mev_c2': 938.27, 'beta': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

