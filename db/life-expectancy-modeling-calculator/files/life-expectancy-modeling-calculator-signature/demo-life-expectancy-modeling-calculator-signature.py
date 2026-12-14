"""Demo program for the Life Expectancy Modeling Calculator Database (life-expectancy-modeling-calculator-signature).
Run: python3 demo-life-expectancy-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# life-expectancy-modeling-calculator-signature record 1: What A Life Expectancy Modeling Calculator Is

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
    current_age = inp.get("current_age")
    if not _is_whole(current_age) or current_age < 0 or current_age > 120:
        return {"error": "The current age must be a whole number from zero to one hundred twenty."}
    base_life_expectancy = inp.get("base_life_expectancy")
    if not _is_num(base_life_expectancy) or base_life_expectancy < 1 or base_life_expectancy > 200:
        return {"error": "The base life expectancy must be a number from one to two hundred."}
    improvement_rate_pct = inp.get("improvement_rate_pct")
    if not _is_num(improvement_rate_pct) or improvement_rate_pct < 0 or improvement_rate_pct > 5:
        return {"error": "The improvement rate in percent must be a number from zero to five."}
    remaining_years = _r5(base_life_expectancy - current_age)
    projected_expectancy = _r5(base_life_expectancy * (1 + improvement_rate_pct / 100) ** remaining_years)
    improvement_years = _r5(projected_expectancy - base_life_expectancy)
    years_gained_per_year = _r5(improvement_years / remaining_years) if remaining_years != 0 else 0.0
    return {"current_age": int(current_age), "base_life_expectancy": base_life_expectancy, "improvement_rate_pct": improvement_rate_pct, "remaining_years": remaining_years, "projected_expectancy": projected_expectancy, "improvement_years": improvement_years, "years_gained_per_year": years_gained_per_year}
def _inputs_phrase(inp):
    return f"a life expectancy model for a person aged {_fmt(inp.get('current_age'))} with a base expectancy of {_fmt(inp.get('base_life_expectancy'))} years and an improvement rate of {_fmt(inp.get('improvement_rate_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The projected expectancy is the base expectancy times one plus the improvement rate over one hundred, to the power of the remaining years, which is {_fmt(res['projected_expectancy'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The remaining years are {_fmt(inp.get('base_life_expectancy'))} minus {_fmt(inp.get('current_age'))}, which is {_fmt(res['remaining_years'])}." , f"The projected expectancy is {_fmt(inp.get('base_life_expectancy'))} times one plus {_fmt(inp.get('improvement_rate_pct'))} over one hundred, to the power of {_fmt(res['remaining_years'])}, which is {_fmt(res['projected_expectancy'])}." , f"The improvement years are {_fmt(res['projected_expectancy'])} minus {_fmt(inp.get('base_life_expectancy'))}, which is {_fmt(res['improvement_years'])}." ]
def alt_line(inp, res):
    return f"Check the projected expectancy the other way: the base expectancy plus the improvement years is {_fmt(_r5(inp['base_life_expectancy'] + res['improvement_years']))}, which is the projected expectancy." 
def alt_agrees(inp, res):
    return abs(res["projected_expectancy"] - _r5(inp["base_life_expectancy"] + res["improvement_years"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"remaining years {_fmt(res['remaining_years'])}", f"projected expectancy {_fmt(res['projected_expectancy'])}", f"improvement years {_fmt(res['improvement_years'])}", f"years gained per year {_fmt(res['years_gained_per_year'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'current_age': 50, 'base_life_expectancy': 80, 'improvement_rate_pct': 0.5}
        inp2['current_age'] = rng.randrange(0, 120 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['remaining_years'] > 30.0:
            over += 1
    return f'100 seeded life expectancy modeling calculators: {over} above the textbook remaining years and {100 - over} at or under it.'

inputs = {'current_age': 50, 'base_life_expectancy': 80, 'improvement_rate_pct': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

