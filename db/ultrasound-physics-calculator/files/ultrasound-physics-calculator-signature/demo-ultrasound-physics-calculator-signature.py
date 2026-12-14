"""Demo program for the Ultrasound Physics Calculator Database (ultrasound-physics-calculator-signature).
Run: python3 demo-ultrasound-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# ultrasound-physics-calculator-signature record 1: What A Ultrasound Physics Calculator Is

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
    f = inp.get("frequency_mhz")
    d = inp.get("depth_cm")
    if not _is_num(f) or f <= 0 or f > 100:
        return {"error": "The frequency must be a number greater than zero and no more than one hundred."}
    if not _is_num(d) or d <= 0 or d > 100:
        return {"error": "The depth must be a number greater than zero and no more than one hundred."}
    wl = _r5(1.54 / f)
    att = _r5(0.5 * f * d)
    rt = _r5(2 * d * 10 / 1.54)
    res = _r5(wl / 2)
    return {"frequency_mhz": f, "depth_cm": d, "wavelength_mm": wl,
            "attenuation_db": att, "round_trip_time_us": rt,
            "axial_resolution_mm": res}
def _inputs_phrase(inp):
    return f"a sound of {_fmt(inp.get('frequency_mhz'))} megahertz reaching {_fmt(inp.get('depth_cm'))} centimetres deep" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is one point five four over {_fmt(inp.get('frequency_mhz'))}, which is {_fmt(res['wavelength_mm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is one point five four over {_fmt(inp.get('frequency_mhz'))}, which is {_fmt(res['wavelength_mm'])}." , f"The attenuation is one half times {_fmt(inp.get('frequency_mhz'))} times {_fmt(inp.get('depth_cm'))}, which is {_fmt(res['attenuation_db'])}." , f"The round trip time is two times {_fmt(inp.get('depth_cm'))} times ten over one point five four, which is {_fmt(res['round_trip_time_us'])}." ]
def alt_line(inp, res):
    return f"Check the wavelength the other way: the wavelength times the frequency is {_fmt(_r5(res['wavelength_mm'] * res['frequency_mhz']))}, near one point five four." 
def alt_agrees(inp, res):
    return abs(res["wavelength_mm"] * res["frequency_mhz"] - 1.54) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength_mm'])}", f"attenuation {_fmt(res['attenuation_db'])}", f"round trip time {_fmt(res['round_trip_time_us'])}", f"axial resolution {_fmt(res['axial_resolution_mm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 10001) / 100
        if 1.54 / f > 0.3:
            over += 1
    return f'100 seeded sounds: {over} with a wavelength over three tenths and {100 - over} at or under it.'

inputs = {'frequency_mhz': 5, 'depth_cm': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

