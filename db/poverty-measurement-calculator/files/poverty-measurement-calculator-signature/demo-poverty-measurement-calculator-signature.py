"""Demo program for the Poverty Measurement Calculator Database (poverty-measurement-calculator-signature).
Run: python3 demo-poverty-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# poverty-measurement-calculator-signature record 1: What A Poverty Measurement Calculator Is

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
    population = inp.get("population")
    poor_count = inp.get("poor_count")
    poverty_line = inp.get("poverty_line")
    mean_poor_income = inp.get("mean_poor_income")
    if not _is_whole(population) or population < 1 or population > 1000000000:
        return {"error": "The population must be a whole number from one to one billion."}
    if not _is_whole(poor_count) or poor_count < 0 or poor_count > 1000000000:
        return {"error": "The poor people must be a whole number from zero to one billion."}
    if not _is_num(poverty_line) or poverty_line < 0.01 or poverty_line > 100000:
        return {"error": "The poverty line must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(mean_poor_income) or mean_poor_income < 0 or mean_poor_income > 100000:
        return {"error": "The mean poor income must be a number from zero to one hundred thousand."}
    if poor_count > population:
        return {"error": "The poor people must not exceed the population."}
    if mean_poor_income > poverty_line:
        return {"error": "The mean poor income must not exceed the poverty line."}
    headcount_pct = _r5(poor_count / population * 100)
    poverty_gap_pct = _r5((poverty_line - mean_poor_income) / poverty_line * 100)
    gap_index = _r5(headcount_pct * poverty_gap_pct / 100)
    poor_income_total = _r5(poor_count * mean_poor_income)
    return {"population": int(population), "poor_count": int(poor_count), "poverty_line": poverty_line, "mean_poor_income": mean_poor_income, "headcount_pct": headcount_pct, "poverty_gap_pct": poverty_gap_pct, "gap_index": gap_index, "poor_income_total": poor_income_total}
def _inputs_phrase(inp):
    return f"a population of {_fmt(inp.get('population'))} with {_fmt(inp.get('poor_count'))} poor people, a line of {_fmt(inp.get('poverty_line'))}, and a mean poor income of {_fmt(inp.get('mean_poor_income'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The headcount is {_fmt(inp.get('poor_count'))} over {_fmt(inp.get('population'))} times one hundred, which is {_fmt(res['headcount_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The headcount is the poor over the population times one hundred, which is {_fmt(res['headcount_pct'])}." , f"The poverty gap is the line minus the poor income over the line times one hundred, which is {_fmt(res['poverty_gap_pct'])}." , f"The gap index is the headcount times the gap over one hundred, which is {_fmt(res['gap_index'])}." ]
def alt_line(inp, res):
    return f"Check the gap the other way: the headcount times the gap over one hundred is {_fmt(_r5(res['headcount_pct'] * res['poverty_gap_pct'] / 100))}, which is the gap index." 
def alt_agrees(inp, res):
    return abs(_r5(res["headcount_pct"] * res["poverty_gap_pct"] / 100) - res["gap_index"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"headcount {_fmt(res['headcount_pct'])}", f"poverty gap {_fmt(res['poverty_gap_pct'])}", f"gap index {_fmt(res['gap_index'])}", f"poor income total {_fmt(res['poor_income_total'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "population": rng.randrange(1, 1000000001),
        "poor_count": rng.randrange(0, 1000000001),
        "poverty_line": rng.randrange(1, 10000001) / 100.0,
        "mean_poor_income": rng.randrange(0, 10000001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["headcount_pct"] > 10:
            over += 1
    return f'100 seeded poverty measurement calculators: {over} with a headcount over ten percent and {100 - over} at or under it.'

inputs = {'population': 1000000, 'poor_count': 200000, 'poverty_line': 1000, 'mean_poor_income': 600}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

