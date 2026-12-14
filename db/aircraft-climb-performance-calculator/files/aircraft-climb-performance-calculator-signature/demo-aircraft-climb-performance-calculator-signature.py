"""Demo program for the Aircraft Climb Performance Calculator Database (aircraft-climb-performance-calculator-signature).
Run: python3 demo-aircraft-climb-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-climb-performance-calculator-signature record 1: What An Aircraft Climb Performance Calculator Is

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
    wt = inp.get("weight")
    th = inp.get("thrust")
    if not _is_num(sp) or sp < 0 or sp > 300:
        return {"error": "The climb speed must be a number from zero to three hundred."}
    if not _is_num(an) or an < 0 or an > 45:
        return {"error": "The climb angle must be a number from zero to forty-five."}
    if not _is_num(wt) or wt < 0 or wt > 500000:
        return {"error": "The weight must be a number from zero to five hundred thousand."}
    if not _is_num(th) or th < 0 or th > 100000:
        return {"error": "The excess thrust must be a number from zero to one hundred thousand."}
    vs = _r5(sp * math.sin(math.radians(an)))
    gradient = _r5(math.tan(math.radians(an)) * 100)
    rate_ft = _r5(vs * 196.85)
    return {"speed": sp, "angle": an, "weight": wt, "thrust": th,
            "vs": vs, "gradient": gradient, "rate_ft": rate_ft}
def _inputs_phrase(inp):
    return f"a climb speed of {_fmt(inp.get('speed'))}, a climb angle of {_fmt(inp.get('angle'))}, a weight of {_fmt(inp.get('weight'))}, and an excess thrust of {_fmt(inp.get('thrust'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The vertical speed is the climb speed times the sine of the climb angle, which is {_fmt(res['vs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The vertical speed is the climb speed times the sine of the climb angle, which is {_fmt(res['vs'])}." , f"The climb gradient is the tangent of the climb angle times one hundred, which is {_fmt(res['gradient'])}." , f"The climb rate is the vertical speed times one hundred and ninety-six point eight five, which is {_fmt(res['rate_ft'])}." ]
def alt_line(inp, res):
    return f"Check the climb rate the other way: the vertical speed times one hundred and ninety-six point eight five is {_fmt(_r5(res['vs'] * 196.85))}, which is the climb rate." 
def alt_agrees(inp, res):
    return abs(res["rate_ft"] - _r5(res["vs"] * 196.85)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"vertical speed {_fmt(res['vs'])}", f"climb gradient {_fmt(res['gradient'])}", f"climb rate {_fmt(res['rate_ft'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'speed': 80, 'angle': 10, 'weight': 10000, 'thrust': 20000}
    ref = calc_compute(tb)['vs']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'speed': round(rng.uniform(0, 300), 2), 'angle': round(rng.uniform(0, 45), 2), 'weight': round(rng.uniform(0, 500000), 2), 'thrust': round(rng.uniform(0, 100000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['vs'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a vertical speed above the textbook set and {100 - over} give one at or below it.'

inputs = {'speed': 80, 'angle': 10, 'weight': 10000, 'thrust': 20000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

