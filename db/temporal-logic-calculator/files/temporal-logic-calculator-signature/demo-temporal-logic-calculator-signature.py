"""Demo program for the Temporal Logic Calculator Database (temporal-logic-calculator-signature).
Run: python3 demo-temporal-logic-calculator-signature.py
The calculator computes from the numbers given.
"""
# temporal-logic-calculator-signature record 1: What A Temporal Logic Calculator Is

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
    n = inp.get("steps")
    k = inp.get("true_steps")
    if not _is_whole(n) or n < 1:
        return {"error": "The step count must be a whole number of at least one."}
    if not _is_whole(k) or k < 0 or k > n:
        return {"error": "The true step count must be a whole number from zero to the step count."}
    eventually = 1 if int(k) > 0 else 0
    always = 1 if int(k) == int(n) else 0
    return {"steps": int(n), "true_steps": int(k),
            "eventually": eventually, "always": always,
            "holds": int(k), "fails": int(n) - int(k)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('steps'))} steps, {_fmt(inp.get('true_steps'))} true")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The claim holds at {_fmt(res['holds'])} of the {_fmt(inp.get('steps'))} steps.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("steps")
    k = inp.get("true_steps")
    return [f"The claim holds at {_fmt(k)} of the {_fmt(n)} steps.",
            f"The eventual count is {_fmt(res['eventually'])}: the claim holds at least once when the true count is above zero.",
            f"The always count is {_fmt(res['always'])}: the claim holds at every step only when the true count equals the step count."]

def alt_line(inp, res):
    return (f"Work it from the failures: {_fmt(res['holds'])} plus {_fmt(res['fails'])} "
            f"is {_fmt(inp.get('steps'))}, the step count.")

def alt_agrees(inp, res):
    return res["holds"] + res["fails"] == inp.get("steps")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"eventually {_fmt(res['eventually'])}",
            f"always {_fmt(res['always'])}",
            f"holds {_fmt(res['holds'])}",
            f"fails {_fmt(res['fails'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = 2 + rng.randrange(0, 29)
        k = rng.randrange(0, n + 1)
        if k > 5:
            over += 1
    return f"100 seeded timelines: {over} with more than five holding steps and {100 - over} at or under it."

inputs = {'steps': 8, 'true_steps': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

