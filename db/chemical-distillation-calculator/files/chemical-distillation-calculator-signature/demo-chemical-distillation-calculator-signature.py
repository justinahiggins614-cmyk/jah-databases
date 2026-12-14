"""Demo program for the Chemical Distillation Calculator Database (chemical-distillation-calculator-signature).
Run: python3 demo-chemical-distillation-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-distillation-calculator-signature record 1: What A Chemical Distillation Calculator Is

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
    alpha = inp.get("relative_volatility")
    xd = inp.get("distillate_purity")
    xb = inp.get("bottoms_purity")
    xf = inp.get("feed_purity")
    if not _is_num(alpha) or alpha < 1.1 or alpha > 10:
        return {"error": "The relative volatility must be a number from one point one to ten."}
    if not _is_num(xd) or xd < 0.1 or xd > 0.99:
        return {"error": "The distillate purity must be a number from one tenth to ninety-nine hundredths."}
    if not _is_num(xb) or xb < 0.01 or xb > 0.5:
        return {"error": "The bottoms purity must be a number from one hundredth to one half."}
    if not _is_num(xf) or xf < 0.1 or xf > 0.9:
        return {"error": "The feed purity must be a number from one tenth to nine tenths."}
    if not xb < xf < xd:
        return {"error": "The bottoms purity must be below the feed purity and the feed purity below the distillate purity."}
    sep = _r5((xd / (1 - xd)) * ((1 - xb) / xb))
    nmin = _r5(math.log(sep) / math.log(alpha))
    rmin = _r5(1 / (alpha - 1) * (xd / xf - alpha * (1 - xd) / (1 - xf)))
    rdes = _r5(1.5 * rmin)
    return {"relative_volatility": alpha, "distillate_purity": xd, "bottoms_purity": xb,
            "feed_purity": xf, "separation_factor": sep, "min_stages": nmin,
            "min_reflux_ratio": rmin, "design_reflux_ratio": rdes}
def _inputs_phrase(inp):
    return f"a relative volatility of {_fmt(inp.get('relative_volatility'))}, a distillate purity of {_fmt(inp.get('distillate_purity'))}, a bottoms purity of {_fmt(inp.get('bottoms_purity'))}, and a feed purity of {_fmt(inp.get('feed_purity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The minimum stages are {_fmt(res['min_stages'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The separation factor is the distillate ratio times the bottoms ratio, which is {_fmt(res['separation_factor'])}." , f"The minimum stages are the natural logarithm of the separation factor over the natural logarithm of the relative volatility, which is {_fmt(res['min_stages'])}." , f"The minimum reflux ratio is {_fmt(res['min_reflux_ratio'])}, so the design reflux ratio is {_fmt(res['design_reflux_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the design reflux the other way: one and a half times the minimum reflux ratio is {_fmt(_r5(1.5 * res['min_reflux_ratio']))}, which is the design reflux ratio." 
def alt_agrees(inp, res):
    return abs(res["design_reflux_ratio"] - 1.5 * res["min_reflux_ratio"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"separation factor {_fmt(res['separation_factor'])}", f"minimum stages {_fmt(res['min_stages'])}", f"minimum reflux ratio {_fmt(res['min_reflux_ratio'])}", f"design reflux ratio {_fmt(res['design_reflux_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        alpha = rng.randrange(110, 1001) / 100
        xd = rng.randrange(50, 100) / 100
        xb = rng.randrange(1, 51) / 100
        xf = rng.randrange(10, 91) / 100
        if not xb < xf < xd:
            continue
        sep = (xd / (1 - xd)) * ((1 - xb) / xb)
        nmin = math.log(sep) / math.log(alpha)
        if nmin > 5:
            over += 1
    return f'100 seeded distillations: {over} need more than five stages and {100 - over} need five or fewer.'

inputs = {'relative_volatility': 2.5, 'distillate_purity': 0.45, 'bottoms_purity': 0.02, 'feed_purity': 0.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

