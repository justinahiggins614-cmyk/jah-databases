"""Demo program for the SAT Solver Calculator Database (sat-solver-calculator-signature).
Run: python3 demo-sat-solver-calculator-signature.py
The calculator computes from the numbers given.
"""
# sat-solver-calculator-signature record 1: What A SAT Solver Calculator Is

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
    c = inp.get("clauses")
    s = inp.get("satisfying")
    if not _is_whole(v) or v < 1:
        return {"error": "The variable count must be a whole number of at least one."}
    if not _is_whole(c) or c < 0:
        return {"error": "The clause count must be a whole number that is not negative."}
    total = 2 ** int(v)
    if not _is_whole(s) or s < 0 or s > total:
        return {"error": "The satisfying count must be a whole number from zero to the total assignments."}
    return {"variables": int(v), "clauses": int(c), "satisfying": int(s),
            "total_assignments": total,
            "unsatisfying": total - int(s),
            "satisfying_fraction": _r5(int(s) / total)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('variables'))} variables, {_fmt(inp.get('clauses'))} clauses, "
            f"{_fmt(inp.get('satisfying'))} satisfying")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total assignments are 2 to the power of {_fmt(inp.get('variables'))}, "
            f"which is {_fmt(res['total_assignments'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    v = inp.get("variables")
    s = inp.get("satisfying")
    return [f"The total assignments are 2 to the power of {_fmt(v)}, which is {_fmt(res['total_assignments'])}.",
            f"The unsatisfying assignments are {_fmt(res['total_assignments'])} minus {_fmt(s)}, which is {_fmt(res['unsatisfying'])}.",
            f"The satisfying fraction is {_fmt(s)} over {_fmt(res['total_assignments'])}, which is {_fmt(res['satisfying_fraction'])}."]

def alt_line(inp, res):
    return (f"Work it from the unsatisfying assignments: {_fmt(res['total_assignments'])} minus "
            f"{_fmt(res['unsatisfying'])} is {_fmt(res['satisfying'])}, the satisfying count.")

def alt_agrees(inp, res):
    return res["total_assignments"] - res["unsatisfying"] == res["satisfying"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total assignments {_fmt(res['total_assignments'])}",
            f"satisfying {_fmt(res['satisfying'])}",
            f"unsatisfying {_fmt(res['unsatisfying'])}",
            f"satisfying fraction {_fmt(res['satisfying_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = 1 + rng.randrange(0, 7)
        total = 2 ** v
        s = rng.randrange(0, total + 1)
        if s / total > 0.5:
            over += 1
    return f"100 seeded formulas: {over} with a satisfying fraction over 0.5 and {100 - over} at or under it."

inputs = {'variables': 3, 'clauses': 4, 'satisfying': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

