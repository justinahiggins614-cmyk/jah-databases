"""Demo program for the Failure Rate Calculator Database (failure-rate-calculator-signature).
Run: python3 demo-failure-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# failure-rate-calculator-signature record 1: What A Failure Rate Calculator Is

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
    f = inp.get("failures")
    h = inp.get("hours")
    if not _is_whole(f) or f < 0 or f > 1000000:
        return {"error": "The failures must be a whole number from zero to one million."}
    if not _is_num(h) or h < 0.01 or h > 1000000:
        return {"error": "The hours must be a number from one hundredth to one million."}
    f = int(f)
    if f == 0:
        return {"error": "With no failures there is no finite mean time between failures."}
    rate = _r5(f / h)
    return {"failures": f, "hours": h,
            "failure_rate": rate,
            "mtbf": _r5(h / f)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('failures'))} failures in {_fmt(inp.get('hours'))} hours")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The failure rate is {_fmt(inp.get('failures'))} failures divided by "
            f"{_fmt(inp.get('hours'))} hours, which is {_fmt(res['failure_rate'])} an hour.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The failure rate is {_fmt(inp.get('failures'))} failures divided by {_fmt(inp.get('hours'))} hours, which is {_fmt(res['failure_rate'])} an hour.",
            f"The mean time between failures is {_fmt(inp.get('hours'))} divided by {_fmt(inp.get('failures'))}, which is {_fmt(res['mtbf'])} hours.",
            f"The rate times the mean time is {_fmt(res['failure_rate'])} times {_fmt(res['mtbf'])}, which is one, since the two are inverses."]

def alt_line(inp, res):
    return ("Work the rate the other way, by multiplying the rate by the hours, "
            "and the product agrees with the failures.")

def alt_agrees(inp, res):
    h = float(inp.get("hours"))
    return abs(res["failure_rate"] * h - int(inp.get("failures"))) <= 0.00001 * max(1.0, h)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"failure rate {_fmt(res['failure_rate'])}",
            f"mean time between failures {_fmt(res['mtbf'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 1000001)
        h = (1 + rng.randrange(100000000)) / 100
        res = calc_compute({"failures": f, "hours": h})
        if "error" not in res and res["failure_rate"] < 0.001:
            over += 1
    return f"100 seeded rates: {over} with a failure rate under one thousandth and {100 - over} at or over it."

inputs = {'failures': 5, 'hours': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

