"""Demo program for the Takt Time Calculator Database (takt-time-calculator-signature).
Run: python3 demo-takt-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# takt-time-calculator-signature record 1: What A Takt Time Calculator Is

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
    m = inp.get("available_minutes")
    d = inp.get("demand")
    if not _is_num(m) or m < 1 or m > 100000:
        return {"error": "The minutes available must be a number from one to one hundred thousand."}
    if not _is_whole(d) or d < 1 or d > 1000000:
        return {"error": "The demand must be a whole number from one to one million."}
    tk = _r5(m / d)
    return {"available_minutes": m, "demand": int(d),
            "takt": tk,
            "units_per_hour": _r5(60 / tk),
            "daily_capacity": _r5(d / m * 1440)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('available_minutes'))} minutes and a demand of {_fmt(inp.get('demand'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The takt time is {_fmt(inp.get('available_minutes'))} minutes divided by a demand of "
            f"{_fmt(inp.get('demand'))}, which is {_fmt(res['takt'])} minutes.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The takt time is {_fmt(inp.get('available_minutes'))} minutes divided by a demand of {_fmt(inp.get('demand'))}, which is {_fmt(res['takt'])} minutes.",
            f"The units per hour are sixty divided by {_fmt(res['takt'])}, which is {_fmt(res['units_per_hour'])}.",
            f"The daily capacity is {_fmt(inp.get('demand'))} divided by {_fmt(inp.get('available_minutes'))}, times fourteen hundred and forty, which is {_fmt(res['daily_capacity'])}."]

def alt_line(inp, res):
    return ("Work the pace the other way, from the demand and the minutes over a whole day, "
            "and the daily capacity agrees.")

def alt_agrees(inp, res):
    return abs(res["daily_capacity"] - int(inp.get("demand")) / float(inp.get("available_minutes")) * 1440) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"takt time {_fmt(res['takt'])}",
            f"units per hour {_fmt(res['units_per_hour'])}",
            f"daily capacity {_fmt(res['daily_capacity'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = 1 + rng.randrange(999990) / 10
        d = rng.randrange(1, 1000001)
        res = calc_compute({"available_minutes": m, "demand": d})
        if "error" not in res and res["takt"] < 1:
            over += 1
    return f"100 seeded takts: {over} with a takt time under one minute and {100 - over} at or over it."

inputs = {'available_minutes': 480, 'demand': 2400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

