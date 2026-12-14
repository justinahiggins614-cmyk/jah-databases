"""Demo program for the Root-Finding Calculator Database (root-finding-calculator-signature).
Run: python3 demo-root-finding-calculator-signature.py
The calculator computes from the numbers given.
"""
# root-finding-calculator-signature record 1: What A Root-Finding Calculator Is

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
    c = inp.get("target")
    a = inp.get("low")
    b = inp.get("high")
    tol = inp.get("tolerance")
    if not _is_num(c):
        return {"error": "The target must be a number."}
    if not _is_num(a):
        return {"error": "The low end must be a number."}
    if not _is_num(b):
        return {"error": "The high end must be a number."}
    if not _is_num(tol):
        return {"error": "The tolerance must be a number."}
    if c < 0:
        return {"error": "The target cannot be negative, since a square has no negative root."}
    if a >= b:
        return {"error": "The low end must be smaller than the high end."}
    if tol <= 0 or tol > 1:
        return {"error": "The tolerance must be larger than zero and no larger than one."}
    if a * a > c or b * b < c:
        return {"error": "The bracket must hold the root: the low end squared cannot be above the target and the high end squared cannot be below it."}
    root = _r5(math.sqrt(c))
    mid = _r5((a + b) / 2)
    fmid = _r5(mid * mid - c)
    steps = math.ceil(math.log2((b - a) / tol))
    width = _r5((b - a) / (2 ** steps))
    return {"target": c, "low": a, "high": b, "tolerance": tol,
            "root": root, "midpoint": mid, "midpoint_value": fmid,
            "steps": steps, "final_width": width}

def _inputs_phrase(inp):
    return (f"A target of {_fmt(inp.get('target'))} bracketed from {_fmt(inp.get('low'))} "
            f"to {_fmt(inp.get('high'))} with a tolerance of {_fmt(inp.get('tolerance'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The root is the square root of {_fmt(inp.get('target'))}, "
            f"which is {_fmt(res['root'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The root is the square root of {_fmt(inp.get('target'))}, which is {_fmt(res['root'])}.",
            f"The midpoint is {_fmt(inp.get('low'))} plus {_fmt(inp.get('high'))}, over two, which is {_fmt(res['midpoint'])}.",
            f"The steps count how many halvings reach the tolerance, which is {_fmt(res['steps'])}."]

def alt_line(inp, res):
    return (f"Square the midpoint: {_fmt(res['midpoint'])} times {_fmt(res['midpoint'])} minus "
            f"{_fmt(res['target'])} is {_fmt(res['midpoint_value'])}, the midpoint value.")

def alt_agrees(inp, res):
    return _r5(res["midpoint"] * res["midpoint"] - res["target"]) == res["midpoint_value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"root {_fmt(res['root'])}",
            f"midpoint {_fmt(res['midpoint'])}",
            f"midpoint value {_fmt(res['midpoint_value'])}",
            f"steps {_fmt(res['steps'])}",
            f"final width {_fmt(res['final_width'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 4)
        c = m * m + rng.randrange(1, 2 * m + 1)
        tol = rng.choice([0.1, 0.01, 0.001])
        steps = math.ceil(math.log2(1 / tol))
        if steps > 6:
            over += 1
    return f"100 seeded roots: {over} needing more than six steps and {100 - over} at or under it."

inputs = {'target': 2.0, 'low': 1.0, 'high': 2.0, 'tolerance': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

