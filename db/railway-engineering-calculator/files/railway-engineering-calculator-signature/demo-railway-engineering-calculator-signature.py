"""Demo program for the Railway Engineering Calculator Database (railway-engineering-calculator-signature).
Run: python3 demo-railway-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# railway-engineering-calculator-signature record 1: What A Railway Engineering Calculator Is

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
    leng = inp.get("length_km")
    trains = inp.get("trains_per_day")
    axle = inp.get("axle_load")
    if not _is_num(leng) or leng < 1 or leng > 500:
        return {"error": "The length must be a number from one to five hundred."}
    if not _is_whole(trains) or trains < 1 or trains > 200:
        return {"error": "The trains per day must be a whole number from one to two hundred."}
    if not _is_num(axle) or axle < 5 or axle > 40:
        return {"error": "The axle load must be a number from five to forty."}
    daily = _r5(trains * axle * 8)
    annual = _r5(daily * 365 / 1000000)
    wear = _r5(annual * 100 / leng)
    per_km = _r5(trains / leng)
    return {"length_km": leng, "trains_per_day": trains, "axle_load": axle,
            "daily_tonnage": daily, "annual_tonnage": annual,
            "wear_index": wear, "trains_per_km": per_km}
def _inputs_phrase(inp):
    return f"a line {_fmt(inp.get('length_km'))} kilometres long with {_fmt(inp.get('trains_per_day'))} trains a day and an axle load of {_fmt(inp.get('axle_load'))} tonnes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The daily tonnage is {_fmt(inp.get('trains_per_day'))} times {_fmt(inp.get('axle_load'))} times eight, which is {_fmt(res['daily_tonnage'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The daily tonnage is {_fmt(inp.get('trains_per_day'))} times {_fmt(inp.get('axle_load'))} times eight, which is {_fmt(res['daily_tonnage'])}." , f"The annual tonnage is {_fmt(res['daily_tonnage'])} times three hundred and sixty-five over a million, which is {_fmt(res['annual_tonnage'])}." , f"The wear index is {_fmt(res['annual_tonnage'])} times one hundred over {_fmt(inp.get('length_km'))}, which is {_fmt(res['wear_index'])}." ]
def alt_line(inp, res):
    return f"Check the annual tonnage the other way: the wear index times the length over one hundred is {_fmt(_r5(res['wear_index'] * res['length_km'] / 100))}, which is close to the annual tonnage." 
def alt_agrees(inp, res):
    return abs(res["annual_tonnage"] - res["wear_index"] * res["length_km"] / 100) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"daily tonnage {_fmt(res['daily_tonnage'])}", f"annual tonnage {_fmt(res['annual_tonnage'])}", f"wear index {_fmt(res['wear_index'])}", f"trains per kilometre {_fmt(res['trains_per_km'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"length_km": rng.randrange(100, 50001) / 100, "trains_per_day": rng.randrange(1, 201), "axle_load": rng.randrange(500, 4001) / 100}
        res = calc_compute(inp)
        if res["annual_tonnage"] > 10:
            over += 1
    return f'100 seeded railway engineering calculators: {over} over ten million tonnes a year and {100 - over} at or under ten million tonnes a year.'

inputs = {'length_km': 100, 'trains_per_day': 40, 'axle_load': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

