"""Demo program for the Cement Calculator Database (cement-calculator-signature).
Run: python3 demo-cement-calculator-signature.py
The calculator computes from the numbers given.
"""
# cement-calculator-signature record 1: What A Cement Calculator Is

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
    v = inp.get("length_ft")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The length must be a number zero or larger."}
    length_ft = v
    v = inp.get("width_ft")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The width must be a number zero or larger."}
    width_ft = v
    v = inp.get("depth_in")
    if not _is_num(v) or v < 0 or v > 120:
        return {"error": "The depth must be a number from zero to one hundred and twenty."}
    depth_in = v

    volume_cubic_ft = length_ft * width_ft * depth_in / 12.0
    volume_cubic_yards = volume_cubic_ft / 27.0
    bags_60lb = volume_cubic_ft / 0.45
    bags_80lb = volume_cubic_ft / 0.6

    res = {"length_ft": length_ft, "width_ft": width_ft, "depth_in": depth_in}
    res["volume_cubic_ft"] = _r5(volume_cubic_ft)
    res["volume_cubic_yards"] = _r5(volume_cubic_yards)
    res["bags_60lb"] = _r5(bags_60lb)
    res["bags_80lb"] = _r5(bags_80lb)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("length " + _fmt(res["length_ft"]) + " feet")
    parts.append("width " + _fmt(res["width_ft"]) + " feet")
    parts.append("depth " + _fmt(res["depth_in"]) + " inches")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("length " + _fmt(inp.get("length_ft")) + " feet")
    parts.append("width " + _fmt(inp.get("width_ft")) + " feet")
    parts.append("depth " + _fmt(inp.get("depth_in")) + " inches")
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
    return [f"volume in cubic feet {_fmt(res['volume_cubic_ft'])} cubic feet", f"volume in cubic yards {_fmt(res['volume_cubic_yards'])} cubic yards", f"sixty-pound bags {_fmt(res['bags_60lb'])} bags", f"eighty-pound bags {_fmt(res['bags_80lb'])} bags"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["volume_cubic_ft"] > 10:
            over += 1
    return f"100 seeded cement pours: {over} with volume in cubic feet over 10 and {100 - over} at or under it."

TABLES = {'length_ft': [0, 5, 10, 20], 'width_ft': [0, 5, 10, 20], 'depth_in': [0, 2, 4, 6]}

inputs = {'length_ft': 10, 'width_ft': 10, 'depth_in': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

