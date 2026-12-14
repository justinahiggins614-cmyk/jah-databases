"""Demo program for the Cancer Growth Modeling Calculator Database (cancer-growth-modeling-calculator-signature).
Run: python3 demo-cancer-growth-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# cancer-growth-modeling-calculator-signature record 1: What A Cancer Growth Modeling Calculator Is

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
    v0 = inp.get("initial_volume")
    g = inp.get("growth_rate")
    days = inp.get("days")
    k = inp.get("carrying_capacity")
    for key, val, lo, hi in (("initial volume", v0, 0.01, 1000), ("growth rate", g, 0.01, 0.3), ("days", days, 1, 60), ("carrying capacity", k, 1, 10000)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + key + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    expv = _r5(v0 * math.exp(g * days))
    logi = _r5(k / (1 + ((k - v0) / v0) * math.exp(-g * days)))
    dbl = _r5(math.log(2) / g)
    factor = _r5(math.exp(g * days))
    return {"initial_volume": v0, "growth_rate": g, "days": days, "carrying_capacity": k,
            "exponential_volume": expv, "logistic_volume": logi, "doubling_time": dbl, "growth_factor": factor}
def _inputs_phrase(inp):
    return f"start {_fmt(inp.get('initial_volume'))}, rate {_fmt(inp.get('growth_rate'))}, days {_fmt(inp.get('days'))}, and capacity {_fmt(inp.get('carrying_capacity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The exponential volume is the start times the growth over the days, which is {_fmt(res['exponential_volume'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The exponential volume is the start times the growth over the days, which is {_fmt(res['exponential_volume'])}." , f"The logistic volume is the capacity shared over one plus the spare room over the start times the falling growth, which is {_fmt(res['logistic_volume'])}." , f"The doubling time is the logarithm of two over the rate, which is {_fmt(res['doubling_time'])}." ]
def alt_line(inp, res):
    return f"Check the growth factor the other way: the growth over the days is {_fmt(res['growth_factor'])}." 
def alt_agrees(inp, res):
    return abs(_r5(math.exp(res["growth_rate"] * res["days"])) - res["growth_factor"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"exponential volume {_fmt(res['exponential_volume'])}", f"logistic volume {_fmt(res['logistic_volume'])}", f"doubling time {_fmt(res['doubling_time'])}", f"growth factor {_fmt(res['growth_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(1, 100001) / 100
        g = rng.randrange(1, 31) / 100
        days = rng.randrange(1, 61)
        if v0 * math.exp(g * days) > 10:
            over += 1
    return f'100 seeded growths: {over} pass ten by the end and {100 - over} stay ten or under.'

inputs = {'initial_volume': 1, 'growth_rate': 0.1, 'days': 30, 'carrying_capacity': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

