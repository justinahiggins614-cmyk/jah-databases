"""Demo program for the Coastal Erosion Calculator Database (coastal-erosion-calculator-signature).
Run: python3 demo-coastal-erosion-calculator-signature.py
The calculator computes from the numbers given.
"""
# coastal-erosion-calculator-signature record 1: What A Coastal Erosion Calculator Is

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
    rate = inp.get("erosion_rate_m_yr")
    yrs = inp.get("years")
    coast = inp.get("coastline_km")
    if not _is_num(rate) or rate <= 0 or rate > 100:
        return {"error": "The erosion rate must be a number greater than zero and no more than one hundred."}
    if not _is_num(yrs) or yrs <= 0 or yrs > 1000:
        return {"error": "The years must be a number greater than zero and no more than one thousand."}
    if not _is_num(coast) or coast <= 0 or coast > 100000:
        return {"error": "The coastline must be a number greater than zero and no more than one hundred thousand."}
    retreat = _r5(rate * yrs)
    area = _r5(retreat * coast / 1000)
    annual = _r5(area / yrs)
    coast_m = _r5(coast * 1000)
    return {"erosion_rate_m_yr": rate, "years": yrs,
            "coastline_km": coast, "retreat_m": retreat,
            "area_lost_km2": area, "annual_loss_km2": annual,
            "coastline_m": coast_m}
def _inputs_phrase(inp):
    return f"a shore losing {_fmt(inp.get('erosion_rate_m_yr'))} metres a year for {_fmt(inp.get('years'))} years along {_fmt(inp.get('coastline_km'))} kilometres of coast" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The retreat is {_fmt(inp.get('erosion_rate_m_yr'))} times {_fmt(inp.get('years'))}, which is {_fmt(res['retreat_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The retreat is {_fmt(inp.get('erosion_rate_m_yr'))} times {_fmt(inp.get('years'))}, which is {_fmt(res['retreat_m'])}." , f"The area lost is {_fmt(res['retreat_m'])} times {_fmt(inp.get('coastline_km'))} over one thousand, which is {_fmt(res['area_lost_km2'])}." , f"The annual loss is {_fmt(res['area_lost_km2'])} over {_fmt(inp.get('years'))}, which is {_fmt(res['annual_loss_km2'])}." ]
def alt_line(inp, res):
    return f"Check the area the other way: the area lost over the retreat is {_fmt(_r5(res['area_lost_km2'] / res['retreat_m']))}, near the coastline over one thousand." 
def alt_agrees(inp, res):
    return abs(res["area_lost_km2"] / res["retreat_m"] - res["coastline_km"] / 1000) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"retreat {_fmt(res['retreat_m'])}", f"area lost {_fmt(res['area_lost_km2'])}", f"annual loss {_fmt(res['annual_loss_km2'])}", f"coastline in metres {_fmt(res['coastline_m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rate = rng.randrange(1, 10001) / 100
        yrs = rng.randrange(1, 100001) / 100
        if rate * yrs > 100:
            over += 1
    return f'100 seeded shores: {over} retreating over one hundred metres and {100 - over} at or under it.'

inputs = {'erosion_rate_m_yr': 2, 'years': 50, 'coastline_km': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

