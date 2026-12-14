"""Demo program for the Renewable Resource Sustainability Calculator Database (renewable-resource-sustainability-calculator-signature).
Run: python3 demo-renewable-resource-sustainability-calculator-signature.py
The calculator computes from the numbers given.
"""
# renewable-resource-sustainability-calculator-signature record 1: What A Renewable Resource Sustainability Calculator Is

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
    r = inp.get("growth_rate")
    K = inp.get("carrying_capacity")
    hv = inp.get("harvest")
    if not _is_num(r) or r < 0.01 or r > 2:
        return {"error": "The growth rate must be a number from one hundredth to two."}
    if not _is_whole(K) or K < 1 or K > 1000000:
        return {"error": "The carrying capacity must be a whole number from one to one million."}
    if not _is_num(hv) or hv < 0 or hv > 1000000:
        return {"error": "The harvest must be a number from zero to one million."}
    msy = _r5(r * K / 4)
    ratio = _r5(hv / msy) if msy > 0 else 0.0
    sur = _r5(msy - hv)
    return {"growth_rate": r, "carrying_capacity": int(K), "harvest": hv,
            "msy": msy, "harvest_ratio": ratio, "surplus": sur}
def _inputs_phrase(inp):
    return f"a stock with growth rate {_fmt(inp.get('growth_rate'))}, carrying capacity {_fmt(inp.get('carrying_capacity'))}, and harvest {_fmt(inp.get('harvest'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The maximum yield is the growth rate times the carrying capacity over four, which is {_fmt(res['msy'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The maximum yield is the growth rate {_fmt(inp.get('growth_rate'))} times the carrying capacity {_fmt(inp.get('carrying_capacity'))} over four, which is {_fmt(res['msy'])}." , f"The harvest ratio is the harvest {_fmt(inp.get('harvest'))} over the maximum yield {_fmt(res['msy'])}, which is {_fmt(res['harvest_ratio'])}." , f"The surplus is the maximum yield {_fmt(res['msy'])} minus the harvest {_fmt(inp.get('harvest'))}, which is {_fmt(res['surplus'])}." ]
def alt_line(inp, res):
    return f"Check the maximum yield the other way: the harvest plus the surplus is {_fmt(_r5(res['harvest'] + res['surplus']))}, which is the maximum yield." 
def alt_agrees(inp, res):
    return abs(res["msy"] - _r5(res["harvest"] + res["surplus"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"maximum yield {_fmt(res['msy'])}", f"harvest ratio {_fmt(res['harvest_ratio'])}", f"surplus {_fmt(res['surplus'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 201) / 100
        K = rng.randrange(1, 1000001)
        hv = rng.randrange(0, 100000001) / 100
        msy = _r5(r * K / 4)
        ratio = _r5(hv / msy) if msy > 0 else 0.0
        if ratio > 1:
            over += 1
    return f'100 seeded stocks: {over} harvested past the maximum yield and {100 - over} at or under it.'

inputs = {'growth_rate': 0.2, 'carrying_capacity': 10000, 'harvest': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

