"""Demo program for the Collision Probability Calculator Database (collision-probability-calculator-signature).
Run: python3 demo-collision-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# collision-probability-calculator-signature record 1: What A Collision Probability Calculator Is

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
    miss_distance_m = inp.get("miss_distance_m")
    sigma_m = inp.get("sigma_m")
    encounters = inp.get("encounters")
    safe_factor = inp.get("safe_factor")
    if not _is_num(miss_distance_m) or miss_distance_m < 0 or miss_distance_m > 100000:
        return {"error": "The miss distance must be a number from zero to one hundred thousand."}
    if not _is_num(sigma_m) or sigma_m < 1 or sigma_m > 10000:
        return {"error": "The position spread must be a number from one to ten thousand."}
    if not _is_whole(encounters) or encounters < 1 or encounters > 100000:
        return {"error": "The encounters must be a whole number from one to one hundred thousand."}
    if not _is_num(safe_factor) or safe_factor < 1 or safe_factor > 10:
        return {"error": "The safe factor must be a number from one to ten."}
    collision_probability = _r5(math.exp(-miss_distance_m * miss_distance_m / (2 * sigma_m * sigma_m)))
    probability_pct = _r5(collision_probability * 100)
    expected_collisions = _r5(collision_probability * encounters)
    safe_distance_m = _r5(safe_factor * sigma_m)
    return {"miss_distance_m": miss_distance_m, "sigma_m": sigma_m, "encounters": int(encounters), "safe_factor": safe_factor, "collision_probability": collision_probability, "probability_pct": probability_pct, "expected_collisions": expected_collisions, "safe_distance_m": safe_distance_m}
def _inputs_phrase(inp):
    return f"a collision probability calculator with miss distance {_fmt(inp.get('miss_distance_m'))} metres, position spread {_fmt(inp.get('sigma_m'))} metres, encounters {_fmt(inp.get('encounters'))} and safe factor {_fmt(inp.get('safe_factor'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From miss distance {_fmt(inp.get('miss_distance_m'))} metres, position spread {_fmt(inp.get('sigma_m'))} metres, encounters {_fmt(inp.get('encounters'))} and safe factor {_fmt(inp.get('safe_factor'))}, the collision probability is {_fmt(res['collision_probability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Collision probability is the exponential of minus the miss distance squared over twice the spread squared, which is {_fmt(res['collision_probability'])}." , f"Collision probability in percent is the collision probability times one hundred, which is {_fmt(res['probability_pct'])} percent." , f"Expected collisions is the collision probability times the encounters, which is {_fmt(res['expected_collisions'])} collisions." ]
def alt_line(inp, res):
    return f"Check the collision probability the other way: the exponential of minus the miss distance squared over twice the spread squared, which is {_fmt(math.exp(-res['miss_distance_m'] * res['miss_distance_m'] / (2 * res['sigma_m'] * res['sigma_m'])))}." 
def alt_agrees(inp, res):
    return abs(res["collision_probability"] - (math.exp(-res['miss_distance_m'] * res['miss_distance_m'] / (2 * res['sigma_m'] * res['sigma_m'])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"collision probability {_fmt(res['collision_probability'])}", f"collision probability in percent {_fmt(res['probability_pct'])}", f"expected collisions {_fmt(res['expected_collisions'])}", f"safe distance {_fmt(res['safe_distance_m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(0, 100001) / 1
        if s > 100:
            over += 1
    return f'100 seeded collision probability calculators: {over} above 100 and {100 - over} at or under it.'

inputs = {'miss_distance_m': 100, 'sigma_m': 50, 'encounters': 1000, 'safe_factor': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

