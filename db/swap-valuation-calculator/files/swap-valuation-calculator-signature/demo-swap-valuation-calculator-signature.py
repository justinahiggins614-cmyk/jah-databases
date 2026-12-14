"""Demo program for the Swap Valuation Calculator Database (swap-valuation-calculator-signature).
Run: python3 demo-swap-valuation-calculator-signature.py
The calculator computes from the numbers given.
"""
# swap-valuation-calculator-signature record 1: What A Swap Valuation Calculator Is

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
    notional = inp.get("notional")
    if not _is_num(notional) or notional < 100000 or notional > 100000000:
        return {"error": "The notional must be a number from one hundred thousand to one hundred million."}
    fixed_rate = inp.get("fixed_rate")
    if not _is_num(fixed_rate) or fixed_rate < 1 or fixed_rate > 15:
        return {"error": "The fixed rate must be a number from one to fifteen."}
    float_rate = inp.get("float_rate")
    if not _is_num(float_rate) or float_rate < 0.1 or float_rate > 15:
        return {"error": "The float rate must be a number from one tenth to fifteen."}
    fix = _r5(notional * fixed_rate / 100)
    flo = _r5(notional * float_rate / 100)
    net_v = _r5(fix - flo)
    spr = _r5(fixed_rate - float_rate)
    return {"notional": notional, "fixed_rate": fixed_rate, "float_rate": float_rate, "fixed_leg": fix, "float_leg": flo, "net": net_v, "spread": spr}
def _inputs_phrase(inp):
    return f"a swap of {_fmt(inp.get('notional'))} notional at a fixed rate of {_fmt(inp.get('fixed_rate'))} against a float rate of {_fmt(inp.get('float_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The net is {_fmt(res['fixed_leg'])} minus {_fmt(res['float_leg'])}, which is {_fmt(res['net'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fixed leg is {_fmt(inp.get('notional'))} times {_fmt(inp.get('fixed_rate'))} over one hundred, which is {_fmt(res['fixed_leg'])}." , f"The float leg is {_fmt(inp.get('notional'))} times {_fmt(inp.get('float_rate'))} over one hundred, which is {_fmt(res['float_leg'])}." , f"The net is {_fmt(res['fixed_leg'])} minus {_fmt(res['float_leg'])}, which is {_fmt(res['net'])}." ]
def alt_line(inp, res):
    return f"Check the fixed leg the other way: the net plus the float leg is {_fmt(_r5(res['net'] + res['float_leg']))}, which is the fixed leg." 
def alt_agrees(inp, res):
    return abs((res["net"] + res["float_leg"]) - res["fixed_leg"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fixed leg {_fmt(res['fixed_leg'])}", f"float leg {_fmt(res['float_leg'])}", f"net {_fmt(res['net'])}", f"spread {_fmt(res['spread'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(100, 1501) / 100.0
        l = rng.randrange(10, 1501) / 100.0
        if f - l > 2:
            over += 1
    return f'100 seeded swaps: {over} with a spread over two and {100 - over} at or under two.'

inputs = {'notional': 1000000, 'fixed_rate': 5, 'float_rate': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

