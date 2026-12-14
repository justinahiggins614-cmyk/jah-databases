"""Demo program for the Boolean Algebra Calculator Database (boolean-algebra-calculator-signature).
Run: python3 demo-boolean-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# boolean-algebra-calculator-signature record 1: What A Boolean Algebra Calculator Is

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
    if not _is_whole(a) or a not in (0, 1):
        return {"error": "The first bit must be zero or one."}
    if not _is_whole(b) or b not in (0, 1):
        return {"error": "The second bit must be zero or one."}
    a = int(a)
    b = int(b)
    and_ = a & b
    or_ = a | b
    xor_ = a ^ b
    dm = 1 if (1 - and_) == ((1 - a) | (1 - b)) else 0
    return {"a": a, "b": b, "and_bit": and_, "or_bit": or_, "xor_bit": xor_,
            "nand_bit": 1 - and_, "nor_bit": 1 - or_, "xnor_bit": 1 - xor_,
            "de_morgan_holds": dm}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The bits " + _fmt(res["a"]) + " and " + _fmt(res["b"]) +
            " give " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The AND of " + _fmt(res["a"]) + " and " + _fmt(res["b"]) +
            " is " + _fmt(res["and_bit"]) + ", the OR is " +
            _fmt(res["or_bit"]) + ", and the XOR is " + _fmt(res["xor_bit"]) + ".")

def reject_line(inp, res):
    return (f"The bits {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} are rejected: {res['error']}")

def step_lines(inp, res):
    return ["One AND zero is zero, since AND needs both bits to be one.",
            "One OR zero is one, since OR needs only one bit to be one.",
            "One XOR zero is one, since XOR needs the bits to differ.",
            "The opposites follow: NAND is one, NOR is zero, and XNOR is zero, and De Morgan holds."]

def alt_line(inp, res):
    return ("NOT of A AND B is " + _fmt(1 - res["and_bit"]) +
            ", and NOT A OR NOT B is " + _fmt((1 - res["a"]) | (1 - res["b"])) +
            ", so De Morgan holds.")

def alt_agrees(inp, res):
    return (1 - res["and_bit"]) == ((1 - res["a"]) | (1 - res["b"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"AND {_fmt(res['and_bit'])}", f"OR {_fmt(res['or_bit'])}",
            f"XOR {_fmt(res['xor_bit'])}", f"NAND {_fmt(res['nand_bit'])}",
            f"NOR {_fmt(res['nor_bit'])}", f"XNOR {_fmt(res['xnor_bit'])}",
            f"De Morgan holds {_fmt(res['de_morgan_holds'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 2)
        b = rng.randrange(0, 2)
        if (a & b) == 1:
            over += 1
    return f"100 seeded pairs: {over} with an AND of one and {100 - over} with an AND of zero."

inputs = {'a': 1, 'b': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

