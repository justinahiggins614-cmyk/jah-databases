"""Demo program for the Escape Velocity Calculator Database (escape-velocity-calculator-signature).
Run: python3 demo-escape-velocity-calculator-signature.py
The calculator computes from the numbers given.
"""
# escape-velocity-calculator-signature record 1: What An Escape Velocity Calculator Is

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


G_CONST = 6.67430e-11

def calc_compute(inp):
    mass = inp.get("mass_kg")
    radius = inp.get("radius_m")
    if not _is_num(mass) or mass < 0:
        return {"error": "The mass must be a number zero or larger."}
    if not _is_num(radius) or radius <= 0:
        return {"error": "The radius must be a number larger than zero."}
    gm = G_CONST * mass
    vesc = math.sqrt(2.0 * gm / radius)
    vorb = math.sqrt(gm / radius)
    return {"mass_kg": mass, "radius_m": radius,
            "escape_velocity": _r5(vesc), "orbital_velocity": _r5(vorb)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A body of mass " + _sci(res["mass_kg"]) + " kg and radius " +
            _fmt(res["radius_m"]) + " m gives, in metres per second, " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The escape velocity for a mass of " + _sci(res["mass_kg"]) +
            " kg and a radius of " + _fmt(res["radius_m"]) + " m is " +
            _fmt(res["escape_velocity"]) + " m/s.")

def reject_line(inp, res):
    m = inp.get("mass_kg")
    ms = _sci(m) if _is_num(m) else "none"
    return (f"A body of mass {ms} kg and radius {_fmt(inp.get('radius_m'))} m "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    gm = G_CONST * inp["mass_kg"]
    return ["Earth has mass 5.972e+24 kg and radius 6371000 m.",
            "The gravitational parameter is the constant times the mass: " + _sci(gm) + ".",
            "Two times the parameter over the radius is " + _sci(2.0 * gm / inp["radius_m"]) + ".",
            "The escape velocity is the square root of that number: " + _fmt(res["escape_velocity"]) + " m/s."]

def alt_line(inp, res):
    return ("The orbital velocity times the square root of two is " +
            _fmt(res["orbital_velocity"] * math.sqrt(2.0)) +
            " m/s, the same escape velocity.")

def alt_agrees(inp, res):
    return abs(res["orbital_velocity"] * math.sqrt(2.0) - res["escape_velocity"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"escape velocity {_fmt(res['escape_velocity'])} m/s",
            f"orbital velocity {_fmt(res['orbital_velocity'])} m/s"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mass = 10.0 ** rng.uniform(22.0, 25.0)
        radius = rng.uniform(1000000.0, 10000000.0)
        if math.sqrt(2.0 * G_CONST * mass / radius) > 10000.0:
            over += 1
    return f"100 seeded bodies: {over} with an escape velocity over 10000 and {100 - over} at or under it."

inputs = {'mass_kg': 5.972e+24, 'radius_m': 6371000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

