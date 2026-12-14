"""Demo program for the Household Budget Calculator Database (household-budget-calculator-signature).
Run: python3 demo-household-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# household-budget-calculator-signature record 1: What A Household Budget Calculator Is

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
    keys = ["income", "housing", "food", "transport", "utilities", "other"]
    vals = {}
    for k in keys:
        v = inp.get(k)
        if not _is_num(v) or v < 0:
            return {"error": f"The {k} must be a number that is not negative."}
        vals[k] = v
    total = _r5(vals["housing"] + vals["food"] + vals["transport"] + vals["utilities"] + vals["other"])
    remaining = _r5(vals["income"] - total)
    rate = _r5(remaining / vals["income"] * 100.0) if vals["income"] > 0 else 0
    out = dict(vals)
    out.update({"total_expenses": total, "remaining": remaining, "savings_rate": rate})
    return out

def _inputs_phrase(inp):
    return (f"income {_fmt(inp.get('income'))} dollars with housing {_fmt(inp.get('housing'))}, "
            f"food {_fmt(inp.get('food'))}, transport {_fmt(inp.get('transport'))}, "
            f"utilities {_fmt(inp.get('utilities'))}, and other spending {_fmt(inp.get('other'))} dollars")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"income {_fmt(inp.get('income'))} dollars less spending of "
            f"{_fmt(res['total_expenses'])} dollars leaves {_fmt(res['remaining'])} dollars.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The housing is {_fmt(inp.get('housing'))} dollars, the food is {_fmt(inp.get('food'))} dollars, and the transport is {_fmt(inp.get('transport'))} dollars.",
            f"The utilities are {_fmt(inp.get('utilities'))} dollars, and the other spending is {_fmt(inp.get('other'))} dollars.",
            f"The total spent is {_fmt(res['total_expenses'])} dollars.",
            f"The money left is {_fmt(inp.get('income'))} less {_fmt(res['total_expenses'])}, which is {_fmt(res['remaining'])} dollars.",
            f"The saving rate is {_fmt(res['remaining'])} over {_fmt(inp.get('income'))}, which is {_fmt(res['savings_rate'])} in a hundred."]

def alt_line(inp, res):
    return (f"Work it the other way: the money left is {_fmt(res['remaining'])} dollars, the total spent is "
            f"{_fmt(res['total_expenses'])} dollars, and the two together are "
            f"{_fmt(_r5(res['remaining'] + res['total_expenses']))} dollars, the same income.")

def alt_agrees(inp, res):
    return abs(res["remaining"] + res["total_expenses"] - inp.get("income")) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total spent {_fmt(res['total_expenses'])} dollars",
            f"money left {_fmt(res['remaining'])} dollars",
            f"saving rate {_fmt(res['savings_rate'])} in a hundred"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inc = 2000 + rng.randrange(0, 8001)
        spent = rng.randrange(0, 8001)
        if inc - spent > 1000:
            over += 1
    return f"100 seeded household budgets: {over} with more than 1000 dollars left and {100 - over} at or under it."

inputs = {'income': 5000, 'housing': 1500, 'food': 600, 'transport': 300, 'utilities': 200, 'other': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

