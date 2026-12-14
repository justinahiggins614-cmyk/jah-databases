"""Demo program for the Property Area Calculator Database (property-area-calculator-signature).
Run: python3 demo-property-area-calculator-signature.py
The calculator computes from the numbers given.
"""
# property-area-calculator-signature record 1: What A Property Area Calculator Is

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
    v = inp.get("length_m")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The length must be a number zero or larger."}
    length_m = v
    v = inp.get("width_m")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The width must be a number zero or larger."}
    width_m = v
    v = inp.get("price_per_m2")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The price per square metre must be a number zero or larger."}
    price_per_m2 = v

    area_m2 = length_m * width_m
    area_hectares = area_m2 / 10000.0
    perimeter_m = 2.0 * (length_m + width_m)
    total_price = area_m2 * price_per_m2

    res = {"length_m": length_m, "width_m": width_m, "price_per_m2": price_per_m2}
    res["area_m2"] = _r5(area_m2)
    res["area_hectares"] = _r5(area_hectares)
    res["perimeter_m"] = _r5(perimeter_m)
    res["total_price"] = _r5(total_price)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("length " + _fmt(res["length_m"]) + " metres")
    parts.append("width " + _fmt(res["width_m"]) + " metres")
    parts.append("price per square metre " + _fmt(res["price_per_m2"]) + " dollars")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("length " + _fmt(inp.get("length_m")) + " metres")
    parts.append("width " + _fmt(inp.get("width_m")) + " metres")
    parts.append("price per square metre " + _fmt(inp.get("price_per_m2")) + " dollars")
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
    return [f"area {_fmt(res['area_m2'])} square metres", f"area in hectares {_fmt(res['area_hectares'])} hectares", f"perimeter {_fmt(res['perimeter_m'])} metres", f"total price {_fmt(res['total_price'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["area_m2"] > 500:
            over += 1
    return f"100 seeded property areas: {over} with area over 500 and {100 - over} at or under it."

TABLES = {'length_m': [0, 10, 40, 100, 1000], 'width_m': [0, 10, 25, 50, 100], 'price_per_m2': [0, 50, 100, 200, 1000]}

inputs = {'length_m': 40, 'width_m': 25, 'price_per_m2': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

