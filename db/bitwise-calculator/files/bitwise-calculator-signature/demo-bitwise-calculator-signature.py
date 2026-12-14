"""Demo program for the Bitwise Calculator Database (bitwise-calculator-signature).
Run: python3 demo-bitwise-calculator-signature.py
The calculator computes from the numbers given.
"""
# bitwise-calculator-signature record 1: What A Bitwise Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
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


OPS = ("AND", "OR", "XOR", "NOT", "SHL", "SHR")

def _bitwise(a, b, op):
    if op == "AND":
        return a & b
    if op == "OR":
        return a | b
    if op == "XOR":
        return a ^ b
    if op == "NOT":
        return (~a) & 255
    if op == "SHL":
        return a << b
    return a >> b

def calc_compute(inp):
    a = inp.get("a")
    b = inp.get("b")
    op = inp.get("operation")
    if not _is_whole(a) or a < 0 or a > 255:
        return {"error": "The first number must be a whole number from zero to two hundred and fifty-five."}
    if not _is_whole(b) or b < 0 or b > 255:
        return {"error": "The second number must be a whole number from zero to two hundred and fifty-five."}
    if op not in OPS:
        return {"error": "The operation must be AND, OR, XOR, NOT, SHL, or SHR."}
    if op in ("SHL", "SHR") and b > 8:
        return {"error": "The shift must be a whole number from zero to eight."}
    r = _bitwise(int(a), int(b), op)
    return {"a": int(a), "b": int(b), "operation": op,
            "result": r, "result_binary": bin(r)[2:], "result_hex": format(r, "X")}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The bitwise operation " + res["operation"] + " on " +
            _fmt(res["a"]) + " and " + _fmt(res["b"]) + " gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The bitwise operation " + res["operation"] + " on " +
            _fmt(res["a"]) + " and " + _fmt(res["b"]) + " is " +
            _fmt(res["result"]) + ", which is " + res["result_binary"] +
            " in binary and " + res["result_hex"] + " in hex.")

def reject_line(inp, res):
    return (f"The bitwise operation {_fmt(inp.get('operation'))} on "
            f"{_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Twelve in binary is 1100 and ten in binary is 1010.",
            "AND keeps a one only where both rows have one, so 1100 AND 1010 is 1000.",
            "1000 in binary is eight, and eight in hex is 8.",
            "The result is 8, its binary form is 1000, and its hex form is 8."]

def alt_line(inp, res):
    x = res["a"] ^ res["b"]
    return ("The result OR the XOR of the same pair is " +
            _fmt(res["result"] | x) + ", the same OR of the pair.")

def alt_agrees(inp, res):
    return (res["result"] | (res["a"] ^ res["b"])) == (res["a"] | res["b"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"result {_fmt(res['result'])}",
            f"binary {res['result_binary']}", f"hex {res['result_hex']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 256)
        b = rng.randrange(0, 256)
        if (a & b) > 127:
            over += 1
    return f"100 seeded pairs: {over} with an AND over 127 and {100 - over} at or under it."

inputs = {'a': 12, 'b': 10, 'operation': 'AND'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

