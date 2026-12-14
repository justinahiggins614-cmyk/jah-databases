"""Demo program for the Space Weather Calculator Database (space-weather-calculator-signature).
Run: python3 demo-space-weather-calculator-signature.py
The calculator computes from the numbers given.
"""
# space-weather-calculator-signature record 1: What A Space Weather Calculator Is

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
    v = inp.get("wind_speed")
    n = inp.get("density")
    bz = inp.get("bz")
    kp = inp.get("kp")
    for k, val, lo, hi in (("wind speed", v, 200, 1000), ("density", n, 0.1, 100), ("Bz", bz, -50, 50), ("Kp index", kp, 0, 9)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    pres = _r5(1.67e-6 * n * v * v)
    ef = _r5(-v * bz / 1000)
    coup = _r5(abs(bz) * kp)
    geo = _r5(kp + abs(bz) / 10)
    return {"wind_speed": v, "density": n, "bz": bz, "kp": kp,
            "dynamic_pressure": pres, "e_field": ef, "coupling": coup, "geo_index": geo}
def _inputs_phrase(inp):
    return f"wind {_fmt(inp.get('wind_speed'))}, density {_fmt(inp.get('density'))}, field {_fmt(inp.get('bz'))}, and storm {_fmt(inp.get('kp'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The push is one point six seven millionths times the density times the wind squared, which is {_fmt(res['dynamic_pressure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The push is one point six seven millionths times the density times the wind squared, which is {_fmt(res['dynamic_pressure'])}." , f"The voltage is the wind times the field over one thousand with the sign flipped, which is {_fmt(res['e_field'])}." , f"The coupling is the size of the field times the storm count, which is {_fmt(res['coupling'])}." ]
def alt_line(inp, res):
    return f"Check the voltage the other way: the wind times the field over one thousand with the sign flipped is {_fmt(res['e_field'])}." 
def alt_agrees(inp, res):
    return abs(_r5(-res["wind_speed"] * res["bz"] / 1000) - res["e_field"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"push {_fmt(res['dynamic_pressure'])}", f"voltage {_fmt(res['e_field'])}", f"coupling {_fmt(res['coupling'])}", f"storm scale {_fmt(res['geo_index'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(20000, 100001) / 100
        n = rng.randrange(10, 10001) / 100
        if 1.67e-6 * n * v * v > 2:
            over += 1
    return f'100 seeded winds: {over} push harder than two and {100 - over} push two or less.'

inputs = {'wind_speed': 400, 'density': 5, 'bz': -5, 'kp': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

