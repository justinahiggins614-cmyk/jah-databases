"""Demo program for the Any-Formula Calculation Engine Database (any-formula-calculation-engine-signature).
Run: python3 demo-any-formula-calculation-engine-signature.py
The calculator computes from the numbers given.
"""
# any-formula-calculation-engine-signature record 1: What An Any-Formula Calculation Engine Is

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
    formulas = inp.get("formulas")
    variables = inp.get("variables")
    results = inp.get("results")
    engines = inp.get("engines")
    if not _is_whole(formulas) or formulas < 1 or formulas > 100000:
        return {"error": "The formulas must be a whole number from one to one hundred thousand."}
    if not _is_whole(variables) or variables < 1 or variables > 100000:
        return {"error": "The variables must be a whole number from one to one hundred thousand."}
    if not _is_whole(results) or results < 1 or results > 100000:
        return {"error": "The results must be a whole number from one to one hundred thousand."}
    if not _is_whole(engines) or engines < 1 or engines > 1000:
        return {"error": "The engines must be a whole number from one to one thousand."}
    total = formulas + variables + results + engines
    share = _r5(formulas / (formulas + variables) * 100)
    product = formulas * results
    per = _r5(total / engines)
    return {"formulas": int(formulas), "variables": int(variables), "results": int(results), "engines": int(engines),
            "total": total, "share_pct": share, "product": product, "per_unit": per}
def _inputs_phrase(inp):
    return f"a any-formula calculation engine of {_fmt(inp.get('formulas'))} formulas, {_fmt(inp.get('variables'))} variables, {_fmt(inp.get('results'))} results, and {_fmt(inp.get('engines'))} engines"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total is the formulas plus the variables plus the results plus the engines, which is {_fmt(res['total'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is the formulas plus the variables plus the results plus the engines, which is {_fmt(res['total'])}.", f"The first share is the formulas over the formulas plus the variables times one hundred, which is {_fmt(res['share_pct'])}.", f"The combined product is the formulas times the results, which is {_fmt(res['product'])}."]
def alt_line(inp, res):
    return f"Check the first share the other way: one hundred minus the variables over the formulas plus the variables times one hundred is {_fmt(_r5(100 - res['variables'] / (res['formulas'] + res['variables']) * 100))}, which is the first share."
def alt_agrees(inp, res):
    return abs(res["share_pct"] - (100 - res["variables"] / (res["formulas"] + res["variables"]) * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"first share {_fmt(res['share_pct'])}", f"combined product {_fmt(res['product'])}", f"work each engine {_fmt(res['per_unit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001)
        b = rng.randrange(1, 100001)
        if a / (a + b) * 100 > 50:
            over += 1
    return f'100 seeded any-formula calculation engine sets: {over} with a first share over fifty percent and {100 - over} at or under it.'

inputs = {'formulas': 100, 'variables': 50, 'results': 60, 'engines': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

