"""Demo program for the Formula-to-Calculator Generator Database (formula-to-calculator-generator-signature).
Run: python3 demo-formula-to-calculator-generator-signature.py
The calculator computes from the numbers given.
"""
# formula-to-calculator-generator-signature record 1: What A Formula-to-Calculator Generator Is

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
    f = inp.get("formulas")
    v = inp.get("variables_per_formula")
    l = inp.get("lines_per_calculator")
    if not _is_whole(f) or f < 1 or f > 100:
        return {"error": "The formulas must be a whole number from one to one hundred."}
    if not _is_whole(v) or v < 1 or v > 20:
        return {"error": "The variables per formula must be a whole number from one to twenty."}
    if not _is_whole(l) or l < 1 or l > 500:
        return {"error": "The lines per calculator must be a whole number from one to five hundred."}
    f = int(f)
    v = int(v)
    l = int(l)
    return {"formulas": f, "variables_per_formula": v, "lines_per_calculator": l,
            "calculators": f, "total_variables": f * v, "total_lines": f * l,
            "lines_per_variable": _r5(l / v)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('formulas'))} formulas with {_fmt(inp.get('variables_per_formula'))} "
            f"variables each and {_fmt(inp.get('lines_per_calculator'))} lines per calculator")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total variables are {_fmt(inp.get('formulas'))} times "
            f"{_fmt(inp.get('variables_per_formula'))}, which is {_fmt(res['total_variables'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total variables are {_fmt(inp.get('formulas'))} times {_fmt(inp.get('variables_per_formula'))}, which is {_fmt(res['total_variables'])}.",
            f"The total lines are {_fmt(inp.get('formulas'))} times {_fmt(inp.get('lines_per_calculator'))}, which is {_fmt(res['total_lines'])}.",
            f"The lines per variable are {_fmt(inp.get('lines_per_calculator'))} over {_fmt(inp.get('variables_per_formula'))}, which is {_fmt(res['lines_per_variable'])}."]

def alt_line(inp, res):
    return (f"Divide back: the total lines over the calculators are "
            f"{_fmt(res['total_lines'])} over {_fmt(res['calculators'])}, which is "
            f"{_fmt(_r5(res['total_lines'] / res['calculators']))}, the lines per calculator.")

def alt_agrees(inp, res):
    return _r5(res["total_lines"] / res["calculators"]) == _r5(inp.get("lines_per_calculator"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"calculators {_fmt(res['calculators'])}",
            f"total variables {_fmt(res['total_variables'])}",
            f"total lines {_fmt(res['total_lines'])}",
            f"lines per variable {_fmt(res['lines_per_variable'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 21)
        v = rng.randrange(1, 11)
        l = rng.randrange(1, 201)
        if f * l > 1000:
            over += 1
    return f"100 seeded generations: {over} with more than a thousand total lines and {100 - over} at or under it."

inputs = {'formulas': 12, 'variables_per_formula': 4, 'lines_per_calculator': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

