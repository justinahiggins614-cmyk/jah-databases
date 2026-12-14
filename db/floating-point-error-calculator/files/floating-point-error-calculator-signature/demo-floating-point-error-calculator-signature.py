"""Demo program for the Floating-Point Error Calculator Database (floating-point-error-calculator-signature).
Run: python3 demo-floating-point-error-calculator-signature.py
The calculator computes from the numbers given.
"""
# floating-point-error-calculator-signature record 1: What A Floating-Point Error Calculator Is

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
    t = inp.get("true_value")
    c = inp.get("computed_value")
    ops = inp.get("operations")
    if not _is_num(t):
        return {"error": "The true value must be a number."}
    if not _is_num(c):
        return {"error": "The computed value must be a number."}
    if not _is_whole(ops) or ops < 1 or ops > 100:
        return {"error": "The operations must be a whole number from one to one hundred."}
    ops = int(ops)
    abserr = abs(c - t)
    if t == 0:
        if c != 0:
            return {"error": "The true value cannot be zero while the computed value is not zero, since the relative error would have no base."}
        rel = 0.0
        pct = 0.0
    else:
        rel = _r5(abserr / abs(t))
        pct = _r5(rel * 100)
    return {"true_value": t, "computed_value": c, "operations": ops,
            "absolute_error": _r5(abserr), "relative_error": rel,
            "percent_error": pct, "error_per_operation": _r5(abserr / ops)}

def _inputs_phrase(inp):
    return (f"A true value of {_fmt(inp.get('true_value'))} with a computed value of "
            f"{_fmt(inp.get('computed_value'))} over {_fmt(inp.get('operations'))} operations")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The absolute error is {_fmt(inp.get('computed_value'))} minus "
            f"{_fmt(inp.get('true_value'))}, without sign, which is {_fmt(res['absolute_error'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The absolute error is {_fmt(inp.get('computed_value'))} minus {_fmt(inp.get('true_value'))}, without sign, which is {_fmt(res['absolute_error'])}.",
            f"The relative error is {_fmt(res['absolute_error'])} over {_fmt(inp.get('true_value'))}, which is {_fmt(res['relative_error'])}.",
            f"The error per operation is {_fmt(res['absolute_error'])} over {_fmt(inp.get('operations'))}, which is {_fmt(res['error_per_operation'])}."]

def alt_line(inp, res):
    return (f"Add the error per operation across all the operations: {_fmt(res['error_per_operation'])} "
            f"times {_fmt(inp.get('operations'))} is {_fmt(res['absolute_error'])}, the absolute error.")

def alt_agrees(inp, res):
    return _r5(res["error_per_operation"] * res["operations"]) == res["absolute_error"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"absolute error {_fmt(res['absolute_error'])}",
            f"relative error {_fmt(res['relative_error'])}",
            f"percent error {_fmt(res['percent_error'])}",
            f"error per operation {_fmt(res['error_per_operation'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 10)
        d = rng.randrange(1, 10) / 100
        if d > 0.05:
            over += 1
    return f"100 seeded errors: {over} with more than five hundredths of absolute error and {100 - over} at or under it."

inputs = {'true_value': 2.0, 'computed_value': 2.02, 'operations': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

