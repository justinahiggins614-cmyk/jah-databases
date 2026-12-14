"""Demo program for the Standard Costing Calculator Database (standard-costing-calculator-signature).
Run: python3 demo-standard-costing-calculator-signature.py
The calculator computes from the numbers given.
"""
# standard-costing-calculator-signature record 1: What A Standard Costing Calculator Is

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
    standard_cost_per_unit = inp.get("standard_cost_per_unit")
    if not _is_num(standard_cost_per_unit) or standard_cost_per_unit < 0.01 or standard_cost_per_unit > 10000:
        return {"error": "The standard cost per unit must be a number from one hundredth to ten thousand."}
    actual_cost_per_unit = inp.get("actual_cost_per_unit")
    if not _is_num(actual_cost_per_unit) or actual_cost_per_unit < 0.01 or actual_cost_per_unit > 10000:
        return {"error": "The actual cost per unit must be a number from one hundredth to ten thousand."}
    units = inp.get("units")
    if not _is_whole(units) or units < 1 or units > 1000000:
        return {"error": "The units must be a whole number from one to one million."}
    total_standard = _r5(standard_cost_per_unit * units)
    total_actual = _r5(actual_cost_per_unit * units)
    cost_variance = _r5(total_actual - total_standard)
    variance_per_unit = _r5(actual_cost_per_unit - standard_cost_per_unit)
    return {"standard_cost_per_unit": standard_cost_per_unit, "actual_cost_per_unit": actual_cost_per_unit, "units": int(units), "total_standard": total_standard, "total_actual": total_actual, "cost_variance": cost_variance, "variance_per_unit": variance_per_unit}
def _inputs_phrase(inp):
    return f"a run with a standard cost of {_fmt(inp.get('standard_cost_per_unit'))} per unit and an actual cost of {_fmt(inp.get('actual_cost_per_unit'))} per unit over {_fmt(inp.get('units'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cost variance is {_fmt(res['total_actual'])} minus {_fmt(res['total_standard'])}, which is {_fmt(res['cost_variance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total standard cost is {_fmt(inp.get('standard_cost_per_unit'))} times {_fmt(inp.get('units'))}, which is {_fmt(res['total_standard'])}." , f"The total actual cost is {_fmt(inp.get('actual_cost_per_unit'))} times {_fmt(inp.get('units'))}, which is {_fmt(res['total_actual'])}." , f"The cost variance is {_fmt(res['total_actual'])} minus {_fmt(res['total_standard'])}, which is {_fmt(res['cost_variance'])}." ]
def alt_line(inp, res):
    return f"Check the cost variance the other way: the variance per unit times the units is {_fmt(_r5(res['variance_per_unit'] * res['units']))}, which is the cost variance." 
def alt_agrees(inp, res):
    return abs(res["cost_variance"] - _r5(res["variance_per_unit"] * res["units"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total standard cost {_fmt(res['total_standard'])}", f"total actual cost {_fmt(res['total_actual'])}", f"cost variance {_fmt(res['cost_variance'])}", f"variance per unit {_fmt(res['variance_per_unit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'standard_cost_per_unit': 10, 'actual_cost_per_unit': 12, 'units': 1000}
        inp2['standard_cost_per_unit'] = rng.randrange(1, 1000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['total_standard'] > 10000.0:
            over += 1
    return f'100 seeded standard costing calculators: {over} above the textbook total standard cost and {100 - over} at or under it.'

inputs = {'standard_cost_per_unit': 10, 'actual_cost_per_unit': 12, 'units': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

