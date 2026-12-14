"""Demo program for the Laser Metrology Calculator Database (laser-metrology-calculator-signature).
Run: python3 demo-laser-metrology-calculator-signature.py
The calculator computes from the numbers given.
"""
# laser-metrology-calculator-signature record 1: What A Laser Metrology Calculator Is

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
    pw = inp.get("power")
    dd = inp.get("distance")
    dv = inp.get("divergence")
    if not _is_num(pw) or pw < 0 or pw > 1000:
        return {"error": "The laser power must be a number from zero to one thousand."}
    if not _is_num(dd) or dd < 0 or dd > 1000:
        return {"error": "The distance must be a number from zero to one thousand."}
    if not _is_num(dv) or dv < 0 or dv > 10:
        return {"error": "The beam divergence must be a number from zero to ten."}
    if dd == 0 or dv == 0:
        return {"power": pw, "distance": dd, "divergence": dv,
                "spot": 0, "intensity": 0, "tof": 0}
    spot = _r5(2 * dd * dv)
    intensity = _r5((pw / 1000) / (math.pi * (dd * dv / 1000) ** 2))
    tof = _r5(2 * dd / 299792458 * 1000000000)
    return {"power": pw, "distance": dd, "divergence": dv,
            "spot": spot, "intensity": intensity, "tof": tof}
def _inputs_phrase(inp):
    return f"a laser power of {_fmt(inp.get('power'))}, a distance of {_fmt(inp.get('distance'))}, and a beam divergence of {_fmt(inp.get('divergence'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The spot diameter is twice the distance times the divergence, which is {_fmt(res['spot'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The spot diameter is twice the distance times the divergence, which is {_fmt(res['spot'])}." , f"The intensity is the power over the spot area, which is {_fmt(res['intensity'])}." , f"The time of flight is twice the distance over the speed of light, which is {_fmt(res['tof'])}." ]
def alt_line(inp, res):
    return f"Check the time of flight the other way: twice the distance over the speed of light is {_fmt(_r5(2 * inp.get('distance') / 299792458 * 1000000000))}, which is the time of flight." 
def alt_agrees(inp, res):
    return abs(res["tof"] - _r5(2 * inp["distance"] / 299792458 * 1000000000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"spot diameter {_fmt(res['spot'])}", f"intensity {_fmt(res['intensity'])}", f"time of flight {_fmt(res['tof'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'power': 5, 'distance': 100, 'divergence': 1}
    ref = calc_compute(tb)['spot']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'power': round(rng.uniform(0, 1000), 2), 'distance': round(rng.uniform(0, 1000), 2), 'divergence': round(rng.uniform(0, 10), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['spot'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a spot diameter above the textbook set and {100 - over} give one at or below it.'

inputs = {'power': 5, 'distance': 100, 'divergence': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

