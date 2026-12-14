"""Demo program for the Land Cover Classification Calculator Database (land-cover-classification-calculator-signature).
Run: python3 demo-land-cover-classification-calculator-signature.py
The calculator computes from the numbers given.
"""
# land-cover-classification-calculator-signature record 1: What A Land Cover Classification Calculator Is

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
    nir = inp.get("nir")
    red = inp.get("red")
    grn = inp.get("green")
    for k, v in (("near infrared", nir), ("red", red), ("green", grn)):
        if not _is_num(v) or v < 0 or v > 1:
            return {"error": "The " + k + " must be a number from zero to one."}
    ndvi = _r5((nir - red) / (nir + red)) if nir + red > 0 else 0
    if ndvi < 0:
        cls = 0
    elif ndvi < 0.2:
        cls = 1
    elif ndvi < 0.5:
        cls = 2
    else:
        cls = 3
    veg = _r5(ndvi * 100) if ndvi > 0 else 0
    ratio = _r5(nir / red) if red > 0 else 0
    return {"nir": nir, "red": red, "green": grn,
            "ndvi": ndvi, "class_code": cls, "vegetation_pct": veg, "nir_red_ratio": ratio}
def _inputs_phrase(inp):
    return f"a pixel with near infrared {_fmt(inp.get('nir'))}, red {_fmt(inp.get('red'))}, and green {_fmt(inp.get('green'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The vegetation index is the near infrared less the red over the near infrared plus the red, which is {_fmt(res['ndvi'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The vegetation index is the near infrared less the red over the near infrared plus the red, which is {_fmt(res['ndvi'])}." , f"The class code follows the vegetation index: below zero water, below two tenths bare, below one half sparse, else dense, which is {_fmt(res['class_code'])}." , f"The near infrared over red ratio is {_fmt(res['nir_red_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the vegetation percent the other way: the vegetation index times one hundred is {_fmt(_r5(res['ndvi'] * 100))} when the index is positive, which is the vegetation percent." 
def alt_agrees(inp, res):
    return abs(res["vegetation_pct"] - (_r5(res["ndvi"] * 100) if res["ndvi"] > 0 else 0)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"vegetation index {_fmt(res['ndvi'])}", f"class code {_fmt(res['class_code'])}", f"vegetation percent {_fmt(res['vegetation_pct'])}", f"near infrared over red ratio {_fmt(res['nir_red_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        nir = rng.randrange(0, 101) / 100
        red = rng.randrange(0, 101) / 100
        if nir + red > 0 and (nir - red) / (nir + red) >= 0.5:
            over += 1
    return f'100 seeded pixels: {over} read as dense green and {100 - over} read as thinner cover.'

inputs = {'nir': 0.4, 'red': 0.2, 'green': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

