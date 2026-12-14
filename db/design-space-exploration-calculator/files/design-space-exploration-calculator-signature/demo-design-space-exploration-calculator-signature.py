"""Demo program for the Design Space Exploration Calculator Database (design-space-exploration-calculator-signature).
Run: python3 demo-design-space-exploration-calculator-signature.py
The calculator computes from the numbers given.
"""
# design-space-exploration-calculator-signature record 1: What A Design Space Exploration Calculator Is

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
    parameters = inp.get("parameters")
    if not _is_whole(parameters) or parameters < 1 or parameters > 10:
        return {"error": "The parameters must be a whole number from one to ten."}
    levels_per_param = inp.get("levels_per_param")
    if not _is_whole(levels_per_param) or levels_per_param < 2 or levels_per_param > 10:
        return {"error": "The levels per parameter must be a whole number from two to ten."}
    evaluated = inp.get("evaluated")
    if not _is_whole(evaluated) or evaluated < 1 or evaluated > 100000:
        return {"error": "The evaluated combinations must be a whole number from one to one hundred thousand."}
    total_combinations = _r5(levels_per_param ** parameters)
    coverage_pct = _r5(evaluated / total_combinations * 100)
    remaining_combinations = _r5(total_combinations - evaluated)
    combinations_per_parameter = _r5(total_combinations / parameters)
    return {"parameters": int(parameters), "levels_per_param": int(levels_per_param), "evaluated": int(evaluated), "total_combinations": total_combinations, "coverage_pct": coverage_pct, "remaining_combinations": remaining_combinations, "combinations_per_parameter": combinations_per_parameter}
def _inputs_phrase(inp):
    return f"a design space of {_fmt(inp.get('parameters'))} parameters with {_fmt(inp.get('levels_per_param'))} levels each and {_fmt(inp.get('evaluated'))} combinations evaluated" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total combinations are {_fmt(inp.get('levels_per_param'))} raised to {_fmt(inp.get('parameters'))}, which is {_fmt(res['total_combinations'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total combinations are {_fmt(inp.get('levels_per_param'))} raised to {_fmt(inp.get('parameters'))}, which is {_fmt(res['total_combinations'])}." , f"The coverage is {_fmt(inp.get('evaluated'))} over {_fmt(res['total_combinations'])} times one hundred, which is {_fmt(res['coverage_pct'])}." , f"The remaining combinations are {_fmt(res['total_combinations'])} minus {_fmt(inp.get('evaluated'))}, which is {_fmt(res['remaining_combinations'])}." ]
def alt_line(inp, res):
    return f"Check the coverage the other way: one hundred minus the remaining share is {_fmt(_r5(100 - res['remaining_combinations'] / res['total_combinations'] * 100))}, which is the coverage." 
def alt_agrees(inp, res):
    return abs(res["coverage_pct"] - _r5(100 - res["remaining_combinations"] / res["total_combinations"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total combinations {_fmt(res['total_combinations'])}", f"coverage {_fmt(res['coverage_pct'])}", f"remaining combinations {_fmt(res['remaining_combinations'])}", f"combinations per parameter {_fmt(res['combinations_per_parameter'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'parameters': 4, 'levels_per_param': 4, 'evaluated': 8}
        inp2['parameters'] = rng.randrange(1, 10 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['total_combinations'] > 256.0:
            over += 1
    return f'100 seeded design space exploration calculators: {over} above the textbook total combinations and {100 - over} at or under it.'

inputs = {'parameters': 4, 'levels_per_param': 4, 'evaluated': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

