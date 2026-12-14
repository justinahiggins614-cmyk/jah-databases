"""Demo program for the Magnetosphere Modeling Calculator Database (magnetosphere-modeling-calculator-signature).
Run: python3 demo-magnetosphere-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# magnetosphere-modeling-calculator-signature record 1: What A Magnetosphere Modeling Calculator Is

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
    p = inp.get("pressure")
    bz = inp.get("bz")
    v = inp.get("speed")
    tilt = inp.get("tilt")
    for k, val, lo, hi in (("solar wind pressure", p, 0.1, 100), ("Bz", bz, -50, 50), ("wind speed", v, 200, 1000), ("dipole tilt", tilt, -30, 30)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    stand = _r5(10.5 * math.pow(p, -1 / 6))
    km = _r5(stand * 6371)
    ef = _r5(-v * bz / 1000)
    tf = _r5(math.cos(math.radians(tilt)))
    return {"pressure": p, "bz": bz, "speed": v, "tilt": tilt,
            "standoff": stand, "standoff_km": km, "e_field": ef, "tilt_factor": tf}
def _inputs_phrase(inp):
    return f"pressure {_fmt(inp.get('pressure'))}, field {_fmt(inp.get('bz'))}, wind {_fmt(inp.get('speed'))}, and tilt {_fmt(inp.get('tilt'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The boundary is ten point five times the pressure to the minus one sixth, which is {_fmt(res['standoff'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The boundary is ten point five times the pressure to the minus one sixth, which is {_fmt(res['standoff'])}." , f"The boundary in lengths is the boundary times six thousand three hundred and seventy-one, which is {_fmt(res['standoff_km'])}." , f"The voltage is the wind times the field over one thousand with the sign flipped, which is {_fmt(res['e_field'])}." ]
def alt_line(inp, res):
    return f"Check the boundary in lengths the other way: the boundary times six thousand three hundred and seventy-one is {_fmt(res['standoff_km'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["standoff"] * 6371) - res["standoff_km"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"boundary {_fmt(res['standoff'])}", f"boundary in lengths {_fmt(res['standoff_km'])}", f"voltage {_fmt(res['e_field'])}", f"tilt factor {_fmt(res['tilt_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(10, 10001) / 100
        if 10.5 * math.pow(p, -1 / 6) > 10:
            over += 1
    return f'100 seeded shields: {over} hold their boundary past ten and {100 - over} hold it ten or closer.'

inputs = {'pressure': 2, 'bz': -5, 'speed': 400, 'tilt': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

