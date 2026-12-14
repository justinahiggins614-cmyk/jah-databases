"""Demo program for the Forensic Measurement Calculator Database (forensic-measurement-calculator-signature).
Run: python3 demo-forensic-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# forensic-measurement-calculator-signature record 1: What A Forensic Measurement Calculator Is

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
    measurements = inp.get("measurements")
    if not _is_whole(measurements) or measurements < 1 or measurements > 100000:
        return {"error": "The measurements must be a whole number from one to one hundred thousand."}
    measurements = int(measurements)
    readings_per_measurement = inp.get("readings_per_measurement")
    if not _is_whole(readings_per_measurement) or readings_per_measurement < 1 or readings_per_measurement > 1000:
        return {"error": "The readings per measurement must be a whole number from one to one thousand."}
    readings_per_measurement = int(readings_per_measurement)
    error_pct = inp.get("error_pct")
    if not _is_num(error_pct) or error_pct < 0 or error_pct > 100:
        return {"error": "The error share must be a number from zero to one hundred."}
    total_readings = _r5(measurements * readings_per_measurement)
    errors = _r5(total_readings * error_pct / 100)
    good_readings = _r5(total_readings - errors)
    error_per_measurement = _r5(errors / measurements)
    return {"measurements": measurements, "readings_per_measurement": readings_per_measurement, "error_pct": error_pct, "total_readings": total_readings, "errors": errors, "good_readings": good_readings, "error_per_measurement": error_per_measurement}
def _inputs_phrase(inp):
    return f"a forensic measurement calculator of {_fmt(inp.get('measurements'))} measurements, {_fmt(inp.get('readings_per_measurement'))} readings, and {_fmt(inp.get('error_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total readings are {_fmt(inp.get('measurements'))} times {_fmt(inp.get('readings_per_measurement'))}, which is {_fmt(res['total_readings'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total readings are {_fmt(inp.get('measurements'))} times {_fmt(inp.get('readings_per_measurement'))}, which is {_fmt(res['total_readings'])}." , f"The errors are {_fmt(res['total_readings'])} times {_fmt(inp.get('error_pct'))} over one hundred, which is {_fmt(res['errors'])}." , f"The good readings are {_fmt(res['total_readings'])} minus {_fmt(res['errors'])}, which is {_fmt(res['good_readings'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the errors plus the good readings is {_fmt(_r5(res['errors'] + res['good_readings']))}, which is the total readings." 
def alt_agrees(inp, res):
    return abs(res["errors"] + res["good_readings"] - res["total_readings"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total readings {_fmt(res['total_readings'])}", f"errors {_fmt(res['errors'])}", f"good readings {_fmt(res['good_readings'])}", f"errors per measurement {_fmt(res['error_per_measurement'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        measurements = rng.randrange(1, 100001)
        readings_per_measurement = rng.randrange(1, 1001)
        error_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"measurements": measurements, "readings_per_measurement": readings_per_measurement, "error_pct": error_pct})
        if "error" not in res and res["total_readings"] > 1000.0:
            over += 1
    return f'100 seeded forensic measurement calculators: {over} with total readings over 1000 and {100 - over} at or under it.'

inputs = {'measurements': 100, 'readings_per_measurement': 10, 'error_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

