"""Demo program for the Material Properties Calculator Database (material-properties-calculator-signature).
Run: python3 demo-material-properties-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-properties-calculator-signature record 1: What A Material Properties Calculator Is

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
    den = inp.get("density")
    vol = inp.get("volume")
    tmp = inp.get("temp")
    if not _is_num(den) or den < 0.1 or den > 20:
        return {"error": "The density must be a number from one tenth to twenty."}
    if not _is_num(vol) or vol < 0.1 or vol > 1000:
        return {"error": "The volume must be a number from one tenth to one thousand."}
    if not _is_num(tmp) or tmp < -50 or tmp > 500:
        return {"error": "The temperature must be a number from minus fifty to five hundred."}
    mass = _r5(den * vol)
    weight = _r5(mass * 9.81)
    vpm = _r5(vol / mass)
    heat = _r5(mass * (tmp + 273.15))
    return {"density": den, "volume": vol, "temp": tmp,
            "mass": mass, "weight": weight,
            "volume_per_mass": vpm, "heat_proxy": heat}
def _inputs_phrase(inp):
    return f"a material of density {_fmt(inp.get('density'))} with volume {_fmt(inp.get('volume'))} at temperature {_fmt(inp.get('temp'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mass is {_fmt(inp.get('density'))} times {_fmt(inp.get('volume'))}, which is {_fmt(res['mass'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mass is {_fmt(inp.get('density'))} times {_fmt(inp.get('volume'))}, which is {_fmt(res['mass'])}." , f"The weight is {_fmt(res['mass'])} times nine point eight one, which is {_fmt(res['weight'])}." , f"The heat proxy is {_fmt(res['mass'])} times {_fmt(inp.get('temp'))} plus two hundred seventy-three point one five, which is {_fmt(res['heat_proxy'])}." ]
def alt_line(inp, res):
    return f"Check the volume the other way: the volume per mass times the mass is {_fmt(_r5(res['volume_per_mass'] * res['mass']))}, which is the volume." 
def alt_agrees(inp, res):
    return abs(res["volume"] - res["volume_per_mass"] * res["mass"]) <= 0.5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mass {_fmt(res['mass'])}", f"weight {_fmt(res['weight'])}", f"volume per mass {_fmt(res['volume_per_mass'])}", f"heat proxy {_fmt(res['heat_proxy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"density": rng.randrange(10, 2001) / 100, "volume": rng.randrange(10, 100001) / 100, "temp": rng.randrange(-5000, 50001) / 100}
        res = calc_compute(inp)
        if res["mass"] > 100:
            over += 1
    return f'100 seeded material properties calculators: {over} over one hundred mass units in total and {100 - over} at or under one hundred mass units in total.'

inputs = {'density': 2, 'volume': 10, 'temp': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

