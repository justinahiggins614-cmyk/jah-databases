"""Demo program for the Greenhouse Gas Modeling Calculator Database (greenhouse-gas-modeling-calculator-signature).
Run: python3 demo-greenhouse-gas-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# greenhouse-gas-modeling-calculator-signature record 1: What A Greenhouse Gas Modeling Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    em = inp.get("emissions_mt")
    gwp = inp.get("gwp")
    yrs = inp.get("years")
    pop = inp.get("population_millions")
    if not _is_num(em) or em <= 0 or em > 100000:
        return {"error": "The emissions must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(gwp) or gwp <= 0 or gwp > 10000:
        return {"error": "The global warming potential must be a number greater than zero and no more than ten thousand."}
    if not _is_num(yrs) or yrs <= 0 or yrs > 100:
        return {"error": "The years must be a number greater than zero and no more than one hundred."}
    if not _is_num(pop) or pop <= 0 or pop > 10000:
        return {"error": "The population must be a number greater than zero and no more than ten thousand."}
    co2e = _r5(em * gwp)
    cum = _r5(co2e * yrs)
    pc = _r5(co2e / pop)
    cpc = _r5(cum / pop)
    return {"emissions_mt": em, "gwp": gwp, "years": yrs,
            "population_millions": pop, "co2_equivalent_mt": co2e,
            "cumulative_co2e_mt": cum, "per_capita_t": pc,
            "cumulative_per_capita_t": cpc}
def _inputs_phrase(inp):
    return f"emissions of {_fmt(inp.get('emissions_mt'))} megatonnes with a warming potential of {_fmt(inp.get('gwp'))}, over {_fmt(inp.get('years'))} years, shared by {_fmt(inp.get('population_millions'))} million people" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The carbon dioxide equivalent is {_fmt(inp.get('emissions_mt'))} times {_fmt(inp.get('gwp'))}, which is {_fmt(res['co2_equivalent_mt'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The carbon dioxide equivalent is {_fmt(inp.get('emissions_mt'))} times {_fmt(inp.get('gwp'))}, which is {_fmt(res['co2_equivalent_mt'])}." , f"The cumulative equivalent is {_fmt(res['co2_equivalent_mt'])} times {_fmt(inp.get('years'))}, which is {_fmt(res['cumulative_co2e_mt'])}." , f"The per capita share is {_fmt(res['co2_equivalent_mt'])} over {_fmt(inp.get('population_millions'))}, which is {_fmt(res['per_capita_t'])}." ]
def alt_line(inp, res):
    return f"Check the cumulative the other way: the cumulative equivalent over the years is {_fmt(_r5(res['cumulative_co2e_mt'] / res['years']))}, which is the carbon dioxide equivalent." 
def alt_agrees(inp, res):
    return abs(res["cumulative_co2e_mt"] / res["years"] - res["co2_equivalent_mt"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"carbon dioxide equivalent {_fmt(res['co2_equivalent_mt'])}", f"cumulative equivalent {_fmt(res['cumulative_co2e_mt'])}", f"per capita share {_fmt(res['per_capita_t'])}", f"cumulative per capita share {_fmt(res['cumulative_per_capita_t'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        em = rng.randrange(1, 10000001) / 100
        gwp = rng.randrange(1, 1000001) / 100
        if em * gwp > 10000:
            over += 1
    return f'100 seeded gases: {over} with an equivalent over ten thousand and {100 - over} at or under it.'

inputs = {'emissions_mt': 100, 'gwp': 28, 'years': 10, 'population_millions': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

