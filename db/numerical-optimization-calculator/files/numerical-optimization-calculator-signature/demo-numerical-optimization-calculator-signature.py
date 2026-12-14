"""Demo program for the Numerical Optimization Calculator Database (numerical-optimization-calculator-signature).
Run: python3 demo-numerical-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# numerical-optimization-calculator-signature record 1: What A Numerical Optimization Calculator Is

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

def _descend(t, x0, h, n):
    x = x0
    first = None
    for _ in range(n):
        x = x - h * 2 * (x - t)
        if first is None:
            first = x
    return first, x

def calc_compute(inp):
    t = inp.get("target")
    x0 = inp.get("start")
    h = inp.get("step")
    n = inp.get("steps")
    if not _is_num(t):
        return {"error": "The target must be a number."}
    if not _is_num(x0):
        return {"error": "The start must be a number."}
    if not _is_num(h):
        return {"error": "The step must be a number."}
    if not _is_whole(n) or n < 1 or n > 20:
        return {"error": "The steps must be a whole number from one to twenty."}
    n = int(n)
    if h <= 0 or h > 1:
        return {"error": "The step must be larger than zero and no larger than one."}
    first, final = _descend(t, x0, h, n)
    first = _r5(first)
    final = _r5(final)
    return {"target": t, "start": x0, "step": h, "steps": n,
            "first_step": first, "final": final,
            "final_value": _r5((final - t) ** 2),
            "final_gradient": _r5(2 * (final - t))}

def _inputs_phrase(inp):
    return (f"A target of {_fmt(inp.get('target'))} from a start of {_fmt(inp.get('start'))}, "
            f"a step of {_fmt(inp.get('step'))}, over {_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first step is {_fmt(inp.get('start'))} minus {_fmt(inp.get('step'))} times "
            f"twice the gap to the target, which is {_fmt(res['first_step'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first step is {_fmt(inp.get('start'))} minus {_fmt(inp.get('step'))} times twice the gap to the target, which is {_fmt(res['first_step'])}.",
            f"After {_fmt(inp.get('steps'))} steps the point is {_fmt(res['final'])}.",
            f"The final value is the gap squared, which is {_fmt(res['final_value'])}."]

def alt_line(inp, res):
    return (f"Square the gap at the final point: {_fmt(res['final'])} minus "
            f"{_fmt(res['target'])}, squared, is {_fmt(res['final_value'])}, the final value.")

def alt_agrees(inp, res):
    return _r5((res["final"] - res["target"]) ** 2) == res["final_value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first step {_fmt(res['first_step'])}",
            f"final point {_fmt(res['final'])}",
            f"final value {_fmt(res['final_value'])}",
            f"final gradient {_fmt(res['final_gradient'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 10)
        x0 = rng.randrange(0, 3)
        h = rng.choice([0.1, 0.25, 0.5])
        n = rng.randrange(1, 5)
        x = x0
        for _ in range(n):
            x = x - h * 2 * (x - t)
        if (x - t) ** 2 > 1:
            over += 1
    return f"100 seeded optimizations: {over} with a final value above one and {100 - over} at or under it."

inputs = {'target': 3.0, 'start': 0.0, 'step': 0.1, 'steps': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

