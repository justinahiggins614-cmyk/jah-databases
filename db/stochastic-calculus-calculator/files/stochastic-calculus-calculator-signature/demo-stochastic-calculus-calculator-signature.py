"""Demo program for the Stochastic Calculus Calculator Database (stochastic-calculus-calculator-signature).
Run: python3 demo-stochastic-calculus-calculator-signature.py
The calculator computes from the numbers given.
"""
# stochastic-calculus-calculator-signature record 1: What A Stochastic Calculus Calculator Is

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
    s0 = inp.get("start_price")
    mu = inp.get("drift")
    sg = inp.get("volatility")
    t = inp.get("time")
    if not _is_num(s0) or s0 <= 0 or s0 > 100000:
        return {"error": "The start price must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(mu) or mu < -1 or mu > 1:
        return {"error": "The drift must be a number from minus one to one."}
    if not _is_num(sg) or sg <= 0 or sg > 2:
        return {"error": "The volatility must be a number greater than zero and no more than two."}
    if not _is_num(t) or t <= 0 or t > 10:
        return {"error": "The time must be a number greater than zero and no more than ten."}
    expv = _r5(s0 * math.exp(mu * t))
    med = _r5(s0 * math.exp((mu - sg * sg / 2) * t))
    var = _r5(s0 * s0 * math.exp(2 * mu * t) * (math.exp(sg * sg * t) - 1))
    std = _r5(math.sqrt(var))
    return {"start_price": s0, "drift": mu, "volatility": sg, "time": t,
            "expected_price": expv, "median_price": med, "variance": var, "std_dev": std}
def _inputs_phrase(inp):
    return f"a price starting at {_fmt(inp.get('start_price'))} with drift {_fmt(inp.get('drift'))}, volatility {_fmt(inp.get('volatility'))}, and time {_fmt(inp.get('time'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected price is the start times the exponential of the drift times the time, which is {_fmt(res['expected_price'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected price is the start times the exponential of the drift times the time, which is {_fmt(res['expected_price'])}." , f"The median price is the start times the exponential of the drift less half the volatility squared times the time, which is {_fmt(res['median_price'])}." , f"The variance is the start squared times the exponential of twice the drift times the time times the exponential of the volatility squared times the time less one, which is {_fmt(res['variance'])}." ]
def alt_line(inp, res):
    return f"Check the median price the other way: the start times the exponential of the drift less half the volatility squared times the time is {_fmt(_r5(res['start_price'] * math.exp((res['drift'] - res['volatility'] * res['volatility'] / 2) * res['time'])))}, which is the median price." 
def alt_agrees(inp, res):
    return abs(res["median_price"] - _r5(res["start_price"] * math.exp((res["drift"] - res["volatility"] * res["volatility"] / 2) * res["time"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected price {_fmt(res['expected_price'])}", f"median price {_fmt(res['median_price'])}", f"variance {_fmt(res['variance'])}", f"standard deviation {_fmt(res['std_dev'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mu = rng.randrange(-100, 101) / 100
        if 100 * math.exp(mu * 1) > 100:
            over += 1
    return f'100 seeded prices: {over} drift upward and {100 - over} drift downward or stay level.'

inputs = {'start_price': 100, 'drift': 0.05, 'volatility': 0.2, 'time': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

