"""Demo program for the Harmonic Motion Calculator Database (harmonic-motion-calculator-signature).
Run: python3 demo-harmonic-motion-calculator-signature.py
The calculator computes from the numbers given.
"""
# harmonic-motion-calculator-signature record 1: What A Harmonic Motion Calculator Is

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
    amp = inp.get("amplitude")
    omega = inp.get("angular_frequency")
    phase = inp.get("phase")
    t = inp.get("time")
    if not _is_num(amp) or amp < 0:
        return {"error": "The amplitude must be a number zero or larger."}
    if not _is_num(omega) or omega < 0:
        return {"error": "The angular frequency must be a number zero or larger."}
    if not _is_num(phase):
        return {"error": "The phase must be a number."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number zero or larger."}
    ang = omega * t + phase
    x = amp * math.cos(ang)
    v = -amp * omega * math.sin(ang)
    a = -amp * omega * omega * math.cos(ang)
    return {"amplitude": amp, "angular_frequency": omega, "phase": phase,
            "time": t, "displacement": _r5(x), "velocity": _r5(v),
            "acceleration": _r5(a)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A swing of amplitude " + _fmt(res["amplitude"]) +
            " and angular frequency " + _fmt(res["angular_frequency"]) +
            " with phase " + _fmt(res["phase"]) + " at time " + _fmt(res["time"]) +
            " gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The displacement is the amplitude times the cosine of the angle: " +
            _fmt(res["amplitude"]) + " times the cosine of " +
            _fmt(res["angular_frequency"] * res["time"] + res["phase"]) +
            " is " + _fmt(res["displacement"]) + ".")

def reject_line(inp, res):
    return (f"A swing of amplitude {_fmt(inp.get('amplitude'))} and angular "
            f"frequency {_fmt(inp.get('angular_frequency'))} with phase "
            f"{_fmt(inp.get('phase'))} at time {_fmt(inp.get('time'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A swing has amplitude 2 and angular frequency 3, with phase 0 at time 0.",
            "The angle is 3 times 0 plus 0, which is 0.",
            "The displacement is 2 times the cosine of 0, which is 2.",
            "The velocity is minus 2 times 3 times the sine of 0, which is 0.",
            "The acceleration is minus 2 times 3 times 3 times the cosine of 0, which is minus 18."]

def alt_line(inp, res):
    return ("The acceleration over the displacement is " +
            _fmt(res["acceleration"] / res["displacement"]) +
            ", which is minus the angular frequency squared.")

def alt_agrees(inp, res):
    return abs(res["acceleration"] / res["displacement"] + res["angular_frequency"] ** 2) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"displacement {_fmt(res['displacement'])}",
            f"velocity {_fmt(res['velocity'])}",
            f"acceleration {_fmt(res['acceleration'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        amp = rng.uniform(0.0, 5.0)
        omega = rng.uniform(0.0, 5.0)
        t = rng.uniform(0.0, 2.0)
        if amp * math.cos(omega * t) > 2.0:
            over += 1
    return f"100 seeded swings: {over} with a displacement over 2 and {100 - over} at or under it."

inputs = {'amplitude': 2, 'angular_frequency': 3, 'phase': 0, 'time': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

