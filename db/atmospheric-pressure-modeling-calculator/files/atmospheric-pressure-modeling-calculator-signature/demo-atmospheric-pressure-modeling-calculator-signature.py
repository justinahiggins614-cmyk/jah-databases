"""Demo program for the Atmospheric Pressure Modeling Calculator Database (atmospheric-pressure-modeling-calculator-signature).
Run: python3 demo-atmospheric-pressure-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# atmospheric-pressure-modeling-calculator-signature record 1: What A Atmospheric Pressure Modeling Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    alt = inp.get("altitude_m")
    p0 = inp.get("sea_level_pressure_hpa")
    if not _is_num(alt) or alt < 0 or alt > 100000:
        return {"error": "The altitude must be a number from zero to one hundred thousand."}
    if not _is_num(p0) or p0 <= 0 or p0 > 2000:
        return {"error": "The sea-level pressure must be a number greater than zero and no more than two thousand."}
    p = _r5(p0 * math.exp(-alt / 8434.5))
    ratio = _r5(p / p0)
    drop = _r5(p0 - p)
    kpa = _r5(p / 10)
    return {"altitude_m": alt, "sea_level_pressure_hpa": p0,
            "pressure_hpa": p, "pressure_ratio": ratio,
            "pressure_drop_hpa": drop, "pressure_kpa": kpa}
def _inputs_phrase(inp):
    return f"the air {_fmt(inp.get('altitude_m'))} metres up, sea-level pressure {_fmt(inp.get('sea_level_pressure_hpa'))} hectopascals" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pressure is {_fmt(inp.get('sea_level_pressure_hpa'))} times the exponential of minus {_fmt(inp.get('altitude_m'))} over eight thousand four hundred and thirty-four point five, which is {_fmt(res['pressure_hpa'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pressure is {_fmt(inp.get('sea_level_pressure_hpa'))} times the exponential of minus {_fmt(inp.get('altitude_m'))} over eight thousand four hundred and thirty-four point five, which is {_fmt(res['pressure_hpa'])}." , f"The pressure ratio is {_fmt(res['pressure_hpa'])} over {_fmt(inp.get('sea_level_pressure_hpa'))}, which is {_fmt(res['pressure_ratio'])}." , f"The pressure drop is {_fmt(inp.get('sea_level_pressure_hpa'))} minus {_fmt(res['pressure_hpa'])}, which is {_fmt(res['pressure_drop_hpa'])}." ]
def alt_line(inp, res):
    return f"Check the pressure the other way: the pressure plus the pressure drop is {_fmt(_r5(res['pressure_hpa'] + res['pressure_drop_hpa']))}, which is the sea-level pressure." 
def alt_agrees(inp, res):
    return abs(res["pressure_hpa"] + res["pressure_drop_hpa"] - res["sea_level_pressure_hpa"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pressure {_fmt(res['pressure_hpa'])}", f"pressure ratio {_fmt(res['pressure_ratio'])}", f"pressure drop {_fmt(res['pressure_drop_hpa'])}", f"pressure in kilopascals {_fmt(res['pressure_kpa'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        alt = rng.randrange(0, 10000001) / 100
        if math.exp(-alt / 8434.5) < 0.5:
            over += 1
    return f'100 seeded climbs: {over} with less than half the sea-level pressure and {100 - over} at or over it.'

inputs = {'altitude_m': 1000, 'sea_level_pressure_hpa': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

