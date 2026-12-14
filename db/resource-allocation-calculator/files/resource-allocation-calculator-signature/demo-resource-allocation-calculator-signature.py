"""Demo program for the Resource Allocation Calculator Database (resource-allocation-calculator-signature).
Run: python3 demo-resource-allocation-calculator-signature.py
The calculator computes from the numbers given.
"""
# resource-allocation-calculator-signature record 1: What A Resource Allocation Calculator Is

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
    B = inp.get("budget")
    P = inp.get("projects")
    C = inp.get("cost")
    if not _is_whole(B) or B < 1 or B > 1000000:
        return {"error": "The budget must be a whole number from one to one million."}
    if not _is_whole(P) or P < 1 or P > 100:
        return {"error": "The projects must be a whole number from one to one hundred."}
    if not _is_whole(C) or C < 1 or C > 9999:
        return {"error": "The cost per project must be a whole number from one to nine thousand nine hundred ninety-nine."}
    aff = math.floor(B / C)
    alloc = _r5(aff * C)
    rem = _r5(B - alloc)
    cov = _r5(min(1, B / (P * C)) * 100)
    return {"budget": int(B), "projects": int(P), "cost": int(C),
            "affordable": aff, "allocated": alloc,
            "remaining": rem, "coverage_pct": cov}
def _inputs_phrase(inp):
    return f"a budget of {_fmt(inp.get('budget'))} for {_fmt(inp.get('projects'))} projects at {_fmt(inp.get('cost'))} each" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The affordable projects are {_fmt(inp.get('budget'))} over {_fmt(inp.get('cost'))} rounded down, which is {_fmt(res['affordable'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The affordable projects are {_fmt(inp.get('budget'))} over {_fmt(inp.get('cost'))} rounded down, which is {_fmt(res['affordable'])}." , f"The allocated budget is {_fmt(res['affordable'])} times {_fmt(inp.get('cost'))}, which is {_fmt(res['allocated'])}." , f"The remaining budget is {_fmt(inp.get('budget'))} minus {_fmt(res['allocated'])}, which is {_fmt(res['remaining'])}." ]
def alt_line(inp, res):
    return f"Check the remaining budget the other way: the budget minus the allocated budget is {_fmt(_r5(res['budget'] - res['allocated']))}, which is the remaining budget." 
def alt_agrees(inp, res):
    return abs(res["remaining"] - (res["budget"] - res["allocated"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"affordable projects {_fmt(res['affordable'])}", f"allocated budget {_fmt(res['allocated'])}", f"remaining budget {_fmt(res['remaining'])}", f"coverage {_fmt(res['coverage_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        B = rng.randrange(1, 1000001)
        C = rng.randrange(1, 10000)
        if B // C > 10:
            over += 1
    return f'100 seeded budgets: {over} affording over ten projects and {100 - over} affording ten or fewer.'

inputs = {'budget': 10000, 'projects': 4, 'cost': 1500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

