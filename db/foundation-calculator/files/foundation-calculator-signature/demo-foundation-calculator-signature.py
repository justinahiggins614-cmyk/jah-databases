"""Demo program for the Foundation Calculator Database (foundation-calculator-signature).
Run: python3 demo-foundation-calculator-signature.py
The calculator computes from the numbers given.
"""
# foundation-calculator-signature record 1: What A Foundation Calculator Is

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
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The length must be a number zero or larger."}
    length_m = v
    v = inp.get("width_m")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The width must be a number zero or larger."}
    width_m = v
    v = inp.get("depth_m")
    if not _is_num(v) or v < 0.01 or v > 10:
        return {"error": "The depth must be a number from one hundredth to ten."}
    depth_m = v
    v = inp.get("bags_per_cubic_metre")
    if not _is_whole(v) or v < 1 or v > 100:
        return {"error": "The bags per cubic metre must be a whole number from one to one hundred."}
    bags_per_cubic_metre = int(v)

    volume_m3 = length_m * width_m * depth_m
    volume_litres = volume_m3 * 1000.0
    bags_needed = volume_m3 * bags_per_cubic_metre
    weight_kg = volume_m3 * 2400.0

    res = {"length_m": length_m, "width_m": width_m, "depth_m": depth_m, "bags_per_cubic_metre": bags_per_cubic_metre}
    res["volume_m3"] = _r5(volume_m3)
    res["volume_litres"] = _r5(volume_litres)
    res["bags_needed"] = _r5(bags_needed)
    res["weight_kg"] = _r5(weight_kg)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("length " + _fmt(res["length_m"]) + " metres")
    parts.append("width " + _fmt(res["width_m"]) + " metres")
    parts.append("depth " + _fmt(res["depth_m"]) + " metres")
    parts.append("bags per cubic metre " + _fmt(res["bags_per_cubic_metre"]) + " bags")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("length " + _fmt(inp.get("length_m")) + " metres")
    parts.append("width " + _fmt(inp.get("width_m")) + " metres")
    parts.append("depth " + _fmt(inp.get("depth_m")) + " metres")
    parts.append("bags per cubic metre " + _fmt(inp.get("bags_per_cubic_metre")) + " bags")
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
    return [f"volume {_fmt(res['volume_m3'])} cubic metres", f"volume in litres {_fmt(res['volume_litres'])} litres", f"bags needed {_fmt(res['bags_needed'])} bags", f"weight {_fmt(res['weight_kg'])} kilograms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["volume_m3"] > 10:
            over += 1
    return f"100 seeded foundation volumes: {over} with volume over 10 and {100 - over} at or under it."

TABLES = {'length_m': [0, 1, 5, 10, 20], 'width_m': [0, 1, 4, 8, 10], 'depth_m': [0.1, 0.25, 0.5, 1], 'bags_per_cubic_metre': [10, 20, 25]}

inputs = {'length_m': 10, 'width_m': 8, 'depth_m': 0.5, 'bags_per_cubic_metre': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

