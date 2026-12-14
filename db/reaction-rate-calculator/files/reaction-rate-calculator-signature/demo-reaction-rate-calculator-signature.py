"""Demo program for the Reaction Rate Calculator Database (reaction-rate-calculator-signature).
Run: python3 demo-reaction-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# reaction-rate-calculator-signature record 1: What A Reaction Rate Calculator Is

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
    a = inp.get("conc_a")
    b = inp.get("conc_b")
    m = inp.get("order_a")
    n = inp.get("order_b")
    if not _is_num(k) or k <= 0:
        return {"error": "The rate constant must be a number larger than zero."}
    if not _is_num(a) or a < 0:
        return {"error": "The first concentration must be a number zero or larger."}
    if not _is_num(b) or b < 0:
        return {"error": "The second concentration must be a number zero or larger."}
    if not _is_num(m) or m < 0 or m > 3:
        return {"error": "The first order must be a number from zero to three."}
    if not _is_num(n) or n < 0 or n > 3:
        return {"error": "The second order must be a number from zero to three."}
    rate = k * (a ** m) * (b ** n)
    rate2 = k * ((2.0 * a) ** m) * (b ** n)
    return {"rate_constant": k, "conc_a": a, "conc_b": b, "order_a": m, "order_b": n,
            "rate": _r5(rate), "rate_a_doubled": _r5(rate2)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A rate constant of " + _fmt(res["rate_constant"]) + " with concentrations " +
            _fmt(res["conc_a"]) + " and " + _fmt(res["conc_b"]) +
            " mol per litre and orders " + _fmt(res["order_a"]) + " and " + _fmt(res["order_b"]) +
            " gives, in moles per litre per second, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The reaction rate for a rate constant of " + _fmt(res["rate_constant"]) +
            ", concentrations " + _fmt(res["conc_a"]) + " and " + _fmt(res["conc_b"]) +
            " mol per litre and orders " + _fmt(res["order_a"]) + " and " + _fmt(res["order_b"]) +
            " is " + _fmt(res["rate"]) + " mol per litre per second.")

def reject_line(inp, res):
    return (f"A rate constant of {_fmt(inp.get('rate_constant'))} with concentrations "
            f"{_fmt(inp.get('conc_a'))} and {_fmt(inp.get('conc_b'))} mol per litre and orders "
            f"{_fmt(inp.get('order_a'))} and {_fmt(inp.get('order_b'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The first concentration raised to its order is " + _fmt(inp["conc_a"] ** inp["order_a"]) + ".",
            "The second concentration raised to its order is " + _fmt(inp["conc_b"] ** inp["order_b"]) + ".",
            "The rate is the rate constant times both powers: " + _fmt(res["rate"]) + " mol per litre per second."]

def alt_line(inp, res):
    return ("Grouping the other way, the rate constant times the first power is " +
            _fmt(inp["rate_constant"] * (inp["conc_a"] ** inp["order_a"])) +
            ", times the second power is " + _fmt(res["rate"]) + " mol per litre per second, the same reaction rate.")

def alt_agrees(inp, res):
    return abs(inp["rate_constant"] * (inp["conc_a"] ** inp["order_a"]) * (inp["conc_b"] ** inp["order_b"]) - res["rate"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reaction rate {_fmt(res['rate'])} mol per litre per second",
            f"rate with doubled first concentration {_fmt(res['rate_a_doubled'])} mol per litre per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.uniform(0.1, 2.0)
        a = rng.uniform(0.1, 4.0)
        b = rng.uniform(0.1, 4.0)
        if k * a * b > 1.0:
            over += 1
    return f"100 seeded reactions: {over} with a reaction rate over 1 and {100 - over} at or under it."

inputs = {'rate_constant': 0.5, 'conc_a': 2, 'conc_b': 1, 'order_a': 1, 'order_b': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

