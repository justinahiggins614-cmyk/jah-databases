"""Demo program for the Environmental Contaminant Transport Calculator Database (environmental-contaminant-transport-calculator-signature).
Run: python3 demo-environmental-contaminant-transport-calculator-signature.py
The calculator computes from the numbers given.
"""
# environmental-contaminant-transport-calculator-signature record 1: What An Environmental Contaminant Transport Calculator Is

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
    velocity_m_day = inp.get("velocity_m_day")
    distance_m = inp.get("distance_m")
    retardation = inp.get("retardation")
    decay_per_day = inp.get("decay_per_day")
    if not _is_num(velocity_m_day) or velocity_m_day <= 0 or velocity_m_day > 100:
        return {"error": "The velocity must be a number greater than zero and no more than one hundred."}
    if not _is_num(distance_m) or distance_m <= 0 or distance_m > 100000:
        return {"error": "The distance must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(retardation) or retardation <= 0 or retardation > 100:
        return {"error": "The retardation factor must be a number greater than zero and no more than one hundred."}
    if not _is_num(decay_per_day) or decay_per_day <= 0 or decay_per_day > 1:
        return {"error": "The decay must be a number greater than zero and no more than one."}
    travel_time_days = _r5(distance_m / velocity_m_day)
    retarded_time_days = _r5(travel_time_days * retardation)
    remaining_fraction = _r5(math.exp(-decay_per_day * retarded_time_days))
    half_life_days = _r5(math.log(2) / decay_per_day)
    return {"velocity_m_day": velocity_m_day, "distance_m": distance_m, "retardation": retardation, "decay_per_day": decay_per_day, "travel_time_days": travel_time_days, "retarded_time_days": retarded_time_days, "remaining_fraction": remaining_fraction, "half_life_days": half_life_days}
def _inputs_phrase(inp):
    return f"a environmental contaminant transport with {_fmt(inp.get('velocity_m_day'))} metres per day, {_fmt(inp.get('distance_m'))} metres, {_fmt(inp.get('retardation'))} factor and {_fmt(inp.get('decay_per_day'))} per day" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The travel time is the distance over the velocity, which is {_fmt(res['travel_time_days'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The travel time is the distance over the velocity, which is {_fmt(res['travel_time_days'])}" , f"The retarded time is the travel time times the retardation factor, which is {_fmt(res['retarded_time_days'])}" , f"The remaining fraction is the exponential of minus the decay times the retarded time, which is {_fmt(res['remaining_fraction'])}" ]
def alt_line(inp, res):
    return f"Check the retarded time the other way: the travel time times the retardation factor is {_fmt(_r5(res['travel_time_days'] * res['retardation']))}, which is the retarded time." 
def alt_agrees(inp, res):
    return abs(res["retarded_time_days"] - res["travel_time_days"] * res["retardation"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"travel time {_fmt(res['travel_time_days'])}", f"retarded time {_fmt(res['retarded_time_days'])}", f"remaining fraction {_fmt(res['remaining_fraction'])}", f"half-life {_fmt(res['half_life_days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['velocity_m_day'] = rng.randrange(int(0.001 * 100), int(100 * 100) + 1) / 100.0
        d['distance_m'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['retardation'] = rng.randrange(int(1 * 100), int(100 * 100) + 1) / 100.0
        d['decay_per_day'] = rng.randrange(int(0.001 * 100), int(1 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['travel_time_days'] > 200.0:
            over += 1
    return f'100 seeded environmental contaminant transport: {over} with travel time over {_fmt(200.0)} and {100 - over} at or under it.'

inputs = {'velocity_m_day': 0.5, 'distance_m': 100, 'retardation': 2, 'decay_per_day': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

