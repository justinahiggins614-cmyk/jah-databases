"""Demo program for the Carbon Sequestration Calculator Database (carbon-sequestration-calculator-signature).
Run: python3 demo-carbon-sequestration-calculator-signature.py
The calculator computes from the numbers given.
"""
# carbon-sequestration-calculator-signature record 1: What A Carbon Sequestration Calculator Is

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
    bio = inp.get("biomass_tonnes")
    area = inp.get("area_ha")
    yrs = inp.get("years")
    if not _is_num(bio) or bio < 0 or bio > 1000000:
        return {"error": "The biomass must be a number from zero to one million."}
    if not _is_num(area) or area < 1 or area > 100000:
        return {"error": "The area must be a number from one to one hundred thousand."}
    if not _is_num(yrs) or yrs < 1 or yrs > 100:
        return {"error": "The years must be a number from one to one hundred."}
    carb = _r5(bio * 0.5)
    co2 = _r5(carb * 44 / 12)
    ann = _r5(co2 / yrs)
    pha = _r5(co2 / area)
    return {"biomass_tonnes": bio, "area_ha": area, "years": yrs,
            "carbon_tonnes": carb, "co2_tonnes": co2, "annual_co2": ann, "co2_per_ha": pha}
def _inputs_phrase(inp):
    return f"a site with {_fmt(inp.get('biomass_tonnes'))} tonnes of biomass over {_fmt(inp.get('area_ha'))} hectares across {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The carbon dioxide is the carbon times forty-four over twelve, which is {_fmt(res['co2_tonnes'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The carbon is the biomass {_fmt(inp.get('biomass_tonnes'))} times one half, which is {_fmt(res['carbon_tonnes'])}." , f"The carbon dioxide is the carbon {_fmt(res['carbon_tonnes'])} times forty-four over twelve, which is {_fmt(res['co2_tonnes'])}." , f"The annual dioxide is the carbon dioxide {_fmt(res['co2_tonnes'])} over the years {_fmt(inp.get('years'))}, which is {_fmt(res['annual_co2'])}. The dioxide per hectare is {_fmt(res['co2_per_ha'])}." ]
def alt_line(inp, res):
    return f"Check the carbon the other way: the carbon dioxide times twelve over forty-four is {_fmt(_r5(res['co2_tonnes'] * 12 / 44))}, which is the carbon." 
def alt_agrees(inp, res):
    return abs(res["carbon_tonnes"] - _r5(res["co2_tonnes"] * 12 / 44)) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"carbon {_fmt(res['carbon_tonnes'])}", f"carbon dioxide {_fmt(res['co2_tonnes'])}", f"annual dioxide {_fmt(res['annual_co2'])}", f"dioxide per hectare {_fmt(res['co2_per_ha'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        bio = rng.randrange(0, 100000001) / 100
        area = rng.randrange(100, 10000001) / 100
        yrs = rng.randrange(100, 10001) / 100
        if _r5(_r5(bio * 0.5) * 44 / 12) > 1000:
            over += 1
    return f'100 seeded sites: {over} with a dioxide store over one thousand tonnes and {100 - over} at or under it.'

inputs = {'biomass_tonnes': 1000, 'area_ha': 10, 'years': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

