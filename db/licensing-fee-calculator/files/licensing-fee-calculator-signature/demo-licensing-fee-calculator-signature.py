"""Demo program for the Licensing Fee Calculator Database (licensing-fee-calculator-signature).
Run: python3 demo-licensing-fee-calculator-signature.py
The calculator computes from the numbers given.
"""
# licensing-fee-calculator-signature record 1: What A Licensing Fee Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("base_fee")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The base fee must be a number from zero to one million."}
    base_fee = _v
    _v = inp.get("units")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The units must be a whole number from zero to one million."}
    units = int(_v)
    _v = inp.get("per_unit_fee")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The fee per unit must be a number from zero to one million."}
    per_unit_fee = _v
    unit_fees = units * per_unit_fee
    total_fee = base_fee + unit_fees
    average_per_unit = _r5(_div0(total_fee, units))
    base_share = _r5(_div0(base_fee, total_fee) * 100)
    return {"base_fee": base_fee, "units": units, "per_unit_fee": per_unit_fee, "unit_fees": unit_fees, "total_fee": total_fee, "average_per_unit": average_per_unit, "base_share": base_share}

def _inputs_phrase(inp):
    return f"base fee {_fmt(inp.get("base_fee"))}, units {_fmt(inp.get("units"))}, fee per unit {_fmt(inp.get("per_unit_fee"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    base_fee = inp.get("base_fee")
    units = inp.get("units")
    per_unit_fee = inp.get("per_unit_fee")
    return f"The total fee is the base fee plus the units times the fee per unit, which is {_fmt(res['total_fee'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    base_fee = inp.get("base_fee")
    units = inp.get("units")
    per_unit_fee = inp.get("per_unit_fee")
    return [f"The unit fees are {_fmt(units)} times {_fmt(per_unit_fee)}, which is {_fmt(res['unit_fees'])}.", f"The total fee is {_fmt(base_fee)} plus {_fmt(res['unit_fees'])}, which is {_fmt(res['total_fee'])}.", f"The average fee per unit is {_fmt(res['total_fee'])} over {_fmt(units)}, which is {_fmt(res['average_per_unit'])}."]

def alt_line(inp, res):
    base_fee = inp.get("base_fee")
    units = inp.get("units")
    per_unit_fee = inp.get("per_unit_fee")
    unit_fees = res["unit_fees"]
    total_fee = res["total_fee"]
    average_per_unit = res["average_per_unit"]
    base_share = res["base_share"]
    return f"Multiply the average fee per unit by the units: it gives {_fmt(res['average_per_unit'] * units)}, the total fee, to the nearest cent."

def alt_agrees(inp, res):
    base_fee = inp.get("base_fee")
    units = inp.get("units")
    per_unit_fee = inp.get("per_unit_fee")
    unit_fees = res["unit_fees"]
    total_fee = res["total_fee"]
    average_per_unit = res["average_per_unit"]
    base_share = res["base_share"]
    return units == 0 or abs(average_per_unit * units - total_fee) < 1

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"unit fees {_fmt(res['unit_fees'])}", f"total fee {_fmt(res['total_fee'])}", f"average fee per unit {_fmt(res['average_per_unit'])}", f"base share {_fmt(res['base_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        base_fee = rng.randrange(0, 100000001) / 100.0
        units = rng.randrange(0, 1000001)
        per_unit_fee = rng.randrange(0, 100000001) / 100.0
        _r = calc_compute({"base_fee": base_fee, "units": units, "per_unit_fee": per_unit_fee})
        if "error" in _r:
            continue
        if _r["total_fee"] > 1000:
            over += 1
    return f"100 seeded licensing fee calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'base_fee': 5000, 'units': 100, 'per_unit_fee': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

