"""Demo program for the Freight Load Calculator Database (freight-load-calculator-signature).
Run: python3 demo-freight-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# freight-load-calculator-signature record 1: What A Freight Load Calculator Is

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
    units = inp.get("units")
    weight = inp.get("unit_weight_kg")
    max_w = inp.get("max_weight_kg")
    max_u = inp.get("max_units")
    if not _is_whole(units) or units < 0 or units > 1000:
        return {"error": "The units must be a whole number from zero to one thousand."}
    if not _is_num(weight) or weight < 0.1 or weight > 500:
        return {"error": "The unit weight must be a number from one tenth to five hundred."}
    if not _is_num(max_w) or max_w < 1 or max_w > 100000:
        return {"error": "The weight limit must be a number from one to one hundred thousand."}
    if not _is_whole(max_u) or max_u < 1 or max_u > 1000:
        return {"error": "The unit limit must be a whole number from one to one thousand."}
    units = int(units)
    max_u = int(max_u)
    total = _r5(units * weight)
    fits = min(math.floor(max_w / weight), max_u)
    utilization = _r5(total / max_w * 100)
    remaining = _r5(max_w - total)
    return {"units": units, "unit_weight_kg": _r5(weight), "max_weight_kg": _r5(max_w),
            "max_units": max_u, "total_weight_kg": total, "units_that_fit": fits,
            "utilization_percent": utilization, "remaining_kg": remaining}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('units'))} units at {_fmt(inp.get('unit_weight_kg'))} kilograms each, "
            f"a weight limit of {_fmt(inp.get('max_weight_kg'))} kilograms, and a unit limit of "
            f"{_fmt(inp.get('max_units'))} units")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total weight is the units times the unit weight, which is "
            f"{_fmt(res['units'])} times {_fmt(res['unit_weight_kg'])}, which is "
            f"{_fmt(res['total_weight_kg'])} kilograms.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total weight is {_fmt(inp.get('units'))} times {_fmt(inp.get('unit_weight_kg'))}, which is {_fmt(res['total_weight_kg'])} kilograms.",
            f"The units that fit are the smaller of {_fmt(inp.get('max_weight_kg'))} over {_fmt(inp.get('unit_weight_kg'))} and {_fmt(inp.get('max_units'))}, which is {_fmt(res['units_that_fit'])} units.",
            f"The remaining weight is {_fmt(inp.get('max_weight_kg'))} minus {_fmt(res['total_weight_kg'])}, which is {_fmt(res['remaining_kg'])} kilograms."]

def alt_line(inp, res):
    return (f"Work it from the limit: {_fmt(res['max_weight_kg'])} minus {_fmt(res['total_weight_kg'])} "
            f"is {_fmt(res['remaining_kg'])}, the remaining weight.")

def alt_agrees(inp, res):
    return _r5(res["max_weight_kg"] - res["total_weight_kg"]) == res["remaining_kg"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total weight {_fmt(res['total_weight_kg'])} kilograms",
            f"units that fit {_fmt(res['units_that_fit'])}",
            f"utilisation {_fmt(res['utilization_percent'])} percent",
            f"remaining {_fmt(res['remaining_kg'])} kilograms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        units = rng.randrange(0, 201)
        weight = rng.randrange(10, 51)
        max_w = rng.randrange(1000, 6001)
        total = _r5(units * weight)
        if _r5(total / max_w * 100) > 80:
            over += 1
    return f"100 seeded loads: {over} with a utilisation over eighty percent and {100 - over} at or under it."

inputs = {'units': 100, 'unit_weight_kg': 25, 'max_weight_kg': 5000, 'max_units': 150}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

