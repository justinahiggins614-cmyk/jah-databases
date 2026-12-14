"""Demo program for the Extreme Value Theory Calculator Database (extreme-value-theory-calculator-signature).
Run: python3 demo-extreme-value-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# extreme-value-theory-calculator-signature record 1: What An Extreme Value Theory Calculator Is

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
    location = inp.get("location")
    scale = inp.get("scale")
    x = inp.get("x")
    return_period = inp.get("return_period")
    if not _is_num(location) or location < -100 or location > 100:
        return {"error": "The location must be a number in its working range."}
    if not _is_num(scale) or scale < 0.1 or scale > 100:
        return {"error": "The scale must be a number in its working range."}
    if not _is_num(x) or x < -100 or x > 1000:
        return {"error": "The value must be a number in its working range."}
    if not _is_num(return_period) or return_period < 2 or return_period > 1000:
        return {"error": "The return period must be a number in its working range."}
    z = _r5((x - location) / scale)
    cdf = _r5(math.exp(-math.exp(-z)))
    return_level = _r5(location - scale * math.log(-math.log(1 - 1 / return_period)))
    exceedance = _r5(1 - cdf)
    return {"location": location, "scale": scale, "x": x, "return_period": return_period, "z": z, "cdf": cdf, "return_level": return_level, "exceedance": exceedance}
def _inputs_phrase(inp):
    return f"a extreme value theory of {_fmt(inp.get('location'))} units, {_fmt(inp.get('scale'))} units, {_fmt(inp.get('x'))} units and {_fmt(inp.get('return_period'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The exceedance from these inputs is {_fmt(res['exceedance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The standard score is {_fmt(inp.get('x'))} minus {_fmt(inp.get('location'))} over {_fmt(inp.get('scale'))}, which is {_fmt(res['z'])}." , f"The cumulative value is the exponential of minus the exponential of minus {_fmt(res['z'])}, which is {_fmt(res['cdf'])}." , f"The return level is {_fmt(inp.get('location'))} minus {_fmt(inp.get('scale'))} times the log of minus the log of one minus one over {_fmt(inp.get('return_period'))}, which is {_fmt(res['return_level'])}." ]
def alt_line(inp, res):
    return f"Check the exceedance the other way: {_fmt(_r5(1 - res['cdf']))} from the rounded measures, which is the exceedance." 
def alt_agrees(inp, res):
    return abs(res["exceedance"] - _r5(1 - res['cdf'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"standard score {_fmt(res['z'])}", f"cumulative value {_fmt(res['cdf'])}", f"return level {_fmt(res['return_level'])}", f"exceedance {_fmt(res['exceedance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(-10000, 10001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(-10000, 100001) / 100
        v3 = rng.randrange(200, 100001) / 100
        r = calc_compute({"location": v0, "scale": v1, "x": v2, "return_period": v3})
        if 'z' in r and r['z'] > 1:
            over += 1
    return f'100 seeded extreme value theory calculators: {over} with a standard score over one and {100 - over} at or under it.'

inputs = {'location': 10, 'scale': 2, 'x': 14, 'return_period': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

