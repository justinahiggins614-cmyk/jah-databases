"""Demo program for the Construction Cost Calculator Database (construction-cost-calculator-signature).
Run: python3 demo-construction-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# construction-cost-calculator-signature record 1: What A Construction Cost Calculator Is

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

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("floor_area_sqft")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The floor area must be a number zero or larger."}
    floor_area_sqft = v
    v = inp.get("cost_per_sqft")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The cost per square foot must be a number zero or larger."}
    cost_per_sqft = v
    v = inp.get("room_count")
    if not _is_whole(v) or v < 1 or v > 1000:
        return {"error": "The room count must be a whole number one or larger."}
    room_count = int(v)
    v = inp.get("extra_costs")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The extra costs must be a number zero or larger."}
    extra_costs = v

    base_cost = floor_area_sqft * cost_per_sqft
    total_cost = base_cost + extra_costs
    cost_per_room = total_cost / room_count
    if floor_area_sqft == 0:
        cost_per_sqft_total = 0
    else:
        cost_per_sqft_total = total_cost / floor_area_sqft

    res = {"floor_area_sqft": floor_area_sqft, "cost_per_sqft": cost_per_sqft, "room_count": room_count, "extra_costs": extra_costs}
    res["base_cost"] = _r5(base_cost)
    res["total_cost"] = _r5(total_cost)
    res["cost_per_room"] = _r5(cost_per_room)
    res["cost_per_sqft_total"] = _r5(cost_per_sqft_total)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("floor area " + _fmt(res["floor_area_sqft"]) + " square feet")
    parts.append("cost per square foot " + _fmt(res["cost_per_sqft"]) + " units")
    parts.append("room count " + _fmt(res["room_count"]) + " rooms")
    parts.append("extra costs " + _fmt(res["extra_costs"]) + " units")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("floor area " + _fmt(inp.get("floor_area_sqft")) + " square feet")
    parts.append("cost per square foot " + _fmt(inp.get("cost_per_sqft")) + " units")
    parts.append("room count " + _fmt(inp.get("room_count")) + " rooms")
    parts.append("extra costs " + _fmt(inp.get("extra_costs")) + " units")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"base cost {_fmt(res['base_cost'])} units", f"total cost {_fmt(res['total_cost'])} units", f"cost per room {_fmt(res['cost_per_room'])} units", f"cost per square foot in total {_fmt(res['cost_per_sqft_total'])} units"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["base_cost"] > 100000:
            over += 1
    return f"100 seeded construction costs: {over} with base cost over 100000 and {100 - over} at or under it."

TABLES = {'floor_area_sqft': [0, 500, 1000, 2000], 'cost_per_sqft': [50, 100, 150, 200], 'room_count': [1, 2, 4, 6], 'extra_costs': [0, 1000, 5000, 10000]}

inputs = {'floor_area_sqft': 2000, 'cost_per_sqft': 150, 'room_count': 4, 'extra_costs': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

