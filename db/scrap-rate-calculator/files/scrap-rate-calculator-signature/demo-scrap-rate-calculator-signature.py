"""Demo program for the Scrap Rate Calculator Database (scrap-rate-calculator-signature).
Run: python3 demo-scrap-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# scrap-rate-calculator-signature record 1: What A Scrap Rate Calculator Is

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
    t = inp.get("total_units")
    s = inp.get("scrapped")
    if not _is_whole(t) or t < 1 or t > 1000000:
        return {"error": "The total units must be a whole number from one to one million."}
    if not _is_whole(s) or s < 0 or s > 1000000:
        return {"error": "The scrapped units must be a whole number from zero to one million."}
    t = int(t)
    s = int(s)
    if s > t:
        return {"error": "The scrapped units cannot be more than the total units."}
    good = t - s
    return {"total_units": t, "scrapped": s,
            "scrap_rate": _r5(s / t * 100),
            "good_units": good,
            "good_rate": _r5(good / t * 100)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('total_units'))} units with {_fmt(inp.get('scrapped'))} scrapped")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The scrap rate is {_fmt(inp.get('scrapped'))} scrapped units divided by "
            f"{_fmt(inp.get('total_units'))} total, times one hundred, which is {_fmt(res['scrap_rate'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The scrap rate is {_fmt(inp.get('scrapped'))} scrapped units divided by {_fmt(inp.get('total_units'))} total, times one hundred, which is {_fmt(res['scrap_rate'])} percent.",
            f"The good units are {_fmt(inp.get('total_units'))} minus {_fmt(inp.get('scrapped'))}, which is {_fmt(res['good_units'])}.",
            f"The good rate is {_fmt(res['good_units'])} divided by {_fmt(inp.get('total_units'))}, times one hundred, which is {_fmt(res['good_rate'])} percent."]

def alt_line(inp, res):
    return ("Work the shares the other way, by adding the scrap rate to the good rate, "
            "and the sum agrees with one hundred.")

def alt_agrees(inp, res):
    return abs(res["scrap_rate"] + res["good_rate"] - 100) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"scrap rate {_fmt(res['scrap_rate'])}",
            f"good units {_fmt(res['good_units'])}",
            f"good rate {_fmt(res['good_rate'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 1000001)
        s = rng.randrange(0, t + 1)
        res = calc_compute({"total_units": t, "scrapped": s})
        if "error" not in res and res["scrap_rate"] > 5:
            over += 1
    return f"100 seeded runs: {over} with a scrap rate over five and {100 - over} at or under it."

inputs = {'total_units': 5000, 'scrapped': 150}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

