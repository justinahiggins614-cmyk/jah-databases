"""Demo program for the Urban Population Calculator Database (urban-population-calculator-signature).
Run: python3 demo-urban-population-calculator-signature.py
The calculator computes from the numbers given.
"""
# urban-population-calculator-signature record 1: What A Urban Population Calculator Is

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
    city_population = inp.get("city_population")
    urban_pct = inp.get("urban_pct")
    density_per_km2 = inp.get("density_per_km2")
    if not _is_whole(city_population) or city_population < 1 or city_population > 10000000000:
        return {"error": "The city population must be a whole number from one to ten billion."}
    if not _is_num(urban_pct) or urban_pct < 0 or urban_pct > 100:
        return {"error": "The urban share must be a number from zero to one hundred."}
    if not _is_num(density_per_km2) or density_per_km2 < 1 or density_per_km2 > 100000:
        return {"error": "The density must be a number from one to one hundred thousand."}
    urban_population = _r5(city_population * urban_pct / 100)
    rural_population = _r5(city_population - urban_population)
    urban_area_km2 = _r5(urban_population / density_per_km2)
    rural_area_km2 = _r5(rural_population / density_per_km2)
    return {"city_population": int(city_population), "urban_pct": urban_pct, "density_per_km2": density_per_km2, "urban_population": urban_population, "rural_population": rural_population, "urban_area_km2": urban_area_km2, "rural_area_km2": rural_area_km2}
def _inputs_phrase(inp):
    return f"a city of {_fmt(inp.get('city_population'))} people with an urban share of {_fmt(inp.get('urban_pct'))} and a density of {_fmt(inp.get('density_per_km2'))} people per square kilometre" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The urban people are {_fmt(inp.get('city_population'))} times {_fmt(inp.get('urban_pct'))} over one hundred, which is {_fmt(res['urban_population'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The urban people is the city population times the urban share over one hundred, which is {_fmt(res['urban_population'])}." , f"The rural people is the city population minus the urban people, which is {_fmt(res['rural_population'])}." , f"The urban area is the urban people over the density, which is {_fmt(res['urban_area_km2'])}." ]
def alt_line(inp, res):
    return f"Check the people the other way: the urban people plus the rural people is {_fmt(_r5(res['urban_population'] + res['rural_population']))}, which is the city population." 
def alt_agrees(inp, res):
    return abs(_r5(res["urban_population"] + res["rural_population"]) - res["city_population"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"urban people {_fmt(res['urban_population'])}", f"rural people {_fmt(res['rural_population'])}", f"urban area {_fmt(res['urban_area_km2'])}", f"rural area {_fmt(res['rural_area_km2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "city_population": rng.randrange(1, 10000000001),
        "urban_pct": rng.randrange(0, 10001) / 100.0,
        "density_per_km2": rng.randrange(100, 10000001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["urban_population"] > 1000000:
            over += 1
    return f'100 seeded urban population calculators: {over} with urban people over one million and {100 - over} at or under it.'

inputs = {'city_population': 2000000, 'urban_pct': 40, 'density_per_km2': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

