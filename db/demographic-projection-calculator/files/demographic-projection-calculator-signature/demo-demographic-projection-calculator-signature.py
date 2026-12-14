"""Demo program for the Demographic Projection Calculator Database (demographic-projection-calculator-signature).
Run: python3 demo-demographic-projection-calculator-signature.py
The calculator computes from the numbers given.
"""
# demographic-projection-calculator-signature record 1: What A Demographic Projection Calculator Is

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
    growth_rate_pct = inp.get("growth_rate_pct")
    years = inp.get("years")
    if not _is_whole(population) or population < 1 or population > 10000000000:
        return {"error": "The population must be a whole number from one to ten billion."}
    if not _is_num(growth_rate_pct) or growth_rate_pct < 0.01 or growth_rate_pct > 20:
        return {"error": "The growth rate must be a number greater than zero and no more than twenty."}
    if not _is_whole(years) or years < 1 or years > 100:
        return {"error": "The years must be a whole number from one to one hundred."}
    future_population = _r5(population * (1 + growth_rate_pct / 100) ** years)
    increase = _r5(future_population - population)
    yearly_increase = _r5(population * growth_rate_pct / 100)
    doubling_years = _r5(70 / growth_rate_pct)
    return {"population": int(population), "growth_rate_pct": growth_rate_pct, "years": int(years), "future_population": future_population, "increase": increase, "yearly_increase": yearly_increase, "doubling_years": doubling_years}
def _inputs_phrase(inp):
    return f"a population of {_fmt(inp.get('population'))} growing at {_fmt(inp.get('growth_rate_pct'))} a year for {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The future population is {_fmt(inp.get('population'))} times one plus {_fmt(inp.get('growth_rate_pct'))} over one hundred, to the power of {_fmt(inp.get('years'))}, which is {_fmt(res['future_population'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The future population is the population times one plus the growth rate over one hundred, to the power of the years, which is {_fmt(res['future_population'])}." , f"The increase is the future population minus the population, which is {_fmt(res['increase'])}." , f"The yearly increase is the population times the growth rate over one hundred, which is {_fmt(res['yearly_increase'])}." ]
def alt_line(inp, res):
    return f"Check the increase the other way: the future population minus the population is {_fmt(_r5(res['future_population'] - res['population']))}, which is the increase." 
def alt_agrees(inp, res):
    return abs(_r5(res["future_population"] - res["population"]) - res["increase"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"future population {_fmt(res['future_population'])}", f"increase {_fmt(res['increase'])}", f"yearly increase {_fmt(res['yearly_increase'])}", f"doubling years {_fmt(res['doubling_years'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "population": rng.randrange(1, 10000000001),
        "growth_rate_pct": rng.randrange(1, 2001) / 100.0,
        "years": rng.randrange(1, 101),
        }
        res = calc_compute(inp)
        if "error" not in res and res["future_population"] > 1000000:
            over += 1
    return f'100 seeded demographic projection calculators: {over} with a future population over one million and {100 - over} at or under it.'

inputs = {'population': 1000000, 'growth_rate_pct': 2, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

