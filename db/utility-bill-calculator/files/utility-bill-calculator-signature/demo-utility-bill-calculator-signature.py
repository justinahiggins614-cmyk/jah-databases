"""Demo program for the Utility Bill Calculator Database (utility-bill-calculator-signature).
Run: python3 demo-utility-bill-calculator-signature.py
The calculator computes from the numbers given.
"""
# utility-bill-calculator-signature record 1: What A Utility Bill Calculator Is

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
    kwh = inp.get("kwh_used")
    rate = inp.get("rate_per_kwh")
    fee = inp.get("fixed_fee")
    if not _is_num(kwh) or kwh < 0:
        return {"error": "The energy used must be a number that is not negative."}
    if not _is_num(rate) or rate < 0:
        return {"error": "The rate must be a number that is not negative."}
    if not _is_num(fee) or fee < 0:
        return {"error": "The fixed fee must be a number that is not negative."}
    energy = _r5(kwh * rate)
    return {"kwh_used": kwh, "rate_per_kwh": rate, "fixed_fee": fee,
            "energy_cost": energy, "total_cost": _r5(energy + fee)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('kwh_used'))} kilowatt-hours at {_fmt(inp.get('rate_per_kwh'))} dollars "
            f"a kilowatt-hour with a fixed fee of {_fmt(inp.get('fixed_fee'))} dollars")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('kwh_used'))} kilowatt-hours at {_fmt(inp.get('rate_per_kwh'))} dollars "
            f"a kilowatt-hour with a fixed fee of {_fmt(inp.get('fixed_fee'))} dollars costs "
            f"{_fmt(res['total_cost'])} dollars.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    k = inp.get("kwh_used")
    r = inp.get("rate_per_kwh")
    f = inp.get("fixed_fee")
    return [f"The energy cost is {_fmt(k)} times {_fmt(r)}, which is {_fmt(res['energy_cost'])} dollars.",
            f"The fixed fee is {_fmt(f)} dollars.",
            f"The total is the energy cost plus the fixed fee, which is {_fmt(res['total_cost'])} dollars."]

def alt_line(inp, res):
    return (f"Work it the other way: the total is {_fmt(res['total_cost'])} dollars, the fixed fee is "
            f"{_fmt(inp.get('fixed_fee'))} dollars, and the total less the fee is "
            f"{_fmt(_r5(res['total_cost'] - inp.get('fixed_fee')))} dollars, the same energy cost.")

def alt_agrees(inp, res):
    return abs(res["total_cost"] - inp.get("fixed_fee") - res["energy_cost"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"energy cost {_fmt(res['energy_cost'])} dollars",
            f"total cost {_fmt(res['total_cost'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = 50 + rng.randrange(0, 951)
        r = 0.1 + rng.randrange(0, 16) / 100.0
        f = 5 + rng.randrange(0, 16)
        if k * r + f > 100:
            over += 1
    return f"100 seeded utility bills: {over} with a total over 100 dollars and {100 - over} at or under it."

inputs = {'kwh_used': 450, 'rate_per_kwh': 0.15, 'fixed_fee': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

