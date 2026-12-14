"""Demo program for the Roadway Capacity Calculator Database (roadway-capacity-calculator-signature).
Run: python3 demo-roadway-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# roadway-capacity-calculator-signature record 1: What A Roadway Capacity Calculator Is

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
    ln = inp.get("lanes")
    cap = inp.get("capacity_per_lane")
    if not _is_whole(ln) or ln < 1 or ln > 100:
        return {"error": "The lanes must be a whole number from one to one hundred."}
    if not _is_whole(cap) or cap < 1 or cap > 10000:
        return {"error": "The capacity per lane must be a whole number from one to ten thousand vehicles an hour."}
    hourly = ln * cap
    return {"lanes": int(ln), "capacity_per_lane": int(cap),
            "hourly_capacity": hourly,
            "daily_capacity": hourly * 24,
            "per_lane_daily": _r5(hourly * 24 / ln)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('lanes'))} lanes at {_fmt(inp.get('capacity_per_lane'))} vehicles an hour a lane")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The hourly capacity is {_fmt(inp.get('lanes'))} lanes times "
            f"{_fmt(inp.get('capacity_per_lane'))}, which is {_fmt(res['hourly_capacity'])} vehicles an hour.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The hourly capacity is {_fmt(inp.get('lanes'))} lanes times {_fmt(inp.get('capacity_per_lane'))}, which is {_fmt(res['hourly_capacity'])} vehicles an hour.",
            f"The daily capacity is {_fmt(res['hourly_capacity'])} times twenty-four, which is {_fmt(res['daily_capacity'])} vehicles a day.",
            f"The per-lane daily capacity is {_fmt(res['daily_capacity'])} divided by {_fmt(inp.get('lanes'))}, which is {_fmt(res['per_lane_daily'])} vehicles a day."]

def alt_line(inp, res):
    return ("Work the roadway the other way, by taking the daily capacity over twenty-four, "
            "and the hourly capacity agrees exactly.")

def alt_agrees(inp, res):
    return res["daily_capacity"] == res["hourly_capacity"] * 24

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"hourly capacity {_fmt(res['hourly_capacity'])}",
            f"daily capacity {_fmt(res['daily_capacity'])}",
            f"per-lane daily {_fmt(res['per_lane_daily'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ln = rng.randrange(1, 101)
        cap = rng.randrange(1, 10001)
        res = calc_compute({"lanes": ln, "capacity_per_lane": cap})
        if "error" not in res and res["hourly_capacity"] > 10000:
            over += 1
    return f"100 seeded roadways: {over} with an hourly capacity over ten thousand and {100 - over} at or under it."

inputs = {'lanes': 4, 'capacity_per_lane': 1800}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

