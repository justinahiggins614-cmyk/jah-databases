"""Demo program for the Rail Network Capacity Calculator Database (rail-network-capacity-calculator-signature).
Run: python3 demo-rail-network-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# rail-network-capacity-calculator-signature record 1: What A Rail Network Capacity Calculator Is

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

def calc_compute(inp):
    headway = inp.get("headway_min")
    lines = inp.get("lines")
    hours = inp.get("operating_hours")
    seats = inp.get("seats_per_train")
    if not _is_num(headway) or headway < 1 or headway > 60:
        return {"error": "The headway must be a number from one to sixty."}
    if not _is_num(lines) or lines < 1 or lines > 20:
        return {"error": "The lines must be a number from one to twenty."}
    if not _is_num(hours) or hours < 1 or hours > 48:
        return {"error": "The operating hours must be a number from one to forty-eight."}
    if not _is_whole(seats) or seats < 1 or seats > 5000:
        return {"error": "The seats per train must be a whole number from one to five thousand."}
    tph = _r5(60 / headway)
    daily = _r5(tph * lines * hours)
    seats_day = _r5(daily * seats)
    return {"headway_min": _r5(headway), "lines": _r5(lines), "operating_hours": _r5(hours),
            "seats_per_train": int(seats), "trains_per_hour": tph,
            "trains_per_day": daily, "seats_per_day": seats_day}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('headway_min'))} minutes headway on {_fmt(inp.get('lines'))} lines, "
            f"{_fmt(inp.get('operating_hours'))} operating hours, and {_fmt(inp.get('seats_per_train'))} seats per train")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The trains a day are the trains an hour times the lines times the operating hours, "
            f"which is {_fmt(res['trains_per_hour'])} times {_fmt(res['lines'])} times "
            f"{_fmt(res['operating_hours'])}, which is {_fmt(res['trains_per_day'])} trains a day.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The trains an hour are sixty over {_fmt(inp.get('headway_min'))}, which is {_fmt(res['trains_per_hour'])} trains an hour.",
            f"The trains a day are {_fmt(res['trains_per_hour'])} times {_fmt(inp.get('lines'))} times {_fmt(inp.get('operating_hours'))}, which is {_fmt(res['trains_per_day'])} trains a day.",
            f"The seats a day are {_fmt(res['trains_per_day'])} times {_fmt(inp.get('seats_per_train'))}, which is {_fmt(res['seats_per_day'])} seats a day."]

def alt_line(inp, res):
    return (f"Work it from the trains an hour: {_fmt(res['trains_per_hour'])} times "
            f"{_fmt(res['lines'])} times {_fmt(res['operating_hours'])} is {_fmt(res['trains_per_day'])}, the trains a day.")

def alt_agrees(inp, res):
    return _r5(res["trains_per_hour"] * res["lines"] * res["operating_hours"]) == res["trains_per_day"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"trains per hour {_fmt(res['trains_per_hour'])}",
            f"trains per day {_fmt(res['trains_per_day'])}",
            f"seats per day {_fmt(res['seats_per_day'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        headway = rng.randrange(2, 31)
        lines = rng.randrange(1, 9)
        hours = rng.randrange(10, 25)
        daily = _r5(_r5(60 / headway) * lines * hours)
        if daily > 500:
            over += 1
    return f"100 seeded networks: {over} with over five hundred trains a day and {100 - over} at or under it."

inputs = {'headway_min': 10, 'lines': 3, 'operating_hours': 18, 'seats_per_train': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

