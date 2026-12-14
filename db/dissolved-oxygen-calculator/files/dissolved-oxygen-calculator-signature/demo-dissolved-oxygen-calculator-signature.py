"""Demo program for the Dissolved Oxygen Calculator Database (dissolved-oxygen-calculator-signature).
Run: python3 demo-dissolved-oxygen-calculator-signature.py
The calculator computes from the numbers given.
"""
# dissolved-oxygen-calculator-signature record 1: What A Dissolved Oxygen Calculator Is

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
    t = inp.get("temp_c")
    s = inp.get("salinity_ppt")
    p = inp.get("pressure_atm")
    m = inp.get("measured_do")
    if not _is_num(t) or t < 0 or t > 40:
        return {"error": "The temperature must be a number from zero to forty."}
    if not _is_num(s) or s < 0 or s > 40:
        return {"error": "The salinity must be a number from zero to forty."}
    if not _is_num(p) or p < 0.5 or p > 2:
        return {"error": "The pressure must be a number from one half to two."}
    if not _is_num(m) or m < 0 or m > 20:
        return {"error": "The measured oxygen must be a number from zero to twenty."}
    poly = 14.652 - 0.41022 * t + 0.007991 * t * t - 0.000077774 * t * t * t
    sat = _r5(poly * (1 - 0.0053 * s) * p)
    pct = _r5(m / sat * 100)
    deficit = _r5(sat - m)
    return {"temp_c": t, "salinity_ppt": s, "pressure_atm": p, "measured_do": m,
            "do_saturation": sat, "percent_saturation": pct, "oxygen_deficit": deficit}
def _inputs_phrase(inp):
    return f"water at {_fmt(inp.get('temp_c'))} degrees with {_fmt(inp.get('salinity_ppt'))} parts per thousand of salt at {_fmt(inp.get('pressure_atm'))} atmospheres and measured oxygen {_fmt(inp.get('measured_do'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The saturation is the temperature curve thinned by salt and scaled by pressure, which is {_fmt(res['do_saturation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The saturation curve at {_fmt(inp.get('temp_c'))} degrees, thinned by {_fmt(inp.get('salinity_ppt'))} parts per thousand of salt and scaled by {_fmt(inp.get('pressure_atm'))} atmospheres, is {_fmt(res['do_saturation'])}." , f"The measured oxygen {_fmt(inp.get('measured_do'))} over the saturation {_fmt(res['do_saturation'])}, times one hundred, is {_fmt(res['percent_saturation'])} percent." , f"The saturation {_fmt(res['do_saturation'])} minus the measured oxygen {_fmt(inp.get('measured_do'))} is {_fmt(res['oxygen_deficit'])}." ]
def alt_line(inp, res):
    return f"Check the saturation the other way: the deficit plus the measured oxygen is {_fmt(_r5(res['oxygen_deficit'] + res['measured_do']))}, which is the saturation." 
def alt_agrees(inp, res):
    return abs(res["do_saturation"] - _r5(res["oxygen_deficit"] + res["measured_do"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"saturation {_fmt(res['do_saturation'])}", f"percent saturation {_fmt(res['percent_saturation'])}", f"oxygen deficit {_fmt(res['oxygen_deficit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(0, 401) / 10
        s = rng.randrange(0, 401) / 10
        p = rng.randrange(50, 201) / 100
        m = rng.randrange(0, 2001) / 100
        poly = 14.652 - 0.41022 * t + 0.007991 * t * t - 0.000077774 * t * t * t
        sat = _r5(poly * (1 - 0.0053 * s) * p)
        if m / sat * 100 > 50:
            over += 1
    return f'100 seeded samples: {over} over half saturated and {100 - over} at or under half.'

inputs = {'temp_c': 20, 'salinity_ppt': 0, 'pressure_atm': 1, 'measured_do': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

