"""Demo program for the Optical Coating Calculator Database (optical-coating-calculator-signature).
Run: python3 demo-optical-coating-calculator-signature.py
The calculator computes from the numbers given.
"""
# optical-coating-calculator-signature record 1: What An Optical Coating Calculator Is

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
    lam = inp.get("wavelength_nm")
    n = inp.get("refractive_index")
    layers = inp.get("layers")
    th = inp.get("thickness_nm")
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if not _is_num(n) or n < 0.5 or n > 5:
        return {"error": "The refractive index must be a number from one half to five."}
    if not _is_whole(layers) or layers < 1 or layers > 100:
        return {"error": "The layers must be a whole number from one to one hundred."}
    if not _is_num(th) or th < 0 or th > 1000:
        return {"error": "The thickness must be a number from zero to one thousand."}
    qw = _r5(lam / (4 * n))
    R = _r5(((n - 1) / (n + 1)) ** 2)
    stack = _r5(1 - (1 - R) ** layers)
    total = _r5(layers * th)
    return {"wavelength_nm": lam, "refractive_index": n, "layers": int(layers), "thickness_nm": th,
            "quarter_wave_nm": qw, "reflectance": R, "stack_reflectance": stack,
            "total_thickness_nm": total}
def _inputs_phrase(inp):
    return f"a coating for {_fmt(inp.get('wavelength_nm'))} nanometres with an index of {_fmt(inp.get('refractive_index'))}, {_fmt(inp.get('layers'))} layers of {_fmt(inp.get('thickness_nm'))} nanometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The quarter wave thickness is the wavelength over four times the index, which is {_fmt(res['quarter_wave_nm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The quarter wave thickness is {_fmt(inp.get('wavelength_nm'))} over four times {_fmt(inp.get('refractive_index'))}, which is {_fmt(res['quarter_wave_nm'])}." , f"The reflectance is {_fmt(inp.get('refractive_index'))} minus one over {_fmt(inp.get('refractive_index'))} plus one squared, which is {_fmt(res['reflectance'])}." , f"The stack reflectance is one minus one minus {_fmt(res['reflectance'])} to the power of {_fmt(inp.get('layers'))}, which is {_fmt(res['stack_reflectance'])}." ]
def alt_line(inp, res):
    return f"Check the total thickness the other way: the layers times the thickness is {_fmt(_r5(inp.get('layers') * inp.get('thickness_nm')))}, which is the total thickness." 
def alt_agrees(inp, res):
    return abs(res["total_thickness_nm"] - inp["layers"] * inp["thickness_nm"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"quarter wave thickness {_fmt(res['quarter_wave_nm'])}", f"reflectance {_fmt(res['reflectance'])}", f"stack reflectance {_fmt(res['stack_reflectance'])}", f"total thickness {_fmt(res['total_thickness_nm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(5, 51) / 10
        if ((n - 1) / (n + 1)) ** 2 > 0.1:
            over += 1
    return f'100 seeded coatings: {over} with reflectance over one tenth and {100 - over} at or under it.'

inputs = {'wavelength_nm': 550, 'refractive_index': 1.38, 'layers': 4, 'thickness_nm': 99.64}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

