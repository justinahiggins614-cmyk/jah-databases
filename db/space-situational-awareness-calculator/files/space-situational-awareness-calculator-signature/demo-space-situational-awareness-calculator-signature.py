"""Demo program for the Space Situational Awareness Calculator Database (space-situational-awareness-calculator-signature).
Run: python3 demo-space-situational-awareness-calculator-signature.py
The calculator computes from the numbers given.
"""
# space-situational-awareness-calculator-signature record 1: What A Space Situational Awareness Calculator Is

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
    h = inp.get("altitude")
    inc = inp.get("inclination")
    obj = inp.get("objects")
    acc = inp.get("accuracy")
    for k, val, lo, hi in (("altitude", h, 100, 100000), ("inclination", inc, 0, 180), ("tracked objects", obj, 1, 1000000), ("tracking accuracy", acc, 0.01, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    r = 6371 + h
    period = _r5(2 * math.pi * math.sqrt(r * r * r / 398600) / 60)
    vel = _r5(math.sqrt(398600 / r))
    revs = _r5(1440 / period)
    dens = _r5(obj / (4 * math.pi * r * r))
    return {"altitude": h, "inclination": inc, "objects": obj, "accuracy": acc,
            "orbital_period": period, "velocity": vel, "revs_per_day": revs, "density": dens}
def _inputs_phrase(inp):
    return f"altitude {_fmt(inp.get('altitude'))}, tilt {_fmt(inp.get('inclination'))}, objects {_fmt(inp.get('objects'))}, and accuracy {_fmt(inp.get('accuracy'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The round is two pi times the root of the radius cubed over the gravity constant over sixty, which is {_fmt(res['orbital_period'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The round is two pi times the root of the radius cubed over the gravity constant over sixty, which is {_fmt(res['orbital_period'])}." , f"The pace is the root of the gravity constant over the radius, which is {_fmt(res['velocity'])}." , f"The rounds per day are fourteen hundred and forty over the round, which is {_fmt(res['revs_per_day'])}." ]
def alt_line(inp, res):
    return f"Check the pace the other way: the root of the gravity constant over the radius is {_fmt(res['velocity'])}." 
def alt_agrees(inp, res):
    return abs(_r5(math.sqrt(398600 / (6371 + res["altitude"]))) - res["velocity"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"round {_fmt(res['orbital_period'])}", f"pace {_fmt(res['velocity'])}", f"rounds per day {_fmt(res['revs_per_day'])}", f"density {_fmt(res['density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = rng.randrange(10000, 10000001) / 100
        r = 6371 + h
        period = 2 * math.pi * math.sqrt(r * r * r / 398600) / 60
        if period < 100:
            over += 1
    return f'100 seeded orbits: {over} circle in under a hundred minutes and {100 - over} take a hundred or more.'

inputs = {'altitude': 500, 'inclination': 51.6, 'objects': 10000, 'accuracy': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

