"""Demo program for the Hospital Capacity Calculator Database (hospital-capacity-calculator-signature).
Run: python3 demo-hospital-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# hospital-capacity-calculator-signature record 1: What A Hospital Capacity Calculator Is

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
    beds = inp.get("beds")
    occ = inp.get("occupancy_pct")
    stay = inp.get("avg_stay_days")
    if not _is_whole(beds) or beds < 1 or beds > 10000:
        return {"error": "The beds must be a whole number from one to ten thousand."}
    if not _is_num(occ) or occ < 0 or occ > 100:
        return {"error": "The occupancy must be a number from zero to one hundred."}
    if not _is_num(stay) or stay <= 0 or stay > 365:
        return {"error": "The average stay must be a number greater than zero and no more than three hundred and sixty-five."}
    occ_beds = _r5(beds * occ / 100)
    avail = _r5(beds - occ_beds)
    adm = _r5(occ_beds / stay)
    annual = _r5(adm * 365)
    return {"beds": int(beds), "occupancy_pct": occ,
            "avg_stay_days": stay, "occupied_beds": occ_beds,
            "available_beds": avail, "admissions_per_day": adm,
            "annual_admissions": annual}
def _inputs_phrase(inp):
    return f"a hospital with {_fmt(inp.get('beds'))} beds at {_fmt(inp.get('occupancy_pct'))} percent occupancy, stays of {_fmt(inp.get('avg_stay_days'))} days" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The occupied beds are {_fmt(inp.get('beds'))} times {_fmt(inp.get('occupancy_pct'))} over one hundred, which is {_fmt(res['occupied_beds'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The occupied beds are {_fmt(inp.get('beds'))} times {_fmt(inp.get('occupancy_pct'))} over one hundred, which is {_fmt(res['occupied_beds'])}." , f"The available beds are {_fmt(inp.get('beds'))} minus {_fmt(res['occupied_beds'])}, which is {_fmt(res['available_beds'])}." , f"The admissions per day are {_fmt(res['occupied_beds'])} over {_fmt(inp.get('avg_stay_days'))}, which is {_fmt(res['admissions_per_day'])}." ]
def alt_line(inp, res):
    return f"Check the beds the other way: the occupied beds plus the available beds is {_fmt(_r5(res['occupied_beds'] + res['available_beds']))}, which is the beds." 
def alt_agrees(inp, res):
    return res["occupied_beds"] + res["available_beds"] == res["beds"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"occupied beds {_fmt(res['occupied_beds'])}", f"available beds {_fmt(res['available_beds'])}", f"admissions per day {_fmt(res['admissions_per_day'])}", f"annual admissions {_fmt(res['annual_admissions'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        beds = rng.randrange(1, 10001)
        occ = rng.randrange(0, 10001) / 100
        if beds * occ / 100 > 100:
            over += 1
    return f'100 seeded hospitals: {over} with more than one hundred occupied beds and {100 - over} at or under it.'

inputs = {'beds': 200, 'occupancy_pct': 40, 'avg_stay_days': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

