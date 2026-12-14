"""Demo program for the Recipe Scaling Calculator Database (recipe-scaling-calculator-signature).
Run: python3 demo-recipe-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# recipe-scaling-calculator-signature record 1: What A Recipe Scaling Calculator Is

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
    v = inp.get("original_servings")
    if not _is_whole(v) or v < 1 or v > 100:
        return {"error": "The original servings must be a whole number from one to one hundred."}
    original_servings = int(v)
    v = inp.get("desired_servings")
    if not _is_whole(v) or v < 0 or v > 1000:
        return {"error": "The desired servings must be a whole number from zero to one thousand."}
    desired_servings = int(v)
    v = inp.get("amount_cups")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The amount must be a number from zero to one thousand cups."}
    amount_cups = v

    scale_factor = desired_servings / original_servings
    scaled_amount_cups = amount_cups * scale_factor
    amount_per_serving_cups = amount_cups / original_servings

    res = {"original_servings": original_servings, "desired_servings": desired_servings, "amount_cups": amount_cups}
    res["scale_factor"] = _r5(scale_factor)
    res["scaled_amount_cups"] = _r5(scaled_amount_cups)
    res["amount_per_serving_cups"] = _r5(amount_per_serving_cups)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("original servings " + _fmt(res["original_servings"]) + " servings")
    parts.append("desired servings " + _fmt(res["desired_servings"]) + " servings")
    parts.append("amount " + _fmt(res["amount_cups"]) + " cups")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("original servings " + _fmt(inp.get("original_servings")) + " servings")
    parts.append("desired servings " + _fmt(inp.get("desired_servings")) + " servings")
    parts.append("amount " + _fmt(inp.get("amount_cups")) + " cups")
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
    return [f"scale factor {_fmt(res['scale_factor'])} to one", f"scaled amount {_fmt(res['scaled_amount_cups'])} cups", f"amount per serving {_fmt(res['amount_per_serving_cups'])} cups"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["scale_factor"] > 1:
            over += 1
    return f"100 seeded recipe scale factors: {over} with scale factor over 1 and {100 - over} at or under it."

TABLES = {'original_servings': [2, 4, 6, 8], 'desired_servings': [2, 4, 8, 12], 'amount_cups': [1, 2, 2.5, 5]}

inputs = {'original_servings': 4, 'desired_servings': 8, 'amount_cups': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

