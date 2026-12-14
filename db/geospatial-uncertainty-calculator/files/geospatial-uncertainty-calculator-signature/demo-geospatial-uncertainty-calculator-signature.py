"""Demo program for the Geospatial Uncertainty Calculator Database (geospatial-uncertainty-calculator-signature).
Run: python3 demo-geospatial-uncertainty-calculator-signature.py
The calculator computes from the numbers given.
"""
# geospatial-uncertainty-calculator-signature record 1: What A Geospatial Uncertainty Calculator Is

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
    n = inp.get("measurements")
    sd = inp.get("std_dev_m")
    z = inp.get("confidence_z")
    area = inp.get("area_km2")
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The measurements must be a whole number from one to one hundred thousand."}
    if not _is_num(sd) or sd < 0 or sd > 10000:
        return {"error": "The standard deviation must be a number from zero to ten thousand."}
    if not _is_num(z) or z < 0 or z > 10:
        return {"error": "The confidence factor must be a number from zero to ten."}
    if not _is_num(area) or area <= 0 or area > 1000000:
        return {"error": "The area must be a number greater than zero and no more than one million."}
    se = _r5(sd / math.sqrt(n))
    margin = _r5(z * se)
    width = _r5(2 * margin)
    scaled = _r5(margin * math.sqrt(n))
    return {"measurements": int(n), "std_dev_m": sd,
            "confidence_z": z, "area_km2": area,
            "standard_error_m": se, "margin_m": margin,
            "interval_width_m": width, "scaled_uncertainty_m": scaled}
def _inputs_phrase(inp):
    return f"an uncertainty of {_fmt(inp.get('measurements'))} measurements with deviation {_fmt(inp.get('std_dev_m'))} metres, confidence {_fmt(inp.get('confidence_z'))}, over {_fmt(inp.get('area_km2'))} square kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The standard error is {_fmt(inp.get('std_dev_m'))} over the square root of {_fmt(inp.get('measurements'))}, which is {_fmt(res['standard_error_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The standard error is {_fmt(inp.get('std_dev_m'))} over the square root of {_fmt(inp.get('measurements'))}, which is {_fmt(res['standard_error_m'])}." , f"The margin is {_fmt(inp.get('confidence_z'))} times {_fmt(res['standard_error_m'])}, which is {_fmt(res['margin_m'])}." , f"The interval width is two times {_fmt(res['margin_m'])}, which is {_fmt(res['interval_width_m'])}." ]
def alt_line(inp, res):
    return f"Check the margin the other way: the interval width over two is {_fmt(_r5(res['interval_width_m'] / 2))}, which is the margin." 
def alt_agrees(inp, res):
    return abs(_r5(res["interval_width_m"] / 2) - res["margin_m"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"standard error {_fmt(res['standard_error_m'])}", f"margin {_fmt(res['margin_m'])}", f"interval width {_fmt(res['interval_width_m'])}", f"scaled uncertainty {_fmt(res['scaled_uncertainty_m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 100001)
        sd = rng.randrange(0, 100001) / 10
        if sd / math.sqrt(n) > 1:
            over += 1
    return f'100 seeded uncertainties: {over} with a standard error over one metre and {100 - over} at or under it.'

inputs = {'measurements': 100, 'std_dev_m': 10, 'confidence_z': 1.96, 'area_km2': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

