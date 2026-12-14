"""Demo program for the Copula Modeling Calculator Database (copula-modeling-calculator-signature).
Run: python3 demo-copula-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# copula-modeling-calculator-signature record 1: What A Copula Modeling Calculator Is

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
    u = inp.get("u")
    v = inp.get("v")
    theta = inp.get("theta")
    if not _is_num(u) or u < 0.01 or u > 0.99:
        return {"error": "The first uniform must be a number in its working range."}
    if not _is_num(v) or v < 0.01 or v > 0.99:
        return {"error": "The second uniform must be a number in its working range."}
    if not _is_num(theta) or theta < 0.1 or theta > 10:
        return {"error": "The theta must be a number in its working range."}
    clayton = _r5(pow(pow(u, -theta) + pow(v, -theta) - 1, -1 / theta))
    independence = _r5(u * v)
    gumbel = _r5(math.exp(-pow(pow(-math.log(u), theta) + pow(-math.log(v), theta), 1 / theta)))
    kendall = _r5(theta / (theta + 2))
    return {"u": u, "v": v, "theta": theta, "clayton": clayton, "independence": independence, "gumbel": gumbel, "kendall": kendall}
def _inputs_phrase(inp):
    return f"a copula modeling of {_fmt(inp.get('u'))} probability, {_fmt(inp.get('v'))} probability and {_fmt(inp.get('theta'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Kendall tau from these inputs is {_fmt(res['kendall'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Clayton value is {_fmt(inp.get('u'))} to minus {_fmt(inp.get('theta'))} plus {_fmt(inp.get('v'))} to minus {_fmt(inp.get('theta'))} minus one, all to minus one over {_fmt(inp.get('theta'))}, which is {_fmt(res['clayton'])}." , f"The independence value is {_fmt(inp.get('u'))} times {_fmt(inp.get('v'))}, which is {_fmt(res['independence'])}." , f"The Gumbel value is the exponential of minus the sum of the two log powers to one over {_fmt(inp.get('theta'))}, which is {_fmt(res['gumbel'])}." ]
def alt_line(inp, res):
    return f"Check the Kendall tau the other way: {_fmt(_r5(res['theta'] / (res['theta'] + 2)))} from the rounded measures, which is the Kendall tau." 
def alt_agrees(inp, res):
    return abs(res["kendall"] - _r5(res['theta'] / (res['theta'] + 2))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Clayton value {_fmt(res['clayton'])}", f"independence value {_fmt(res['independence'])}", f"Gumbel value {_fmt(res['gumbel'])}", f"Kendall tau {_fmt(res['kendall'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(1, 100) / 100
        v1 = rng.randrange(1, 100) / 100
        v2 = rng.randrange(10, 1001) / 100
        r = calc_compute({"u": v0, "v": v1, "theta": v2})
        if 'clayton' in r and r['clayton'] > 0.1:
            over += 1
    return f'100 seeded copula modeling calculators: {over} with a Clayton value over one tenth and {100 - over} at or under it.'

inputs = {'u': 0.4, 'v': 0.4, 'theta': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

