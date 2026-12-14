"""Demo program for the Aircraft Takeoff Distance Calculator Database (aircraft-takeoff-distance-calculator-signature).
Run: python3 demo-aircraft-takeoff-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-takeoff-distance-calculator-signature record 1: What An Aircraft Takeoff Distance Calculator Is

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
    sp = inp.get("speed")
    ac = inp.get("accel")
    wt = inp.get("weight")
    hw = inp.get("headwind")
    if not _is_num(sp) or sp < 0 or sp > 150:
        return {"error": "The takeoff speed must be a number from zero to one hundred and fifty."}
    if not _is_num(ac) or ac < 0 or ac > 10:
        return {"error": "The acceleration must be a number from zero to ten."}
    if not _is_num(wt) or wt < 0 or wt > 500000:
        return {"error": "The weight must be a number from zero to five hundred thousand."}
    if not _is_num(hw) or hw < 0 or hw > 100:
        return {"error": "The headwind must be a number from zero to one hundred."}
    if ac == 0:
        return {"speed": sp, "accel": ac, "weight": wt, "headwind": hw,
                "roll": 0, "total": 0, "time": 0}
    gs = sp - hw
    roll = _r5(gs * gs / (2 * ac))
    total = _r5(roll * 1.15)
    time = _r5(gs / ac)
    return {"speed": sp, "accel": ac, "weight": wt, "headwind": hw,
            "roll": roll, "total": total, "time": time}
def _inputs_phrase(inp):
    return f"a takeoff speed of {_fmt(inp.get('speed'))}, an acceleration of {_fmt(inp.get('accel'))}, a weight of {_fmt(inp.get('weight'))}, and a headwind of {_fmt(inp.get('headwind'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ground roll is the ground speed squared over twice the acceleration, which is {_fmt(res['roll'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ground roll is the ground speed squared over twice the acceleration, which is {_fmt(res['roll'])}." , f"The total distance is the ground roll times one point one five, which is {_fmt(res['total'])}." , f"The takeoff time is the ground speed over the acceleration, which is {_fmt(res['time'])}." ]
def alt_line(inp, res):
    return f"Check the total distance the other way: the ground roll times one point one five is {_fmt(_r5(res['roll'] * 1.15))}, which is the total distance." 
def alt_agrees(inp, res):
    return abs(res["total"] - _r5(res["roll"] * 1.15)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ground roll {_fmt(res['roll'])}", f"total distance {_fmt(res['total'])}", f"takeoff time {_fmt(res['time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'speed': 70, 'accel': 3, 'weight': 10000, 'headwind': 10}
    ref = calc_compute(tb)['roll']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'speed': round(rng.uniform(0, 150), 2), 'accel': round(rng.uniform(0, 10), 2), 'weight': round(rng.uniform(0, 500000), 2), 'headwind': round(rng.uniform(0, 100), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['roll'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a ground roll above the textbook set and {100 - over} give one at or below it.'

inputs = {'speed': 70, 'accel': 3, 'weight': 10000, 'headwind': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

