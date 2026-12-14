"""Demo program for the Quantum Measurement Modeling Calculator Database (quantum-measurement-modeling-calculator-signature).
Run: python3 demo-quantum-measurement-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-measurement-modeling-calculator-signature record 1: What A Quantum Measurement Modeling Calculator Is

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
    detectors = inp.get("detectors")
    readings = inp.get("readings")
    errors = inp.get("errors")
    calibrated = inp.get("calibrated")
    if not _is_whole(detectors) or detectors < 2 or detectors > 1000:
        return {"error": "The detector count must be a whole number from two to one thousand."}
    if not _is_whole(readings) or readings < 2 or readings > 100000:
        return {"error": "The reading count must be a whole number from two to one hundred thousand."}
    if not _is_whole(errors) or errors < 0 or errors > 10000:
        return {"error": "The error count must be a whole number from zero to ten thousand."}
    if not _is_whole(calibrated) or calibrated < 0 or calibrated > 100000:
        return {"error": "The calibrated count must be a whole number from zero to one hundred thousand."}
    readings_per_detector = _r5(inp.get("readings") / inp.get("detectors") if inp.get("detectors") > 0 else 0)
    error_rate = _r5(inp.get("errors") / inp.get("readings") * 100 if inp.get("readings") > 0 else 0)
    calibrated_share = _r5(inp.get("calibrated") / inp.get("readings") * 100 if inp.get("readings") > 0 else 0)
    total_counts = _r5(inp.get("detectors") + inp.get("readings"))
    return {"detectors": detectors, "readings": readings, "errors": errors, "calibrated": calibrated, "readings_per_detector": readings_per_detector, "error_rate": error_rate, "calibrated_share": calibrated_share, "total_counts": total_counts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('detectors'))}, {_fmt(inp.get('readings'))}, {_fmt(inp.get('errors'))}, and {_fmt(inp.get('calibrated'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The readings per detector is {_fmt(res['readings_per_detector'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The readings per detector are the readings over the detectors, which is {_fmt(res['readings_per_detector'])}." , f"The error rate is the errors over the readings, times one hundred, which is {_fmt(res['error_rate'])}." , f"The calibrated share is the calibrated over the readings, times one hundred, which is {_fmt(res['calibrated_share'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the readings per detector times the detectors gives {_fmt(_r5(res['readings_per_detector'] * (inp.get('detectors'))))} which is the reading count." 
def alt_agrees(inp, res):
    return abs(_r5(res['readings_per_detector'] * (inp.get('detectors'))) - (inp.get('readings'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"readings per detector {_fmt(res['readings_per_detector'])}", f"error rate {_fmt(res['error_rate'])}", f"calibrated share {_fmt(res['calibrated_share'])}", f"total counts {_fmt(res['total_counts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'detectors': rng.randrange(2, 1001), 'readings': rng.randrange(2, 100001), 'errors': rng.randrange(0, 10001), 'calibrated': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["readings_per_detector"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a readings per detector above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'detectors': 10, 'readings': 10000, 'errors': 100, 'calibrated': 9500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

