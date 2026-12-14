"""Demo program for the Timestamp Verification Calculator Database (timestamp-verification-calculator-signature).
Run: python3 demo-timestamp-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# timestamp-verification-calculator-signature record 1: What A Timestamp Verification Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("offset_a")
    if not _is_whole(_v) or _v < 0 or _v > 100000:
        return {"error": "The first offset in days must be a whole number from zero to one hundred thousand."}
    offset_a = int(_v)
    _v = inp.get("offset_b")
    if not _is_whole(_v) or _v < 0 or _v > 100000:
        return {"error": "The second offset in days must be a whole number from zero to one hundred thousand."}
    offset_b = int(_v)
    _v = inp.get("tolerance")
    if not _is_whole(_v) or _v < 0 or _v > 100000:
        return {"error": "The tolerance in days must be a whole number from zero to one hundred thousand."}
    tolerance = int(_v)
    _v = inp.get("checks")
    if not _is_whole(_v) or _v < 1 or _v > 1000000:
        return {"error": "The total checks must be a whole number from one to one million."}
    checks = int(_v)
    difference = abs(offset_a - offset_b)
    within_tolerance = 1 - min(1, max(0, difference - tolerance))
    error_rate = _r5(_div0(difference, checks) * 100)
    tolerance_margin = tolerance - difference
    return {"offset_a": offset_a, "offset_b": offset_b, "tolerance": tolerance, "checks": checks, "difference": difference, "within_tolerance": within_tolerance, "error_rate": error_rate, "tolerance_margin": tolerance_margin}

def _inputs_phrase(inp):
    return f"first offset in days {_fmt(inp.get("offset_a"))}, second offset in days {_fmt(inp.get("offset_b"))}, tolerance in days {_fmt(inp.get("tolerance"))}, total checks {_fmt(inp.get("checks"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    offset_a = inp.get("offset_a")
    offset_b = inp.get("offset_b")
    tolerance = inp.get("tolerance")
    checks = inp.get("checks")
    return f"The difference is the absolute gap between the two offsets, which is {_fmt(res['difference'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    offset_a = inp.get("offset_a")
    offset_b = inp.get("offset_b")
    tolerance = inp.get("tolerance")
    checks = inp.get("checks")
    return [f"The difference is {_fmt(offset_a)} minus {_fmt(offset_b)}, in absolute value, which is {_fmt(res['difference'])}.", f"The error rate is {_fmt(res['difference'])} over {_fmt(checks)} times a hundred, which is {_fmt(res['error_rate'])}.", f"The tolerance margin is {_fmt(tolerance)} minus {_fmt(res['difference'])}, which is {_fmt(res['tolerance_margin'])}."]

def alt_line(inp, res):
    offset_a = inp.get("offset_a")
    offset_b = inp.get("offset_b")
    tolerance = inp.get("tolerance")
    checks = inp.get("checks")
    difference = res["difference"]
    within_tolerance = res["within_tolerance"]
    error_rate = res["error_rate"]
    tolerance_margin = res["tolerance_margin"]
    return f"Add the difference to the tolerance margin: it gives {_fmt(res['difference'] + res['tolerance_margin'])}, the tolerance."

def alt_agrees(inp, res):
    offset_a = inp.get("offset_a")
    offset_b = inp.get("offset_b")
    tolerance = inp.get("tolerance")
    checks = inp.get("checks")
    difference = res["difference"]
    within_tolerance = res["within_tolerance"]
    error_rate = res["error_rate"]
    tolerance_margin = res["tolerance_margin"]
    return difference + tolerance_margin == tolerance

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"difference in days {_fmt(res['difference'])}", f"within tolerance {_fmt(res['within_tolerance'])}", f"error rate {_fmt(res['error_rate'])}", f"tolerance margin {_fmt(res['tolerance_margin'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        offset_a = rng.randrange(0, 100001)
        offset_b = rng.randrange(0, 100001)
        tolerance = rng.randrange(0, 100001)
        checks = rng.randrange(1, 1000001)
        _r = calc_compute({"offset_a": offset_a, "offset_b": offset_b, "tolerance": tolerance, "checks": checks})
        if "error" in _r:
            continue
        if _r["difference"] > 5:
            over += 1
    return f"100 seeded timestamp verification calculators: {over} with more than five and {100 - over} at or under it."

inputs = {'offset_a': 100, 'offset_b': 96, 'tolerance': 10, 'checks': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

