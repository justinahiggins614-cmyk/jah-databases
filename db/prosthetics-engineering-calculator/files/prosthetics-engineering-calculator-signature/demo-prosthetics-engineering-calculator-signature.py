"""Demo program for the Prosthetics Engineering Calculator Database (prosthetics-engineering-calculator-signature).
Run: python3 demo-prosthetics-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# prosthetics-engineering-calculator-signature record 1: What A Prosthetics Engineering Calculator Is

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
    w = inp.get("weight_kg")
    l = inp.get("limb_length_cm")
    s = inp.get("steps_per_day")
    if not _is_num(w) or w <= 0 or w > 500:
        return {"error": "The weight must be a number greater than zero and no more than five hundred."}
    if not _is_num(l) or l <= 0 or l > 200:
        return {"error": "The limb length must be a number greater than zero and no more than two hundred."}
    if not _is_whole(s) or s < 0 or s > 100000:
        return {"error": "The steps per day must be a whole number from zero to one hundred thousand."}
    load = _r5(w * 9.81)
    mom = _r5(load * l / 100)
    daily = _r5(load * s)
    per_cm = _r5(load / l)
    return {"weight_kg": w, "limb_length_cm": l,
            "steps_per_day": int(s), "load_n": load,
            "moment_nm": mom, "daily_load_n": daily,
            "load_per_cm": per_cm}
def _inputs_phrase(inp):
    return f"a prosthetic limb for {_fmt(inp.get('weight_kg'))} kilograms, {_fmt(inp.get('limb_length_cm'))} centimetres long, walking {_fmt(inp.get('steps_per_day'))} steps a day" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The load is {_fmt(inp.get('weight_kg'))} times nine point eight one, which is {_fmt(res['load_n'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The load is {_fmt(inp.get('weight_kg'))} times nine point eight one, which is {_fmt(res['load_n'])}." , f"The moment is {_fmt(res['load_n'])} times {_fmt(inp.get('limb_length_cm'))} over one hundred, which is {_fmt(res['moment_nm'])}." , f"The daily load is {_fmt(res['load_n'])} times {_fmt(inp.get('steps_per_day'))}, which is {_fmt(res['daily_load_n'])}." ]
def alt_line(inp, res):
    return f"Check the moment the other way: the moment times one hundred over the limb length is {_fmt(_r5(res['moment_nm'] * 100 / res['limb_length_cm']))}, near the load." 
def alt_agrees(inp, res):
    return abs(res["moment_nm"] - res["load_n"] * res["limb_length_cm"] / 100) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"load {_fmt(res['load_n'])}", f"moment {_fmt(res['moment_nm'])}", f"daily load {_fmt(res['daily_load_n'])}", f"load per centimetre {_fmt(res['load_per_cm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(1, 50001) / 100
        if w * 9.81 > 700:
            over += 1
    return f'100 seeded limbs: {over} with a load over seven hundred and {100 - over} at or under it.'

inputs = {'weight_kg': 70, 'limb_length_cm': 50, 'steps_per_day': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

