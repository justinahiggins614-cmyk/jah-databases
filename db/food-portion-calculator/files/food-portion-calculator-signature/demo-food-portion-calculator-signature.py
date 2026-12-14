"""Demo program for the Food Portion Calculator Database (food-portion-calculator-signature).
Run: python3 demo-food-portion-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-portion-calculator-signature record 1: What A Food Portion Calculator Is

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
    v = inp.get("total_food_grams")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The total food must be a number from zero to one hundred thousand grams."}
    total_food_grams = v
    v = inp.get("people")
    if not _is_whole(v) or v < 1 or v > 100:
        return {"error": "The people must be a whole number from one to one hundred."}
    people = int(v)
    v = inp.get("portions_per_person")
    if not _is_whole(v) or v < 1 or v > 10:
        return {"error": "The portions per person must be a whole number from one to ten."}
    portions_per_person = int(v)

    portion_grams = total_food_grams / people
    total_portions = people * portions_per_person
    grams_per_portion = total_food_grams / total_portions

    res = {"total_food_grams": total_food_grams, "people": people, "portions_per_person": portions_per_person}
    res["portion_grams"] = _r5(portion_grams)
    res["total_portions"] = _r5(total_portions)
    res["grams_per_portion"] = _r5(grams_per_portion)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("total food " + _fmt(res["total_food_grams"]) + " grams")
    parts.append("people " + _fmt(res["people"]) + " people")
    parts.append("portions per person " + _fmt(res["portions_per_person"]) + " portions")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("total food " + _fmt(inp.get("total_food_grams")) + " grams")
    parts.append("people " + _fmt(inp.get("people")) + " people")
    parts.append("portions per person " + _fmt(inp.get("portions_per_person")) + " portions")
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
    return [f"portion {_fmt(res['portion_grams'])} grams", f"total portions {_fmt(res['total_portions'])} portions", f"grams per portion {_fmt(res['grams_per_portion'])} grams"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["portion_grams"] > 100:
            over += 1
    return f"100 seeded food portions: {over} with portion over 100 and {100 - over} at or under it."

TABLES = {'total_food_grams': [500, 1000, 2000, 5000], 'people': [2, 4, 8, 10], 'portions_per_person': [1, 2, 3, 4]}

inputs = {'total_food_grams': 2000, 'people': 8, 'portions_per_person': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

