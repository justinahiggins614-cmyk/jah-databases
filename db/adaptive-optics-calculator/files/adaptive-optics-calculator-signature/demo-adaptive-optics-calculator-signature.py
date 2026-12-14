"""Demo program for the Adaptive Optics Calculator Database (adaptive-optics-calculator-signature).
Run: python3 demo-adaptive-optics-calculator-signature.py
The calculator computes from the numbers given.
"""
# adaptive-optics-calculator-signature record 1: What An Adaptive Optics Calculator Is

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
    actuators = inp.get("actuators")
    wavelength_nm = inp.get("wavelength_nm")
    aperture_m = inp.get("aperture_m")
    if not _is_whole(actuators) or actuators < 10 or actuators > 1000:
        return {"error": "The actuators must be a whole number from ten to one thousand."}
    if not _is_num(wavelength_nm) or wavelength_nm < 200 or wavelength_nm > 2000:
        return {"error": "The wavelength must be a number from two hundred to two thousand."}
    if not _is_num(aperture_m) or aperture_m < 0.5 or aperture_m > 10:
        return {"error": "The aperture must be a number from one half to ten."}
    wavefront_error_nm = _r5(wavelength_nm / (2 * math.sqrt(actuators)))
    strehl_ratio = _r5(math.exp(-math.pow(2 * math.pi * wavefront_error_nm / wavelength_nm, 2)))
    corrected_error_nm = _r5(wavefront_error_nm / 10)
    actuator_spacing_m = _r5(aperture_m / math.sqrt(actuators))
    return {"actuators": int(actuators), "wavelength_nm": wavelength_nm, "aperture_m": aperture_m, "wavefront_error_nm": wavefront_error_nm, "strehl_ratio": strehl_ratio, "corrected_error_nm": corrected_error_nm, "actuator_spacing_m": actuator_spacing_m}
def _inputs_phrase(inp):
    return f"An adaptive optics calculator with actuators {_fmt(inp.get('actuators'))}, wavelength {_fmt(inp.get('wavelength_nm'))} nanometres, aperture {_fmt(inp.get('aperture_m'))} metres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavefront error is {_fmt(inp.get('wavelength_nm'))} over twice the square root of {_fmt(inp.get('actuators'))}, which is {_fmt(res['wavefront_error_nm'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavefront error is {_fmt(inp.get('wavelength_nm'))} over twice the square root of {_fmt(inp.get('actuators'))}, which is {_fmt(res['wavefront_error_nm'])}.", f"The Strehl ratio is the exponential of minus the square of two pi times the error over the wavelength, which is {_fmt(res['strehl_ratio'])}.", f"The actuator spacing is {_fmt(inp.get('aperture_m'))} over the square root of {_fmt(inp.get('actuators'))}, which is {_fmt(res['actuator_spacing_m'])}."]
def alt_line(inp, res):
    return f"Check the Strehl ratio the other way: the exponential of minus the square of two pi times the error over the wavelength is {_fmt(_r5(math.exp(-math.pow(2 * math.pi * res['wavefront_error_nm'] / res['wavelength_nm'], 2))))}, which is the Strehl ratio."
def alt_agrees(inp, res):
    return abs(res['strehl_ratio'] - (math.exp(-math.pow(2 * math.pi * res['wavefront_error_nm'] / res['wavelength_nm'], 2)))) <= 0.00001 * max(1, abs(res['strehl_ratio']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavefront error {_fmt(res['wavefront_error_nm'])}", f"Strehl ratio {_fmt(res['strehl_ratio'])}", f"corrected error {_fmt(res['corrected_error_nm'])}", f"actuator spacing {_fmt(res['actuator_spacing_m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"actuators": rng.randrange(10, 1001), "wavelength_nm": rng.randrange(20000, 200001) / 100, "aperture_m": rng.randrange(50, 1001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['strehl_ratio'] > 0.9:
            over += 1
    return f'100 seeded adaptive optics calculators: {over} with Strehl ratio over 0.9 and {100 - over} at or under it.'

inputs = {'actuators': 100, 'wavelength_nm': 550, 'aperture_m': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

