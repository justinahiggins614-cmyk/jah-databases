"""Demo program for the Kinetics Calculator Database (kinetics-calculator-signature).
Run: python3 demo-kinetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# kinetics-calculator-signature record 1: What A Kinetics Calculator Is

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
    k = inp.get("rate_constant")
    t = inp.get("time_s")
    if not _is_num(k) or k <= 0:
        return {"error": "The rate constant must be a number larger than zero."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number zero or larger."}
    hl = math.log(2.0) / k
    rem = math.exp(-k * t)
    return {"rate_constant": k, "time_s": t, "half_life": _r5(hl),
            "fraction_remaining": _r5(rem), "fraction_reacted": _r5(1.0 - rem)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A first-order reaction with a rate constant of " + _fmt(res["rate_constant"]) +
            " per second after " + _fmt(res["time_s"]) +
            " seconds gives, in seconds and fractions, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The fraction remaining for a rate constant of " + _fmt(res["rate_constant"]) +
            " per second after " + _fmt(res["time_s"]) + " seconds is " +
            _fmt(res["fraction_remaining"]) + ", and the half-life is " +
            _fmt(res["half_life"]) + " seconds.")

def reject_line(inp, res):
    return (f"A first-order reaction with a rate constant of {_fmt(inp.get('rate_constant'))} "
            f"per second after {_fmt(inp.get('time_s'))} seconds is rejected: {res['error']}")

def step_lines(inp, res):
    kt = inp["rate_constant"] * inp["time_s"]
    return ["The product of the rate constant and the time is " + _fmt(kt) + ".",
            "The fraction remaining is the exponential of the negative product: " + _fmt(res["fraction_remaining"]) + ".",
            "The half-life is the natural logarithm of two over the rate constant: " + _fmt(res["half_life"]) + " seconds."]

def alt_line(inp, res):
    return ("The other way, one half raised to the time over the half-life is " +
            _fmt(0.5 ** (inp["time_s"] / res["half_life"])) +
            ", the same fraction remaining.")

def alt_agrees(inp, res):
    return abs(0.5 ** (inp["time_s"] / res["half_life"]) - res["fraction_remaining"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"half-life {_fmt(res['half_life'])} seconds",
            f"fraction remaining {_fmt(res['fraction_remaining'])}",
            f"fraction reacted {_fmt(res['fraction_reacted'])}"]

def seeded_hundred():
    rng = random.Random(7)
    under = 0
    for _ in range(100):
        k = rng.uniform(0.01, 1.0)
        if math.log(2.0) / k < 10.0:
            under += 1
    return f"100 seeded reactions: {under} with a half-life under 10 and {100 - under} at or over it."

inputs = {'rate_constant': 0.1, 'time_s': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

