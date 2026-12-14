"""Demo program for the Cost-Benefit Analysis Calculator Database (cost-benefit-analysis-calculator-signature).
Run: python3 demo-cost-benefit-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# cost-benefit-analysis-calculator-signature record 1: What A Cost-Benefit Analysis Calculator Is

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
    benefits = inp.get('benefits')
    if not _is_num(benefits) or benefits < 0 or benefits > 1000000:
        return {"error": 'The benefits must be a number from zero to one million.'}
    costs = inp.get('costs')
    if not _is_num(costs) or costs < 0.1 or costs > 1000000:
        return {"error": 'The costs must be a number from one tenth to one million.'}
    years = inp.get('years')
    if not _is_whole(years) or years < 1 or years > 100:
        return {"error": 'The years must be a whole number from one to one hundred.'}
    net = _r5(benefits - costs)
    ratio = _r5(benefits / costs)
    ab = _r5(benefits / years)
    ac = _r5(costs / years)
    return {"benefits": benefits, "costs": costs,
            "years": int(years), "net_benefit": net,
            "ratio": ratio, "annual_benefit": ab,
            "annual_cost": ac}
def _inputs_phrase(inp):
    return f"a cost-benefit analysis of benefits {_fmt(inp.get('benefits'))}, costs {_fmt(inp.get('costs'))}, and {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The net benefit is {_fmt(inp.get('benefits'))} minus {_fmt(inp.get('costs'))}, which is {_fmt(res['net_benefit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The net benefit is {_fmt(inp.get('benefits'))} minus {_fmt(inp.get('costs'))}, which is {_fmt(res['net_benefit'])}." , f"The ratio is {_fmt(inp.get('benefits'))} over {_fmt(inp.get('costs'))}, which is {_fmt(res['ratio'])}." , f"The annual benefit is {_fmt(inp.get('benefits'))} over {_fmt(inp.get('years'))}, which is {_fmt(res['annual_benefit'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the net benefit plus the costs is {_fmt(_r5(res['net_benefit'] + res['costs']))}, which is the benefits." 
def alt_agrees(inp, res):
    return abs((res["net_benefit"] + res["costs"]) - res["benefits"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"net benefit {_fmt(res['net_benefit'])}", f"ratio {_fmt(res['ratio'])}", f"annual benefit {_fmt(res['annual_benefit'])}", f"annual cost {_fmt(res['annual_cost'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        benefits = rng.randrange(0, 100000001) / 100
        costs = rng.randrange(10, 100000001) / 100
        years = rng.randrange(1, 101)
        r = calc_compute(dict(benefits=benefits, costs=costs, years=years))
        if r.get('net_benefit', 0) > 6000.0:
            over += 1
    return f'100 seeded cost-Benefit Analysis Calculators: {over} with a net benefit over {_fmt(6000.0)} and {100 - over} at or under it.'

inputs = {'benefits': 10000, 'costs': 4000, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

