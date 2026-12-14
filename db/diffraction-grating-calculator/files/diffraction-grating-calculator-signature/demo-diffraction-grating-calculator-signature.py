"""Demo program for the Diffraction Grating Calculator Database (diffraction-grating-calculator-signature).
Run: python3 demo-diffraction-grating-calculator-signature.py
The calculator computes from the numbers given.
"""
# diffraction-grating-calculator-signature record 1: What A Diffraction Grating Calculator Is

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
    spacing_nm = inp.get("spacing_nm")
    wavelength_nm = inp.get("wavelength_nm")
    order = inp.get("order")
    if not _is_num(spacing_nm) or spacing_nm < 400 or spacing_nm > 10000:
        return {"error": "The grating spacing must be a number from four hundred to ten thousand."}
    if not _is_num(wavelength_nm) or wavelength_nm < 75 or wavelength_nm > 700:
        return {"error": "The wavelength must be a number from seventy-five to seven hundred."}
    if not _is_whole(order) or order < 1 or order > 5:
        return {"error": "The order must be a whole number from one to five."}
    sin_theta = _r5(order * wavelength_nm / spacing_nm)
    if sin_theta > 1:
        return {"error": "The order times the wavelength must not exceed the grating spacing."}
    theta_deg = _r5(math.asin(sin_theta) * 180 / math.pi)
    spacing_um = _r5(spacing_nm / 1000)
    max_order = _r5(math.floor(spacing_nm / wavelength_nm))
    return {"spacing_nm": spacing_nm, "wavelength_nm": wavelength_nm, "order": int(order), "sin_theta": sin_theta, "theta_deg": theta_deg, "spacing_um": spacing_um, "max_order": max_order}
def _inputs_phrase(inp):
    return f"A diffraction grating calculator with grating spacing {_fmt(inp.get('spacing_nm'))} nanometres, wavelength {_fmt(inp.get('wavelength_nm'))} nanometres, order {_fmt(inp.get('order'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sine is {_fmt(inp.get('order'))} times {_fmt(inp.get('wavelength_nm'))} over {_fmt(inp.get('spacing_nm'))}, which is {_fmt(res['sin_theta'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sine is {_fmt(inp.get('order'))} times {_fmt(inp.get('wavelength_nm'))} over {_fmt(inp.get('spacing_nm'))}, which is {_fmt(res['sin_theta'])}.", f"The angle is the inverse sine of {_fmt(res['sin_theta'])}, which is {_fmt(res['theta_deg'])}.", f"The largest order is the spacing over the wavelength, rounded down, which is {_fmt(res['max_order'])}."]
def alt_line(inp, res):
    return f"Check the sine of the angle the other way: the order times the wavelength over the spacing is {_fmt(_r5(res['order'] * res['wavelength_nm'] / res['spacing_nm']))}, which is the sine of the angle."
def alt_agrees(inp, res):
    return abs(res['sin_theta'] - (res['order'] * res['wavelength_nm'] / res['spacing_nm'])) <= 0.00001 * max(1, abs(res['sin_theta']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sine of the angle {_fmt(res['sin_theta'])}", f"diffraction angle {_fmt(res['theta_deg'])}", f"spacing in micrometres {_fmt(res['spacing_um'])}", f"largest order {_fmt(res['max_order'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"spacing_nm": rng.randrange(40000, 1000001) / 100, "wavelength_nm": rng.randrange(7500, 70001) / 100, "order": rng.randrange(1, 6)}
        res = calc_compute(inp)
        if "error" not in res and res['sin_theta'] > 0.2:
            over += 1
    return f'100 seeded diffraction grating calculators: {over} with sine of the angle over 0.2 and {100 - over} at or under it.'

inputs = {'spacing_nm': 2000, 'wavelength_nm': 300, 'order': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

