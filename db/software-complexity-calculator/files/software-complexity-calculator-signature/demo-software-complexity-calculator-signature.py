"""Demo program for the Software Complexity Calculator Database (software-complexity-calculator-signature).
Run: python3 demo-software-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# software-complexity-calculator-signature record 1: What A Software Complexity Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    functions = inp.get("functions")
    decision_points = inp.get("decision_points")
    lines_of_code = inp.get("lines_of_code")
    if not _is_whole(functions) or functions < 1 or functions > 100000:
        return {"error": "The functions must be a whole number from one to one hundred thousand."}
    if not _is_whole(decision_points) or decision_points < 0 or decision_points > 1000000:
        return {"error": "The decision points must be a whole number from zero to one million."}
    if not _is_whole(lines_of_code) or lines_of_code < 1 or lines_of_code > 100000000:
        return {"error": "The lines of code must be a whole number from one to one hundred million."}
    total_complexity = decision_points + functions
    avg_complexity = _r5(total_complexity / functions)
    complexity_density = _r5(total_complexity / lines_of_code * 1000)
    lines_per_function = _r5(lines_of_code / functions)
    return {"functions": int(functions), "decision_points": int(decision_points), "lines_of_code": int(lines_of_code), "total_complexity": total_complexity, "avg_complexity": avg_complexity, "complexity_density": complexity_density, "lines_per_function": lines_per_function}
def _inputs_phrase(inp):
    return f"a program of {_fmt(inp.get('functions'))} functions with {_fmt(inp.get('decision_points'))} decision points and {_fmt(inp.get('lines_of_code'))} lines" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total complexity is {_fmt(inp.get('decision_points'))} plus {_fmt(inp.get('functions'))}, which is {_fmt(res['total_complexity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total complexity is the decision points plus the functions, which is {_fmt(res['total_complexity'])}." , f"The average complexity is the total complexity over the functions, which is {_fmt(res['avg_complexity'])}." , f"The complexity density is the total complexity over the lines, times one thousand, which is {_fmt(res['complexity_density'])}." ]
def alt_line(inp, res):
    return f"Check the complexity the other way: the decision points plus the functions is {_fmt(_r5(res['decision_points'] + res['functions']))}, which is the total complexity." 
def alt_agrees(inp, res):
    return abs(_r5(res["decision_points"] + res["functions"]) - res["total_complexity"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total complexity {_fmt(res['total_complexity'])}", f"average complexity {_fmt(res['avg_complexity'])}", f"complexity density {_fmt(res['complexity_density'])}", f"lines per function {_fmt(res['lines_per_function'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "functions": rng.randrange(1, 100001),
        "decision_points": rng.randrange(0, 1000001),
        "lines_of_code": rng.randrange(1, 100000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_complexity"] > 100:
            over += 1
    return f'100 seeded software complexity calculators: {over} with a total complexity over one hundred and {100 - over} at or under it.'

inputs = {'functions': 100, 'decision_points': 350, 'lines_of_code': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

