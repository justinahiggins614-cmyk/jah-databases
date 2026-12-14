"""Demo program for the Instrument Calibration Calculator Database (instrument-calibration-calculator-signature).
Run: python3 demo-instrument-calibration-calculator-signature.py
The calculator computes from the numbers given.
"""
# instrument-calibration-calculator-signature record 1: What An Instrument Calibration Calculator Is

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
    ref = inp.get("reference")
    meas = inp.get("measured")
    points = inp.get("points")
    tol = inp.get("tolerance")
    if not _is_num(ref) or ref < 0 or ref > 1000000:
        return {"error": "The reference must be a number from zero to one million."}
    if not _is_num(meas) or meas < 0 or meas > 1000000:
        return {"error": "The measured must be a number from zero to one million."}
    if not _is_whole(points) or points < 2 or points > 1000:
        return {"error": "The points must be a whole number from two to one thousand."}
    if not _is_num(tol) or tol < 0 or tol > 100:
        return {"error": "The tolerance must be a number from zero to one hundred."}
    ae = _r5(meas - ref)
    re_ = _r5(abs(ae) / ref * 100) if ref != 0 else 0.0
    corr = _r5(ref - meas)
    factor = _r5(ref / meas) if meas != 0 else 0.0
    return {"reference": ref, "measured": meas,
            "points": int(points), "tolerance": tol,
            "absolute_error": ae, "relative_error_pct": re_,
            "correction": corr, "calibration_factor": factor}
def _inputs_phrase(inp):
    return f"a calibration of reference {_fmt(inp.get('reference'))} against measured {_fmt(inp.get('measured'))} over {_fmt(inp.get('points'))} points with tolerance {_fmt(inp.get('tolerance'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The absolute error is {_fmt(inp.get('measured'))} minus {_fmt(inp.get('reference'))}, which is {_fmt(res['absolute_error'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The absolute error is {_fmt(inp.get('measured'))} minus {_fmt(inp.get('reference'))}, which is {_fmt(res['absolute_error'])}." , f"The relative error is the absolute error over {_fmt(inp.get('reference'))} times one hundred, which is {_fmt(res['relative_error_pct'])}." , f"The correction is {_fmt(inp.get('reference'))} minus {_fmt(inp.get('measured'))}, which is {_fmt(res['correction'])}." ]
def alt_line(inp, res):
    return f"Check the error the other way: the correction plus the measured is {_fmt(_r5(res['correction'] + res['measured']))}, which is the reference." 
def alt_agrees(inp, res):
    return abs(_r5(res["correction"] + res["measured"]) - res["reference"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"absolute error {_fmt(res['absolute_error'])}", f"relative error {_fmt(res['relative_error_pct'])}", f"correction {_fmt(res['correction'])}", f"calibration factor {_fmt(res['calibration_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 100000001) / 100
        m = rng.randrange(0, 100000001) / 100
        if abs(m - r) > 100:
            over += 1
    return f'100 seeded calibrations: {over} with an absolute error over one hundred and {100 - over} at or under it.'

inputs = {'reference': 100, 'measured': 102, 'points': 10, 'tolerance': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

