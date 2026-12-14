"""Demo program for the Universal System Optimization Calculator Database (universal-system-optimization-calculator-signature).
Run: python3 demo-universal-system-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-system-optimization-calculator-signature record 1: What A Universal System Optimization Calculator Is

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
    c = inp.get("current_cost")
    o = inp.get("optimized_cost")
    t = inp.get("iterations")
    if not _is_whole(c) or c < 1 or c > 100000:
        return {"error": "The current cost must be a whole number from one to one hundred thousand."}
    if not _is_whole(o) or o < 1 or o > 100000:
        return {"error": "The optimized cost must be a whole number from one to one hundred thousand."}
    if not _is_whole(t) or t < 1 or t > 1000:
        return {"error": "The iterations must be a whole number from one to one thousand."}
    c = int(c)
    o = int(o)
    t = int(t)
    if o > c:
        return {"error": "The optimized cost cannot be more than the current cost."}
    savings = c - o
    return {"current_cost": c, "optimized_cost": o, "iterations": t,
            "savings": savings,
            "savings_percent": _r5(savings / c * 100),
            "savings_per_iteration": _r5(savings / t),
            "efficiency": _r5(o / c)}

def _inputs_phrase(inp):
    return (f"current cost {_fmt(inp.get('current_cost'))} with optimized cost "
            f"{_fmt(inp.get('optimized_cost'))} over {_fmt(inp.get('iterations'))} iterations")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The savings are {_fmt(inp.get('current_cost'))} minus "
            f"{_fmt(inp.get('optimized_cost'))}, which is {_fmt(res['savings'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The savings are {_fmt(inp.get('current_cost'))} minus {_fmt(inp.get('optimized_cost'))}, which is {_fmt(res['savings'])}.",
            f"The savings percent is {_fmt(res['savings'])} over {_fmt(inp.get('current_cost'))}, as a share of one hundred, which is {_fmt(res['savings_percent'])}.",
            f"The savings per iteration are {_fmt(res['savings'])} over {_fmt(inp.get('iterations'))}, which is {_fmt(res['savings_per_iteration'])}."]

def alt_line(inp, res):
    return (f"Add them back: the savings plus the optimized cost are "
            f"{_fmt(res['savings'])} plus {_fmt(inp.get('optimized_cost'))}, which is "
            f"{_fmt(res['savings'] + int(inp.get('optimized_cost')))}, the current cost.")

def alt_agrees(inp, res):
    return res["savings"] + int(inp.get("optimized_cost")) == int(inp.get("current_cost"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"savings {_fmt(res['savings'])}",
            f"savings percent {_fmt(res['savings_percent'])}",
            f"savings per iteration {_fmt(res['savings_per_iteration'])}",
            f"efficiency {_fmt(res['efficiency'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 10001)
        o = rng.randrange(1, c + 1)
        if (c - o) / c * 100 > 50:
            over += 1
    return f"100 seeded optimizations: {over} with a savings percent over fifty and {100 - over} at or under it."

inputs = {'current_cost': 1000, 'optimized_cost': 600, 'iterations': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

