"""Demo program for the Causal Inference Calculator Database (causal-inference-calculator-signature).
Run: python3 demo-causal-inference-calculator-signature.py
The calculator computes from the numbers given.
"""
# causal-inference-calculator-signature record 1: What A Causal Inference Calculator Is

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

def calc_compute(inp):
    t = inp.get("treated_mean")
    c = inp.get("control_mean")
    n1 = inp.get("treated_count")
    n0 = inp.get("control_count")
    if not _is_num(t):
        return {"error": "The treated mean must be a number."}
    if not _is_num(c):
        return {"error": "The control mean must be a number."}
    if not _is_whole(n1) or n1 < 1:
        return {"error": "The treated count must be a whole number of at least one."}
    if not _is_whole(n0) or n0 < 1:
        return {"error": "The control count must be a whole number of at least one."}
    effect = _r5(t - c)
    return {"treated_mean": t, "control_mean": c,
            "treated_count": int(n1), "control_count": int(n0),
            "effect": effect,
            "treated_total": _r5(t * int(n1)),
            "control_total": _r5(c * int(n0))}

def _inputs_phrase(inp):
    return (f"treated mean {_fmt(inp.get('treated_mean'))}, control mean {_fmt(inp.get('control_mean'))}, "
            f"treated count {_fmt(inp.get('treated_count'))}, control count {_fmt(inp.get('control_count'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The effect is {_fmt(inp.get('treated_mean'))} minus {_fmt(inp.get('control_mean'))}, "
            f"which is {_fmt(res['effect'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    t = inp.get("treated_mean")
    c = inp.get("control_mean")
    n1 = inp.get("treated_count")
    n0 = inp.get("control_count")
    return [f"The effect is {_fmt(t)} minus {_fmt(c)}, which is {_fmt(res['effect'])}.",
            f"The treated total is {_fmt(t)} times {_fmt(n1)}, which is {_fmt(res['treated_total'])}.",
            f"The control total is {_fmt(c)} times {_fmt(n0)}, which is {_fmt(res['control_total'])}."]

def alt_line(inp, res):
    n1 = inp.get("treated_count")
    n0 = inp.get("control_count")
    return (f"Work it from the totals: {_fmt(res['treated_total'])} over {_fmt(n1)} minus "
            f"{_fmt(res['control_total'])} over {_fmt(n0)} is {_fmt(res['effect'])}, the same effect.")

def alt_agrees(inp, res):
    n1 = inp.get("treated_count")
    n0 = inp.get("control_count")
    return abs(_r5(res["treated_total"] / n1 - res["control_total"] / n0) - res["effect"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"effect {_fmt(res['effect'])}",
            f"treated total {_fmt(res['treated_total'])}",
            f"control total {_fmt(res['control_total'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(0, 201)
        c = rng.randrange(0, 201)
        if t - c > 10:
            over += 1
    return f"100 seeded studies: {over} with an effect over 10 and {100 - over} at or under it."

inputs = {'treated_mean': 80, 'control_mean': 60, 'treated_count': 50, 'control_count': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

