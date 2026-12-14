"""Demo program for the Numerical Stability Calculator Database (numerical-stability-calculator-signature).
Run: python3 demo-numerical-stability-calculator-signature.py
The calculator computes from the numbers given.
"""
# numerical-stability-calculator-signature record 1: What A Numerical Stability Calculator Is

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
    x = inp.get("input_value")
    dx = inp.get("input_change")
    f = inp.get("output_value")
    df = inp.get("output_change")
    if not _is_num(x):
        return {"error": "The input value must be a number."}
    if not _is_num(dx):
        return {"error": "The input change must be a number."}
    if not _is_num(f):
        return {"error": "The output value must be a number."}
    if not _is_num(df):
        return {"error": "The output change must be a number."}
    if x == 0:
        return {"error": "The input value cannot be zero, since the input relative change would have no base."}
    if f == 0:
        return {"error": "The output value cannot be zero, since the output relative change would have no base."}
    if dx == 0:
        return {"error": "The input change cannot be zero, since the condition number would have no base."}
    in_rel = _r5(abs(dx) / abs(x))
    out_rel = _r5(abs(df) / abs(f))
    return {"input_value": x, "input_change": dx, "output_value": f, "output_change": df,
            "input_relative_change": in_rel, "output_relative_change": out_rel,
            "condition_number": _r5(out_rel / in_rel),
            "error_amplification": _r5(abs(df) / abs(dx))}

def _inputs_phrase(inp):
    return (f"An input of {_fmt(inp.get('input_value'))} changing by {_fmt(inp.get('input_change'))} "
            f"with an output of {_fmt(inp.get('output_value'))} changing by {_fmt(inp.get('output_change'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The condition number is {_fmt(res['output_relative_change'])} over "
            f"{_fmt(res['input_relative_change'])}, which is {_fmt(res['condition_number'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The input relative change is {_fmt(inp.get('input_change'))} over {_fmt(inp.get('input_value'))}, which is {_fmt(res['input_relative_change'])}.",
            f"The output relative change is {_fmt(inp.get('output_change'))} over {_fmt(inp.get('output_value'))}, which is {_fmt(res['output_relative_change'])}.",
            f"The condition number is {_fmt(res['output_relative_change'])} over {_fmt(res['input_relative_change'])}, which is {_fmt(res['condition_number'])}."]

def alt_line(inp, res):
    return (f"Multiply the condition number by the input change: {_fmt(res['condition_number'])} "
            f"times {_fmt(res['input_relative_change'])} is {_fmt(res['output_relative_change'])}, the output change.")

def alt_agrees(inp, res):
    return _r5(res["condition_number"] * res["input_relative_change"]) == res["output_relative_change"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"input relative change {_fmt(res['input_relative_change'])}",
            f"output relative change {_fmt(res['output_relative_change'])}",
            f"condition number {_fmt(res['condition_number'])}",
            f"error amplification {_fmt(res['error_amplification'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(1, 10)
        dx = rng.randrange(1, 10) / 100
        f = rng.randrange(1, 10)
        df = rng.randrange(1, 10) / 100
        cond = (abs(df) / f) / (abs(dx) / x)
        if cond > 2:
            over += 1
    return f"100 seeded stabilities: {over} with a condition number above two and {100 - over} at or under it."

inputs = {'input_value': 2.0, 'input_change': 0.01, 'output_value': 4.0, 'output_change': 0.04}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

