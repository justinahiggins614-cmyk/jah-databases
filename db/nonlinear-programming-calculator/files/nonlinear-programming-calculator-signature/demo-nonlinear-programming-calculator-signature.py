"""Demo program for the Nonlinear Programming Calculator Database (nonlinear-programming-calculator-signature).
Run: python3 demo-nonlinear-programming-calculator-signature.py
The calculator computes from the numbers given.
"""
# nonlinear-programming-calculator-signature record 1: What A Nonlinear Programming Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    s = inp.get("s")
    w = inp.get("w")
    if not _is_num(s):
        return {"error": "The total must be a number."}
    if not _is_num(w):
        return {"error": "The weight must be a number."}
    if s < 0:
        return {"error": "The total cannot be negative."}
    if w <= 0:
        return {"error": "The weight must be larger than zero."}
    xs = _r5(s * w / (1 + w))
    ys = _r5(s / (1 + w))
    return {"s": s, "w": w, "x_star": xs, "y_star": ys,
            "minimum": _r5(xs * xs + w * ys * ys)}

def _inputs_phrase(inp):
    return (f"A total of {_fmt(inp.get('s'))} with a weight of {_fmt(inp.get('w'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The best x is the total times the weight over one plus the weight, "
            f"which is {_fmt(res['x_star'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The best x is {_fmt(res['x_star'])} and the best y is {_fmt(res['y_star'])}.",
            f"The best x plus the best y is {_fmt(_r5(res['x_star'] + res['y_star']))}, the total.",
            f"The minimum is the best x squared plus the weight times the best y squared, which is {_fmt(res['minimum'])}."]

def alt_line(inp, res):
    return (f"Work the minimum from the best point: {_fmt(res['x_star'])} squared plus "
            f"{_fmt(inp.get('w'))} times {_fmt(res['y_star'])} squared is {_fmt(res['minimum'])}, the minimum.")

def alt_agrees(inp, res):
    return _r5(res["x_star"] * res["x_star"] + res["w"] * res["y_star"] * res["y_star"]) == res["minimum"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"best x {_fmt(res['x_star'])}",
            f"best y {_fmt(res['y_star'])}",
            f"minimum {_fmt(res['minimum'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10)
        w = rng.randrange(1, 6)
        xs = s * w / (1 + w)
        ys = s / (1 + w)
        if xs * xs + w * ys * ys > 10:
            over += 1
    return f"100 seeded programs: {over} with a minimum above ten and {100 - over} at or under it."

inputs = {'s': 4.0, 'w': 1.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

