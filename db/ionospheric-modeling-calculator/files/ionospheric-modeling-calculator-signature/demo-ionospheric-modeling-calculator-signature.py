"""Demo program for the Ionospheric Modeling Calculator Database (ionospheric-modeling-calculator-signature).
Run: python3 demo-ionospheric-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# ionospheric-modeling-calculator-signature record 1: What An Ionospheric Modeling Calculator Is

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
    f = inp.get("f107")
    alt = inp.get("altitude")
    lat = inp.get("latitude")
    ne = inp.get("electron_density")
    for k, val, lo, hi in (("solar flux", f, 50, 300), ("altitude", alt, 100, 2000), ("latitude", lat, -80, 80), ("electron density", ne, 1, 10000)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    fof2 = _r5(0.898 * math.sqrt(ne / 100))
    muf = _r5(1 / math.cos(math.radians(lat)))
    tec = _r5(ne * alt / 1000)
    plasma = _r5(0.0284 * math.sqrt(ne))
    return {"f107": f, "altitude": alt, "latitude": lat, "electron_density": ne,
            "fof2": fof2, "muf_factor": muf, "tec": tec, "plasma_freq": plasma}
def _inputs_phrase(inp):
    return f"flux {_fmt(inp.get('f107'))}, altitude {_fmt(inp.get('altitude'))}, latitude {_fmt(inp.get('latitude'))}, and charge {_fmt(inp.get('electron_density'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The bounce is nought point eight nine eight times the root of the charge over one hundred, which is {_fmt(res['fof2'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bounce is nought point eight nine eight times the root of the charge over one hundred, which is {_fmt(res['fof2'])}." , f"The reach is one over the cosine of the latitude, which is {_fmt(res['muf_factor'])}." , f"The column is the charge times the altitude over one thousand, which is {_fmt(res['tec'])}." ]
def alt_line(inp, res):
    return f"Check the column the other way: the charge times the altitude over one thousand is {_fmt(res['tec'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["electron_density"] * res["altitude"] / 1000) - res["tec"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"bounce {_fmt(res['fof2'])}", f"reach {_fmt(res['muf_factor'])}", f"column {_fmt(res['tec'])}", f"plasma tone {_fmt(res['plasma_freq'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ne = rng.randrange(100, 1000001) / 100
        if 0.898 * math.sqrt(ne / 100) > 3:
            over += 1
    return f'100 seeded skies: {over} bounce higher than three and {100 - over} bounce three or less.'

inputs = {'f107': 100, 'altitude': 300, 'latitude': 40, 'electron_density': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

