"""Demo program for the Antenna Calculator Database (antenna-calculator-signature).
Run: python3 demo-antenna-calculator-signature.py
The calculator computes from the numbers given.
"""
# antenna-calculator-signature record 1: What A Antenna Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    freq = inp.get("frequency_mhz")
    gain = inp.get("gain_dbi")
    eff = inp.get("efficiency_pct")
    if not _is_num(freq) or freq <= 0 or freq > 100000:
        return {"error": "The frequency must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(gain) or gain < -10 or gain > 50:
        return {"error": "The gain must be a number from minus ten to fifty."}
    if not _is_num(eff) or eff < 0 or eff > 100:
        return {"error": "The efficiency must be a number from zero to one hundred."}
    wl = _r5(299.792458 / freq)
    half = _r5(wl / 2)
    eff_gain = _r5(gain * eff / 100)
    aperture = _r5((10 ** (gain / 10)) * wl * wl / (4 * math.pi))
    return {"frequency_mhz": freq, "gain_dbi": gain, "efficiency_pct": eff,
            "wavelength_m": wl, "half_wave_m": half, "effective_gain": eff_gain,
            "aperture_m2": aperture}
def _inputs_phrase(inp):
    return f"an antenna at {_fmt(inp.get('frequency_mhz'))} megahertz with {_fmt(inp.get('gain_dbi'))} dBi of gain and {_fmt(inp.get('efficiency_pct'))} percent efficiency" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is the speed of light over {_fmt(inp.get('frequency_mhz'))}, which is {_fmt(res['wavelength_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is the speed of light over {_fmt(inp.get('frequency_mhz'))}, which is {_fmt(res['wavelength_m'])}." , f"The half-wave length is {_fmt(res['wavelength_m'])} over two, which is {_fmt(res['half_wave_m'])}." , f"The effective gain is {_fmt(inp.get('gain_dbi'))} times {_fmt(inp.get('efficiency_pct'))} percent, which is {_fmt(res['effective_gain'])}." ]
def alt_line(inp, res):
    return f"Check the half-wave length the other way: the wavelength over two is {_fmt(_r5(res['wavelength_m'] / 2))}, the half-wave length." 
def alt_agrees(inp, res):
    return res["half_wave_m"] == _r5(res["wavelength_m"] / 2)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength_m'])}", f"half-wave length {_fmt(res['half_wave_m'])}", f"effective gain {_fmt(res['effective_gain'])}", f"aperture {_fmt(res['aperture_m2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 10001)
        if 299.792458 / f < 0.1:
            over += 1
    return f'100 seeded antennas: {over} with a wavelength under a tenth of a metre and {100 - over} at or over it.'

inputs = {'frequency_mhz': 2400, 'gain_dbi': 3, 'efficiency_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

