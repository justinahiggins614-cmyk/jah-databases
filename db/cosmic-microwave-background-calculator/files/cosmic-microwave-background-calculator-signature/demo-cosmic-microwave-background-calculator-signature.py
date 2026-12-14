"""Demo program for the Cosmic Microwave Background Calculator Database (cosmic-microwave-background-calculator-signature).
Run: python3 demo-cosmic-microwave-background-calculator-signature.py
The calculator computes from the numbers given.
"""
# cosmic-microwave-background-calculator-signature record 1: What A Cosmic Microwave Background Calculator Is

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
    T = inp.get("temp_k")
    if not _is_num(T) or T < 0.1 or T > 100:
        return {"error": "The temperature must be a number from one tenth to one hundred."}
    peak = _r5(2898 / T)
    energy = _r5(0.075657 * T * T * T * T)
    photons = _r5(410.7 * (T / 2.725) * (T / 2.725) * (T / 2.725))
    freq = _r5(58.79 * T)
    return {"temp_k": T, "peak_um": peak, "energy_units": energy,
            "photon_density": photons, "freq_ghz": freq}
def _inputs_phrase(inp):
    return f"the afterglow of the early universe at {_fmt(inp.get('temp_k'))} kelvin" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The peak wavelength is two thousand eight hundred and ninety-eight over {_fmt(inp.get('temp_k'))}, which is {_fmt(res['peak_um'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The peak wavelength is two thousand eight hundred and ninety-eight over {_fmt(inp.get('temp_k'))}, which is {_fmt(res['peak_um'])}." , f"The energy is nought point nought seven five six five seven times {_fmt(inp.get('temp_k'))} to the fourth, which is {_fmt(res['energy_units'])}." , f"The peak frequency is fifty-eight point seven nine times {_fmt(inp.get('temp_k'))}, which is {_fmt(res['freq_ghz'])}." ]
def alt_line(inp, res):
    return f"Check the peak the other way: the peak wavelength times the temperature is {_fmt(_r5(res['peak_um'] * res['temp_k']))}, which is two thousand eight hundred and ninety-eight." 
def alt_agrees(inp, res):
    return abs(res["peak_um"] * res["temp_k"] - 2898) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"peak wavelength {_fmt(res['peak_um'])}", f"energy {_fmt(res['energy_units'])}", f"photon density {_fmt(res['photon_density'])}", f"peak frequency {_fmt(res['freq_ghz'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        T = rng.randrange(10, 10001) / 100
        if T > 2.725:
            over += 1
    return f'100 seeded skies: {over} warmer than two point seven two five kelvin and {100 - over} at or under it.'

inputs = {'temp_k': 2.725}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

