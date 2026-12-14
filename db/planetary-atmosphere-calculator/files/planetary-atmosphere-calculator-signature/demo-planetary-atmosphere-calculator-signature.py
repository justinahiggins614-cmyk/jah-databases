"""Demo program for the Planetary Atmosphere Calculator Database (planetary-atmosphere-calculator-signature).
Run: python3 demo-planetary-atmosphere-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-atmosphere-calculator-signature record 1: What A Planetary Atmosphere Calculator Is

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
    temp = inp.get("temp_k")
    molar = inp.get("molar_mass")
    g = inp.get("gravity")
    p0 = inp.get("surface_pressure")
    h = inp.get("height_km")
    if not _is_num(temp) or temp <= 0 or temp > 3000:
        return {"error": "The temperature must be a number greater than zero and no more than three thousand."}
    if not _is_num(molar) or molar <= 0 or molar > 100:
        return {"error": "The molar mass must be a number greater than zero and no more than one hundred."}
    if not _is_num(g) or g <= 0 or g > 50:
        return {"error": "The gravity must be a number greater than zero and no more than fifty."}
    if not _is_num(p0) or p0 <= 0 or p0 > 10000:
        return {"error": "The surface pressure must be a number greater than zero and no more than ten thousand."}
    if not _is_num(h) or h < 0 or h > 1000:
        return {"error": "The height must be a number from zero to one thousand."}
    H_km = _r5(8.314 * temp / ((molar / 1000) * g)) / 1000
    pressure = _r5(p0 * math.exp(-h / H_km))
    density_ratio = _r5(math.exp(-h / H_km))
    return {"temp_k": temp, "molar_mass": molar, "gravity": g,
            "surface_pressure": p0, "height_km": h, "scale_height_km": H_km,
            "pressure": pressure, "density_ratio": density_ratio}
def _inputs_phrase(inp):
    return f"an atmosphere at {_fmt(inp.get('temp_k'))} kelvin with molar mass {_fmt(inp.get('molar_mass'))} and gravity {_fmt(inp.get('gravity'))}, {_fmt(inp.get('height_km'))} kilometres up" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scale height is the gas constant times {_fmt(inp.get('temp_k'))} over the molar mass times the gravity, which is {_fmt(res['scale_height_km'])} kilometres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scale height is the gas constant times {_fmt(inp.get('temp_k'))} over the molar mass times the gravity, which is {_fmt(res['scale_height_km'])} kilometres." , f"The pressure is {_fmt(inp.get('surface_pressure'))} times e to the minus {_fmt(inp.get('height_km'))} over {_fmt(res['scale_height_km'])}, which is {_fmt(res['pressure'])}." , f"The density ratio is e to the minus {_fmt(inp.get('height_km'))} over {_fmt(res['scale_height_km'])}, which is {_fmt(res['density_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the pressure the other way: the surface pressure times the density ratio is {_fmt(_r5(res['surface_pressure'] * res['density_ratio']))}, which is the pressure." 
def alt_agrees(inp, res):
    return abs(res["surface_pressure"] * res["density_ratio"] - res["pressure"]) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scale height {_fmt(res['scale_height_km'])}", f"pressure {_fmt(res['pressure'])}", f"density ratio {_fmt(res['density_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(50, 3001)
        if t > 288:
            over += 1
    return f'100 seeded atmospheres: {over} warmer than two hundred and eighty-eight kelvin and {100 - over} at or under it.'

inputs = {'temp_k': 288, 'molar_mass': 29, 'gravity': 9.8, 'surface_pressure': 1013.25, 'height_km': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

