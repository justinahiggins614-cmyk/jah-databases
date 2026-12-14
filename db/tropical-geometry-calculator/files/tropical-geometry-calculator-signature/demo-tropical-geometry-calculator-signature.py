"""Demo program for the Tropical Geometry Calculator Database (tropical-geometry-calculator-signature).
Run: python3 demo-tropical-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# tropical-geometry-calculator-signature record 1: What A Tropical Geometry Calculator Is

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
    a = inp.get('a')
    if not _is_num(a) or a < -100 or a > 100:
        return {"error": 'The first value must be a number from minus one hundred to one hundred.'}
    b = inp.get('b')
    if not _is_num(b) or b < -100 or b > 100:
        return {"error": 'The second value must be a number from minus one hundred to one hundred.'}
    power = inp.get('power')
    if not _is_whole(power) or power < 1 or power > 20:
        return {"error": 'The power must be a whole number from one to twenty.'}
    tsum = max(a, b)
    tprod = _r5(a + b)
    tpow = _r5(a * power)
    trat = _r5(a - b)
    return {"a": a, "b": b, "power": int(power),
            "tropical_sum": tsum, "tropical_product": tprod,
            "tropical_power": tpow, "tropical_ratio": trat}
def _inputs_phrase(inp):
    return f"a tropical geometry of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} to the power {_fmt(inp.get('power'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tropical sum is the larger of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}, which is {_fmt(res['tropical_sum'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tropical sum is the larger of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}, which is {_fmt(res['tropical_sum'])}." , f"The tropical product is {_fmt(inp.get('a'))} plus {_fmt(inp.get('b'))}, which is {_fmt(res['tropical_product'])}." , f"The tropical power is {_fmt(inp.get('a'))} times {_fmt(inp.get('power'))}, which is {_fmt(res['tropical_power'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the tropical product minus the second value is {_fmt(_r5(res['tropical_product'] - inp.get('b')))}, which is the first value." 
def alt_agrees(inp, res):
    return abs((res["tropical_product"] - inp.get("b")) - res["a"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tropical sum {_fmt(res['tropical_sum'])}", f"tropical product {_fmt(res['tropical_product'])}", f"tropical power {_fmt(res['tropical_power'])}", f"tropical ratio {_fmt(res['tropical_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(-10000, 10001) / 100
        b = rng.randrange(-10000, 10001) / 100
        power = rng.randrange(1, 21)
        r = calc_compute(dict(a=a, b=b, power=power))
        if r.get('tropical_sum', 0) > 6:
            over += 1
    return f'100 seeded tropical Geometry Calculators: {over} with a tropical sum over {_fmt(6)} and {100 - over} at or under it.'

inputs = {'a': 6, 'b': 4, 'power': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

