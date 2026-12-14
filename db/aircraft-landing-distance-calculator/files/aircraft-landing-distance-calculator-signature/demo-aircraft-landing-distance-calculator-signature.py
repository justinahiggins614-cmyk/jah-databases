"""Demo program for the Aircraft Landing Distance Calculator Database (aircraft-landing-distance-calculator-signature).
Run: python3 demo-aircraft-landing-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-landing-distance-calculator-signature record 1: What An Aircraft Landing Distance Calculator Is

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
    dc = inp.get("decel")
    hw = inp.get("headwind")
    sl = inp.get("slope")
    if not _is_num(sp) or sp < 0 or sp > 150:
        return {"error": "The touchdown speed must be a number from zero to one hundred and fifty."}
    if not _is_num(dc) or dc < 0 or dc > 10:
        return {"error": "The deceleration must be a number from zero to ten."}
    if not _is_num(hw) or hw < 0 or hw > 100:
        return {"error": "The headwind must be a number from zero to one hundred."}
    if not _is_num(sl) or sl < 0 or sl > 5:
        return {"error": "The runway slope must be a number from zero to five."}
    if dc == 0:
        return {"speed": sp, "decel": dc, "headwind": hw, "slope": sl,
                "roll": 0, "total": 0, "time": 0}
    gs = sp - hw
    roll = _r5(gs * gs / (2 * dc))
    total = _r5(roll * 1.67)
    time = _r5(gs / dc)
    return {"speed": sp, "decel": dc, "headwind": hw, "slope": sl,
            "roll": roll, "total": total, "time": time}
def _inputs_phrase(inp):
    return f"a touchdown speed of {_fmt(inp.get('speed'))}, a deceleration of {_fmt(inp.get('decel'))}, a headwind of {_fmt(inp.get('headwind'))}, and a runway slope of {_fmt(inp.get('slope'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The landing roll is the ground speed squared over twice the deceleration, which is {_fmt(res['roll'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The landing roll is the ground speed squared over twice the deceleration, which is {_fmt(res['roll'])}." , f"The total distance is the landing roll times one point six seven, which is {_fmt(res['total'])}." , f"The landing time is the ground speed over the deceleration, which is {_fmt(res['time'])}." ]
def alt_line(inp, res):
    return f"Check the total distance the other way: the landing roll times one point six seven is {_fmt(_r5(res['roll'] * 1.67))}, which is the total distance." 
def alt_agrees(inp, res):
    return abs(res["total"] - _r5(res["roll"] * 1.67)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"landing roll {_fmt(res['roll'])}", f"total distance {_fmt(res['total'])}", f"landing time {_fmt(res['time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'speed': 60, 'decel': 2.5, 'headwind': 10, 'slope': 1}
    ref = calc_compute(tb)['roll']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'speed': round(rng.uniform(0, 150), 2), 'decel': round(rng.uniform(0, 10), 2), 'headwind': round(rng.uniform(0, 100), 2), 'slope': round(rng.uniform(0, 5), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['roll'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a landing roll above the textbook set and {100 - over} give one at or below it.'

inputs = {'speed': 60, 'decel': 2.5, 'headwind': 10, 'slope': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

