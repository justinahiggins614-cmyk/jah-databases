"""Demo program for the Rotational Motion Calculator Database (rotational-motion-calculator-signature).
Run: python3 demo-rotational-motion-calculator-signature.py
The calculator computes from the numbers given.
"""
# rotational-motion-calculator-signature record 1: What A Rotational Motion Calculator Is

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
    omega = inp.get("angular_velocity")
    radius = inp.get("radius")
    if not _is_num(omega) or omega < 0:
        return {"error": "The angular velocity must be a number zero or larger."}
    if not _is_num(radius) or radius < 0:
        return {"error": "The radius must be a number zero or larger."}
    v = omega * radius
    a = omega * omega * radius
    if omega == 0:
        return {"angular_velocity": omega, "radius": radius,
                "linear_velocity": _r5(v), "centripetal_acceleration": _r5(a),
                "period": None, "frequency": 0}
    period = 2.0 * math.pi / omega
    freq = omega / (2.0 * math.pi)
    return {"angular_velocity": omega, "radius": radius,
            "linear_velocity": _r5(v), "centripetal_acceleration": _r5(a),
            "period": _r5(period), "frequency": _r5(freq)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if res["period"] is None:
        return ("A wheel turning at " + _fmt(res["angular_velocity"]) +
                " radians per second on a radius of " + _fmt(res["radius"]) +
                " m is at rest: linear velocity " + _fmt(res["linear_velocity"]) +
                " m/s, centripetal acceleration " + _fmt(res["centripetal_acceleration"]) +
                " m/s squared, period none, frequency 0.")
    return ("A wheel turning at " + _fmt(res["angular_velocity"]) +
            " radians per second on a radius of " + _fmt(res["radius"]) +
            " m gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    if res["period"] is None:
        return "At rest the wheel has no period: the angular velocity is zero."
    return ("The linear velocity is the angular velocity times the radius: " +
            _fmt(res["angular_velocity"]) + " times " + _fmt(res["radius"]) +
            " is " + _fmt(res["linear_velocity"]) + " m/s.")

def reject_line(inp, res):
    return (f"A wheel turning at {_fmt(inp.get('angular_velocity'))} radians per second "
            f"on a radius of {_fmt(inp.get('radius'))} m is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A wheel turns at 2 radians per second on a radius of 3 m.",
            "The linear velocity is 2 times 3, which is 6 m/s.",
            "The centripetal acceleration is 2 times 2 times 3, which is 12 m/s squared.",
            "The period is two times pi over 2, which is 3.14159 seconds."]

def alt_line(inp, res):
    return ("The linear velocity over the radius is " +
            _fmt(res["linear_velocity"] / res["radius"]) +
            " radians per second, the same angular velocity.")

def alt_agrees(inp, res):
    return abs(res["linear_velocity"] / res["radius"] - res["angular_velocity"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    per = "none" if res["period"] is None else _fmt(res["period"])
    return [f"linear velocity {_fmt(res['linear_velocity'])} m/s",
            f"centripetal acceleration {_fmt(res['centripetal_acceleration'])} m/s squared",
            f"period {per} s", f"frequency {_fmt(res['frequency'])} per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        omega = rng.uniform(0.0, 10.0)
        radius = rng.uniform(0.0, 5.0)
        if omega * radius > 20.0:
            over += 1
    return f"100 seeded wheels: {over} with a linear velocity over 20 and {100 - over} at or under it."

inputs = {'angular_velocity': 2, 'radius': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

