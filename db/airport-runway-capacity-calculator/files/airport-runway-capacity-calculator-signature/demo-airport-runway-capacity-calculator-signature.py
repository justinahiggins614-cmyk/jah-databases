"""Demo program for the Airport Runway Capacity Calculator Database (airport-runway-capacity-calculator-signature).
Run: python3 demo-airport-runway-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# airport-runway-capacity-calculator-signature record 1: What An Airport Runway Capacity Calculator Is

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
    ar = inp.get("arrivals")
    dp = inp.get("departures")
    oc = inp.get("occupancy")
    rw = inp.get("runways")
    if not _is_num(ar) or ar < 0 or ar > 200:
        return {"error": "The arrivals per hour must be a number from zero to two hundred."}
    if not _is_num(dp) or dp < 0 or dp > 200:
        return {"error": "The departures per hour must be a number from zero to two hundred."}
    if not _is_num(oc) or oc < 0 or oc > 300:
        return {"error": "The runway occupancy must be a number from zero to three hundred."}
    if not _is_num(rw) or rw < 0 or rw > 10:
        return {"error": "The runways must be a number from zero to ten."}
    if oc == 0:
        return {"arrivals": ar, "departures": dp, "occupancy": oc, "runways": rw,
                "movements": ar + dp, "capacity": 0, "utilization": 0}
    movements = ar + dp
    capacity = _r5(rw * 3600 / oc)
    utilization = _r5(movements / capacity * 100) if capacity > 0 else 0
    return {"arrivals": ar, "departures": dp, "occupancy": oc, "runways": rw,
            "movements": movements, "capacity": capacity, "utilization": utilization}
def _inputs_phrase(inp):
    return f"arrivals of {_fmt(inp.get('arrivals'))} per hour, departures of {_fmt(inp.get('departures'))} per hour, a runway occupancy of {_fmt(inp.get('occupancy'))}, and {_fmt(inp.get('runways'))} runways" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The movements are the arrivals plus the departures, which is {_fmt(res['movements'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The movements are the arrivals plus the departures, which is {_fmt(res['movements'])}." , f"The capacity is the runways times three thousand six hundred over the runway occupancy, which is {_fmt(res['capacity'])}." , f"The utilization is the movements over the capacity times one hundred, which is {_fmt(res['utilization'])}." ]
def alt_line(inp, res):
    return f"Check the capacity the other way: the runways times three thousand six hundred over the runway occupancy is {_fmt(_r5(inp.get('runways') * 3600 / inp.get('occupancy')))}, which is the capacity." 
def alt_agrees(inp, res):
    return inp["occupancy"] == 0 or abs(res["capacity"] - _r5(inp["runways"] * 3600 / inp["occupancy"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"movements {_fmt(res['movements'])}", f"capacity {_fmt(res['capacity'])}", f"utilization {_fmt(res['utilization'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'arrivals': 40, 'departures': 40, 'occupancy': 60, 'runways': 2}
    ref = calc_compute(tb)['movements']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'arrivals': rng.randrange(0, 201), 'departures': rng.randrange(0, 201), 'occupancy': round(rng.uniform(0, 300), 2), 'runways': rng.randrange(0, 11)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['movements'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a movements above the textbook set and {100 - over} give one at or below it.'

inputs = {'arrivals': 40, 'departures': 40, 'occupancy': 60, 'runways': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

