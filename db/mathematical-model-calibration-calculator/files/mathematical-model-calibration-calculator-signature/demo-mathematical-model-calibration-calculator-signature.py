"""Demo program for the Mathematical Model Calibration Calculator Database (mathematical-model-calibration-calculator-signature).
Run: python3 demo-mathematical-model-calibration-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-model-calibration-calculator-signature record 1: What A Mathematical Model Calibration Calculator Is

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
    params = inp.get("params")
    data_points = inp.get("data_points")
    error_pct = inp.get("error_pct")
    if not _is_whole(params) or params < 1 or params > 1000:
        return {"error": "The parameters must be a whole number from one to one thousand."}
    if not _is_whole(data_points) or data_points < 1 or data_points > 100000:
        return {"error": "The data points must be a whole number from one to one hundred thousand."}
    if not _is_num(error_pct) or error_pct < 0.01 or error_pct > 100:
        return {"error": "The error must be a number from one hundredth to one hundred."}
    points_per_param = _r5(data_points / params)
    fit_quality = _r5(100 - error_pct)
    total_error = _r5(error_pct * data_points / 100)
    calibrated = _r5(params * (100 - error_pct) / 100)
    return {"params": int(params), "data_points": int(data_points), "error_pct": error_pct, "points_per_param": points_per_param, "fit_quality": fit_quality, "total_error": total_error, "calibrated": calibrated}
def _inputs_phrase(inp):
    return f"A mathematical model calibration calculator with parameters {_fmt(inp.get('params'))}, data points {_fmt(inp.get('data_points'))}, error {_fmt(inp.get('error_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The points per parameter are {_fmt(inp.get('data_points'))} over {_fmt(inp.get('params'))}, which is {_fmt(res['points_per_param'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The points per parameter are {_fmt(inp.get('data_points'))} over {_fmt(inp.get('params'))}, which is {_fmt(res['points_per_param'])}.", f"The fit quality is one hundred minus {_fmt(inp.get('error_pct'))}, which is {_fmt(res['fit_quality'])}.", f"The total error is {_fmt(inp.get('error_pct'))} times {_fmt(inp.get('data_points'))} over one hundred, which is {_fmt(res['total_error'])}."]
def alt_line(inp, res):
    return f"Check the points per parameter the other way: the data points over the parameters is {_fmt(_r5(res['data_points'] / res['params']))}, which is the points per parameter."
def alt_agrees(inp, res):
    return abs(res['points_per_param'] - (res['data_points'] / res['params'])) <= 0.00001 * max(1, abs(res['points_per_param']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"points per parameter {_fmt(res['points_per_param'])}", f"fit quality {_fmt(res['fit_quality'])}", f"total error {_fmt(res['total_error'])}", f"calibrated parameters {_fmt(res['calibrated'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"params": rng.randrange(1, 1001), "data_points": rng.randrange(1, 100001), "error_pct": rng.randrange(1, 10001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['points_per_param'] > 50:
            over += 1
    return f'100 seeded mathematical model calibration calculators: {over} with points per parameter over 50 and {100 - over} at or under it.'

inputs = {'params': 20, 'data_points': 1000, 'error_pct': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

