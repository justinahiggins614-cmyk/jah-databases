"""Demo program for the Ceramic Engineering Calculator Database (ceramic-engineering-calculator-signature).
Run: python3 demo-ceramic-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# ceramic-engineering-calculator-signature record 1: What A Ceramic Engineering Calculator Is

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
    leng = inp.get("length")
    shr = inp.get("shrinkage")
    por = inp.get("porosity")
    if not _is_num(leng) or leng < 1 or leng > 1000:
        return {"error": "The length must be a number from one to one thousand."}
    if not _is_num(shr) or shr < 0 or shr > 0.5:
        return {"error": "The shrinkage must be a number from zero to one half."}
    if not _is_num(por) or por < 0 or por > 0.9:
        return {"error": "The porosity must be a number from zero to nine tenths."}
    fired = _r5(leng * (1 - shr))
    shrink_mm = _r5(leng * shr)
    solid = _r5(1 - por)
    ratio = _r5(1 / (1 - por))
    return {"length": leng, "shrinkage": shr, "porosity": por,
            "fired_length": fired, "shrinkage_mm": shrink_mm,
            "solid_fraction": solid, "density_ratio": ratio}
def _inputs_phrase(inp):
    return f"a piece {_fmt(inp.get('length'))} millimetres long with shrinkage {_fmt(inp.get('shrinkage'))} and porosity {_fmt(inp.get('porosity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fired length is {_fmt(inp.get('length'))} times one minus {_fmt(inp.get('shrinkage'))}, which is {_fmt(res['fired_length'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fired length is {_fmt(inp.get('length'))} times one minus {_fmt(inp.get('shrinkage'))}, which is {_fmt(res['fired_length'])}." , f"The shrinkage length is {_fmt(inp.get('length'))} times {_fmt(inp.get('shrinkage'))}, which is {_fmt(res['shrinkage_mm'])}." , f"The solid fraction is one minus {_fmt(inp.get('porosity'))}, which is {_fmt(res['solid_fraction'])}." ]
def alt_line(inp, res):
    return f"Check the fired length the other way: the length minus the shrinkage length is {_fmt(_r5(res['length'] - res['shrinkage_mm']))}, which is the fired length." 
def alt_agrees(inp, res):
    return abs(res["fired_length"] - (res["length"] - res["shrinkage_mm"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fired length {_fmt(res['fired_length'])}", f"shrinkage length {_fmt(res['shrinkage_mm'])}", f"solid fraction {_fmt(res['solid_fraction'])}", f"density ratio {_fmt(res['density_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"length": rng.randrange(100, 100001) / 100, "shrinkage": rng.randrange(0, 51) / 100, "porosity": rng.randrange(0, 91) / 100}
        res = calc_compute(inp)
        if res["density_ratio"] > 2:
            over += 1
    return f'100 seeded ceramic engineering calculators: {over} over two in density ratio and {100 - over} at or under two in density ratio.'

inputs = {'length': 100, 'shrinkage': 0.15, 'porosity': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

