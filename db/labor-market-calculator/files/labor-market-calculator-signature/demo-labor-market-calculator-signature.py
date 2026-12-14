"""Demo program for the Labor Market Calculator Database (labor-market-calculator-signature).
Run: python3 demo-labor-market-calculator-signature.py
The calculator computes from the numbers given.
"""
# labor-market-calculator-signature record 1: What A Labor Market Calculator Is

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
    employed = inp.get("employed")
    unemployed = inp.get("unemployed")
    working_age_pop = inp.get("working_age_pop")
    if not _is_whole(employed) or employed < 0 or employed > 100000000:
        return {"error": "The employed must be a whole number from zero to one hundred million."}
    if not _is_whole(unemployed) or unemployed < 0 or unemployed > 100000000:
        return {"error": "The unemployed must be a whole number from zero to one hundred million."}
    if not _is_whole(working_age_pop) or working_age_pop < 1 or working_age_pop > 1000000000:
        return {"error": "The working-age people must be a whole number from one to one billion."}
    if employed + unemployed == 0:
        return {"error": "The labor force must be greater than zero."}
    if employed + unemployed > working_age_pop:
        return {"error": "The labor force must not exceed the working-age people."}
    labor_force = employed + unemployed
    unemployment_rate = _r5(unemployed / labor_force * 100)
    employment_rate = _r5(employed / labor_force * 100)
    participation_rate = _r5(labor_force / working_age_pop * 100)
    return {"employed": int(employed), "unemployed": int(unemployed), "working_age_pop": int(working_age_pop), "labor_force": labor_force, "unemployment_rate": unemployment_rate, "employment_rate": employment_rate, "participation_rate": participation_rate}
def _inputs_phrase(inp):
    return f"a market with {_fmt(inp.get('employed'))} employed and {_fmt(inp.get('unemployed'))} unemployed among {_fmt(inp.get('working_age_pop'))} working-age people" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The labor force is {_fmt(inp.get('employed'))} plus {_fmt(inp.get('unemployed'))}, which is {_fmt(res['labor_force'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The labor force is the employed plus the unemployed, which is {_fmt(res['labor_force'])}." , f"The unemployment rate is the unemployed over the labor force times one hundred, which is {_fmt(res['unemployment_rate'])}." , f"The employment rate is the employed over the labor force times one hundred, which is {_fmt(res['employment_rate'])}." ]
def alt_line(inp, res):
    return f"Check the rates the other way: the unemployment rate plus the employment rate is {_fmt(_r5(res['unemployment_rate'] + res['employment_rate']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res["unemployment_rate"] + res["employment_rate"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"labor force {_fmt(res['labor_force'])}", f"unemployment rate {_fmt(res['unemployment_rate'])}", f"employment rate {_fmt(res['employment_rate'])}", f"participation rate {_fmt(res['participation_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "employed": rng.randrange(0, 100000001),
        "unemployed": rng.randrange(0, 100000001),
        "working_age_pop": rng.randrange(1, 1000000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["unemployment_rate"] > 5:
            over += 1
    return f'100 seeded labor market calculators: {over} with an unemployment rate over five percent and {100 - over} at or under it.'

inputs = {'employed': 90000, 'unemployed': 10000, 'working_age_pop': 150000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

