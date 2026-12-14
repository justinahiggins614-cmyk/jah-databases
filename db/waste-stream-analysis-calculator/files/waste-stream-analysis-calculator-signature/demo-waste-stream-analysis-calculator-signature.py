"""Demo program for the Waste Stream Analysis Calculator Database (waste-stream-analysis-calculator-signature).
Run: python3 demo-waste-stream-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# waste-stream-analysis-calculator-signature record 1: What A Waste Stream Analysis Calculator Is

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
    tt = inp.get("total")
    og = inp.get("organic_pct")
    rc = inp.get("recyclable_pct")
    hz = inp.get("hazardous_pct")
    if not _is_num(tt) or tt < 0 or tt > 100000:
        return {"error": "The total waste must be a number from zero to one hundred thousand."}
    if not _is_num(og) or og < 0 or og > 100:
        return {"error": "The organic share must be a number from zero to one hundred."}
    if not _is_num(rc) or rc < 0 or rc > 100:
        return {"error": "The recyclable share must be a number from zero to one hundred."}
    if not _is_num(hz) or hz < 0 or hz > 100:
        return {"error": "The hazardous share must be a number from zero to one hundred."}
    organic = _r5(tt * og / 100)
    recyclable = _r5(tt * rc / 100)
    hazardous = _r5(tt * hz / 100)
    landfill = _r5(tt - organic - recyclable - hazardous)
    return {"total": tt, "organic_pct": og, "recyclable_pct": rc, "hazardous_pct": hz,
            "organic": organic, "recyclable": recyclable, "landfill": landfill}
def _inputs_phrase(inp):
    return f"a total waste of {_fmt(inp.get('total'))}, an organic share of {_fmt(inp.get('organic_pct'))}, a recyclable share of {_fmt(inp.get('recyclable_pct'))}, and a hazardous share of {_fmt(inp.get('hazardous_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The organic waste is the total waste times the organic share over one hundred, which is {_fmt(res['organic'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The organic waste is the total waste times the organic share over one hundred, which is {_fmt(res['organic'])}." , f"The recyclable waste is the total waste times the recyclable share over one hundred, which is {_fmt(res['recyclable'])}." , f"The landfill waste is the total waste less the organic, recyclable, and hazardous waste, which is {_fmt(res['landfill'])}." ]
def alt_line(inp, res):
    return f"Check the organic waste the other way: the total waste times the organic share over one hundred is {_fmt(_r5(inp.get('total') * inp.get('organic_pct') / 100))}, which is the organic waste." 
def alt_agrees(inp, res):
    return abs(res["organic"] - _r5(inp["total"] * inp["organic_pct"] / 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"organic waste {_fmt(res['organic'])}", f"recyclable waste {_fmt(res['recyclable'])}", f"landfill waste {_fmt(res['landfill'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'total': 10000, 'organic_pct': 40, 'recyclable_pct': 30, 'hazardous_pct': 5}
    ref = calc_compute(tb)['organic']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'total': round(rng.uniform(0, 100000), 2), 'organic_pct': round(rng.uniform(0, 100), 2), 'recyclable_pct': round(rng.uniform(0, 100), 2), 'hazardous_pct': round(rng.uniform(0, 100), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['organic'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a organic waste above the textbook set and {100 - over} give one at or below it.'

inputs = {'total': 10000, 'organic_pct': 40, 'recyclable_pct': 30, 'hazardous_pct': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

