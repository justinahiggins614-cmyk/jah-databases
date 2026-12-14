"""Demo program for the Binary Calculator Database (binary-calculator-signature).
Run: python3 demo-binary-calculator-signature.py
The calculator computes from the numbers given.
"""
# binary-calculator-signature record 1: What A Binary Calculator Is

import math, re, random

def _bin_ok(s):
    return isinstance(s, str) and len(s) > 0 and all(c in "01" for c in s)

def _to_all(n):
    return {"decimal": n, "binary": bin(n)[2:], "hex": format(n, "X"), "octal": format(n, "o")}

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v)
    return str(v)

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "convert":
        value = inp.get("value")
        frm = inp.get("from")
        if frm == "binary":
            if not _bin_ok(value):
                return {"error": "Binary input must contain only the digits 0 and 1."}
            n = int(value, 2)
        elif frm == "decimal":
            if not isinstance(value, int) or isinstance(value, bool) or value < 0:
                return {"error": "Decimal input must be a whole number that is not negative."}
            n = value
        elif frm == "hex":
            if not isinstance(value, str) or not re.fullmatch(r"[0-9A-Fa-f]+", value):
                return {"error": "Hex input must contain only hex digits."}
            n = int(value, 16)
        elif frm == "octal":
            if not isinstance(value, str) or not re.fullmatch(r"[0-7]+", value):
                return {"error": "Octal input must contain only the digits 0 to 7."}
            n = int(value, 8)
        else:
            return {"error": "Conversion source must be binary, decimal, hex, or octal."}
        return _to_all(n)
    if mode in ("add", "subtract", "multiply", "divide"):
        a = inp.get("a")
        b = inp.get("b")
        if not _bin_ok(a):
            return {"error": "Binary input must contain only the digits 0 and 1."}
        if not _bin_ok(b):
            return {"error": "Binary input must contain only the digits 0 and 1."}
        x = int(a, 2)
        y = int(b, 2)
        if mode == "add":
            n = x + y
        elif mode == "subtract":
            if y > x:
                return {"error": "Subtraction would give a negative answer: binary answers here are never negative."}
            n = x - y
        elif mode == "multiply":
            n = x * y
        else:
            if y == 0:
                return {"error": "Division by zero is not allowed."}
            if x % y != 0:
                return {"error": "Division leaves a remainder: this calculator gives whole binary answers only."}
            n = x // y
        return _to_all(n)
    return {"error": "Mode must be convert, add, subtract, multiply, or divide."}

def _inputs_phrase(inp):
    mode = inp.get("mode")
    if mode == "convert":
        return f"{_fmt(inp.get('value'))} in {inp.get('from')}"
    opword = {"add": "plus", "subtract": "minus", "multiply": "times", "divide": "divided by"}[mode]
    return f"{inp.get('a')} {opword} {inp.get('b')} in binary"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    segs = ", ".join(segments(res))
    return f"{_inputs_phrase(inp)} gives {segs}."

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "convert":
        if inp.get("from") == "binary":
            return f"{inp.get('value')} in binary = {res['decimal']} in decimal."
        if inp.get("from") == "decimal":
            return f"{inp.get('value')} in decimal = {res['binary']} in binary."
        if inp.get("from") == "hex":
            return f"{inp.get('value')} in hex = {res['decimal']} in decimal."
        return f"{inp.get('value')} in octal = {res['decimal']} in decimal."
    op = {"add": "+", "subtract": "-", "multiply": "x", "divide": "/"}[mode]
    return f"{inp.get('a')} {op} {inp.get('b')} = {res['binary']} in binary."

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode == "convert":
        bad = inp.get("value")
    elif mode in ("add", "subtract", "multiply", "divide"):
        bad = inp.get("a") if not _bin_ok(inp.get("a")) else inp.get("b")
    else:
        bad = str(inp)
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: convert 1010 from binary, place by place.
    s = inp.get("value")
    places = [2 ** (len(s) - 1 - i) for i in range(len(s))]
    lines = []
    for ch, p in zip(s, places):
        lines.append(f"{ch} times {p} is {int(ch) * p}.")
    terms = " + ".join(str(int(ch) * p) for ch, p in zip(s, places))
    lines.append(f"{terms} is {res['decimal']}.")
    return lines

def alt_line(inp, res):
    # Second way: group the binary digits in fours and read the hex digit.
    s = inp.get("value")
    groups = []
    pad = s.rjust(((len(s) + 3) // 4) * 4, "0")
    for i in range(0, len(pad), 4):
        groups.append(format(int(pad[i:i + 4], 2), "X"))
    return f"{s} in groups of four is {''.join(groups)} in hex, and {''.join(groups)} in hex is {res['decimal']} in decimal."

def alt_agrees(inp, res):
    s = inp.get("value")
    pad = s.rjust(((len(s) + 3) // 4) * 4, "0")
    hx = "".join(format(int(pad[i:i + 4], 2), "X") for i in range(0, len(pad), 4))
    return int(hx, 16) == res["decimal"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"binary {res['binary']}", f"decimal {res['decimal']}",
            f"hex {res['hex']}", f"octal {res['octal']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 256)
        if n > 127:
            over += 1
    return f"100 binary numbers: {over} with a decimal value over 127 and {100 - over} at or under it."

inputs = {'mode': 'convert', 'value': '1010', 'from': 'binary'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

