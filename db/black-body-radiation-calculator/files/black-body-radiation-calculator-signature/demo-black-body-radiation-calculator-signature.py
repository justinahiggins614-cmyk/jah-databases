"""Demo program for the Black Body Radiation Calculator Database (black-body-radiation-calculator-signature).
Run: python3 demo-black-body-radiation-calculator-signature.py
The calculator computes from the numbers given.
"""
# black-body-radiation-calculator-signature record 1: What A Black Body Radiation Calculator Is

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
    temp = inp.get("temp")
    area = inp.get("area")
    wavelength = inp.get("wavelength")
    if not _is_num(temp) or temp < 100 or temp > 5000:
        return {"error": "The temperature must be a number in its working range."}
    if not _is_num(area) or area < 0.1 or area > 100:
        return {"error": "The area must be a number in its working range."}
    if not _is_num(wavelength) or wavelength < 0.1 or wavelength > 100:
        return {"error": "The wavelength must be a number in its working range."}
    power = _r5(0.0000000567 * pow(temp, 4) * area)
    peak = _r5(2898 / temp)
    radiance = _r5(power / area)
    photon_energy = _r5(1.24 / wavelength)
    return {"temp": temp, "area": area, "wavelength": wavelength, "power": power, "peak": peak, "radiance": radiance, "photon_energy": photon_energy}
def _inputs_phrase(inp):
    return f"a black body radiation of {_fmt(inp.get('temp'))} kelvin, {_fmt(inp.get('area'))} square units and {_fmt(inp.get('wavelength'))} micrometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The photon energy from these inputs is {_fmt(res['photon_energy'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The power is five point six seven times ten to the minus eight times {_fmt(inp.get('temp'))} to the fourth times {_fmt(inp.get('area'))}, which is {_fmt(res['power'])}." , f"The peak wavelength is two thousand eight hundred and ninety eight over {_fmt(inp.get('temp'))}, which is {_fmt(res['peak'])}." , f"The radiance is {_fmt(res['power'])} over {_fmt(inp.get('area'))}, which is {_fmt(res['radiance'])}." ]
def alt_line(inp, res):
    return f"Check the photon energy the other way: {_fmt(_r5(1.24 / res['wavelength']))} from the rounded measures, which is the photon energy." 
def alt_agrees(inp, res):
    return abs(res["photon_energy"] - _r5(1.24 / res['wavelength'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"power {_fmt(res['power'])}", f"peak wavelength {_fmt(res['peak'])}", f"radiance {_fmt(res['radiance'])}", f"photon energy {_fmt(res['photon_energy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10000, 500001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(10, 10001) / 100
        r = calc_compute({"temp": v0, "area": v1, "wavelength": v2})
        if 'power' in r and r['power'] > 50:
            over += 1
    return f'100 seeded black body radiation calculators: {over} with a power over fifty and {100 - over} at or under it.'

inputs = {'temp': 1000, 'area': 2, 'wavelength': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

