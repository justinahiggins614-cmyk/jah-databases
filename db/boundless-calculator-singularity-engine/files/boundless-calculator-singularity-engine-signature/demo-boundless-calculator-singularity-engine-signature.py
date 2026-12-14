"""Demo program for the Boundless Calculator Singularity Engine Database (boundless-calculator-singularity-engine-signature).
Run: python3 demo-boundless-calculator-singularity-engine-signature.py
The calculator computes from the numbers given.
"""
# boundless-calculator-singularity-engine-signature record 1: What A Boundless Calculator Singularity Engine Is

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
    engines = inp.get("engines")
    calculators = inp.get("calculators")
    problems = inp.get("problems")
    layers = inp.get("layers")
    if not _is_whole(engines) or engines < 1 or engines > 100000:
        return {"error": "The engines must be a whole number from one to one hundred thousand."}
    if not _is_whole(calculators) or calculators < 1 or calculators > 100000:
        return {"error": "The calculators must be a whole number from one to one hundred thousand."}
    if not _is_whole(problems) or problems < 1 or problems > 100000:
        return {"error": "The problems must be a whole number from one to one hundred thousand."}
    if not _is_whole(layers) or layers < 1 or layers > 1000:
        return {"error": "The layers must be a whole number from one to one thousand."}
    total = engines + calculators + problems + layers
    combined = (engines + calculators) * problems
    share = _r5(calculators / (engines + calculators) * 100)
    per = _r5(combined / layers)
    return {"engines": int(engines), "calculators": int(calculators), "problems": int(problems), "layers": int(layers),
            "total": total, "combined": combined, "share_pct": share, "per_unit": per}
def _inputs_phrase(inp):
    return f"a boundless calculator singularity engine of {_fmt(inp.get('engines'))} engines, {_fmt(inp.get('calculators'))} calculators, {_fmt(inp.get('problems'))} problems, and {_fmt(inp.get('layers'))} layers"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total is the engines plus the calculators plus the problems plus the layers, which is {_fmt(res['total'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is the engines plus the calculators plus the problems plus the layers, which is {_fmt(res['total'])}.", f"The combined work is the engines plus the calculators times the problems, which is {_fmt(res['combined'])}.", f"The second share is the calculators over the engines plus the calculators times one hundred, which is {_fmt(res['share_pct'])}."]
def alt_line(inp, res):
    return f"Check the second share the other way: one hundred minus the engines over the engines plus the calculators times one hundred is {_fmt(_r5(100 - res['engines'] / (res['engines'] + res['calculators']) * 100))}, which is the second share."
def alt_agrees(inp, res):
    return abs(res["share_pct"] - (100 - res["engines"] / (res["engines"] + res["calculators"]) * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"combined work {_fmt(res['combined'])}", f"second share {_fmt(res['share_pct'])}", f"work each layer {_fmt(res['per_unit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001)
        b = rng.randrange(1, 100001)
        if b / (a + b) * 100 > 50:
            over += 1
    return f'100 seeded boundless calculator singularity engine sets: {over} with a second share over fifty percent and {100 - over} at or under it.'

inputs = {'engines': 100, 'calculators': 40, 'problems': 60, 'layers': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

