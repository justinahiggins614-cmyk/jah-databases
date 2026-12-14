"""Demo program for the Electron Microscopy Calculator Database (electron-microscopy-calculator-signature).
Run: python3 demo-electron-microscopy-calculator-signature.py
The calculator computes from the numbers given.
"""
# electron-microscopy-calculator-signature record 1: What An Electron Microscopy Calculator Is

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
    v = inp.get("voltage")
    a = inp.get("angle")
    m = inp.get("magnification")
    if not _is_num(v) or v < 0 or v > 500:
        return {"error": "The accelerating voltage must be a number from zero to five hundred."}
    if not _is_num(a) or a < 0 or a > 100:
        return {"error": "The aperture angle must be a number from zero to one hundred."}
    if not _is_num(m) or m < 0 or m > 100000:
        return {"error": "The magnification must be a number from zero to one hundred thousand."}
    if v == 0 or a == 0 or m == 0:
        return {"voltage": v, "angle": a, "magnification": m,
                "wavelength": 0, "resolution": 0, "field": 0}
    wl = _r5(1.226 / math.sqrt(v * 1000 * (1 + 0.0000009788 * v * 1000)))
    res = _r5(0.61 * wl / (a / 1000))
    field = _r5(100000 / m)
    return {"voltage": v, "angle": a, "magnification": m,
            "wavelength": wl, "resolution": res, "field": field}
def _inputs_phrase(inp):
    return f"an accelerating voltage of {_fmt(inp.get('voltage'))}, an aperture angle of {_fmt(inp.get('angle'))}, and a magnification of {_fmt(inp.get('magnification'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is one point two two six over the root of the voltage times the relativistic factor, which is {_fmt(res['wavelength'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is one point two two six over the root of the voltage times the relativistic factor, which is {_fmt(res['wavelength'])}." , f"The resolution is nought point six one times the wavelength over the aperture angle in radians, which is {_fmt(res['resolution'])}." , f"The field of view is one hundred thousand over the magnification, which is {_fmt(res['field'])}." ]
def alt_line(inp, res):
    return f"Check the field of view the other way: one hundred thousand over the magnification is {_fmt(_r5(100000 / inp.get('magnification')))}, which is the field of view." 
def alt_agrees(inp, res):
    return abs(res["field"] - _r5(100000 / inp["magnification"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength'])}", f"resolution {_fmt(res['resolution'])}", f"field of view {_fmt(res['field'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'voltage': 200, 'angle': 10, 'magnification': 10000}
    ref = calc_compute(tb)['wavelength']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'voltage': round(rng.uniform(0, 500), 2), 'angle': round(rng.uniform(0, 100), 2), 'magnification': round(rng.uniform(0, 100000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['wavelength'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a wavelength above the textbook set and {100 - over} give one at or below it.'

inputs = {'voltage': 200, 'angle': 10, 'magnification': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

