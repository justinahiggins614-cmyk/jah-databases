"""Demo program for the Parking Cost Calculator Database (parking-cost-calculator-signature).
Run: python3 demo-parking-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# parking-cost-calculator-signature record 1: What A Parking Cost Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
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

def calc_compute(inp):
    hours = inp.get("hours")
    rate = inp.get("hourly_rate")
    cap = inp.get("daily_max")
    if not _is_num(hours) or hours < 0:
        return {"error": "The hours must be a number that is not negative."}
    if not _is_num(rate) or rate < 0:
        return {"error": "The hourly rate must be a number that is not negative."}
    if not _is_num(cap) or cap < 0:
        return {"error": "The daily cap must be a number that is not negative."}
    raw = _r5(hours * rate)
    total = _r5(min(raw, cap))
    return {"hours": hours, "hourly_rate": rate, "daily_max": cap,
            "raw_cost": raw, "total_cost": total, "saved": _r5(raw - total)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('hours'))} hours at {_fmt(inp.get('hourly_rate'))} dollars an hour "
            f"with a daily cap of {_fmt(inp.get('daily_max'))} dollars")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('hours'))} hours at {_fmt(inp.get('hourly_rate'))} dollars an hour "
            f"with a daily cap of {_fmt(inp.get('daily_max'))} dollars costs "
            f"{_fmt(res['total_cost'])} dollars.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    h = inp.get("hours")
    r = inp.get("hourly_rate")
    c = inp.get("daily_max")
    return [f"The raw cost is {_fmt(h)} times {_fmt(r)}, which is {_fmt(res['raw_cost'])} dollars.",
            f"The daily cap is {_fmt(c)} dollars.",
            f"The total is the smaller of the raw cost and the cap, which is {_fmt(res['total_cost'])} dollars.",
            f"The saving is the raw cost less the total, which is {_fmt(res['saved'])} dollars."]

def alt_line(inp, res):
    return (f"Work it the other way: the raw cost is {_fmt(res['raw_cost'])} dollars, the cap is "
            f"{_fmt(inp.get('daily_max'))} dollars, and the smaller of the two is "
            f"{_fmt(res['total_cost'])} dollars, the same total.")

def alt_agrees(inp, res):
    return res["total_cost"] == _r5(min(res["raw_cost"], inp.get("daily_max")))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"raw cost {_fmt(res['raw_cost'])} dollars",
            f"total cost {_fmt(res['total_cost'])} dollars",
            f"saved {_fmt(res['saved'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = 1 + rng.randrange(0, 24)
        r = 1 + rng.randrange(0, 41) / 10.0
        c = 10 + rng.randrange(0, 41)
        if min(h * r, c) > 20:
            over += 1
    return f"100 seeded parking stays: {over} with a total over 20 dollars and {100 - over} at or under it."

inputs = {'hours': 5, 'hourly_rate': 3, 'daily_max': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

