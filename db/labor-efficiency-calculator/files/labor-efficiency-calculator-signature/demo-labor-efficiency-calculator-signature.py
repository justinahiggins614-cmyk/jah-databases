"""Demo program for the Labor Efficiency Calculator Database (labor-efficiency-calculator-signature).
Run: python3 demo-labor-efficiency-calculator-signature.py
The calculator computes from the numbers given.
"""
# labor-efficiency-calculator-signature record 1: What A Labor Efficiency Calculator Is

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
    std = inp.get("standard_hours")
    act = inp.get("actual_hours")
    units = inp.get("units")
    if not _is_num(std) or std < 0 or std > 1000000:
        return {"error": "The standard hours must be a number from zero to one million."}
    if not _is_num(act) or act < 0 or act > 1000000:
        return {"error": "The actual hours must be a number from zero to one million."}
    if not _is_whole(units) or units < 0 or units > 1000000:
        return {"error": "The units must be a whole number from zero to one million."}
    std = float(std)
    act = float(act)
    units = int(units)
    efficiency = _r5(std / act * 100) if act > 0 else 0
    variance = _r5(act - std)
    units_per_hour = _r5(units / act) if act > 0 else 0
    std_per_unit = _r5(std / units) if units > 0 else 0
    return {"standard_hours": std, "actual_hours": act, "units": units,
            "efficiency": efficiency, "variance": variance,
            "units_per_hour": units_per_hour, "std_hours_per_unit": std_per_unit}

def _inputs_phrase(inp):
    return (f"standard {_fmt(inp.get('standard_hours'))} hours, actual "
            f"{_fmt(inp.get('actual_hours'))} hours, and {_fmt(inp.get('units'))} units")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The efficiency is the standard hours over the actual hours times one hundred, "
            f"which is {_fmt(res['standard_hours'])} over {_fmt(res['actual_hours'])} times one "
            f"hundred, which is {_fmt(res['efficiency'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    lines = []
    if inp.get("actual_hours"):
        lines.append(f"The efficiency is {_fmt(inp.get('standard_hours'))} over {_fmt(inp.get('actual_hours'))} times one hundred, which is {_fmt(res['efficiency'])} percent.")
    else:
        lines.append("With no actual hours there is no efficiency to take.")
    lines.append(f"The variance is {_fmt(inp.get('actual_hours'))} minus {_fmt(inp.get('standard_hours'))}, which is {_fmt(res['variance'])}.")
    if inp.get("actual_hours"):
        lines.append(f"The units per hour are {_fmt(inp.get('units'))} over {_fmt(inp.get('actual_hours'))}, which is {_fmt(res['units_per_hour'])}.")
    else:
        lines.append("With no actual hours there are no units per hour to take.")
    return lines

def alt_line(inp, res):
    return (f"Work it from the variance: {_fmt(res['actual_hours'])} minus "
            f"{_fmt(res['standard_hours'])} is {_fmt(res['variance'])}, the variance.")

def alt_agrees(inp, res):
    return _r5(res["actual_hours"] - res["standard_hours"]) == res["variance"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"efficiency {_fmt(res['efficiency'])} percent",
            f"variance {_fmt(res['variance'])}",
            f"units per hour {_fmt(res['units_per_hour'])}",
            f"standard hours per unit {_fmt(res['std_hours_per_unit'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        std = rng.randrange(80, 121)
        act = rng.randrange(60, 101)
        if _r5(std / act * 100) > 100:
            over += 1
    return f"100 seeded crews: {over} work over one hundred percent efficient and {100 - over} work at or under it."

inputs = {'standard_hours': 100, 'actual_hours': 80, 'units': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

