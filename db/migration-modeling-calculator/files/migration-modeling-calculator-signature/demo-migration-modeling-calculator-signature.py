"""Demo program for the Migration Modeling Calculator Database (migration-modeling-calculator-signature).
Run: python3 demo-migration-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# migration-modeling-calculator-signature record 1: What A Migration Modeling Calculator Is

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
    migration_rate_pct = inp.get("migration_rate_pct")
    years = inp.get("years")
    if not _is_whole(population) or population < 1 or population > 10000000000:
        return {"error": "The population must be a whole number from one to ten billion."}
    if not _is_num(migration_rate_pct) or migration_rate_pct < -10 or migration_rate_pct > 10:
        return {"error": "The migration rate must be a number from minus ten to ten."}
    if not _is_whole(years) or years < 1 or years > 100:
        return {"error": "The years must be a whole number from one to one hundred."}
    migrants_per_year = _r5(population * migration_rate_pct / 100)
    total_migrants = _r5(migrants_per_year * years)
    future_population = _r5(population + total_migrants)
    migration_share_pct = _r5(total_migrants / population * 100)
    return {"population": int(population), "migration_rate_pct": migration_rate_pct, "years": int(years), "migrants_per_year": migrants_per_year, "total_migrants": total_migrants, "future_population": future_population, "migration_share_pct": migration_share_pct}
def _inputs_phrase(inp):
    return f"a population of {_fmt(inp.get('population'))} with a migration rate of {_fmt(inp.get('migration_rate_pct'))} a year for {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The migrants per year are {_fmt(inp.get('population'))} times {_fmt(inp.get('migration_rate_pct'))} over one hundred, which is {_fmt(res['migrants_per_year'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The migrants per year is the population times the migration rate over one hundred, which is {_fmt(res['migrants_per_year'])}." , f"The total migrants is the migrants per year times the years, which is {_fmt(res['total_migrants'])}." , f"The future population is the population plus the total migrants, which is {_fmt(res['future_population'])}." ]
def alt_line(inp, res):
    return f"Check the migrants the other way: the migrants per year times the years is {_fmt(_r5(res['migrants_per_year'] * res['years']))}, which is the total migrants." 
def alt_agrees(inp, res):
    return abs(_r5(res["migrants_per_year"] * res["years"]) - res["total_migrants"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"migrants per year {_fmt(res['migrants_per_year'])}", f"total migrants {_fmt(res['total_migrants'])}", f"future population {_fmt(res['future_population'])}", f"migration share {_fmt(res['migration_share_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "population": rng.randrange(1, 10000000001),
        "migration_rate_pct": rng.randrange(-1000, 1001) / 100.0,
        "years": rng.randrange(1, 101),
        }
        res = calc_compute(inp)
        if "error" not in res and res["migrants_per_year"] > 10000:
            over += 1
    return f'100 seeded migration modeling calculators: {over} with migrants per year over ten thousand and {100 - over} at or under it.'

inputs = {'population': 5000000, 'migration_rate_pct': 0.8, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

