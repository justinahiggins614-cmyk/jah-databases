"""Demo program for the Semiconductor Fabrication Yield Calculator Database (semiconductor-fabrication-yield-calculator-signature).
Run: python3 demo-semiconductor-fabrication-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# semiconductor-fabrication-yield-calculator-signature record 1: What A Semiconductor Fabrication Yield Calculator Is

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
    dd = inp.get("defect_density")
    da = inp.get("die_area")
    dies = inp.get("dies_per_wafer")
    if not _is_num(dd) or dd < 0 or dd > 10:
        return {"error": "The defect density must be a number from zero to ten."}
    if not _is_num(da) or da < 0.1 or da > 100:
        return {"error": "The die area must be a number from one tenth to one hundred."}
    if not _is_whole(dies) or dies < 1 or dies > 10000:
        return {"error": "The dies per wafer must be a whole number from one to ten thousand."}
    y = _r5(math.exp(-dd * da))
    good = _r5(y * dies)
    bad = _r5(dies - good)
    return {"defect_density": dd, "die_area": da, "dies_per_wafer": int(dies),
            "yield_fraction": y, "good_dies": good, "defective_dies": bad}
def _inputs_phrase(inp):
    return f"a run with {_fmt(inp.get('defect_density'))} defects per square centimetre, a die area of {_fmt(inp.get('die_area'))} square centimetres, and {_fmt(inp.get('dies_per_wafer'))} dies per wafer" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The yield fraction is the exponential of minus the defect density times the die area, which is {_fmt(res['yield_fraction'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The yield fraction is the exponential of minus the defect density {_fmt(inp.get('defect_density'))} times the die area {_fmt(inp.get('die_area'))}, which is {_fmt(res['yield_fraction'])}." , f"The good dies are the yield fraction {_fmt(res['yield_fraction'])} times the dies per wafer {_fmt(inp.get('dies_per_wafer'))}, which is {_fmt(res['good_dies'])}." , f"The defective dies are the dies per wafer {_fmt(inp.get('dies_per_wafer'))} minus the good dies {_fmt(res['good_dies'])}, which is {_fmt(res['defective_dies'])}." ]
def alt_line(inp, res):
    return f"Check the dies the other way: the good dies plus the defective dies is {_fmt(_r5(res['good_dies'] + res['defective_dies']))}, which is the dies per wafer." 
def alt_agrees(inp, res):
    return abs(res["dies_per_wafer"] - _r5(res["good_dies"] + res["defective_dies"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"yield fraction {_fmt(res['yield_fraction'])}", f"good dies {_fmt(res['good_dies'])}", f"defective dies {_fmt(res['defective_dies'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dd = rng.randrange(0, 1001) / 100
        da = rng.randrange(10, 10001) / 100
        dies = rng.randrange(1, 10001)
        y = _r5(math.exp(-dd * da))
        if y > 0.5:
            over += 1
    return f'100 seeded samples: {over} over half yield and {100 - over} at or under half.'

inputs = {'defect_density': 0.5, 'die_area': 1, 'dies_per_wafer': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

