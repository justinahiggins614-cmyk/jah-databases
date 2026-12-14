"""Demo program for the Restaurant Cost Calculator Database (restaurant-cost-calculator-signature).
Run: python3 demo-restaurant-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# restaurant-cost-calculator-signature record 1: What A Restaurant Cost Calculator Is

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
    v = inp.get("food_cost_per_meal")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The food cost per meal must be a number from zero to one hundred dollars."}
    food_cost_per_meal = v
    v = inp.get("meals_per_day")
    if not _is_whole(v) or v < 1 or v > 1000:
        return {"error": "The meals per day must be a whole number from one to one thousand."}
    meals_per_day = int(v)
    v = inp.get("overhead_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The overhead must be a number from zero to one hundred percent."}
    overhead_percent = v

    daily_food_cost = food_cost_per_meal * meals_per_day
    daily_overhead = daily_food_cost * overhead_percent / 100.0
    daily_total_cost = daily_food_cost + daily_overhead

    res = {"food_cost_per_meal": food_cost_per_meal, "meals_per_day": meals_per_day, "overhead_percent": overhead_percent}
    res["daily_food_cost"] = _r5(daily_food_cost)
    res["daily_overhead"] = _r5(daily_overhead)
    res["daily_total_cost"] = _r5(daily_total_cost)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("food cost per meal " + _fmt(res["food_cost_per_meal"]) + " dollars")
    parts.append("meals per day " + _fmt(res["meals_per_day"]) + " meals")
    parts.append("overhead " + _fmt(res["overhead_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("food cost per meal " + _fmt(inp.get("food_cost_per_meal")) + " dollars")
    parts.append("meals per day " + _fmt(inp.get("meals_per_day")) + " meals")
    parts.append("overhead " + _fmt(inp.get("overhead_percent")) + " percent")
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
    return [f"daily food cost {_fmt(res['daily_food_cost'])} dollars", f"daily overhead {_fmt(res['daily_overhead'])} dollars", f"daily total cost {_fmt(res['daily_total_cost'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["daily_food_cost"] > 500:
            over += 1
    return f"100 seeded restaurant daily costs: {over} with daily food cost over 500 and {100 - over} at or under it."

TABLES = {'food_cost_per_meal': [2, 5, 8, 20], 'meals_per_day': [10, 50, 120, 500], 'overhead_percent': [0, 10, 25, 50]}

inputs = {'food_cost_per_meal': 8, 'meals_per_day': 120, 'overhead_percent': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

