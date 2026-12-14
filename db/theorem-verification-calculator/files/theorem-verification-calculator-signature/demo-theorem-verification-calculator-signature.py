"""Demo program for the Theorem Verification Calculator Database (theorem-verification-calculator-signature).
Run: python3 demo-theorem-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# theorem-verification-calculator-signature record 1: What A Theorem Verification Calculator Is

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
    t = inp.get("theorems")
    p = inp.get("passed")
    s = inp.get("steps")
    if not _is_whole(t) or t < 1:
        return {"error": "The theorem count must be a whole number of at least one."}
    if not _is_whole(p) or p < 0 or p > t:
        return {"error": "The passed count must be a whole number from zero to the theorem count."}
    if not _is_whole(s) or s < 0:
        return {"error": "The step count must be a whole number that is not negative."}
    failed = int(t) - int(p)
    return {"theorems": int(t), "passed": int(p), "steps": int(s),
            "failed": failed,
            "pass_rate": _r5(int(p) / int(t)),
            "steps_per_theorem": _r5(int(s) / int(t))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('theorems'))} theorems, {_fmt(inp.get('passed'))} passed, "
            f"{_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The failed theorems are {_fmt(inp.get('theorems'))} minus {_fmt(inp.get('passed'))}, "
            f"which is {_fmt(res['failed'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    t = inp.get("theorems")
    p = inp.get("passed")
    s = inp.get("steps")
    return [f"The failed theorems are {_fmt(t)} minus {_fmt(p)}, which is {_fmt(res['failed'])}.",
            f"The pass rate is {_fmt(p)} over {_fmt(t)}, which is {_fmt(res['pass_rate'])}.",
            f"The steps per theorem are {_fmt(s)} over {_fmt(t)}, which is {_fmt(res['steps_per_theorem'])}."]

def alt_line(inp, res):
    return (f"Work it from the failures: {_fmt(res['passed'])} plus {_fmt(res['failed'])} "
            f"is {_fmt(inp.get('theorems'))}, the theorem count.")

def alt_agrees(inp, res):
    return res["passed"] + res["failed"] == inp.get("theorems")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"failed {_fmt(res['failed'])}",
            f"pass rate {_fmt(res['pass_rate'])}",
            f"steps per theorem {_fmt(res['steps_per_theorem'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = 1 + rng.randrange(0, 50)
        p = rng.randrange(0, t + 1)
        if p / t > 0.9:
            over += 1
    return f"100 seeded proof runs: {over} with a pass rate over 0.9 and {100 - over} at or under it."

inputs = {'theorems': 20, 'passed': 18, 'steps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

