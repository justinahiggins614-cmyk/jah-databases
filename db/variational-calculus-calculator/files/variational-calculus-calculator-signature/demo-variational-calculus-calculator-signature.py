"""Demo program for the Variational Calculus Calculator Database (variational-calculus-calculator-signature).
Run: python3 demo-variational-calculus-calculator-signature.py
The calculator computes from the numbers given.
"""
# variational-calculus-calculator-signature record 1: What A Variational Calculus Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    m = inp.get("m")
    if not _is_num(a) or a < -1000 or a > 1000:
        return {"error": "The left end must be a number from -1000 to 1000."}
    if not _is_num(b) or b < -1000 or b > 1000:
        return {"error": "The right end must be a number from -1000 to 1000."}
    if not _is_num(m) or m < -1000 or m > 1000:
        return {"error": "The slope must be a number from -1000 to 1000."}
    if b <= a:
        return {"error": "The right end must be greater than the left end."}
    integral = _r5(m * m * (b - a))
    length = _r5(b - a)
    average = _r5(m * m)
    slope_squared = _r5(m * m)
    return {"a": a, "b": b, "m": m, "integral": integral, "length": length, "average": average, "slope_squared": slope_squared}
def _inputs_phrase(inp):
    return f"a variational calculus calculator with left end {_fmt(inp.get('a'))}, right end {_fmt(inp.get('b'))} and slope {_fmt(inp.get('m'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The integral is {_fmt(res['integral'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The integral is {_fmt(res['integral'])}.", f"The length is {_fmt(res['length'])}.", f"The average is {_fmt(res['average'])}."]
def alt_line(inp, res):
    return f"Check the integral the other way: the integral over the length is {_fmt(_r5(res['integral'] / res['length']))}, which is the slope squared."
def alt_agrees(inp, res):
    return abs(res["integral"] / res["length"] - res["slope_squared"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"integral {_fmt(res['integral'])}", f"length {_fmt(res['length'])}", f"average {_fmt(res['average'])}", f"slope squared {_fmt(res['slope_squared'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b'] = inp['a'] + 1 + rng.randrange(0, 10)
        inp['m'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['integral'] > 18:
            over += 1
    return f'100 seeded variational calculus calculators: {over} with integral over 18 and {100 - over} at or under it.'

inputs = {'a': 0, 'b': 2, 'm': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

