"""Demo program for the Generator Scaling Calculator Database (generator-scaling-calculator-signature).
Run: python3 demo-generator-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# generator-scaling-calculator-signature record 1: What A Generator Scaling Calculator Is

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
    b = inp.get("base")
    f = inp.get("factor")
    k = inp.get("steps")
    if not _is_whole(b) or b < 1 or b > 1000:
        return {"error": "The base must be a whole number from one to one thousand."}
    if not _is_num(f) or f <= 0 or f > 3:
        return {"error": "The factor must be a number more than zero and no more than three."}
    if not _is_whole(k) or k < 1 or k > 10:
        return {"error": "The steps must be a whole number from one to ten."}
    b = int(b)
    f = float(f)
    k = int(k)
    final = _r5(b * (f ** k))
    growth = _r5(final - b)
    return {"base": b, "factor": f, "steps": k,
            "final_output": final,
            "growth": growth,
            "growth_percent": _r5(growth / b * 100),
            "growth_per_step": _r5(growth / k)}

def _inputs_phrase(inp):
    return (f"base {_fmt(inp.get('base'))} growing by factor {_fmt(inp.get('factor'))} "
            f"over {_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The final output is {_fmt(inp.get('base'))} times {_fmt(inp.get('factor'))} "
            f"to the power of {_fmt(inp.get('steps'))}, which is {_fmt(res['final_output'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The final output is {_fmt(inp.get('base'))} times {_fmt(inp.get('factor'))} to the power of {_fmt(inp.get('steps'))}, which is {_fmt(res['final_output'])}.",
            f"The growth is {_fmt(res['final_output'])} minus {_fmt(inp.get('base'))}, which is {_fmt(res['growth'])}.",
            f"The growth per step is {_fmt(res['growth'])} over {_fmt(inp.get('steps'))}, which is {_fmt(res['growth_per_step'])}."]

def alt_line(inp, res):
    return (f"Take them away: the final output minus the growth are "
            f"{_fmt(res['final_output'])} minus {_fmt(res['growth'])}, which is "
            f"{_fmt(_r5(res['final_output'] - res['growth']))}, the base.")

def alt_agrees(inp, res):
    return _r5(res["final_output"] - res["growth"]) == _r5(inp.get("base"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"final output {_fmt(res['final_output'])}",
            f"growth {_fmt(res['growth'])}",
            f"growth percent {_fmt(res['growth_percent'])}",
            f"growth per step {_fmt(res['growth_per_step'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 501)
        f = rng.randrange(100, 201) / 100.0
        k = rng.randrange(1, 9)
        if b * (f ** k) > 1000:
            over += 1
    return f"100 seeded scalings: {over} with a final output over a thousand and {100 - over} at or under it."

inputs = {'base': 100, 'factor': 1.5, 'steps': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

