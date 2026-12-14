"""Demo program for the Inverse Laplace Problem Calculator Database (inverse-laplace-problem-calculator-signature).
Run: python3 demo-inverse-laplace-problem-calculator-signature.py
The calculator computes from the numbers given.
"""
# inverse-laplace-problem-calculator-signature record 1: What An Inverse Laplace Problem Calculator Is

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
    a = inp.get("rate")
    n = inp.get("count")
    t = inp.get("time")
    if not _is_num(a) or a <= 0 or a > 10:
        return {"error": "The rate must be a number greater than zero and no more than ten."}
    if not _is_whole(n) or n < 1 or n > 5:
        return {"error": "The count must be a whole number from one to five."}
    if not _is_num(t) or t <= 0 or t > 10:
        return {"error": "The time must be a number greater than zero and no more than ten."}
    f = _r5(t ** (n - 1) * math.exp(-a * t) / math.factorial(n - 1))
    pt = _r5((n - 1) / a)
    pv = _r5(pt ** (n - 1) * math.exp(-a * pt) / math.factorial(n - 1)) if pt > 0 else _r5(1.0)
    integ = _r5(1 / a ** n)
    return {"rate": a, "count": int(n), "time": t,
            "value": f, "peak_time": pt, "peak_value": pv, "integral": integ}
def _inputs_phrase(inp):
    return f"a transform with rate {_fmt(inp.get('rate'))}, count {_fmt(inp.get('count'))}, and time {_fmt(inp.get('time'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The value is the time to the count less one times the exponential of minus the rate times the time, over the factorial of the count less one, which is {_fmt(res['value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The value is the time to the count less one times the exponential of minus the rate times the time, over the factorial of the count less one, which is {_fmt(res['value'])}." , f"The peak time is the count less one over the rate, which is {_fmt(res['peak_time'])}." , f"The integral is one over the rate to the count, which is {_fmt(res['integral'])}." ]
def alt_line(inp, res):
    return f"Check the peak value the other way: the peak time to the count less one times the exponential of minus the rate times the peak time, over the factorial of the count less one, is {_fmt(_r5(res['peak_time'] ** (res['count'] - 1) * math.exp(-res['rate'] * res['peak_time']) / math.factorial(res['count'] - 1)))}, which is the peak value." 
def alt_agrees(inp, res):
    return abs(res["peak_value"] - _r5(res["peak_time"] ** (res["count"] - 1) * math.exp(-res["rate"] * res["peak_time"]) / math.factorial(res["count"] - 1))) <= 0.00001 if res["peak_time"] > 0 else res["peak_value"] == 1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"value {_fmt(res['value'])}", f"peak time {_fmt(res['peak_time'])}", f"peak value {_fmt(res['peak_value'])}", f"integral {_fmt(res['integral'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 1001) / 100
        if 1 * math.exp(-a * 1) / 1 < 1:
            over += 1
    return f'100 seeded transforms: {over} fall below one and {100 - over} stay at or above it.'

inputs = {'rate': 1, 'count': 2, 'time': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

