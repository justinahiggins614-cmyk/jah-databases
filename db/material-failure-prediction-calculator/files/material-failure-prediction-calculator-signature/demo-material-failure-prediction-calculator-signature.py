"""Demo program for the Material Failure Prediction Calculator Database (material-failure-prediction-calculator-signature).
Run: python3 demo-material-failure-prediction-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-failure-prediction-calculator-signature record 1: What A Material Failure Prediction Calculator Is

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
    load_kn = inp.get("load_kn")
    if not _is_whole(load_kn) or load_kn < 1 or load_kn > 10000:
        return {"error": "The load must be a whole number from one to ten thousand."}
    strength_kn = inp.get("strength_kn")
    if not _is_whole(strength_kn) or strength_kn < 1 or strength_kn > 10000:
        return {"error": "The strength must be a whole number from one to ten thousand."}
    safety = inp.get("safety")
    if not _is_num(safety) or safety < 1 or safety > 10:
        return {"error": "The safety factor must be a number from one to ten."}
    age_years = inp.get("age_years")
    if not _is_whole(age_years) or age_years < 1 or age_years > 100:
        return {"error": "The age must be a whole number from one to one hundred."}
    utilization = _r5(load_kn / strength_kn)
    allowable = _r5(strength_kn / safety)
    margin = _r5(allowable - load_kn)
    failure_prob = _r5(utilization ** age_years)
    return {"load_kn": int(load_kn), "strength_kn": int(strength_kn), "safety": safety, "age_years": int(age_years), "utilization": utilization, "allowable": allowable, "margin": margin, "failure_prob": failure_prob}
def _inputs_phrase(inp):
    return f"a material failure prediction calculator with load {_fmt(inp.get('load_kn'))} kilonewtons, strength {_fmt(inp.get('strength_kn'))} kilonewtons, safety factor {_fmt(inp.get('safety'))} factor and age {_fmt(inp.get('age_years'))} years"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The utilization is the load over the strength, which is {_fmt(res['utilization'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The utilization is the load over the strength, which is {_fmt(res['utilization'])}.", f"The allowable load is the strength over the safety factor, which is {_fmt(res['allowable'])}.", f"The margin is the allowable load minus the load, which is {_fmt(res['margin'])}."]
def alt_line(inp, res):
    return f"Check the margin the other way: the allowable load minus the load, which is {_fmt(_r5(res['allowable'] - res['load_kn']))}."
def alt_agrees(inp, res):
    return abs(res['margin'] - (_r5(res['allowable'] - res['load_kn']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"utilization {_fmt(res['utilization'])}", f"allowable load {_fmt(res['allowable'])}", f"margin {_fmt(res['margin'])}", f"failure probability {_fmt(res['failure_prob'])}"]
def seeded_hundred():
    rng = random.Random(1389)
    over = 0
    for _ in range(100):
        load_kn = rng.randrange(1, 10001)
        strength_kn = rng.randrange(1, 10001)
        safety = rng.randrange(100, 1001) / 100
        age_years = rng.randrange(1, 101)
        s = calc_compute({'load_kn': load_kn, 'strength_kn': strength_kn, 'safety': safety, 'age_years': age_years})
        if s['utilization'] > 0.25:
            over += 1
    return f'100 seeded material failure prediction calculators: {over} with utilization over one quarter and {100 - over} at or under it.'

inputs = {'load_kn': 500, 'strength_kn': 1000, 'safety': 2, 'age_years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

