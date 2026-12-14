"""Demo program for the Population Pyramid Calculator Database (population-pyramid-calculator-signature).
Run: python3 demo-population-pyramid-calculator-signature.py
The calculator computes from the numbers given.
"""
# population-pyramid-calculator-signature record 1: What A Population Pyramid Calculator Is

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
    total_population = inp.get("total_population")
    youth_pct = inp.get("youth_pct")
    elderly_pct = inp.get("elderly_pct")
    if not _is_whole(total_population) or total_population < 1 or total_population > 10000000000:
        return {"error": "The total population must be a whole number from one to ten billion."}
    if not _is_num(youth_pct) or youth_pct < 0 or youth_pct > 100:
        return {"error": "The young share must be a number from zero to one hundred."}
    if not _is_num(elderly_pct) or elderly_pct < 0 or elderly_pct > 100:
        return {"error": "The elderly share must be a number from zero to one hundred."}
    if youth_pct + elderly_pct >= 100:
        return {"error": "The young share plus the elderly share must be under one hundred."}
    youth = _r5(total_population * youth_pct / 100)
    elderly = _r5(total_population * elderly_pct / 100)
    working = _r5(total_population - youth - elderly)
    dependency_ratio = _r5((youth + elderly) / working * 100)
    return {"total_population": int(total_population), "youth_pct": youth_pct, "elderly_pct": elderly_pct, "youth": youth, "elderly": elderly, "working": working, "dependency_ratio": dependency_ratio}
def _inputs_phrase(inp):
    return f"a people of {_fmt(inp.get('total_population'))} with a young share of {_fmt(inp.get('youth_pct'))} and an elderly share of {_fmt(inp.get('elderly_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The young people are {_fmt(inp.get('total_population'))} times {_fmt(inp.get('youth_pct'))} over one hundred, which is {_fmt(res['youth'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The young people is the total population times the young share over one hundred, which is {_fmt(res['youth'])}." , f"The elderly people is the total population times the elderly share over one hundred, which is {_fmt(res['elderly'])}." , f"The working people is the total population minus the young minus the elderly, which is {_fmt(res['working'])}." ]
def alt_line(inp, res):
    return f"Check the people the other way: the young plus the elderly plus the working people is {_fmt(_r5(res['youth'] + res['elderly'] + res['working']))}, which is the total population." 
def alt_agrees(inp, res):
    return abs(_r5(res["youth"] + res["elderly"] + res["working"]) - res["total_population"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"young people {_fmt(res['youth'])}", f"elderly people {_fmt(res['elderly'])}", f"working people {_fmt(res['working'])}", f"dependency {_fmt(res['dependency_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "total_population": rng.randrange(1, 10000000001),
        "youth_pct": rng.randrange(0, 10001) / 100.0,
        "elderly_pct": rng.randrange(0, 10001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["youth"] > 100000:
            over += 1
    return f'100 seeded population pyramid calculators: {over} with young people over one hundred thousand and {100 - over} at or under it.'

inputs = {'total_population': 1000000, 'youth_pct': 25, 'elderly_pct': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

