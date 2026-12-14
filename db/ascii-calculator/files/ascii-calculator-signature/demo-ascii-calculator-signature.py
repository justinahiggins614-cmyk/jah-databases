"""Demo program for the ASCII Calculator Database (ascii-calculator-signature).
Run: python3 demo-ascii-calculator-signature.py
The calculator computes from the numbers given.
"""
# ascii-calculator-signature record 1: What An ASCII Calculator Is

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
    text = inp.get("text")
    if not isinstance(text, str):
        return {"error": "The text must be a string."}
    if len(text) > 8:
        return {"error": "The text must be eight characters or fewer."}
    for ch in text:
        if ord(ch) >= 128:
            return {"error": "The text holds a character outside the plain table."}
    codes = [ord(ch) for ch in text]
    hexes = [format(c, "02X") for c in codes]
    bins = [format(c, "07b") for c in codes]
    return {"text": text, "length": len(text), "codes": codes,
            "hex_codes": hexes, "binary_codes": bins,
            "code_sum": sum(codes),
            "first_code": codes[0] if codes else None,
            "last_code": codes[-1] if codes else None}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if not res["text"]:
        return "The empty text has no characters, so it has no codes and its code sum is 0."
    parts = []
    for ch, c, h, b in zip(res["text"], res["codes"], res["hex_codes"], res["binary_codes"]):
        parts.append(f"{ch} is code {_fmt(c)}, hex {h}, binary {b}")
    return ("The text '" + res["text"] + "' has " + _fmt(res["length"]) +
            " characters: " + "; ".join(parts) + "; the code sum is " +
            _fmt(res["code_sum"]) + ".")

def record_equation(inp, res):
    if not res["text"]:
        return "The empty text has no codes: the code sum is 0."
    ch = res["text"][0]
    return ("The first character '" + ch + "' has code " +
            _fmt(res["codes"][0]) + ", its hex is " + res["hex_codes"][0] +
            ", and its binary is " + res["binary_codes"][0] + ".")

def reject_line(inp, res):
    return (f"The text {_fmt(inp.get('text'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["H is the seventy-second character of the code table: sixty-four plus eight is seventy-two.",
            "The hex form of seventy-two is forty-eight: four times sixteen plus eight is seventy-two.",
            "The binary form of seventy-two is one zero zero one zero zero zero: sixty-four plus eight.",
            "The letter i is code one hundred and five: sixty-four plus thirty-two plus eight plus one; its hex is sixty-nine and its binary is one one zero one zero zero one.",
            "The code sum is seventy-two plus one hundred and five, which is one hundred and seventy-seven."]

def alt_line(inp, res):
    s = sum(int(h, 16) for h in res["hex_codes"])
    return ("Adding the codes again from their hex forms gives " + _fmt(s) +
            ", the same code sum.")

def alt_agrees(inp, res):
    return sum(int(h, 16) for h in res["hex_codes"]) == res["code_sum"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"codes {_fmt(res['codes'])}",
            f"hex {_fmt(res['hex_codes'])}",
            f"binary {_fmt(res['binary_codes'])}",
            f"code sum {_fmt(res['code_sum'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(32, 127)
        if c > 96:
            over += 1
    return f"100 seeded characters: {over} have a code over 96 and {100 - over} at or under it."

inputs = {'text': 'Hi'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

