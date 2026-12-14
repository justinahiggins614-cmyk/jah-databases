"""Demo program for the Relative Measure Calculator Database (relative-measure-calculator-signature).
Run: python3 demo-relative-measure-calculator-signature.py
The calculator computes from the numbers given.
"""
# relative-measure-calculator-signature record 1: What A Relative Measure Calculator Is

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
    val = inp.get("value")
    ref = inp.get("reference")
    sca = inp.get("scale")
    if not _is_num(val) or val < 1 or val > 1000:
        return {"error": "The value must be a number from one to one thousand."}
    if not _is_num(ref) or ref < 1 or ref > 1000:
        return {"error": "The reference must be a number from one to one thousand."}
    if not _is_num(sca) or sca < 0.1 or sca > 10:
        return {"error": "The scale must be a number from one tenth to ten."}
    ratio = _r5(val / ref)
    pct = _r5(ratio * 100)
    scaled = _r5(val * sca)
    diff = _r5(val - ref)
    return {"value": val, "reference": ref, "scale": sca,
            "ratio": ratio, "percent": pct,
            "scaled": scaled, "difference": diff}
def _inputs_phrase(inp):
    return f"a value of {_fmt(inp.get('value'))} against a reference of {_fmt(inp.get('reference'))} at scale {_fmt(inp.get('scale'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ratio is {_fmt(inp.get('value'))} over {_fmt(inp.get('reference'))}, which is {_fmt(res['ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ratio is {_fmt(inp.get('value'))} over {_fmt(inp.get('reference'))}, which is {_fmt(res['ratio'])}." , f"The percent is {_fmt(res['ratio'])} times one hundred, which is {_fmt(res['percent'])}." , f"The scaled is {_fmt(inp.get('value'))} times {_fmt(inp.get('scale'))}, which is {_fmt(res['scaled'])}." ]
def alt_line(inp, res):
    return f"Check the value the other way: the scaled over the scale is {_fmt(_r5(res['scaled'] / res['scale']))}, which is the value." 
def alt_agrees(inp, res):
    return abs(res["value"] - res["scaled"] / res["scale"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ratio {_fmt(res['ratio'])}", f"percent {_fmt(res['percent'])}", f"scaled {_fmt(res['scaled'])}", f"difference {_fmt(res['difference'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"value": rng.randrange(100, 100001) / 100, "reference": rng.randrange(100, 100001) / 100, "scale": rng.randrange(10, 1001) / 100}
        res = calc_compute(inp)
        if res["scaled"] > 100:
            over += 1
    return f'100 seeded relative measure calculators: {over} over one hundred in scaled value and {100 - over} at or under one hundred in scaled value.'

inputs = {'value': 100, 'reference': 25, 'scale': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

