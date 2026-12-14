"""Demo program for the Real Options Valuation Calculator Database (real-options-valuation-calculator-signature).
Run: python3 demo-real-options-valuation-calculator-signature.py
The calculator computes from the numbers given.
"""
# real-options-valuation-calculator-signature record 1: What A Real Options Valuation Calculator Is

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
    value = inp.get("value")
    if not _is_num(value) or value < 1000 or value > 10000000:
        return {"error": "The value must be a number from one thousand to ten million."}
    cost = inp.get("cost")
    if not _is_num(cost) or cost < 1000 or cost > 10000000:
        return {"error": "The cost must be a number from one thousand to ten million."}
    volatility = inp.get("volatility")
    if not _is_num(volatility) or volatility < 0.1 or volatility > 2:
        return {"error": "The volatility must be a number from one tenth to two."}
    intr = _r5(value - cost)
    up = _r5(value * volatility)
    ov = _r5(intr + up)
    ratio = _r5(value / cost)
    return {"value": value, "cost": cost, "volatility": volatility, "intrinsic": intr, "upside": up, "option_value": ov, "ratio": ratio}
def _inputs_phrase(inp):
    return f"a project worth {_fmt(inp.get('value'))} with a cost of {_fmt(inp.get('cost'))} and volatility {_fmt(inp.get('volatility'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The intrinsic value is {_fmt(inp.get('value'))} minus {_fmt(inp.get('cost'))}, which is {_fmt(res['intrinsic'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The intrinsic value is {_fmt(inp.get('value'))} minus {_fmt(inp.get('cost'))}, which is {_fmt(res['intrinsic'])}." , f"The upside is {_fmt(inp.get('value'))} times {_fmt(inp.get('volatility'))}, which is {_fmt(res['upside'])}." , f"The option value is {_fmt(res['intrinsic'])} plus {_fmt(res['upside'])}, which is {_fmt(res['option_value'])}." ]
def alt_line(inp, res):
    return f"Check the intrinsic value the other way: the option value minus the upside is {_fmt(_r5(res['option_value'] - res['upside']))}, which is the intrinsic value." 
def alt_agrees(inp, res):
    return abs((res["option_value"] - res["upside"]) - res["intrinsic"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"intrinsic value {_fmt(res['intrinsic'])}", f"upside {_fmt(res['upside'])}", f"option value {_fmt(res['option_value'])}", f"ratio {_fmt(res['ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(100000, 1000000001) / 100.0
        c = rng.randrange(100000, 1000000001) / 100.0
        if v - c > 0:
            over += 1
    return f'100 seeded projects: {over} with a positive intrinsic value and {100 - over} at or under zero.'

inputs = {'value': 100000, 'cost': 80000, 'volatility': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

