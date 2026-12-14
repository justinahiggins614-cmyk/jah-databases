"""Demo program for the Constraint Satisfaction Calculator Database (constraint-satisfaction-calculator-signature).
Run: python3 demo-constraint-satisfaction-calculator-signature.py
The calculator computes from the numbers given.
"""
# constraint-satisfaction-calculator-signature record 1: What A Constraint Satisfaction Calculator Is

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
    v = inp.get("variables")
    d = inp.get("domain")
    a = inp.get("allowed")
    if not _is_whole(v) or v < 1:
        return {"error": "The variable count must be a whole number of at least one."}
    if not _is_whole(d) or d < 1:
        return {"error": "The domain size must be a whole number of at least one."}
    total = int(d) ** int(v)
    if not _is_whole(a) or a < 0 or a > total:
        return {"error": "The allowed count must be a whole number from zero to the total assignments."}
    return {"variables": int(v), "domain": int(d), "allowed": int(a),
            "total_assignments": total,
            "forbidden": total - int(a),
            "allowed_fraction": _r5(int(a) / total)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('variables'))} variables, domain {_fmt(inp.get('domain'))}, "
            f"{_fmt(inp.get('allowed'))} allowed")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total assignments are {_fmt(inp.get('domain'))} to the power of "
            f"{_fmt(inp.get('variables'))}, which is {_fmt(res['total_assignments'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    v = inp.get("variables")
    d = inp.get("domain")
    a = inp.get("allowed")
    return [f"The total assignments are {_fmt(d)} to the power of {_fmt(v)}, which is {_fmt(res['total_assignments'])}.",
            f"The forbidden assignments are {_fmt(res['total_assignments'])} minus {_fmt(a)}, which is {_fmt(res['forbidden'])}.",
            f"The allowed fraction is {_fmt(a)} over {_fmt(res['total_assignments'])}, which is {_fmt(res['allowed_fraction'])}."]

def alt_line(inp, res):
    return (f"Work it from the forbidden assignments: {_fmt(res['total_assignments'])} minus "
            f"{_fmt(res['forbidden'])} is {_fmt(res['allowed'])}, the allowed count.")

def alt_agrees(inp, res):
    return res["total_assignments"] - res["forbidden"] == res["allowed"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total assignments {_fmt(res['total_assignments'])}",
            f"allowed {_fmt(res['allowed'])}",
            f"forbidden {_fmt(res['forbidden'])}",
            f"allowed fraction {_fmt(res['allowed_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = 1 + rng.randrange(0, 5)
        d = 1 + rng.randrange(0, 3)
        total = d ** v
        a = rng.randrange(0, total + 1)
        if a / total > 0.5:
            over += 1
    return f"100 seeded puzzles: {over} with an allowed fraction over 0.5 and {100 - over} at or under it."

inputs = {'variables': 3, 'domain': 2, 'allowed': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

