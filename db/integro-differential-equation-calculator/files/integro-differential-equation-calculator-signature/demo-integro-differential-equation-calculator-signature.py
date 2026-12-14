"""Demo program for the Integro-Differential Equation Calculator Database (integro-differential-equation-calculator-signature).
Run: python3 demo-integro-differential-equation-calculator-signature.py
The calculator computes from the numbers given.
"""
# integro-differential-equation-calculator-signature record 1: What An Integro-Differential Equation Calculator Is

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
    a = inp.get("coefficient")
    b = inp.get("integral_weight")
    y0 = inp.get("start_value")
    t = inp.get("time")
    if not _is_num(a) or a < -5 or a > 5:
        return {"error": "The coefficient must be a number from minus five to five."}
    if not _is_num(b) or b <= 0 or b > 10:
        return {"error": "The integral weight must be a number greater than zero and no more than ten."}
    if not _is_num(y0) or y0 <= 0 or y0 > 1000:
        return {"error": "The start value must be a number greater than zero and no more than one thousand."}
    if not _is_num(t) or t <= 0 or t > 10:
        return {"error": "The time must be a number greater than zero and no more than ten."}
    disc = _r5(a * a + 4 * b)
    r1 = _r5((a + math.sqrt(disc)) / 2)
    r2 = _r5((a - math.sqrt(disc)) / 2)
    y = _r5(y0 * (r1 * math.exp(r1 * t) - r2 * math.exp(r2 * t)) / (r1 - r2))
    yp = _r5(y0 * (r1 * r1 * math.exp(r1 * t) - r2 * r2 * math.exp(r2 * t)) / (r1 - r2))
    return {"coefficient": a, "integral_weight": b, "start_value": y0, "time": t,
            "value": y, "slope": yp, "root_one": r1, "root_two": r2}
def _inputs_phrase(inp):
    return f"an equation with coefficient {_fmt(inp.get('coefficient'))}, integral weight {_fmt(inp.get('integral_weight'))}, start {_fmt(inp.get('start_value'))}, and time {_fmt(inp.get('time'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The value is the start times the first root times the exponential of the first root times the time less the second root times the exponential of the second root times the time, over the roots apart, which is {_fmt(res['value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The roots are one half of the coefficient plus or minus the root of the coefficient squared plus four times the integral weight, which are {_fmt(res['root_one'])} and {_fmt(res['root_two'])}." , f"The value is the start times the first root times the exponential of the first root times the time less the second root times the exponential of the second root times the time, over the roots apart, which is {_fmt(res['value'])}." , f"The slope is the start times the first root squared times the exponential of the first root times the time less the second root squared times the exponential of the second root times the time, over the roots apart, which is {_fmt(res['slope'])}." ]
def alt_line(inp, res):
    return f"Check the roots the other way: the first root plus the second root is {_fmt(_r5(res['root_one'] + res['root_two']))}, which is the coefficient." 
def alt_agrees(inp, res):
    return abs(_r5(res["root_one"] + res["root_two"]) - res["coefficient"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"value {_fmt(res['value'])}", f"slope {_fmt(res['slope'])}", f"first root {_fmt(res['root_one'])}", f"second root {_fmt(res['root_two'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(-500, 501) / 100
        if a * a + 4 * 1 > 0:
            over += 1
    return f'100 seeded equations: {over} have a positive discriminant and {100 - over} do not.'

inputs = {'coefficient': 0, 'integral_weight': 1, 'start_value': 1, 'time': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

