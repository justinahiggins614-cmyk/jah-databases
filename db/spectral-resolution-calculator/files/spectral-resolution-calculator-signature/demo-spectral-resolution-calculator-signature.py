"""Demo program for the Spectral Resolution Calculator Database (spectral-resolution-calculator-signature).
Run: python3 demo-spectral-resolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# spectral-resolution-calculator-signature record 1: What A Spectral Resolution Calculator Is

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
    lpm = inp.get("lines_per_mm")
    order = inp.get("order")
    beam = inp.get("beam_mm")
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if not _is_num(lpm) or lpm < 1 or lpm > 10000:
        return {"error": "The lines per millimetre must be a number from one to ten thousand."}
    if not _is_whole(order) or order < 1 or order > 10:
        return {"error": "The order must be a whole number from one to ten."}
    if not _is_num(beam) or beam < 0.1 or beam > 100:
        return {"error": "The beam width must be a number from one tenth to one hundred."}
    lines = _r5(lpm * beam)
    R = _r5(order * lines)
    dl_raw = lam / R
    dl = _r5(dl_raw)
    pm = _r5(dl_raw * 1000)
    return {"wavelength_nm": lam, "lines_per_mm": lpm, "order": int(order), "beam_mm": beam,
            "lines": lines, "resolving_power": R, "resolution_nm": dl,
            "resolution_pm": pm}
def _inputs_phrase(inp):
    return f"a grating of {_fmt(inp.get('lines_per_mm'))} lines per millimetre over {_fmt(inp.get('beam_mm'))} at {_fmt(inp.get('wavelength_nm'))} nanometres in order {_fmt(inp.get('order'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The lines are the lines per millimetre times the beam width, which is {_fmt(res['lines'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The lines are {_fmt(inp.get('lines_per_mm'))} times {_fmt(inp.get('beam_mm'))}, which is {_fmt(res['lines'])}." , f"The resolving power is {_fmt(inp.get('order'))} times {_fmt(res['lines'])}, which is {_fmt(res['resolving_power'])}." , f"The resolution is {_fmt(inp.get('wavelength_nm'))} over {_fmt(res['resolving_power'])}, which is {_fmt(res['resolution_nm'])}." ]
def alt_line(inp, res):
    return f"Check the picometres the other way: the wavelength over the resolving power times one thousand is {_fmt(_r5(inp.get('wavelength_nm') / res['resolving_power'] * 1000))}, which is the resolution in picometres." 
def alt_agrees(inp, res):
    return abs(res["resolution_pm"] - inp["wavelength_nm"] / res["resolving_power"] * 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"lines {_fmt(res['lines'])}", f"resolving power {_fmt(res['resolving_power'])}", f"resolution in nanometres {_fmt(res['resolution_nm'])}", f"resolution in picometres {_fmt(res['resolution_pm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lpm = rng.randrange(1, 10001)
        b = rng.randrange(1, 1001) / 10
        if lpm * b > 10000:
            over += 1
    return f'100 seeded gratings: {over} with lines over ten thousand and {100 - over} at or under it.'

inputs = {'wavelength_nm': 500, 'lines_per_mm': 1200, 'order': 2, 'beam_mm': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

