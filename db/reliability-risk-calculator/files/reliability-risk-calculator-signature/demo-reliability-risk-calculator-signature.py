"""Demo program for the Reliability Risk Calculator Database (reliability-risk-calculator-signature).
Run: python3 demo-reliability-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# reliability-risk-calculator-signature record 1: What A Reliability Risk Calculator Is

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
    p = inp.get("failure_probability")
    t = inp.get("periods")
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The chance of failure must be a number from zero to one."}
    if not _is_whole(t) or t < 0 or t > 1000:
        return {"error": "The number of periods must be a whole number from zero to one thousand."}
    t = int(t)
    survival = _r5((1.0 - p) ** t)
    return {"failure_probability": p, "periods": t,
            "survival": survival,
            "failure": _r5(1.0 - survival),
            "expected_failures": _r5(t * p)}

def _inputs_phrase(inp):
    return (f"a failure chance of {_fmt(inp.get('failure_probability'))} over "
            f"{_fmt(inp.get('periods'))} periods")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The survival is one minus {_fmt(inp.get('failure_probability'))} raised to the power of "
            f"{_fmt(inp.get('periods'))}, which is {_fmt(res['survival'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The survival is one minus {_fmt(inp.get('failure_probability'))} raised to the power of {_fmt(inp.get('periods'))}, which is {_fmt(res['survival'])}.",
            f"The failure is one minus {_fmt(res['survival'])}, which is {_fmt(res['failure'])}.",
            f"The expected failures are {_fmt(inp.get('periods'))} periods times {_fmt(inp.get('failure_probability'))}, which is {_fmt(res['expected_failures'])}."]

def alt_line(inp, res):
    return ("Work the chances the other way, by adding the survival to the failure, "
            "and the sum agrees with one.")

def alt_agrees(inp, res):
    return abs(res["survival"] + res["failure"] - 1) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"survival {_fmt(res['survival'])}",
            f"failure {_fmt(res['failure'])}",
            f"expected failures {_fmt(res['expected_failures'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(0, 101) / 100
        t = rng.randrange(0, 1001)
        res = calc_compute({"failure_probability": p, "periods": t})
        if "error" not in res and res["survival"] > 0.5:
            over += 1
    return f"100 seeded risks: {over} with survival over one half and {100 - over} at or under it."

inputs = {'failure_probability': 0.05, 'periods': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

