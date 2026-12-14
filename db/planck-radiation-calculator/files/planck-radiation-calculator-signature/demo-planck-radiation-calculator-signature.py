"""Demo program for the Planck Radiation Calculator Database (planck-radiation-calculator-signature).
Run: python3 demo-planck-radiation-calculator-signature.py
The calculator computes from the numbers given.
"""
# planck-radiation-calculator-signature record 1: What A Planck Radiation Calculator Is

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
    freq = inp.get("freq")
    area = inp.get("area")
    if not _is_num(temp) or temp < 100 or temp > 10000:
        return {"error": "The temperature must be a number in its working range."}
    if not _is_num(freq) or freq < 1 or freq > 1000:
        return {"error": "The frequency must be a number in its working range."}
    if not _is_num(area) or area < 0.1 or area > 100:
        return {"error": "The area must be a number in its working range."}
    planck_factor = _r5(1 / (math.exp(freq / temp) - 1))
    spectral = _r5(pow(freq / 100, 3) * planck_factor)
    total = _r5(spectral * area)
    peak_freq = _r5(temp * 0.058)
    return {"temp": temp, "freq": freq, "area": area, "planck_factor": planck_factor, "spectral": spectral, "total": total, "peak_freq": peak_freq}
def _inputs_phrase(inp):
    return f"a Planck radiation of {_fmt(inp.get('temp'))} kelvin, {_fmt(inp.get('freq'))} units and {_fmt(inp.get('area'))} square units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The peak frequency from these inputs is {_fmt(res['peak_freq'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Planck factor is one over the exponential of {_fmt(inp.get('freq'))} over {_fmt(inp.get('temp'))} minus one, which is {_fmt(res['planck_factor'])}." , f"The spectral value is {_fmt(inp.get('freq'))} over one hundred cubed times {_fmt(res['planck_factor'])}, which is {_fmt(res['spectral'])}." , f"The total radiation is {_fmt(res['spectral'])} times {_fmt(inp.get('area'))}, which is {_fmt(res['total'])}." ]
def alt_line(inp, res):
    return f"Check the peak frequency the other way: {_fmt(_r5(res['temp'] * 0.058))} from the rounded measures, which is the peak frequency." 
def alt_agrees(inp, res):
    return abs(res["peak_freq"] - _r5(res['temp'] * 0.058)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Planck factor {_fmt(res['planck_factor'])}", f"spectral value {_fmt(res['spectral'])}", f"total radiation {_fmt(res['total'])}", f"peak frequency {_fmt(res['peak_freq'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10000, 1000001) / 100
        v1 = rng.randrange(100, 100001) / 100
        v2 = rng.randrange(10, 10001) / 100
        r = calc_compute({"temp": v0, "freq": v1, "area": v2})
        if 'planck_factor' in r and r['planck_factor'] > 1:
            over += 1
    return f'100 seeded planck radiation calculators: {over} with a Planck factor over one and {100 - over} at or under it.'

inputs = {'temp': 1000, 'freq': 100, 'area': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

