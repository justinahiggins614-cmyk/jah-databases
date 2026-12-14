"""Demo program for the Digital Circuit Calculator Database (digital-circuit-calculator-signature).
Run: python3 demo-digital-circuit-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-circuit-calculator-signature record 1: What A Digital Circuit Calculator Is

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


def calc_compute(inp):
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    if not _is_whole(a) or a not in (0, 1):
        return {"error": "The first bit must be zero or one."}
    if not _is_whole(b) or b not in (0, 1):
        return {"error": "The second bit must be zero or one."}
    if not _is_whole(c) or c not in (0, 1):
        return {"error": "The third bit must be zero or one."}
    a = int(a)
    b = int(b)
    c = int(c)
    s = a ^ b ^ c
    carry = (a & b) | (c & (a ^ b))
    maj = (a & b) | (b & c) | (a & c)
    return {"a": a, "b": b, "c": c, "sum_bit": s,
            "carry_bit": carry, "majority_bit": maj}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The bits " + _fmt(res["a"]) + ", " + _fmt(res["b"]) + ", and " +
            _fmt(res["c"]) + " give " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The full adder of " + _fmt(res["a"]) + ", " + _fmt(res["b"]) +
            ", and " + _fmt(res["c"]) + " has sum " + _fmt(res["sum_bit"]) +
            ", carry " + _fmt(res["carry_bit"]) + ", and majority " +
            _fmt(res["majority_bit"]) + ".")

def reject_line(inp, res):
    return (f"The bits {_fmt(inp.get('a'))}, {_fmt(inp.get('b'))}, and "
            f"{_fmt(inp.get('c'))} are rejected: {res['error']}")

def step_lines(inp, res):
    return ["One plus one plus zero is two, which in binary is ten.",
            "The sum bit is zero and the carry bit is one.",
            "Two of the three inputs are one, so the majority bit is one.",
            "The sum is 0, the carry is 1, and the majority is 1."]

def alt_line(inp, res):
    return ("The sum plus twice the carry is " +
            _fmt(res["sum_bit"] + 2 * res["carry_bit"]) +
            ", the same count of ones among the inputs.")

def alt_agrees(inp, res):
    return res["sum_bit"] + 2 * res["carry_bit"] == res["a"] + res["b"] + res["c"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"sum {_fmt(res['sum_bit'])}", f"carry {_fmt(res['carry_bit'])}",
            f"majority {_fmt(res['majority_bit'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 2)
        b = rng.randrange(0, 2)
        c = rng.randrange(0, 2)
        if ((a & b) | (b & c) | (a & c)) == 1:
            over += 1
    return f"100 seeded triples: {over} with a majority of one and {100 - over} with a majority of zero."

inputs = {'a': 1, 'b': 1, 'c': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

