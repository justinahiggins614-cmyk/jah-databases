"""Demo program for the Livestock Feed Calculator Database (livestock-feed-calculator-signature).
Run: python3 demo-livestock-feed-calculator-signature.py
The calculator computes from the numbers given.
"""
# livestock-feed-calculator-signature record 1: What A Livestock Feed Calculator Is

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
    v = inp.get("animals")
    if not _is_whole(v) or v < 0 or v > 100000:
        return {"error": "The animal count must be a whole number zero or larger."}
    animals = int(v)
    v = inp.get("feed_per_animal_kg_per_day")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The feed each animal eats in a day must be a number zero or larger."}
    feed_per_animal_kg_per_day = v
    v = inp.get("days")
    if not _is_num(v) or v < 1 or v > 365:
        return {"error": "The days must be a number from one to three hundred and sixty-five."}
    days = v
    v = inp.get("feed_cost_per_kg")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The price of one kilogram of feed must be a number zero or larger."}
    feed_cost_per_kg = v

    daily_feed_kg = animals * feed_per_animal_kg_per_day
    total_feed_kg = daily_feed_kg * days
    total_cost = total_feed_kg * feed_cost_per_kg
    feed_per_animal_total_kg = feed_per_animal_kg_per_day * days

    res = {"animals": animals, "feed_per_animal_kg_per_day": feed_per_animal_kg_per_day, "days": days, "feed_cost_per_kg": feed_cost_per_kg}
    res["daily_feed_kg"] = _r5(daily_feed_kg)
    res["total_feed_kg"] = _r5(total_feed_kg)
    res["total_cost"] = _r5(total_cost)
    res["feed_per_animal_total_kg"] = _r5(feed_per_animal_total_kg)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("animals " + _fmt(res["animals"]) + " animals")
    parts.append("feed each animal eats in a day " + _fmt(res["feed_per_animal_kg_per_day"]) + " kilograms")
    parts.append("days " + _fmt(res["days"]) + " days")
    parts.append("price of one kilogram of feed " + _fmt(res["feed_cost_per_kg"]) + " currency units per kilogram")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("animals " + _fmt(inp.get("animals")) + " animals")
    parts.append("feed each animal eats in a day " + _fmt(inp.get("feed_per_animal_kg_per_day")) + " kilograms")
    parts.append("days " + _fmt(inp.get("days")) + " days")
    parts.append("price of one kilogram of feed " + _fmt(inp.get("feed_cost_per_kg")) + " currency units per kilogram")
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
    return [f"daily feed {_fmt(res['daily_feed_kg'])} kilograms", f"total feed {_fmt(res['total_feed_kg'])} kilograms", f"total cost {_fmt(res['total_cost'])} currency units", f"feed per animal {_fmt(res['feed_per_animal_total_kg'])} kilograms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["daily_feed_kg"] > 100:
            over += 1
    return f"100 seeded feed days: {over} with daily feed over 100 and {100 - over} at or under it."

TABLES = {'animals': [0, 10, 25, 50, 100], 'feed_per_animal_kg_per_day': [1, 5, 10, 20], 'days': [1, 7, 30, 90], 'feed_cost_per_kg': [0.1, 0.25, 0.4, 1]}

inputs = {'animals': 50, 'feed_per_animal_kg_per_day': 10, 'days': 30, 'feed_cost_per_kg': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

