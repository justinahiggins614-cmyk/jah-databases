"""Demo program for the Aircraft Descent Performance Calculator Database (aircraft-descent-performance-calculator-signature).
Run: python3 demo-aircraft-descent-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-descent-performance-calculator-signature record 1: What An Aircraft Descent Performance Calculator Is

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
    an = inp.get("angle")
    al = inp.get("altitude")
    hw = inp.get("headwind")
    if not _is_num(sp) or sp < 0 or sp > 300:
        return {"error": "The descent speed must be a number from zero to three hundred."}
    if not _is_num(an) or an < 0 or an > 45:
        return {"error": "The descent angle must be a number from zero to forty-five."}
    if not _is_num(al) or al < 0 or al > 15000:
        return {"error": "The altitude must be a number from zero to fifteen thousand."}
    if not _is_num(hw) or hw < 0 or hw > 100:
        return {"error": "The headwind must be a number from zero to one hundred."}
    rate = _r5(sp * math.sin(math.radians(an)))
    ground = _r5(sp * math.cos(math.radians(an)) - hw)
    time_min = _r5(al / rate / 60) if rate > 0 else 0
    return {"speed": sp, "angle": an, "altitude": al, "headwind": hw,
            "rate": rate, "ground": ground, "time_min": time_min}
def _inputs_phrase(inp):
    return f"a descent speed of {_fmt(inp.get('speed'))}, a descent angle of {_fmt(inp.get('angle'))}, an altitude of {_fmt(inp.get('altitude'))}, and a headwind of {_fmt(inp.get('headwind'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The descent rate is the descent speed times the sine of the descent angle, which is {_fmt(res['rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The descent rate is the descent speed times the sine of the descent angle, which is {_fmt(res['rate'])}." , f"The ground speed is the descent speed times the cosine of the descent angle less the headwind, which is {_fmt(res['ground'])}." , f"The time to descend is the altitude over the descent rate over sixty, which is {_fmt(res['time_min'])}." ]
def alt_line(inp, res):
    return f"Check the time to descend the other way: the altitude over the descent rate over sixty is {_fmt(_r5(inp.get('altitude') / res['rate'] / 60))}, which is the time to descend." 
def alt_agrees(inp, res):
    return res["rate"] == 0 or abs(res["time_min"] - _r5(inp["altitude"] / res["rate"] / 60)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"descent rate {_fmt(res['rate'])}", f"ground speed {_fmt(res['ground'])}", f"time to descend {_fmt(res['time_min'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'speed': 80, 'angle': 5, 'altitude': 3000, 'headwind': 10}
    ref = calc_compute(tb)['rate']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'speed': round(rng.uniform(0, 300), 2), 'angle': round(rng.uniform(0, 45), 2), 'altitude': round(rng.uniform(0, 15000), 2), 'headwind': round(rng.uniform(0, 100), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['rate'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a descent rate above the textbook set and {100 - over} give one at or below it.'

inputs = {'speed': 80, 'angle': 5, 'altitude': 3000, 'headwind': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

