"""Demo program for the Light Color Calculator Database (light-color-calculator-signature).
Run: python3 demo-light-color-calculator-signature.py
The calculator computes from the numbers given.
"""
# light-color-calculator-signature record 1: What A Light Color Calculator Is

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
    wl = inp.get("wavelength_nm")
    inten = inp.get("intensity")
    dis = inp.get("distance")
    if not _is_whole(wl) or wl < 380 or wl > 1520:
        return {"error": "The wavelength must be a whole number from three hundred eighty to one thousand five hundred twenty."}
    if not _is_num(inten) or inten < 0.1 or inten > 1000:
        return {"error": "The intensity must be a number from one tenth to one thousand."}
    if not _is_num(dis) or dis < 0.1 or dis > 100:
        return {"error": "The distance must be a number from one tenth to one hundred."}
    freq = _r5(299792.458 / wl)
    energy = _r5(1239.84 / wl)
    illum = _r5(inten / (dis * dis))
    total = _r5(inten * dis)
    return {"wavelength_nm": wl, "intensity": inten, "distance": dis,
            "frequency_thz": freq, "energy_ev": energy,
            "illuminance": illum, "total_light": total}
def _inputs_phrase(inp):
    return f"a light of wavelength {_fmt(inp.get('wavelength_nm'))} with intensity {_fmt(inp.get('intensity'))} at distance {_fmt(inp.get('distance'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The frequency is two hundred ninety-nine thousand seven hundred ninety-two point four five eight over {_fmt(inp.get('wavelength_nm'))}, which is {_fmt(res['frequency_thz'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The frequency is two hundred ninety-nine thousand seven hundred ninety-two point four five eight over {_fmt(inp.get('wavelength_nm'))}, which is {_fmt(res['frequency_thz'])}." , f"The energy is one thousand two hundred thirty-nine point eight four over {_fmt(inp.get('wavelength_nm'))}, which is {_fmt(res['energy_ev'])}." , f"The illuminance is {_fmt(inp.get('intensity'))} over {_fmt(inp.get('distance'))} squared, which is {_fmt(res['illuminance'])}." ]
def alt_line(inp, res):
    return f"Check the intensity the other way: the illuminance times the distance squared is {_fmt(_r5(res['illuminance'] * res['distance'] * res['distance']))}, which is the intensity." 
def alt_agrees(inp, res):
    return abs(res["intensity"] - res["illuminance"] * res["distance"] ** 2) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"frequency {_fmt(res['frequency_thz'])}", f"energy {_fmt(res['energy_ev'])}", f"illuminance {_fmt(res['illuminance'])}", f"total light {_fmt(res['total_light'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"wavelength_nm": rng.randrange(380, 1521), "intensity": rng.randrange(10, 100001) / 100, "distance": rng.randrange(10, 10001) / 100}
        res = calc_compute(inp)
        if res["total_light"] > 100:
            over += 1
    return f'100 seeded light color calculators: {over} over one hundred light units in total and {100 - over} at or under one hundred light units in total.'

inputs = {'wavelength_nm': 760, 'intensity': 100, 'distance': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

