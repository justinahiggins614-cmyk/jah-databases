"""Demo program for the Mortality Rate Calculator Database (mortality-rate-calculator-signature).
Run: python3 demo-mortality-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# mortality-rate-calculator-signature record 1: What A Mortality Rate Calculator Is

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
    deaths = inp.get("deaths")
    if not _is_whole(deaths) or deaths < 0 or deaths > 1000000:
        return {"error": "The deaths must be a whole number from zero to one million."}
    population = inp.get("population")
    if not _is_whole(population) or population < 1 or population > 100000000:
        return {"error": "The population must be a whole number from one to one hundred million."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 100:
        return {"error": "The years must be a whole number from one to one hundred."}
    crude_rate_per_thousand = _r5(deaths / population * 1000)
    annual_rate = _r5(crude_rate_per_thousand / years)
    deaths_per_year = _r5(deaths / years)
    population_per_death = _r5(population / deaths) if deaths != 0 else 0.0
    return {"deaths": int(deaths), "population": int(population), "years": int(years), "crude_rate_per_thousand": crude_rate_per_thousand, "annual_rate": annual_rate, "deaths_per_year": deaths_per_year, "population_per_death": population_per_death}
def _inputs_phrase(inp):
    return f"a mortality count of {_fmt(inp.get('deaths'))} deaths in a population of {_fmt(inp.get('population'))} over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The crude rate per thousand is {_fmt(inp.get('deaths'))} over {_fmt(inp.get('population'))} times one thousand, which is {_fmt(res['crude_rate_per_thousand'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The crude rate per thousand is {_fmt(inp.get('deaths'))} over {_fmt(inp.get('population'))} times one thousand, which is {_fmt(res['crude_rate_per_thousand'])}." , f"The annual rate is {_fmt(res['crude_rate_per_thousand'])} over {_fmt(inp.get('years'))}, which is {_fmt(res['annual_rate'])}." , f"The deaths per year are {_fmt(inp.get('deaths'))} over {_fmt(inp.get('years'))}, which is {_fmt(res['deaths_per_year'])}." ]
def alt_line(inp, res):
    return f"Check the crude rate the other way: the annual rate times the years is {_fmt(_r5(res['annual_rate'] * inp['years']))}, which is the crude rate per thousand." 
def alt_agrees(inp, res):
    return abs(res["crude_rate_per_thousand"] - _r5(res["annual_rate"] * inp["years"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"crude rate per thousand {_fmt(res['crude_rate_per_thousand'])}", f"annual rate {_fmt(res['annual_rate'])}", f"deaths per year {_fmt(res['deaths_per_year'])}", f"population per death {_fmt(res['population_per_death'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'deaths': 500, 'population': 100000, 'years': 10}
        inp2['deaths'] = rng.randrange(0, 1000000 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['crude_rate_per_thousand'] > 5.0:
            over += 1
    return f'100 seeded mortality rate calculators: {over} above the textbook crude rate per thousand and {100 - over} at or under it.'

inputs = {'deaths': 500, 'population': 100000, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

