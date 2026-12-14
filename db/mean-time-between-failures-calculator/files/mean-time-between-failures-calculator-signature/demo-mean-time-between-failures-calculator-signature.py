"""Demo program for the Mean Time Between Failures Calculator Database (mean-time-between-failures-calculator-signature).
Run: python3 demo-mean-time-between-failures-calculator-signature.py
The calculator computes from the numbers given.
"""
# mean-time-between-failures-calculator-signature record 1: What A Mean Time Between Failures Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    h = inp.get("total_hours")
    f = inp.get("failures")
    if not _is_num(h) or h < 0.01 or h > 10000000:
        return {"error": "The total hours must be a number from one hundredth to ten million."}
    if not _is_whole(f) or f < 1 or f > 1000000:
        return {"error": "The failures must be a whole number from one to one million."}
    mtbf = _r5(h / f)
    return {"total_hours": h, "failures": int(f),
            "mtbf": mtbf,
            "failure_rate": _r5(f / h),
            "expected_per_year": _r5(8760 / mtbf)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('total_hours'))} hours with {_fmt(inp.get('failures'))} failures")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The mean time between failures is {_fmt(inp.get('total_hours'))} hours divided by "
            f"{_fmt(inp.get('failures'))} failures, which is {_fmt(res['mtbf'])} hours.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The mean time between failures is {_fmt(inp.get('total_hours'))} hours divided by {_fmt(inp.get('failures'))} failures, which is {_fmt(res['mtbf'])} hours.",
            f"The failure rate is {_fmt(inp.get('failures'))} divided by {_fmt(inp.get('total_hours'))}, which is {_fmt(res['failure_rate'])} an hour.",
            f"The failures per year are eighty-seven hundred and sixty divided by {_fmt(res['mtbf'])}, which is {_fmt(res['expected_per_year'])}."]

def alt_line(inp, res):
    return ("Work the mean time the other way, by multiplying the failures by the mean time, "
            "and the product agrees with the total hours.")

def alt_agrees(inp, res):
    f = int(inp.get("failures"))
    return abs(f * res["mtbf"] - float(inp.get("total_hours"))) <= 0.00001 * max(1.0, f)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"mean time between failures {_fmt(res['mtbf'])}",
            f"failure rate {_fmt(res['failure_rate'])}",
            f"failures per year {_fmt(res['expected_per_year'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = (1 + rng.randrange(1000000000)) / 100
        f = rng.randrange(1, 1000001)
        res = calc_compute({"total_hours": h, "failures": f})
        if "error" not in res and res["mtbf"] > 1000:
            over += 1
    return f"100 seeded means: {over} with a mean time over one thousand hours and {100 - over} at or under it."

inputs = {'total_hours': 10000, 'failures': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

