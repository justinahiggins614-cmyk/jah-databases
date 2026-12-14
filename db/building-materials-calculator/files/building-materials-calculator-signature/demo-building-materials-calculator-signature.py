"""Demo program for the Building Materials Calculator Database (building-materials-calculator-signature).
Run: python3 demo-building-materials-calculator-signature.py
The calculator computes from the numbers given.
"""
# building-materials-calculator-signature record 1: What A Building Materials Calculator Is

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
    v = inp.get("wall_length_ft")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The wall length must be a number zero or larger."}
    wall_length_ft = v
    v = inp.get("wall_height_ft")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The wall height must be a number zero or larger."}
    wall_height_ft = v
    v = inp.get("bricks_per_sqft")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The bricks per square foot must be a number zero or larger."}
    bricks_per_sqft = v

    wall_area_sqft = wall_length_ft * wall_height_ft
    bricks_needed = wall_area_sqft * bricks_per_sqft
    bricks_with_waste = bricks_needed * 1.1
    mortar_bags = bricks_needed / 100.0

    res = {"wall_length_ft": wall_length_ft, "wall_height_ft": wall_height_ft, "bricks_per_sqft": bricks_per_sqft}
    res["wall_area_sqft"] = _r5(wall_area_sqft)
    res["bricks_needed"] = _r5(bricks_needed)
    res["bricks_with_waste"] = _r5(bricks_with_waste)
    res["mortar_bags"] = _r5(mortar_bags)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("wall length " + _fmt(res["wall_length_ft"]) + " feet")
    parts.append("wall height " + _fmt(res["wall_height_ft"]) + " feet")
    parts.append("bricks per square foot " + _fmt(res["bricks_per_sqft"]) + " bricks")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("wall length " + _fmt(inp.get("wall_length_ft")) + " feet")
    parts.append("wall height " + _fmt(inp.get("wall_height_ft")) + " feet")
    parts.append("bricks per square foot " + _fmt(inp.get("bricks_per_sqft")) + " bricks")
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
    return [f"wall area {_fmt(res['wall_area_sqft'])} square feet", f"bricks needed {_fmt(res['bricks_needed'])} bricks", f"bricks with waste {_fmt(res['bricks_with_waste'])} bricks", f"mortar bags {_fmt(res['mortar_bags'])} bags"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["wall_area_sqft"] > 100:
            over += 1
    return f"100 seeded material lists: {over} with wall area over 100 and {100 - over} at or under it."

TABLES = {'wall_length_ft': [0, 10, 20, 50], 'wall_height_ft': [0, 5, 10, 20], 'bricks_per_sqft': [1, 5, 7, 10]}

inputs = {'wall_length_ft': 20, 'wall_height_ft': 10, 'bricks_per_sqft': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

