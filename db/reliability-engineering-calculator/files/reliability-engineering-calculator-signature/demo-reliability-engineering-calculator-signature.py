"""Demo program for the Reliability Engineering Calculator Database (reliability-engineering-calculator-signature).
Run: python3 demo-reliability-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# reliability-engineering-calculator-signature record 1: What A Reliability Engineering Calculator Is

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
    mtbf = inp.get("mtbf")
    t = inp.get("time")
    if not _is_num(mtbf) or mtbf < 0.01 or mtbf > 1000000:
        return {"error": "The mean time between failures must be a number from one hundredth to one million."}
    if not _is_num(t) or t < 0 or t > 1000000:
        return {"error": "The time must be a number from zero to one million."}
    rel = _r5(math.exp(-t / mtbf))
    return {"mtbf": mtbf, "time": t,
            "reliability": rel,
            "failure": _r5(1.0 - rel),
            "expected_failures": _r5(t / mtbf)}

def _inputs_phrase(inp):
    return (f"a mean time of {_fmt(inp.get('mtbf'))} over {_fmt(inp.get('time'))} hours")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The reliability is e to the power of minus {_fmt(inp.get('time'))} divided by "
            f"{_fmt(inp.get('mtbf'))}, which is {_fmt(res['reliability'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The reliability is e to the power of minus {_fmt(inp.get('time'))} divided by {_fmt(inp.get('mtbf'))}, which is {_fmt(res['reliability'])}.",
            f"The failure is one minus {_fmt(res['reliability'])}, which is {_fmt(res['failure'])}.",
            f"The expected failures are {_fmt(inp.get('time'))} divided by {_fmt(inp.get('mtbf'))}, which is {_fmt(res['expected_failures'])}."]

def alt_line(inp, res):
    return ("Work the chances the other way, by adding the reliability to the failure, "
            "and the sum agrees with one.")

def alt_agrees(inp, res):
    return abs(res["reliability"] + res["failure"] - 1) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reliability {_fmt(res['reliability'])}",
            f"failure {_fmt(res['failure'])}",
            f"expected failures {_fmt(res['expected_failures'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mtbf = (1 + rng.randrange(100000000)) / 100
        t = rng.randrange(0, 100000001) / 100
        res = calc_compute({"mtbf": mtbf, "time": t})
        if "error" not in res and res["reliability"] > 0.9:
            over += 1
    return f"100 seeded reliabilities: {over} with reliability over nine tenths and {100 - over} at or under it."

inputs = {'mtbf': 1000, 'time': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

