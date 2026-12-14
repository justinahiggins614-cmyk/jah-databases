"""Demo program for the Fractional Calculus Calculator Database (fractional-calculus-calculator-signature).
Run: python3 demo-fractional-calculus-calculator-signature.py
The calculator computes from the numbers given.
"""
# fractional-calculus-calculator-signature record 1: What A Fractional Calculus Calculator Is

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
    m = inp.get("power")
    al = inp.get("order")
    x = inp.get("point")
    if not _is_whole(m) or m < 1 or m > 10:
        return {"error": "The power must be a whole number from one to ten."}
    if not _is_num(al) or al <= 0 or al > 1.99:
        return {"error": "The order must be a number greater than zero and no more than one point nine nine."}
    if not _is_num(x) or x <= 0 or x > 100:
        return {"error": "The point must be a number greater than zero and no more than one hundred."}
    gr = _r5(math.gamma(m + 1) / math.gamma(m + 1 - al))
    deriv = _r5(gr * x ** (m - al))
    ir = _r5(math.gamma(m + 1) / math.gamma(m + 1 + al))
    integ = _r5(ir * x ** (m + al))
    return {"power": int(m), "order": al, "point": x,
            "gamma_ratio": gr, "derivative": deriv, "integral_ratio": ir, "integral": integ}
def _inputs_phrase(inp):
    return f"a power of {_fmt(inp.get('power'))} of order {_fmt(inp.get('order'))} at {_fmt(inp.get('point'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The derivative is the gamma ratio times the point to the power less the order, which is {_fmt(res['derivative'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gamma ratio is the gamma of one more than the power over the gamma of one more than the power less the order, which is {_fmt(res['gamma_ratio'])}." , f"The derivative is the gamma ratio times the point to the power less the order, which is {_fmt(res['derivative'])}." , f"The integral is the integral ratio times the point to the power plus the order, which is {_fmt(res['integral'])}." ]
def alt_line(inp, res):
    return f"Check the derivative the other way: the gamma ratio times the point to the power less the order is {_fmt(_r5(res['gamma_ratio'] * res['point'] ** (res['power'] - res['order'])))}, which is the derivative." 
def alt_agrees(inp, res):
    return abs(res["derivative"] - _r5(res["gamma_ratio"] * res["point"] ** (res["power"] - res["order"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gamma ratio {_fmt(res['gamma_ratio'])}", f"derivative {_fmt(res['derivative'])}", f"integral ratio {_fmt(res['integral_ratio'])}", f"integral {_fmt(res['integral'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        al = rng.randrange(1, 200) / 100
        if math.gamma(3) / math.gamma(3 - al) > 1:
            over += 1
    return f'100 seeded powers: {over} have a gamma ratio over one and {100 - over} at or under it.'

inputs = {'power': 2, 'order': 0.5, 'point': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

