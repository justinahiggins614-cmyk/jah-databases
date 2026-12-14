"""Demo program for the Angular Momentum Calculator Database (angular-momentum-calculator-signature).
Run: python3 demo-angular-momentum-calculator-signature.py
The calculator computes from the numbers given.
"""
# angular-momentum-calculator-signature record 1: What An Angular Momentum Calculator Is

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
    mass = inp.get("mass_kg")
    radius = inp.get("radius_m")
    omega = inp.get("angular_velocity")
    if not _is_num(mass) or mass < 0:
        return {"error": "The mass must be a number zero or larger."}
    if not _is_num(radius) or radius < 0:
        return {"error": "The radius must be a number zero or larger."}
    if not _is_num(omega) or omega < 0:
        return {"error": "The angular velocity must be a number zero or larger."}
    inertia = mass * radius * radius
    momentum = inertia * omega
    energy = 0.5 * inertia * omega * omega
    return {"mass_kg": mass, "radius_m": radius, "angular_velocity": omega,
            "moment_of_inertia": _r5(inertia), "angular_momentum": _r5(momentum),
            "rotational_kinetic_energy": _r5(energy)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A mass of " + _fmt(res["mass_kg"]) + " kg at a radius of " +
            _fmt(res["radius_m"]) + " m, turning at " +
            _fmt(res["angular_velocity"]) + " radians per second, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The moment of inertia is the mass times the radius squared: " +
            _fmt(res["mass_kg"]) + " times " + _fmt(res["radius_m"]) +
            " squared is " + _fmt(res["moment_of_inertia"]) + ".")

def reject_line(inp, res):
    return (f"A mass of {_fmt(inp.get('mass_kg'))} kg at a radius of "
            f"{_fmt(inp.get('radius_m'))} m, turning at "
            f"{_fmt(inp.get('angular_velocity'))} radians per second, "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A mass of 2 kg at a radius of 3 m has a moment of inertia of 2 times 3 times 3, which is 18.",
            "Turning at 4 radians per second, its angular momentum is 18 times 4, which is 72.",
            "Its rotational kinetic energy is half of 18 times 4 times 4, which is 144."]

def alt_line(inp, res):
    return ("The angular momentum over the angular velocity is " +
            _fmt(res["angular_momentum"] / res["angular_velocity"]) +
            ", the same moment of inertia.")

def alt_agrees(inp, res):
    return abs(res["angular_momentum"] / res["angular_velocity"] - res["moment_of_inertia"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"moment of inertia {_fmt(res['moment_of_inertia'])}",
            f"angular momentum {_fmt(res['angular_momentum'])}",
            f"rotational kinetic energy {_fmt(res['rotational_kinetic_energy'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mass = rng.uniform(0.0, 10.0)
        radius = rng.uniform(0.0, 5.0)
        omega = rng.uniform(0.0, 10.0)
        if mass * radius * radius * omega > 100.0:
            over += 1
    return f"100 seeded spinners: {over} with an angular momentum over 100 and {100 - over} at or under it."

inputs = {'mass_kg': 2, 'radius_m': 3, 'angular_velocity': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

