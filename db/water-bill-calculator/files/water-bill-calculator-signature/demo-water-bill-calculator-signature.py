"""Demo program for the Water Bill Calculator Database (water-bill-calculator-signature).
Run: python3 demo-water-bill-calculator-signature.py
The calculator computes from the numbers given.
"""
# water-bill-calculator-signature record 1: What A Water Bill Calculator Is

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
    gallons = inp.get("gallons_used")
    rate = inp.get("rate_per_1000_gallons")
    fee = inp.get("fixed_fee")
    if not _is_num(gallons) or gallons < 0:
        return {"error": "The water used must be a number that is not negative."}
    if not _is_num(rate) or rate < 0:
        return {"error": "The rate must be a number that is not negative."}
    if not _is_num(fee) or fee < 0:
        return {"error": "The fixed fee must be a number that is not negative."}
    units = _r5(gallons / 1000.0)
    usage = _r5(units * rate)
    return {"gallons_used": gallons, "rate_per_1000_gallons": rate, "fixed_fee": fee,
            "units": units, "usage_cost": usage, "total_cost": _r5(usage + fee)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('gallons_used'))} gallons at {_fmt(inp.get('rate_per_1000_gallons'))} dollars "
            f"for each thousand gallons with a fixed fee of {_fmt(inp.get('fixed_fee'))} dollars")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('gallons_used'))} gallons at {_fmt(inp.get('rate_per_1000_gallons'))} dollars "
            f"for each thousand gallons with a fixed fee of {_fmt(inp.get('fixed_fee'))} dollars costs "
            f"{_fmt(res['total_cost'])} dollars.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    g = inp.get("gallons_used")
    r = inp.get("rate_per_1000_gallons")
    f = inp.get("fixed_fee")
    return [f"The units are {_fmt(g)} over one thousand, which is {_fmt(res['units'])} thousand-gallon units.",
            f"The usage cost is {_fmt(res['units'])} times {_fmt(r)}, which is {_fmt(res['usage_cost'])} dollars.",
            f"The fixed fee is {_fmt(f)} dollars.",
            f"The total is the usage cost plus the fixed fee, which is {_fmt(res['total_cost'])} dollars."]

def alt_line(inp, res):
    return (f"Work it the other way: the gallons over one thousand, times the rate, is "
            f"{_fmt(_r5(inp.get('gallons_used') / 1000.0 * inp.get('rate_per_1000_gallons')))} dollars of usage, "
            f"the same usage cost.")

def alt_agrees(inp, res):
    return abs(_r5(inp.get("gallons_used") / 1000.0 * inp.get("rate_per_1000_gallons")) - res["usage_cost"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"units {_fmt(res['units'])}",
            f"usage cost {_fmt(res['usage_cost'])} dollars",
            f"total cost {_fmt(res['total_cost'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        g = 500 + rng.randrange(0, 19501)
        r = 2 + rng.randrange(0, 41) / 10.0
        f = 5 + rng.randrange(0, 11)
        if g / 1000.0 * r + f > 50:
            over += 1
    return f"100 seeded water bills: {over} with a total over 50 dollars and {100 - over} at or under it."

inputs = {'gallons_used': 6000, 'rate_per_1000_gallons': 4.5, 'fixed_fee': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

