"""Demo program for the Radiocarbon Calibration Calculator Database (radiocarbon-calibration-calculator-signature).
Run: python3 demo-radiocarbon-calibration-calculator-signature.py
The calculator computes from the numbers given.
"""
# radiocarbon-calibration-calculator-signature record 1: What A Radiocarbon Calibration Calculator Is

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
    raw_age = inp.get("raw_age")
    if not _is_whole(raw_age) or raw_age < 100 or raw_age > 60000:
        return {"error": "The raw age must be a whole number from one hundred to sixty thousand."}
    calibration = inp.get("calibration")
    if not _is_whole(calibration) or calibration < -500 or calibration > 500:
        return {"error": "The calibration must be a whole number from minus five hundred to five hundred."}
    samples = inp.get("samples")
    if not _is_whole(samples) or samples < 1 or samples > 1000:
        return {"error": "The samples must be a whole number from one to one thousand."}
    calib = _r5(raw_age + calibration)
    off = _r5(calibration / raw_age * 100)
    cps = _r5(calib / samples)
    rps = _r5(raw_age / samples)
    return {"raw_age": int(raw_age), "calibration": int(calibration), "samples": int(samples), "calibrated": calib, "offset_pct": off, "calibrated_per_sample": cps, "raw_per_sample": rps}
def _inputs_phrase(inp):
    return f"a sample of {_fmt(inp.get('raw_age'))} raw years with a calibration of {_fmt(inp.get('calibration'))} years across {_fmt(inp.get('samples'))} samples" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The calibrated age is {_fmt(inp.get('raw_age'))} plus {_fmt(inp.get('calibration'))}, which is {_fmt(res['calibrated'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The calibrated age is {_fmt(inp.get('raw_age'))} plus {_fmt(inp.get('calibration'))}, which is {_fmt(res['calibrated'])}." , f"The offset percent is {_fmt(inp.get('calibration'))} over {_fmt(inp.get('raw_age'))} times one hundred, which is {_fmt(res['offset_pct'])}." , f"The calibrated age per sample is {_fmt(res['calibrated'])} over {_fmt(inp.get('samples'))}, which is {_fmt(res['calibrated_per_sample'])}." ]
def alt_line(inp, res):
    return f"Check the calibration the other way: the calibrated age minus the raw age is {_fmt(_r5(res['calibrated'] - res['raw_age']))}, which is the calibration." 
def alt_agrees(inp, res):
    return abs((res["calibrated"] - res["raw_age"]) - res["calibration"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"calibrated age {_fmt(res['calibrated'])}", f"offset percent {_fmt(res['offset_pct'])}", f"calibrated age per sample {_fmt(res['calibrated_per_sample'])}", f"raw age per sample {_fmt(res['raw_per_sample'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(100, 60001)
        c = rng.randrange(-500, 501)
        if c / r * 100 > 1:
            over += 1
    return f'100 seeded samples: {over} with an offset over one percent and {100 - over} at or under it.'

inputs = {'raw_age': 5000, 'calibration': 120, 'samples': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

