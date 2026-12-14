"""Demo program for the Manufacturing Throughput Calculator Database (manufacturing-throughput-calculator-signature).
Run: python3 demo-manufacturing-throughput-calculator-signature.py
The calculator computes from the numbers given.
"""
# manufacturing-throughput-calculator-signature record 1: What A Manufacturing Throughput Calculator Is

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
    u = inp.get("units")
    h = inp.get("hours")
    if not _is_whole(u) or u < 1 or u > 1000000:
        return {"error": "The units made must be a whole number from one to one million."}
    if not _is_num(h) or h < 0.1 or h > 10000:
        return {"error": "The hours worked must be a number from one tenth to ten thousand."}
    tp = _r5(u / h)
    return {"units": int(u), "hours": h,
            "throughput": tp,
            "per_day": _r5(tp * 24),
            "hours_per_unit": _r5(h / u)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('units'))} units in {_fmt(inp.get('hours'))} hours")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The throughput is {_fmt(inp.get('units'))} units divided by {_fmt(inp.get('hours'))} hours, "
            f"which is {_fmt(res['throughput'])} an hour.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The throughput is {_fmt(inp.get('units'))} units divided by {_fmt(inp.get('hours'))} hours, which is {_fmt(res['throughput'])} an hour.",
            f"The output per day is {_fmt(res['throughput'])} times twenty-four, which is {_fmt(res['per_day'])}.",
            f"The hours per unit are {_fmt(inp.get('hours'))} divided by {_fmt(inp.get('units'))}, which is {_fmt(res['hours_per_unit'])}."]

def alt_line(inp, res):
    return ("Work the pace the other way, by multiplying the throughput by twenty-four, "
            "and the output per day agrees.")

def alt_agrees(inp, res):
    return abs(res["per_day"] - res["throughput"] * 24) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"throughput {_fmt(res['throughput'])}",
            f"output per day {_fmt(res['per_day'])}",
            f"hours per unit {_fmt(res['hours_per_unit'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(1, 1000001)
        h = (1 + rng.randrange(100000)) / 10
        res = calc_compute({"units": u, "hours": h})
        if "error" not in res and res["throughput"] > 1000:
            over += 1
    return f"100 seeded runs: {over} with throughput over one thousand an hour and {100 - over} at or under it."

inputs = {'units': 4800, 'hours': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

