"""Demo program for the Symbolic Execution Calculator Database (symbolic-execution-calculator-signature).
Run: python3 demo-symbolic-execution-calculator-signature.py
The calculator computes from the numbers given.
"""
# symbolic-execution-calculator-signature record 1: What A Symbolic Execution Calculator Is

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
    t = inp.get("total_paths")
    e = inp.get("explored")
    b = inp.get("branches")
    c = inp.get("covered")
    if not _is_whole(t) or t < 1:
        return {"error": "The total path count must be a whole number of at least one."}
    if not _is_whole(e) or e < 0 or e > t:
        return {"error": "The explored count must be a whole number from zero to the total path count."}
    if not _is_whole(b) or b < 1:
        return {"error": "The branch count must be a whole number of at least one."}
    if not _is_whole(c) or c < 0 or c > b:
        return {"error": "The covered count must be a whole number from zero to the branch count."}
    return {"total_paths": int(t), "explored": int(e), "branches": int(b), "covered": int(c),
            "uncovered": int(t) - int(e),
            "path_coverage": _r5(int(e) / int(t)),
            "uncovered_branches": int(b) - int(c),
            "branch_coverage": _r5(int(c) / int(b))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('total_paths'))} total paths, {_fmt(inp.get('explored'))} explored, "
            f"{_fmt(inp.get('branches'))} branches, {_fmt(inp.get('covered'))} covered")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The uncovered paths are {_fmt(inp.get('total_paths'))} minus {_fmt(inp.get('explored'))}, "
            f"which is {_fmt(res['uncovered'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    t = inp.get("total_paths")
    e = inp.get("explored")
    b = inp.get("branches")
    c = inp.get("covered")
    return [f"The uncovered paths are {_fmt(t)} minus {_fmt(e)}, which is {_fmt(res['uncovered'])}.",
            f"The path coverage is {_fmt(e)} over {_fmt(t)}, which is {_fmt(res['path_coverage'])}.",
            f"The branch coverage is {_fmt(c)} over {_fmt(b)}, which is {_fmt(res['branch_coverage'])}."]

def alt_line(inp, res):
    return (f"Work it from the uncovered paths: {_fmt(res['explored'])} plus {_fmt(res['uncovered'])} "
            f"is {_fmt(inp.get('total_paths'))}, the total path count.")

def alt_agrees(inp, res):
    return res["explored"] + res["uncovered"] == inp.get("total_paths")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"uncovered {_fmt(res['uncovered'])}",
            f"path coverage {_fmt(res['path_coverage'])}",
            f"uncovered branches {_fmt(res['uncovered_branches'])}",
            f"branch coverage {_fmt(res['branch_coverage'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = 1 + rng.randrange(0, 100)
        e = rng.randrange(0, t + 1)
        if e / t > 0.75:
            over += 1
    return f"100 seeded programs: {over} with a path coverage over 0.75 and {100 - over} at or under it."

inputs = {'total_paths': 16, 'explored': 12, 'branches': 20, 'covered': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

